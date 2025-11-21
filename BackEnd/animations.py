import customtkinter as ctk
import numpy as np
import time
from typing import Callable, Optional

class AnimationManager:
    """Manages animations and transitions for the application"""
    
    def __init__(self, app):
        self.app = app
        self.animations = {}
        
    def fade_in(self, widget, duration=500, delay=0, callback=None):
        """Fade in animation"""
        def animate():
            steps = 20
            step_duration = duration // steps
            
            def step(current_step=0):
                if current_step <= steps:
                    alpha = current_step / steps
                    try:
                        # Try to set widget opacity
                        if hasattr(widget, 'configure'):
                            # For labels and buttons, we can adjust text color alpha
                            current_color = widget.cget("text_color")
                            if current_color != "transparent":
                                widget.configure(text_color=current_color)
                    except:
                        pass
                        
                    if current_step < steps:
                        widget.after(step_duration, step, current_step + 1)
                    else:
                        if callback:
                            callback()
                            
            widget.after(delay, step)
            
        animate()
        
    def slide_in(self, widget, direction="right", duration=400, delay=0, callback=None):
        """Slide in animation"""
        def animate():
            steps = 16
            step_duration = duration // steps
            
            # Get initial position
            initial_x = widget.winfo_x()
            initial_y = widget.winfo_y()
            
            # Calculate target position based on direction
            if direction == "right":
                start_x = initial_x + 100
                target_x = initial_x
                start_y = initial_y
                target_y = initial_y
            elif direction == "left":
                start_x = initial_x - 100
                target_x = initial_x
                start_y = initial_y
                target_y = initial_y
            elif direction == "up":
                start_x = initial_x
                target_x = initial_x
                start_y = initial_y + 50
                target_y = initial_y
            elif direction == "down":
                start_x = initial_x
                target_x = initial_x
                start_y = initial_y - 50
                target_y = initial_y
            else:
                start_x = initial_x
                target_x = initial_x
                start_y = initial_y
                target_y = initial_y
            
            def step(current_step=0):
                if current_step <= steps:
                    progress = current_step / steps
                    # Ease out cubic
                    progress = 1 - pow(1 - progress, 3)
                    
                    current_x = start_x + (target_x - start_x) * progress
                    current_y = start_y + (target_y - start_y) * progress
                    
                    try:
                        widget.place(x=current_x, y=current_y)
                    except:
                        pass
                        
                    if current_step < steps:
                        widget.after(step_duration, step, current_step + 1)
                    else:
                        if callback:
                            callback()
                            
            # Set initial position
            try:
                widget.place(x=start_x, y=start_y)
            except:
                pass
                
            widget.after(delay, step)
            
        # Start animation after a short delay to ensure widget is rendered
        widget.after(50, animate)
        
    def scale_animation(self, widget, scale_from=0.8, scale_to=1.0, duration=300, delay=0, callback=None):
        """Scale animation with bounce effect"""
        def animate():
            steps = 12
            step_duration = duration // steps
            
            def step(current_step=0):
                if current_step <= steps:
                    progress = current_step / steps
                    # Bounce effect
                    if progress < 0.5:
                        scale = scale_from + (scale_to - scale_from) * 2 * progress
                    else:
                        # Overshoot slightly then settle
                        bounce_progress = (progress - 0.5) * 2
                        scale = scale_to + (scale_to - scale_from) * 0.1 * (1 - bounce_progress)
                    
                    try:
                        widget.configure(scale=scale)
                    except:
                        pass
                        
                    if current_step < steps:
                        widget.after(step_duration, step, current_step + 1)
                    else:
                        # Final scale
                        try:
                            widget.configure(scale=scale_to)
                        except:
                            pass
                        if callback:
                            callback()
                            
            widget.after(delay, step)
            
        animate()
        
    def pulse_animation(self, widget, color=None, duration=1000, delay=0):
        """Pulse/glow animation"""
        def animate():
            steps = 20
            step_duration = duration // steps
            
            if color is None:
                try:
                    color = widget.cget("border_color")
                except:
                    color = self.app.colors['accent_blue']
            
            def step(current_step=0, increasing=True):
                if current_step <= steps * 2:  # Complete cycle
                    if increasing:
                        intensity = current_step / steps
                    else:
                        intensity = 2 - current_step / steps
                    
                    # Try to modify border or background
                    try:
                        if hasattr(widget, 'configure'):
                            # Pulse border color
                            widget.configure(border_width=int(2 + intensity * 2))
                    except:
                        pass
                    
                    if current_step < steps * 2:
                        if current_step == steps:
                            increasing = False
                        widget.after(step_duration, step, current_step + 1, increasing)
                        
            widget.after(delay, step)
            
        animate()
        
    def matrix_element_animation(self, widget, delay=0):
        """Animate matrix element appearance"""
        def animate():
            # Initial state
            widget.configure(text_color="transparent")
            
            # Fade in
            self.fade_in(widget, duration=300, delay=delay)
            
        animate()
        
    def button_click_animation(self, widget, duration=150):
        """Button click animation"""
        def animate():
            # Scale down
            try:
                widget.configure(scale=0.95)
            except:
                pass
                
            # Scale up with overshoot
            widget.after(duration // 3, lambda: self.scale_animation(widget, 0.95, 1.05, duration // 3))
            
            # Return to normal
            widget.after(2 * duration // 3, lambda: self.scale_animation(widget, 1.05, 1.0, duration // 3))
            
        animate()
        
    def loading_spinner(self, parent, size=40, color=None):
        """Create loading spinner"""
        if color is None:
            color = self.app.colors['accent_blue']
            
        canvas = ctk.CTkCanvas(
            parent,
            width=size,
            height=size,
            bg='transparent',
            highlightthickness=0
        )
        
        def animate():
            canvas.delete("all")
            
            # Draw spinner
            center_x, center_y = size // 2, size // 2
            radius = size // 3
            
            # Draw arc
            canvas.create_arc(
                center_x - radius, center_y - radius,
                center_x + radius, center_y + radius,
                start=0, extent=270,
                style="arc", width=4,
                outline=color
            )
            
            # Rotate
            canvas.after(50, animate)
            
        animate()
        return canvas
        
    def progress_bar(self, parent, width=200, height=8, color=None):
        """Create animated progress bar"""
        if color is None:
            color = self.app.colors['accent_blue']
            
        frame = ctk.CTkFrame(parent, fg_color=self.app.colors['bg_primary'])
        
        # Background bar
        bg_bar = ctk.CTkFrame(frame, width=width, height=height,
                             fg_color=self.app.colors['border'])
        bg_bar.pack()
        
        # Progress bar
        progress_bar = ctk.CTkFrame(frame, width=0, height=height,
                                   fg_color=color)
        progress_bar.place(x=0, y=0)
        
        def animate():
            # Animate width
            current_width = progress_bar.winfo_width()
            if current_width < width:
                new_width = min(current_width + 5, width)
                progress_bar.configure(width=new_width)
                frame.after(50, animate)
            else:
                # Reset and repeat
                progress_bar.configure(width=0)
                frame.after(500, animate)
                
        animate()
        return frame
        
    def ripple_effect(self, widget, x, y, color=None, duration=600):
        """Ripple effect on click"""
        if color is None:
            color = self.app.colors['accent_blue']
            
        # Create ripple canvas
        ripple = ctk.CTkCanvas(
            widget,
            width=widget.winfo_width(),
            height=widget.winfo_height(),
            bg='transparent',
            highlightthickness=0
        )
        ripple.place(x=0, y=0)
        
        def animate():
            steps = 20
            step_duration = duration // steps
            max_radius = max(widget.winfo_width(), widget.winfo_height())
            
            def step(current_step=0):
                if current_step <= steps:
                    progress = current_step / steps
                    radius = max_radius * progress
                    alpha = 1 - progress
                    
                    ripple.delete("all")
                    
                    # Draw ripple circle
                    ripple.create_oval(
                        x - radius, y - radius,
                        x + radius, y + radius,
                        outline=color,
                        width=2,
                        stipple=f'gray{int(alpha * 100)}'
                    )
                    
                    if current_step < steps:
                        ripple.after(step_duration, step, current_step + 1)
                    else:
                        ripple.destroy()
                        
            step()
            
        animate()
        
    def number_counting(self, widget, start_value, end_value, duration=1000, delay=0):
        """Animate number counting"""
        def animate():
            steps = 30
            step_duration = duration // steps
            
            def step(current_step=0):
                if current_step <= steps:
                    progress = current_step / steps
                    # Ease out
                    progress = 1 - pow(1 - progress, 2)
                    
                    current_value = start_value + (end_value - start_value) * progress
                    
                    try:
                        widget.configure(text=f"{current_value:.2f}")
                    except:
                        pass
                        
                    if current_step < steps:
                        widget.after(step_duration, step, current_step + 1)
                    else:
                        try:
                            widget.configure(text=f"{end_value:.2f}")
                        except:
                            pass
                            
            widget.after(delay, step)
            
        animate()
        
    def slide_between_sections(self, old_frame, new_frame, direction="right", duration=400):
        """Smooth transition between sections"""
        def animate():
            steps = 16
            step_duration = duration // steps
            
            # Set initial positions
            old_frame.update_idletasks()
            new_frame.update_idletasks()
            
            old_width = old_frame.winfo_width()
            new_width = new_frame.winfo_width()
            
            if direction == "right":
                old_start = 0
                old_end = -old_width
                new_start = new_width
                new_end = 0
            else:  # left
                old_start = 0
                old_end = old_width
                new_start = -new_width
                new_end = 0
            
            def step(current_step=0):
                if current_step <= steps:
                    progress = current_step / steps
                    # Ease in-out
                    progress = 0.5 * (1 - math.cos(progress * math.pi))
                    
                    old_x = old_start + (old_end - old_start) * progress
                    new_x = new_start + (new_end - new_start) * progress
                    
                    try:
                        old_frame.place(x=old_x, y=0)
                        new_frame.place(x=new_x, y=0)
                    except:
                        pass
                    
                    if current_step < steps:
                        self.app.after(step_duration, step, current_step + 1)
                    else:
                        old_frame.place_forget()
                        
            step()
            
        animate()
        
    def stop_all_animations(self):
        """Stop all running animations"""
        # This would require tracking animation IDs
        # For now, we'll just clear any pending after events
        for widget in self.app.winfo_children():
            try:
                widget.after_cancel(None)  # This is a placeholder
            except:
                pass