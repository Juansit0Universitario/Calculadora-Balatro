import numpy as np
import customtkinter as ctk
from typing import List, Optional
import math

class MatrixOperations:
    """Matrix operations implementation"""
    
    def __init__(self, app):
        self.app = app
        self.matrix_a_entries = []
        self.matrix_b_entries = []
        
    def create_matrix_inputs(self):
        """Create matrix input grids"""
        # Clear existing inputs
        for widget in self.app.matrix_input_frame.winfo_children():
            widget.destroy()
            
        # Get matrix sizes
        rows_a = self.app.validate_integer(self.app.matrix_a_rows.get(), "filas de matriz A")
        cols_a = self.app.validate_integer(self.app.matrix_a_cols.get(), "columnas de matriz A")
        rows_b = self.app.validate_integer(self.app.matrix_b_rows.get(), "filas de matriz B")
        cols_b = self.app.validate_integer(self.app.matrix_b_cols.get(), "columnas de matriz B")
        
        if not all([rows_a, cols_a, rows_b, cols_b]):
            return
            
        if rows_a <= 0 or cols_a <= 0 or rows_b <= 0 or cols_b <= 0:
            self.app.show_error("Las dimensiones deben ser positivas")
            return
            
        # Create frames for matrices
        matrix_frame = ctk.CTkFrame(self.app.matrix_input_frame, fg_color="transparent")
        matrix_frame.pack(fill="both", expand=True)
        
        # Matrix A
        a_frame = ctk.CTkFrame(matrix_frame, fg_color=self.app.colors['bg_primary'],
                                corner_radius=10)
        a_frame.grid(row=0, column=0, padx=20, pady=10, sticky="nsew")
        
        ctk.CTkLabel(a_frame, text="Matriz A", font=self.app.fonts['subtitle'],
                    text_color=self.app.colors['accent_blue']).pack(pady=10)
        
        self.matrix_a_entries = self.create_matrix_grid(a_frame, rows_a, cols_a, "A")
        
        # Matrix B
        b_frame = ctk.CTkFrame(matrix_frame, fg_color=self.app.colors['bg_primary'],
                                corner_radius=10)
        b_frame.grid(row=0, column=1, padx=20, pady=10, sticky="nsew")
        
        ctk.CTkLabel(b_frame, text="Matriz B", font=self.app.fonts['subtitle'],
                    text_color=self.app.colors['accent_orange']).pack(pady=10)
        
        self.matrix_b_entries = self.create_matrix_grid(b_frame, rows_b, cols_b, "B")
        
        # Configure grid weights
        matrix_frame.grid_columnconfigure(0, weight=1)
        matrix_frame.grid_columnconfigure(1, weight=1)
        
    def create_matrix_grid(self, parent, rows, cols, matrix_name):
        """Create a matrix input grid"""
        entries = []
        grid_frame = ctk.CTkFrame(parent, fg_color="transparent")
        grid_frame.pack(pady=10, padx=10)
        
        for i in range(rows):
            row_entries = []
            for j in range(cols):
                entry = ctk.CTkEntry(
                    grid_frame,
                    width=60,
                    height=40,
                    font=self.app.fonts['normal'],
                    justify="center",
                    corner_radius=8,
                    border_width=2,
                    border_color=self.app.colors['border']
                )
                entry.grid(row=i, column=j, padx=3, pady=3)
                entry.insert(0, "0")
                row_entries.append(entry)
            entries.append(row_entries)
            
        return entries
        
    def get_matrix_from_entries(self, entries):
        """Convert entry widgets to numpy matrix"""
        try:
            matrix = []
            for row in entries:
                matrix_row = []
                for entry in row:
                    value = float(entry.get())
                    matrix_row.append(value)
                matrix.append(matrix_row)
            return np.array(matrix)
        except ValueError:
            self.app.show_error("Todos los elementos deben ser números válidos")
            return None
            
    def add_matrices(self):
        """Add two matrices"""
        if not self.matrix_a_entries or not self.matrix_b_entries:
            self.app.show_error("Primero crea las matrices")
            return
            
        A = self.get_matrix_from_entries(self.matrix_a_entries)
        B = self.get_matrix_from_entries(self.matrix_b_entries)
        
        if A is None or B is None:
            return
            
        # Check dimensions
        if A.shape != B.shape:
            self.app.show_error("Las matrices no se pueden sumar - dimensiones diferentes")
            return
            
        result = A + B
        self.display_matrix_result(result, "Suma de matrices")
        
    def multiply_matrices(self):
        """Multiply two matrices"""
        if not self.matrix_a_entries or not self.matrix_b_entries:
            self.app.show_error("Primero crea las matrices")
            return
            
        A = self.get_matrix_from_entries(self.matrix_a_entries)
        B = self.get_matrix_from_entries(self.matrix_b_entries)
        
        if A is None or B is None:
            return
            
        # Check dimensions
        if A.shape[1] != B.shape[0]:
            self.app.show_error("Las matrices no se pueden multiplicar - dimensiones incompatibles")
            return
            
        result = np.dot(A, B)
        self.display_matrix_result(result, "Multiplicación de matrices")
        
    def display_matrix_result(self, matrix, title):
        """Display matrix result with animation"""
        # Clear previous results
        for widget in self.app.matrix_results_frame.winfo_children():
            widget.destroy()
            
        # Title
        title_label = ctk.CTkLabel(
            self.app.matrix_results_frame,
            text=title,
            font=self.app.fonts['subtitle'],
            text_color=self.app.colors['accent_green']
        )
        title_label.pack(pady=(20, 10))
        
        # Result frame
        result_frame = ctk.CTkFrame(self.app.matrix_results_frame,
                                     fg_color=self.app.colors['bg_primary'],
                                     corner_radius=10)
        result_frame.pack(pady=10, padx=20)
        
        # Display matrix with animation
        rows, cols = matrix.shape
        for i in range(rows):
            for j in range(cols):
                # Color coding
                value = matrix[i, j]
                if value > 0:
                    color = "#33cc99"  # Green for positive
                elif value < 0:
                    color = "#ff3333"  # Red for negative
                else:
                    color = "#b0b8c8"  # Gray for zero
                    
                label = ctk.CTkLabel(
                    result_frame,
                    text=f"{value:.2f}",
                    font=self.app.fonts['normal'],
                    text_color=color,
                    width=80,
                    height=40,
                    corner_radius=8,
                    fg_color=self.app.colors['bg_secondary']
                )
                label.grid(row=i, column=j, padx=3, pady=3)
                
                # Animate appearance
                self.animate_widget(label, delay=(i * cols + j) * 100)
                
        # Matrix info
        info_text = f"Dimensiones: {rows} × {cols}"
        info_label = ctk.CTkLabel(
            self.app.matrix_results_frame,
            text=info_text,
            font=self.app.fonts['small'],
            text_color=self.app.colors['text_secondary']
        )
        info_label.pack(pady=10)
        
    def clear_matrices(self):
        """Clear all matrix inputs and results"""
        for widget in self.app.matrix_input_frame.winfo_children():
            widget.destroy()
        for widget in self.app.matrix_results_frame.winfo_children():
            widget.destroy()
        self.matrix_a_entries = []
        self.matrix_b_entries = []
        
    def animate_widget(self, widget, delay=0):
        """Animate widget appearance"""
        widget.configure(text_color="transparent")
        
        def animate():
            current_color = widget.cget("text_color")
            if current_color == "transparent":
                widget.configure(text_color=widget.cget("text_color"))
                
        self.app.after(delay, animate)

class SystemOperations:
    """Linear systems operations implementation"""
    
    def __init__(self, app):
        self.app = app
        self.system_entries = []
        self.vector_entries = []
        
    def create_system_inputs(self):
        """Create system input fields"""
        # Clear existing inputs
        for widget in self.app.system_input_frame.winfo_children():
            widget.destroy()
            
        # Get system size
        size = self.app.validate_integer(self.app.system_size.get(), "tamaño del sistema")
        if not size or size <= 0:
            return
            
        # Check if system is square
        if size != int(size):
            self.app.show_error("Introduzca un sistema de ecuaciones cuadrado")
            return
            
        size = int(size)
        
        # Create input frame
        input_frame = ctk.CTkFrame(self.app.system_input_frame, fg_color="transparent")
        input_frame.pack(fill="both", expand=True)
        
        # Matrix A (coefficients)
        a_frame = ctk.CTkFrame(input_frame, fg_color=self.app.colors['bg_primary'],
                               corner_radius=10)
        a_frame.grid(row=0, column=0, padx=20, pady=10, sticky="nsew")
        
        ctk.CTkLabel(a_frame, text="Matriz A (Coeficientes)",
                    font=self.app.fonts['subtitle'],
                    text_color=self.app.colors['accent_blue']).pack(pady=10)
        
        self.system_entries = self.create_matrix_grid(a_frame, size, size)
        
        # Vector b (constants)
        b_frame = ctk.CTkFrame(input_frame, fg_color=self.app.colors['bg_primary'],
                              corner_radius=10)
        b_frame.grid(row=0, column=1, padx=20, pady=10, sticky="nsew")
        
        ctk.CTkLabel(b_frame, text="Vector b (Constantes)",
                    font=self.app.fonts['subtitle'],
                    text_color=self.app.colors['accent_orange']).pack(pady=10)
        
        self.vector_entries = self.create_vector_grid(b_frame, size)
        
        # Configure grid
        input_frame.grid_columnconfigure(0, weight=2)
        input_frame.grid_columnconfigure(1, weight=1)
        
    def create_matrix_grid(self, parent, rows, cols):
        """Create matrix input grid"""
        entries = []
        grid_frame = ctk.CTkFrame(parent, fg_color="transparent")
        grid_frame.pack(pady=10, padx=10)
        
        for i in range(rows):
            row_entries = []
            for j in range(cols):
                entry = ctk.CTkEntry(
                    grid_frame,
                    width=60,
                    height=40,
                    font=self.app.fonts['normal'],
                    justify="center",
                    corner_radius=8,
                    border_width=2,
                    border_color=self.app.colors['border']
                )
                entry.grid(row=i, column=j, padx=3, pady=3)
                entry.insert(0, "1" if i == j else "0")  # Identity matrix default
                row_entries.append(entry)
            entries.append(row_entries)
            
        return entries
        
    def create_vector_grid(self, parent, size):
        """Create vector input grid"""
        entries = []
        grid_frame = ctk.CTkFrame(parent, fg_color="transparent")
        grid_frame.pack(pady=10, padx=10)
        
        for i in range(size):
            entry = ctk.CTkEntry(
                grid_frame,
                width=80,
                height=40,
                font=self.app.fonts['normal'],
                justify="center",
                corner_radius=8,
                border_width=2,
                border_color=self.app.colors['border']
            )
            entry.grid(row=i, column=0, padx=3, pady=3)
            entry.insert(0, "0")
            entries.append(entry)
            
        return entries
        
    def get_system_from_entries(self):
        """Get system from entry widgets"""
        try:
            # Get matrix A
            A = []
            for row in self.system_entries:
                matrix_row = []
                for entry in row:
                    value = float(entry.get())
                    matrix_row.append(value)
                A.append(matrix_row)
            A = np.array(A)
            
            # Get vector b
            b = []
            for entry in self.vector_entries:
                value = float(entry.get())
                b.append(value)
            b = np.array(b)
            
            return A, b
        except ValueError:
            self.app.show_error("Todos los elementos deben ser números válidos")
            return None, None
            
    def solve_cramer(self):
        """Solve system using Cramer's rule"""
        if not self.system_entries or not self.vector_entries:
            self.app.show_error("Primero crea el sistema")
            return
            
        A, b = self.get_system_from_entries()
        if A is None or b is None:
            return
            
        # Calculate determinant of A
        det_A = np.linalg.det(A)
        
        if abs(det_A) < 1e-10:
            self.app.show_error("El sistema de ecuaciones no tiene solución |A| = 0")
            return
            
        # Solve using Cramer's rule
        n = len(b)
        solutions = []
        
        for i in range(n):
            A_i = A.copy()
            A_i[:, i] = b
            det_A_i = np.linalg.det(A_i)
            solutions.append(det_A_i / det_A)
            
        self.display_system_result(solutions, "Método de Cramer", A, b, det_A)
        
    def solve_inverse(self):
        """Solve system using matrix inverse"""
        if not self.system_entries or not self.vector_entries:
            self.app.show_error("Primero crea el sistema")
            return
            
        A, b = self.get_system_from_entries()
        if A is None or b is None:
            return
            
        # Calculate determinant of A
        det_A = np.linalg.det(A)
        
        if abs(det_A) < 1e-10:
            self.app.show_error("El sistema de ecuaciones no tiene solución |A| = 0 y la matriz A no tiene inversa")
            return
            
        # Calculate inverse and solution
        A_inv = np.linalg.inv(A)
        solutions = np.dot(A_inv, b)
        
        self.display_inverse_result(solutions, "Método de Matriz Inversa", A, b, det_A, A_inv)
        
    def display_system_result(self, solutions, method, A, b, det_A):
        """Display system solution result"""
        # Clear previous results
        for widget in self.app.system_results_frame.winfo_children():
            widget.destroy()
            
        # Title
        title_label = ctk.CTkLabel(
            self.app.system_results_frame,
            text=f"Resultado - {method}",
            font=self.app.fonts['subtitle'],
            text_color=self.app.colors['accent_green']
        )
        title_label.pack(pady=(20, 10))
        
        # Results frame
        results_frame = ctk.CTkFrame(self.app.system_results_frame,
                                     fg_color=self.app.colors['bg_primary'],
                                     corner_radius=10)
        results_frame.pack(pady=10, padx=20, fill="both", expand=True)
        
        # Determinant info
        det_label = ctk.CTkLabel(
            results_frame,
            text=f"Determinante de A: {det_A:.4f}",
            font=self.app.fonts['normal'],
            text_color=self.app.colors['accent_blue']
        )
        det_label.pack(pady=10)
        
        # Solutions
        solutions_text = "Soluciones:\n"
        for i, sol in enumerate(solutions):
            solutions_text += f"x{i+1} = {sol:.4f}\n"
            
        solutions_label = ctk.CTkLabel(
            results_frame,
            text=solutions_text,
            font=self.app.fonts['normal'],
            text_color=self.app.colors['text_primary'],
            justify="left"
        )
        solutions_label.pack(pady=10)
        
        # Verification
        verification = np.dot(A, solutions)
        error = np.linalg.norm(verification - b)
        
        verify_label = ctk.CTkLabel(
            results_frame,
            text=f"Error de verificación: {error:.2e}",
            font=self.app.fonts['small'],
            text_color=self.app.colors['text_secondary']
        )
        verify_label.pack(pady=10)
        
    def display_inverse_result(self, solutions, method, A, b, det_A, A_inv):
        """Display inverse method result"""
        # Clear previous results
        for widget in self.app.system_results_frame.winfo_children():
            widget.destroy()
            
        # Title
        title_label = ctk.CTkLabel(
            self.app.system_results_frame,
            text=f"Resultado - {method}",
            font=self.app.fonts['subtitle'],
            text_color=self.app.colors['accent_green']
        )
        title_label.pack(pady=(20, 10))
        
        # Results frame
        results_frame = ctk.CTkFrame(self.app.system_results_frame,
                                     fg_color=self.app.colors['bg_primary'],
                                     corner_radius=10)
        results_frame.pack(pady=10, padx=20, fill="both", expand=True)
        
        # Determinant info
        det_label = ctk.CTkLabel(
            results_frame,
            text=f"Determinante de A: {det_A:.4f}",
            font=self.app.fonts['normal'],
            text_color=self.app.colors['accent_blue']
        )
        det_label.pack(pady=10)
        
        # Matrix inverse (simplified display)
        inv_text = "Matriz inversa A⁻¹ (primeros elementos):\n"
        rows, cols = A_inv.shape
        for i in range(min(3, rows)):
            for j in range(min(3, cols)):
                inv_text += f"{A_inv[i, j]:.4f} "
            if rows > 3 or cols > 3:
                inv_text += "..."
            inv_text += "\n"
            
        inv_label = ctk.CTkLabel(
            results_frame,
            text=inv_text,
            font=self.app.fonts['small'],
            text_color=self.app.colors['text_secondary'],
            justify="left"
        )
        inv_label.pack(pady=10)
        
        # Solutions
        solutions_text = "Soluciones:\n"
        for i, sol in enumerate(solutions):
            solutions_text += f"x{i+1} = {sol:.4f}\n"
            
        solutions_label = ctk.CTkLabel(
            results_frame,
            text=solutions_text,
            font=self.app.fonts['normal'],
            text_color=self.app.colors['text_primary'],
            justify="left"
        )
        solutions_label.pack(pady=10)

class VectorOperations:
    """Vector operations implementation"""
    
    def __init__(self, app):
        self.app = app
        
    def get_vector_components(self, magnitude, angle_degrees):
        """Convert polar to rectangular coordinates"""
        angle_radians = math.radians(angle_degrees)
        x = magnitude * math.cos(angle_radians)
        y = magnitude * math.sin(angle_radians)
        return x, y
        
    def add_vectors(self):
        """Add two vectors"""
        try:
            # Get vector parameters
            mag1 = float(self.app.v1_magnitude.get())
            ang1 = float(self.app.v1_angle.get())
            mag2 = float(self.app.v2_magnitude.get())
            ang2 = float(self.app.v2_angle.get())
            
            # Convert to components
            x1, y1 = self.get_vector_components(mag1, ang1)
            x2, y2 = self.get_vector_components(mag2, ang2)
            
            # Add components
            x_result = x1 + x2
            y_result = y1 + y2
            
            # Convert back to polar
            mag_result = math.sqrt(x_result**2 + y_result**2)
            ang_result = math.degrees(math.atan2(y_result, x_result))
            
            self.display_vector_result(
                (x1, y1), (x2, y2), (x_result, y_result),
                mag_result, ang_result, "Suma de vectores"
            )
            
        except ValueError:
            self.app.show_error("Ingresa valores numéricos válidos")
            
    def dot_product(self):
        """Calculate dot product of two vectors"""
        try:
            # Get vector parameters
            mag1 = float(self.app.v1_magnitude.get())
            ang1 = float(self.app.v1_angle.get())
            mag2 = float(self.app.v2_magnitude.get())
            ang2 = float(self.app.v2_angle.get())
            
            # Convert to components
            x1, y1 = self.get_vector_components(mag1, ang1)
            x2, y2 = self.get_vector_components(mag2, ang2)
            
            # Calculate dot product
            dot_product = x1 * x2 + y1 * y2
            
            # Calculate angle between vectors
            cos_angle = dot_product / (mag1 * mag2)
            angle_between = math.degrees(math.acos(max(-1, min(1, cos_angle))))
            
            self.display_dot_product_result(
                (x1, y1), (x2, y2), dot_product, angle_between
            )
            
        except ValueError:
            self.app.show_error("Ingresa valores numéricos válidos")
            
    def cross_product(self):
        """Calculate cross product of two vectors (2D -> 3D)"""
        try:
            # Get vector parameters
            mag1 = float(self.app.v1_magnitude.get())
            ang1 = float(self.app.v1_angle.get())
            mag2 = float(self.app.v2_magnitude.get())
            ang2 = float(self.app.v2_angle.get())
            
            # Convert to 3D components (z = 0)
            x1, y1 = self.get_vector_components(mag1, ang1)
            x2, y2 = self.get_vector_components(mag2, ang2)
            
            # Cross product in 3D
            cross_z = x1 * y2 - y1 * x2
            
            # Magnitude of cross product
            cross_mag = abs(cross_z)
            
            # Direction (right-hand rule)
            direction = "+Z" if cross_z > 0 else "-Z" if cross_z < 0 else "en el plano"
            
            self.display_cross_product_result(
                (x1, y1), (x2, y2), cross_z, cross_mag, direction
            )
            
        except ValueError:
            self.app.show_error("Ingresa valores numéricos válidos")
            
    def display_vector_result(self, v1, v2, result, mag_result, ang_result, title):
        """Display vector operation result"""
        # Clear previous results
        for widget in self.app.vector_results_frame.winfo_children():
            widget.destroy()
            
        # Title
        title_label = ctk.CTkLabel(
            self.app.vector_results_frame,
            text=title,
            font=self.app.fonts['subtitle'],
            text_color=self.app.colors['accent_green']
        )
        title_label.pack(pady=(20, 10))
        
        # Results frame
        results_frame = ctk.CTkFrame(self.app.vector_results_frame,
                                     fg_color=self.app.colors['bg_primary'],
                                     corner_radius=10)
        results_frame.pack(pady=10, padx=20, fill="both", expand=True)
        
        # Input vectors
        input_text = f"Vector 1: ({v1[0]:.2f}, {v1[1]:.2f})\n"
        input_text += f"Vector 2: ({v2[0]:.2f}, {v2[1]:.2f})\n"
        
        input_label = ctk.CTkLabel(
            results_frame,
            text=input_text,
            font=self.app.fonts['normal'],
            text_color=self.app.colors['text_secondary'],
            justify="left"
        )
        input_label.pack(pady=10)
        
        # Result
        result_text = f"Resultado: ({result[0]:.2f}, {result[1]:.2f})\n"
        result_text += f"Magnitud: {mag_result:.2f}\n"
        result_text += f"Ángulo: {ang_result:.2f}°"
        
        result_label = ctk.CTkLabel(
            results_frame,
            text=result_text,
            font=self.app.fonts['normal'],
            text_color=self.app.colors['text_primary'],
            justify="left"
        )
        result_label.pack(pady=10)
        
    def display_dot_product_result(self, v1, v2, dot_product, angle_between):
        """Display dot product result"""
        # Clear previous results
        for widget in self.app.vector_results_frame.winfo_children():
            widget.destroy()
            
        # Title
        title_label = ctk.CTkLabel(
            self.app.vector_results_frame,
            text="Producto Punto",
            font=self.app.fonts['subtitle'],
            text_color=self.app.colors['accent_blue']
        )
        title_label.pack(pady=(20, 10))
        
        # Results frame
        results_frame = ctk.CTkFrame(self.app.vector_results_frame,
                                     fg_color=self.app.colors['bg_primary'],
                                     corner_radius=10)
        results_frame.pack(pady=10, padx=20, fill="both", expand=True)
        
        # Input vectors
        input_text = f"Vector 1: ({v1[0]:.2f}, {v1[1]:.2f})\n"
        input_text += f"Vector 2: ({v2[0]:.2f}, {v2[1]:.2f})\n"
        
        input_label = ctk.CTkLabel(
            results_frame,
            text=input_text,
            font=self.app.fonts['normal'],
            text_color=self.app.colors['text_secondary'],
            justify="left"
        )
        input_label.pack(pady=10)
        
        # Results
        result_text = f"Producto punto: {dot_product:.4f}\n"
        result_text += f"Ángulo entre vectores: {angle_between:.2f}°"
        
        result_label = ctk.CTkLabel(
            results_frame,
            text=result_text,
            font=self.app.fonts['normal'],
            text_color=self.app.colors['text_primary'],
            justify="left"
        )
        result_label.pack(pady=10)
        
    def display_cross_product_result(self, v1, v2, cross_z, cross_mag, direction):
        """Display cross product result"""
        # Clear previous results
        for widget in self.app.vector_results_frame.winfo_children():
            widget.destroy()
            
        # Title
        title_label = ctk.CTkLabel(
            self.app.vector_results_frame,
            text="Producto Cruz",
            font=self.app.fonts['subtitle'],
            text_color=self.app.colors['accent_purple']
        )
        title_label.pack(pady=(20, 10))
        
        # Results frame
        results_frame = ctk.CTkFrame(self.app.vector_results_frame,
                                     fg_color=self.app.colors['bg_primary'],
                                     corner_radius=10)
        results_frame.pack(pady=10, padx=20, fill="both", expand=True)
        
        # Input vectors
        input_text = f"Vector 1: ({v1[0]:.2f}, {v1[1]:.2f}, 0.00)\n"
        input_text += f"Vector 2: ({v2[0]:.2f}, {v2[1]:.2f}, 0.00)\n"
        
        input_label = ctk.CTkLabel(
            results_frame,
            text=input_text,
            font=self.app.fonts['normal'],
            text_color=self.app.colors['text_secondary'],
            justify="left"
        )
        input_label.pack(pady=10)
        
        # Results
        result_text = f"Producto cruz: (0.00, 0.00, {cross_z:.4f})\n"
        result_text += f"Magnitud: {cross_mag:.4f}\n"
        result_text += f"Dirección: {direction}"
        
        result_label = ctk.CTkLabel(
            results_frame,
            text=result_text,
            font=self.app.fonts['normal'],
            text_color=self.app.colors['text_primary'],
            justify="left"
        )
        result_label.pack(pady=10)