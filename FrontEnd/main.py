import customtkinter as ctk
import numpy as np
import math
from typing import List, Tuple, Optional
from PIL import Image, ImageDraw
import tkinter as tk
from tkinter import messagebox
import sys
import os

# Add backend directory to path
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'backend'))
from matrix_operations import MatrixOperations, SystemOperations, VectorOperations
from animations import AnimationManager

class MatrixCalculator(ctk.CTk):
    def __init__(self):
        super().__init__()
        
        # Configure window
        self.title("BALATRO MATRIX CALCULATOR")
        self.geometry("1400x900")
        self.minsize(1200, 800)
        
        # Set theme
        ctk.set_appearance_mode("dark")
        ctk.set_default_color_theme("blue")
        
        # Custom colors (gaming theme)
        self.colors = {
            'bg_primary': "#1a1f2e",
            'bg_secondary': "#2d3548", 
            'accent_blue': "#0099ff",
            'accent_orange': "#ff9900",
            'accent_red': "#ff3333",
            'accent_green': "#33cc99",
            'accent_purple': "#9966cc",
            'text_primary': "#ffffff",
            'text_secondary': "#b0b8c8",
            'border': "#4a5568"
        }
        
        # Current section
        self.current_section = "matrices"
        
        # Initialize operations
        self.matrix_ops = MatrixOperations(self)
        self.system_ops = SystemOperations(self)
        self.vector_ops = VectorOperations(self)
        self.animator = AnimationManager(self)
        
        # Configure grid
        self.grid_columnconfigure(1, weight=1)
        self.grid_rowconfigure(0, weight=1)
        
        # Setup UI
        self.setup_theme()
        self.create_sidebar()
        self.create_main_area()
        
    def setup_theme(self):
        """Configure custom theme and fonts"""
        # Configure custom colors
        self.configure(fg_color=self.colors['bg_primary'])
        
        # Custom fonts (retro gaming style)
        self.fonts = {
            'title': ('Consolas', 48, 'bold'),
            'subtitle': ('Consolas', 24, 'bold'),
            'button': ('Consolas', 18, 'bold'),
            'normal': ('Consolas', 14),
            'small': ('Consolas', 12)
        }
        
    def create_sidebar(self):
        """Create left sidebar with navigation"""
        self.sidebar = ctk.CTkFrame(self, width=250, corner_radius=15,
                                   fg_color=self.colors['bg_secondary'])
        self.sidebar.grid(row=0, column=0, sticky="nsew", padx=20, pady=20)
        self.sidebar.grid_rowconfigure(6, weight=1)
        
        # Title
        title_label = ctk.CTkLabel(
            self.sidebar,
            text="BALATRO\nCALC",
            font=self.fonts['title'],
            text_color=self.colors['text_primary'],
            justify="center"
        )
        title_label.grid(row=0, column=0, pady=(20, 30), padx=20)
        
        # Navigation buttons
        buttons = [
            ("MATRICES", "matrices", self.colors['accent_blue']),
            ("SISTEMAS", "systems", self.colors['accent_orange']),
            ("VECTORES", "vectors", self.colors['accent_green']),
            ("AYUDA", "help", self.colors['accent_purple'])
        ]
        
        for i, (text, section, color) in enumerate(buttons):
            btn = self.create_gaming_button(
                self.sidebar,
                text,
                lambda s=section: self.switch_section(s),
                color
            )
            btn.grid(row=i+1, column=0, pady=10, padx=20, sticky="ew")
            
        # User info at bottom
        user_frame = ctk.CTkFrame(self.sidebar, fg_color=self.colors['bg_primary'],
                                 corner_radius=10)
        user_frame.grid(row=7, column=0, pady=(0, 20), padx=20, sticky="ew")
        
        user_label = ctk.CTkLabel(
            user_frame,
            text="Usuario\nJuansito",
            font=self.fonts['small'],
            text_color=self.colors['text_secondary']
        )
        user_label.pack(pady=10)
        
    def create_gaming_button(self, parent, text, command, color):
        """Create a gaming-style button with animations"""
        def animated_command():
            # Animate button click
            self.animator.button_click_animation(btn)
            # Execute original command
            command()
            
        btn = ctk.CTkButton(
            parent,
            text=text,
            command=animated_command,
            font=self.fonts['button'],
            fg_color=color,
            hover_color=self.lighten_color(color, 20),
            text_color=self.colors['text_primary'],
            corner_radius=12,
            border_width=3,
            border_color=self.lighten_color(color, 40),
            height=50
        )
        
        # Add hover animations
        def on_enter(e):
            self.animator.pulse_animation(btn, duration=200)
            
        def on_leave(e):
            # Reset pulse
            pass
            
        btn.bind("<Enter>", on_enter)
        btn.bind("<Leave>", on_leave)
        
        return btn
        
    def create_main_area(self):
        """Create main content area"""
        self.main_frame = ctk.CTkFrame(self, corner_radius=20,
                                        fg_color=self.colors['bg_secondary'])
        self.main_frame.grid(row=0, column=1, sticky="nsew", padx=(0, 20), pady=20)
        self.main_frame.grid_columnconfigure(0, weight=1)
        self.main_frame.grid_rowconfigure(0, weight=1)
        
        # Create sections
        self.create_matrix_section()
        self.create_system_section()
        self.create_vector_section()
        self.create_help_section()
        
        # Show default section
        self.switch_section("matrices")
        
    def create_matrix_section(self):
        """Create matrix operations section"""
        self.matrix_frame = ctk.CTkFrame(self.main_frame, corner_radius=20,
                                          fg_color=self.colors['bg_secondary'])
        
        # Title
        title = ctk.CTkLabel(
            self.matrix_frame,
            text="OPERACIONES CON MATRICES",
            font=self.fonts['subtitle'],
            text_color=self.colors['accent_blue']
        )
        title.pack(pady=(20, 10))
        
        # Matrix size inputs
        size_frame = ctk.CTkFrame(self.matrix_frame, fg_color="transparent")
        size_frame.pack(pady=10, padx=20, fill="x")
        
        # Matrix A size
        ctk.CTkLabel(size_frame, text="Matriz A - Filas:", 
                    font=self.fonts['normal']).grid(row=0, column=0, padx=5, pady=5)
        self.matrix_a_rows = ctk.CTkEntry(size_frame, width=60, 
                                         font=self.fonts['normal'])
        self.matrix_a_rows.grid(row=0, column=1, padx=5, pady=5)
        self.matrix_a_rows.insert(0, "2")
        
        ctk.CTkLabel(size_frame, text="Columnas:").grid(row=0, column=2, padx=5, pady=5)
        self.matrix_a_cols = ctk.CTkEntry(size_frame, width=60, 
                                         font=self.fonts['normal'])
        self.matrix_a_cols.grid(row=0, column=3, padx=5, pady=5)
        self.matrix_a_cols.insert(0, "2")
        
        # Matrix B size
        ctk.CTkLabel(size_frame, text="Matriz B - Filas:").grid(row=1, column=0, padx=5, pady=5)
        self.matrix_b_rows = ctk.CTkEntry(size_frame, width=60, 
                                         font=self.fonts['normal'])
        self.matrix_b_rows.grid(row=1, column=1, padx=5, pady=5)
        self.matrix_b_rows.insert(0, "2")
        
        ctk.CTkLabel(size_frame, text="Columnas:").grid(row=1, column=2, padx=5, pady=5)
        self.matrix_b_cols = ctk.CTkEntry(size_frame, width=60, 
                                         font=self.fonts['normal'])
        self.matrix_b_cols.grid(row=1, column=3, padx=5, pady=5)
        self.matrix_b_cols.insert(0, "2")
        
        # Create matrices button
        create_btn = self.create_gaming_button(
            size_frame,
            "CREAR MATRICES",
            self.create_matrix_inputs,
            self.colors['accent_blue']
        )
        create_btn.grid(row=0, column=4, rowspan=2, padx=20, pady=10)
        
        # Matrix input frames
        self.matrix_input_frame = ctk.CTkFrame(self.matrix_frame, fg_color="transparent")
        self.matrix_input_frame.pack(pady=10, padx=20, fill="both", expand=True)
        
        # Operation buttons
        ops_frame = ctk.CTkFrame(self.matrix_frame, fg_color="transparent")
        ops_frame.pack(pady=10, padx=20, fill="x")
        
        operations = [
            ("SUMAR", self.add_matrices, self.colors['accent_green']),
            ("MULTIPLICAR", self.multiply_matrices, self.colors['accent_orange']),
            ("LIMPIAR", self.clear_matrices, self.colors['accent_red'])
        ]
        
        for i, (text, command, color) in enumerate(operations):
            btn = self.create_gaming_button(ops_frame, text, command, color)
            btn.grid(row=0, column=i, padx=10, pady=10)
            
        # Results frame
        self.matrix_results_frame = ctk.CTkFrame(self.matrix_frame, 
                                                fg_color=self.colors['bg_primary'],
                                                corner_radius=15)
        self.matrix_results_frame.pack(pady=20, padx=20, fill="both", expand=True)
        
    def create_system_section(self):
        """Create linear systems section"""
        self.system_frame = ctk.CTkFrame(self.main_frame, corner_radius=20,
                                        fg_color=self.colors['bg_secondary'])
        
        # Title
        title = ctk.CTkLabel(
            self.system_frame,
            text="SISTEMAS DE ECUACIONES LINEALES",
            font=self.fonts['subtitle'],
            text_color=self.colors['accent_orange']
        )
        title.pack(pady=(20, 10))
        
        # System size input
        size_frame = ctk.CTkFrame(self.system_frame, fg_color="transparent")
        size_frame.pack(pady=10, padx=20, fill="x")
        
        ctk.CTkLabel(size_frame, text="Tamaño del sistema (n x n):",
                    font=self.fonts['normal']).grid(row=0, column=0, padx=5, pady=5)
        self.system_size = ctk.CTkEntry(size_frame, width=60, font=self.fonts['normal'])
        self.system_size.grid(row=0, column=1, padx=5, pady=5)
        self.system_size.insert(0, "3")
        
        create_btn = self.create_gaming_button(
            size_frame,
            "CREAR SISTEMA",
            self.create_system_inputs,
            self.colors['accent_orange']
        )
        create_btn.grid(row=0, column=2, padx=20, pady=10)
        
        # System input frame
        self.system_input_frame = ctk.CTkFrame(self.system_frame, fg_color="transparent")
        self.system_input_frame.pack(pady=10, padx=20, fill="both", expand=True)
        
        # Method selection
        method_frame = ctk.CTkFrame(self.system_frame, fg_color="transparent")
        method_frame.pack(pady=10, padx=20, fill="x")
        
        methods = [
            ("CRAMER", self.solve_cramer, self.colors['accent_blue']),
            ("MATRIZ INVERSA", self.solve_inverse, self.colors['accent_green'])
        ]
        
        for i, (text, command, color) in enumerate(methods):
            btn = self.create_gaming_button(method_frame, text, command, color)
            btn.grid(row=0, column=i, padx=10, pady=10)
            
        # Results frame
        self.system_results_frame = ctk.CTkFrame(self.system_frame,
                                                fg_color=self.colors['bg_primary'],
                                                corner_radius=15)
        self.system_results_frame.pack(pady=20, padx=20, fill="both", expand=True)
        
    def create_vector_section(self):
        """Create vector operations section"""
        self.vector_frame = ctk.CTkFrame(self.main_frame, corner_radius=20,
                                        fg_color=self.colors['bg_secondary'])
        
        # Title
        title = ctk.CTkLabel(
            self.vector_frame,
            text="OPERACIONES CON VECTORES",
            font=self.fonts['subtitle'],
            text_color=self.colors['accent_green']
        )
        title.pack(pady=(20, 10))
        
        # Vector input frame
        input_frame = ctk.CTkFrame(self.vector_frame, fg_color="transparent")
        input_frame.pack(pady=10, padx=20, fill="x")
        
        # Vector 1
        v1_frame = ctk.CTkFrame(input_frame, fg_color=self.colors['bg_primary'],
                               corner_radius=10)
        v1_frame.grid(row=0, column=0, padx=10, pady=10, sticky="nsew")
        
        ctk.CTkLabel(v1_frame, text="Vector 1", font=self.fonts['subtitle'],
                    text_color=self.colors['accent_blue']).pack(pady=10)
        
        ctk.CTkLabel(v1_frame, text="Magnitud:", font=self.fonts['normal']).pack()
        self.v1_magnitude = ctk.CTkEntry(v1_frame, width=100, font=self.fonts['normal'])
        self.v1_magnitude.pack(pady=5)
        self.v1_magnitude.insert(0, "5")
        
        ctk.CTkLabel(v1_frame, text="Ángulo (grados):", font=self.fonts['normal']).pack()
        self.v1_angle = ctk.CTkEntry(v1_frame, width=100, font=self.fonts['normal'])
        self.v1_angle.pack(pady=5)
        self.v1_angle.insert(0, "30")
        
        # Vector 2
        v2_frame = ctk.CTkFrame(input_frame, fg_color=self.colors['bg_primary'],
                               corner_radius=10)
        v2_frame.grid(row=0, column=1, padx=10, pady=10, sticky="nsew")
        
        ctk.CTkLabel(v2_frame, text="Vector 2", font=self.fonts['subtitle'],
                    text_color=self.colors['accent_orange']).pack(pady=10)
        
        ctk.CTkLabel(v2_frame, text="Magnitud:", font=self.fonts['normal']).pack()
        self.v2_magnitude = ctk.CTkEntry(v2_frame, width=100, font=self.fonts['normal'])
        self.v2_magnitude.pack(pady=5)
        self.v2_magnitude.insert(0, "3")
        
        ctk.CTkLabel(v2_frame, text="Ángulo (grados):", font=self.fonts['normal']).pack()
        self.v2_angle = ctk.CTkEntry(v2_frame, width=100, font=self.fonts['normal'])
        self.v2_angle.pack(pady=5)
        self.v2_angle.insert(0, "60")
        
        # Operations
        ops_frame = ctk.CTkFrame(self.vector_frame, fg_color="transparent")
        ops_frame.pack(pady=10, padx=20, fill="x")
        
        operations = [
            ("SUMAR", self.add_vectors, self.colors['accent_green']),
            ("PRODUCTO PUNTO", self.dot_product, self.colors['accent_blue']),
            ("PRODUCTO CRUZ", self.cross_product, self.colors['accent_purple'])
        ]
        
        for i, (text, command, color) in enumerate(operations):
            btn = self.create_gaming_button(ops_frame, text, command, color)
            btn.grid(row=0, column=i, padx=10, pady=10)
            
        # Results frame
        self.vector_results_frame = ctk.CTkFrame(self.vector_frame,
                                                fg_color=self.colors['bg_primary'],
                                                corner_radius=15)
        self.vector_results_frame.pack(pady=20, padx=20, fill="both", expand=True)
        
    def create_help_section(self):
        """Create help section"""
        self.help_frame = ctk.CTkFrame(self.main_frame, corner_radius=20,
                                      fg_color=self.colors['bg_secondary'])
        
        # Title
        title = ctk.CTkLabel(
            self.help_frame,
            text="AYUDA Y DOCUMENTACIÓN",
            font=self.fonts['subtitle'],
            text_color=self.colors['accent_purple']
        )
        title.pack(pady=(20, 10))
        
        # Help content
        help_text = """
        Bienvenido a BALATRO MATRIX CALCULATOR
        
        OPERACIONES DISPONIBLES:
        
        1. MATRICES:
           - Suma de matrices (mismas dimensiones)
           - Multiplicación de matrices (A cols = B rows)
           - Validación automática de tamaños
        
        2. SISTEMAS DE ECUACIONES:
           - Método de Cramer
           - Método de Matriz Inversa
           - Validación de sistemas cuadrados
        
        3. VECTORES:
           - Suma de vectores
           - Producto punto y cruz
           - Cálculo de ángulos entre vectores
        
        CONTROLES:
           - Usa el menú lateral para navegar
           - Ingresa valores numéricos en los campos
           - Presiona los botones de operación
           - Los resultados aparecen en los paneles inferiores
        
        CONSEJOS:
           - Asegúrate de ingresar números válidos
           - Verifica las dimensiones de matrices
           - Los ángulos deben estar en grados
        """
        
        help_label = ctk.CTkLabel(
            self.help_frame,
            text=help_text,
            font=self.fonts['normal'],
            text_color=self.colors['text_secondary'],
            justify="left",
            wraplength=800
        )
        help_label.pack(pady=20, padx=40, fill="both", expand=True)
        
    def switch_section(self, section):
        """Switch between different sections"""
        # Hide all sections
        for frame in [self.matrix_frame, self.system_frame, 
                     self.vector_frame, self.help_frame]:
            frame.pack_forget()
            
        # Show selected section
        self.current_section = section
        if section == "matrices":
            self.matrix_frame.pack(fill="both", expand=True)
        elif section == "systems":
            self.system_frame.pack(fill="both", expand=True)
        elif section == "vectors":
            self.vector_frame.pack(fill="both", expand=True)
        elif section == "help":
            self.help_frame.pack(fill="both", expand=True)
            
    def lighten_color(self, color, percent):
        """Lighten a hex color by percentage"""
        # Convert hex to RGB
        color = color.lstrip('#')
        r, g, b = tuple(int(color[i:i+2], 16) for i in (0, 2, 4))
        
        # Lighten each component
        r = min(255, int(r + (255 - r) * percent / 100))
        g = min(255, int(g + (255 - g) * percent / 100))
        b = min(255, int(b + (255 - b) * percent / 100))
        
        # Convert back to hex
        return f"#{r:02x}{g:02x}{b:02x}"
        
    def validate_integer(self, value, field_name):
        """Validate that a value is an integer"""
        try:
            int_val = int(value)
            if int_val != float(value):
                raise ValueError("Not an integer")
            return int_val
        except ValueError:
            self.show_error(f"El {field_name} debe ser un número entero")
            return None
            
    def validate_float(self, value, field_name):
        """Validate that a value is a number"""
        try:
            return float(value)
        except ValueError:
            self.show_error(f"El {field_name} debe ser un número válido")
            return None
            
    def show_error(self, message):
        """Show error message"""
        messagebox.showerror("Error", message)
        
    def show_success(self, message):
        """Show success message"""
        messagebox.showinfo("Éxito", message)
    
    # Matrix operation methods
    def create_matrix_inputs(self):
        """Create matrix input fields"""
        self.matrix_ops.create_matrix_inputs()
        
    def add_matrices(self):
        """Add matrices"""
        self.matrix_ops.add_matrices()
        
    def multiply_matrices(self):
        """Multiply matrices"""
        self.matrix_ops.multiply_matrices()
        
    def clear_matrices(self):
        """Clear matrix inputs"""
        self.matrix_ops.clear_matrices()
        
    # System operation methods
    def create_system_inputs(self):
        """Create system input fields"""
        self.system_ops.create_system_inputs()
        
    def solve_cramer(self):
        """Solve system using Cramer's rule"""
        self.system_ops.solve_cramer()
        
    def solve_inverse(self):
        """Solve system using matrix inverse"""
        self.system_ops.solve_inverse()
        
    # Vector operation methods
    def add_vectors(self):
        """Add vectors"""
        self.vector_ops.add_vectors()
        
    def dot_product(self):
        """Calculate dot product"""
        self.vector_ops.dot_product()
        
    def cross_product(self):
        """Calculate cross product"""
        self.vector_ops.cross_product()

if __name__ == "__main__":
    app = MatrixCalculator()
    app.mainloop()