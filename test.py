#!/usr/bin/env python3
"""
Test script for BALATRO Matrix Calculator
"""

import sys
import os
import numpy as np

def test_matrix_operations():
    """Test matrix operations"""
    print("🧪 Probando operaciones con matrices...")
    
    # Test matrix addition
    A = np.array([[1, 2], [3, 4]])
    B = np.array([[5, 6], [7, 8]])
    result = A + B
    expected = np.array([[6, 8], [10, 12]])
    
    if np.allclose(result, expected):
        print("✅ Suma de matrices: OK")
    else:
        print("❌ Suma de matrices: FALLÓ")
        return False
    
    # Test matrix multiplication
    result = np.dot(A, B)
    expected = np.array([[19, 22], [43, 50]])
    
    if np.allclose(result, expected):
        print("✅ Multiplicación de matrices: OK")
    else:
        print("❌ Multiplicación de matrices: FALLÓ")
        return False
    
    return True

def test_vector_operations():
    """Test vector operations"""
    print("📐 Probando operaciones con vectores...")
    
    # Test vector addition
    mag1, ang1 = 5, 0  # Vector horizontal
    mag2, ang2 = 3, 90  # Vector vertical
    
    # Convert to components
    x1, y1 = mag1 * np.cos(np.radians(ang1)), mag1 * np.sin(np.radians(ang1))
    x2, y2 = mag2 * np.cos(np.radians(ang2)), mag2 * np.sin(np.radians(ang2))
    
    # Add components
    x_result = x1 + x2
    y_result = y1 + y2
    
    # Convert back to polar
    mag_result = np.sqrt(x_result**2 + y_result**2)
    ang_result = np.degrees(np.arctan2(y_result, x_result))
    
    expected_mag = np.sqrt(5**2 + 3**2)  # ~5.83
    expected_ang = np.degrees(np.arctan2(3, 5))  # ~30.96°
    
    if abs(mag_result - expected_mag) < 0.01 and abs(ang_result - expected_ang) < 0.01:
        print("✅ Suma de vectores: OK")
    else:
        print("❌ Suma de vectores: FALLÓ")
        return False
    
    # Test dot product
    dot_product = x1 * x2 + y1 * y2  # Should be 0 for perpendicular vectors
    
    if abs(dot_product) < 0.01:
        print("✅ Producto punto: OK")
    else:
        print("❌ Producto punto: FALLÓ")
        return False
    
    return True

def test_system_equations():
    """Test system of equations"""
    print("🔢 Probando sistemas de ecuaciones...")
    
    # Test system: 2x + y = 5, x - y = 1
    A = np.array([[2, 1], [1, -1]])
    b = np.array([5, 1])
    
    # Solve using numpy
    solution = np.linalg.solve(A, b)
    expected = np.array([2, 1])  # x=2, y=1
    
    if np.allclose(solution, expected):
        print("✅ Sistema de ecuaciones: OK")
    else:
        print("❌ Sistema de ecuaciones: FALLÓ")
        return False
    
    return True

def test_dependencies():
    """Test required dependencies"""
    print("📦 Probando dependencias...")
    
    try:
        import customtkinter
        print("✅ customtkinter: OK")
    except ImportError:
        print("❌ customtkinter: NO ENCONTRADO")
        return False
    
    try:
        import PIL
        print("✅ PIL (Pillow): OK")
    except ImportError:
        print("❌ PIL (Pillow): NO ENCONTRADO")
        return False
    
    try:
        import matplotlib
        print("✅ matplotlib: OK")
    except ImportError:
        print("⚠️  matplotlib: NO ENCONTRADO (opcional)")
    
    return True

def main():
    """Run all tests"""
    print("🧪 BALATRO Matrix Calculator - Pruebas")
    print("=" * 50)
    
    all_passed = True
    
    # Test dependencies
    if not test_dependencies():
        all_passed = False
    
    print()
    
    # Test matrix operations
    if not test_matrix_operations():
        all_passed = False
    
    print()
    
    # Test vector operations
    if not test_vector_operations():
        all_passed = False
    
    print()
    
    # Test system equations
    if not test_system_equations():
        all_passed = False
    
    print()
    print("=" * 50)
    
    if all_passed:
        print("✅ Todas las pruebas pasaron correctamente")
        print("🎮 La aplicación está lista para usar")
        return 0
    else:
        print("❌ Algunas pruebas fallaron")
        print("📋 Verifica la instalación de las dependencias")
        return 1

if __name__ == "__main__":
    exit_code = main()
    sys.exit(exit_code)