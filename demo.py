#!/usr/bin/env python3
"""
Demo script for BALATRO Matrix Calculator
Shows example calculations and usage
"""

import numpy as np
import math

def demo_matrix_operations():
    """Demonstrate matrix operations"""
    print("🧮 DEMO: Operaciones con Matrices")
    print("=" * 40)
    
    # Matrix addition
    A = np.array([[1, 2], [3, 4]])
    B = np.array([[5, 6], [7, 8]])
    
    print("Matriz A:")
    print(A)
    print("\nMatriz B:")
    print(B)
    
    # Addition
    C = A + B
    print("\nA + B =")
    print(C)
    
    # Multiplication
    D = np.dot(A, B)
    print("\nA × B =")
    print(D)
    
    print("\n" + "=" * 40 + "\n")

def demo_vector_operations():
    """Demonstrate vector operations"""
    print("📐 DEMO: Operaciones con Vectores")
    print("=" * 40)
    
    # Vector 1: magnitude 5, angle 30°
    mag1, ang1 = 5, 30
    x1 = mag1 * math.cos(math.radians(ang1))
    y1 = mag1 * math.sin(math.radians(ang1))
    
    # Vector 2: magnitude 3, angle 60°
    mag2, ang2 = 3, 60
    x2 = mag2 * math.cos(math.radians(ang2))
    y2 = mag2 * math.sin(math.radians(ang2))
    
    print(f"Vector 1: magnitud={mag1}, ángulo={ang1}°")
    print(f"Componentes: ({x1:.2f}, {y1:.2f})")
    
    print(f"\nVector 2: magnitud={mag2}, ángulo={ang2}°")
    print(f"Componentes: ({x2:.2f}, {y2:.2f})")
    
    # Vector addition
    x_sum = x1 + x2
    y_sum = y1 + y2
    mag_sum = math.sqrt(x_sum**2 + y_sum**2)
    ang_sum = math.degrees(math.atan2(y_sum, x_sum))
    
    print(f"\nSuma de vectores:")
    print(f"Resultado: ({x_sum:.2f}, {y_sum:.2f})")
    print(f"Magnitud: {mag_sum:.2f}")
    print(f"Ángulo: {ang_sum:.2f}°")
    
    # Dot product
    dot_product = x1 * x2 + y1 * y2
    cos_angle = dot_product / (mag1 * mag2)
    angle_between = math.degrees(math.acos(max(-1, min(1, cos_angle))))
    
    print(f"\nProducto punto: {dot_product:.2f}")
    print(f"Ángulo entre vectores: {angle_between:.2f}°")
    
    print("\n" + "=" * 40 + "\n")

def demo_system_equations():
    """Demonstrate system of equations"""
    print("🔢 DEMO: Sistema de Ecuaciones")
    print("=" * 40)
    
    # System: 2x + y = 5, x - y = 1
    A = np.array([[2, 1], [1, -1]])
    b = np.array([5, 1])
    
    print("Sistema de ecuaciones:")
    print("2x + y = 5")
    print("x - y = 1")
    
    print(f"\nMatriz A = \n{A}")
    print(f"Vector b = {b}")
    
    # Solve using numpy
    solution = np.linalg.solve(A, b)
    
    print(f"\nSolución:")
    print(f"x = {solution[0]:.2f}")
    print(f"y = {solution[1]:.2f}")
    
    # Verification
    verification = np.dot(A, solution)
    print(f"\nVerificación:")
    print(f"A × solución = {verification}")
    print(f"Debería ser igual a b = {b}")
    
    # Cramer's rule
    det_A = np.linalg.det(A)
    
    # Replace first column with b
    A1 = A.copy()
    A1[:, 0] = b
    det_A1 = np.linalg.det(A1)
    
    # Replace second column with b
    A2 = A.copy()
    A2[:, 1] = b
    det_A2 = np.linalg.det(A2)
    
    x_cramer = det_A1 / det_A
    y_cramer = det_A2 / det_A
    
    print(f"\nMétodo de Cramer:")
    print(f"Determinante de A: {det_A:.2f}")
    print(f"x = {x_cramer:.2f}")
    print(f"y = {y_cramer:.2f}")
    
    print("\n" + "=" * 40 + "\n")

def main():
    """Run all demos"""
    print("🎮 BALATRO Matrix Calculator - Demos")
    print("=" * 50)
    print("Este script demuestra las capacidades de la calculadora.\n")
    
    demo_matrix_operations()
    demo_vector_operations()
    demo_system_equations()
    
    print("🎉 ¡Demos completadas!")
    print("Para usar la aplicación gráfica, ejecuta:")
    print("python frontend/main.py")

if __name__ == "__main__":
    main()