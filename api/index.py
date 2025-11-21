from flask import Flask, request, jsonify
import numpy as np
import json
from typing import Dict, Any, List
import os

app = Flask(__name__)

# Enable CORS for all routes
@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
    return response

@app.route('/')
def index():
    """Main API endpoint"""
    return jsonify({
        'message': 'BALATRO Matrix Calculator API',
        'version': '1.0.0',
        'endpoints': [
            '/api/matrix/add',
            '/api/matrix/multiply',
            '/api/system/cramer',
            '/api/system/inverse',
            '/api/vector/add',
            '/api/vector/dot',
            '/api/vector/cross'
        ]
    })

@app.route('/api/matrix/add', methods=['POST'])
def matrix_add():
    """Add two matrices"""
    try:
        data = request.get_json()
        matrix_a = np.array(data['matrix_a'])
        matrix_b = np.array(data['matrix_b'])
        
        # Validate dimensions
        if matrix_a.shape != matrix_b.shape:
            return jsonify({'error': 'Las matrices deben tener las mismas dimensiones'}), 400
        
        result = matrix_a + matrix_b
        
        return jsonify({
            'result': result.tolist(),
            'dimensions': result.shape,
            'operation': 'addition'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/matrix/multiply', methods=['POST'])
def matrix_multiply():
    """Multiply two matrices"""
    try:
        data = request.get_json()
        matrix_a = np.array(data['matrix_a'])
        matrix_b = np.array(data['matrix_b'])
        
        # Validate dimensions
        if matrix_a.shape[1] != matrix_b.shape[0]:
            return jsonify({'error': 'Las dimensiones de las matrices son incompatibles para multiplicación'}), 400
        
        result = np.dot(matrix_a, matrix_b)
        
        return jsonify({
            'result': result.tolist(),
            'dimensions': result.shape,
            'operation': 'multiplication'
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/system/cramer', methods=['POST'])
def system_cramer():
    """Solve system using Cramer's rule"""
    try:
        data = request.get_json()
        matrix_a = np.array(data['matrix_a'])
        vector_b = np.array(data['vector_b'])
        
        # Validate dimensions
        if matrix_a.shape[0] != matrix_a.shape[1]:
            return jsonify({'error': 'La matriz debe ser cuadrada'}), 400
        
        if len(vector_b) != matrix_a.shape[0]:
            return jsonify({'error': 'Las dimensiones de la matriz y el vector son incompatibles'}), 400
        
        # Calculate determinant
        det_a = np.linalg.det(matrix_a)
        
        if abs(det_a) < 1e-10:
            return jsonify({'error': 'El sistema no tiene solución |A| = 0'}), 400
        
        # Solve using Cramer's rule
        n = len(vector_b)
        solutions = []
        
        for i in range(n):
            a_i = matrix_a.copy()
            a_i[:, i] = vector_b
            det_a_i = np.linalg.det(a_i)
            solutions.append(det_a_i / det_a)
        
        return jsonify({
            'solutions': solutions,
            'determinant': det_a,
            'method': 'cramer',
            'verification': np.linalg.norm(np.dot(matrix_a, solutions) - vector_b).item()
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/system/inverse', methods=['POST'])
def system_inverse():
    """Solve system using matrix inverse"""
    try:
        data = request.get_json()
        matrix_a = np.array(data['matrix_a'])
        vector_b = np.array(data['vector_b'])
        
        # Validate dimensions
        if matrix_a.shape[0] != matrix_a.shape[1]:
            return jsonify({'error': 'La matriz debe ser cuadrada'}), 400
        
        if len(vector_b) != matrix_a.shape[0]:
            return jsonify({'error': 'Las dimensiones de la matriz y el vector son incompatibles'}), 400
        
        # Calculate determinant
        det_a = np.linalg.det(matrix_a)
        
        if abs(det_a) < 1e-10:
            return jsonify({'error': 'La matriz no tiene inversa |A| = 0'}), 400
        
        # Solve using inverse
        a_inv = np.linalg.inv(matrix_a)
        solutions = np.dot(a_inv, vector_b)
        
        return jsonify({
            'solutions': solutions.tolist(),
            'determinant': det_a,
            'inverse_matrix': a_inv.tolist(),
            'method': 'inverse',
            'verification': np.linalg.norm(np.dot(matrix_a, solutions) - vector_b).item()
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/vector/add', methods=['POST'])
def vector_add():
    """Add two vectors"""
    try:
        data = request.get_json()
        mag1, ang1 = data['vector1']['magnitude'], data['vector1']['angle']
        mag2, ang2 = data['vector2']['magnitude'], data['vector2']['angle']
        
        # Convert to radians
        ang1_rad = np.radians(ang1)
        ang2_rad = np.radians(ang2)
        
        # Convert to components
        x1, y1 = mag1 * np.cos(ang1_rad), mag1 * np.sin(ang1_rad)
        x2, y2 = mag2 * np.cos(ang2_rad), mag2 * np.sin(ang2_rad)
        
        # Add components
        x_result = x1 + x2
        y_result = y1 + y2
        
        # Convert back to polar
        mag_result = np.sqrt(x_result**2 + y_result**2)
        ang_result = np.degrees(np.arctan2(y_result, x_result))
        
        return jsonify({
            'vector1_components': [x1, y1],
            'vector2_components': [x2, y2],
            'result_components': [x_result, y_result],
            'result_magnitude': mag_result,
            'result_angle': ang_result
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/vector/dot', methods=['POST'])
def vector_dot():
    """Calculate dot product of two vectors"""
    try:
        data = request.get_json()
        mag1, ang1 = data['vector1']['magnitude'], data['vector1']['angle']
        mag2, ang2 = data['vector2']['magnitude'], data['vector2']['angle']
        
        # Convert to radians
        ang1_rad = np.radians(ang1)
        ang2_rad = np.radians(ang2)
        
        # Convert to components
        x1, y1 = mag1 * np.cos(ang1_rad), mag1 * np.sin(ang1_rad)
        x2, y2 = mag2 * np.cos(ang2_rad), mag2 * np.sin(ang2_rad)
        
        # Calculate dot product
        dot_product = x1 * x2 + y1 * y2
        
        # Calculate angle between vectors
        cos_angle = dot_product / (mag1 * mag2)
        angle_between = np.degrees(np.arccos(np.clip(cos_angle, -1, 1)))
        
        return jsonify({
            'vector1_components': [x1, y1],
            'vector2_components': [x2, y2],
            'dot_product': dot_product,
            'angle_between': angle_between
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/vector/cross', methods=['POST'])
def vector_cross():
    """Calculate cross product of two vectors"""
    try:
        data = request.get_json()
        mag1, ang1 = data['vector1']['magnitude'], data['vector1']['angle']
        mag2, ang2 = data['vector2']['magnitude'], data['vector2']['angle']
        
        # Convert to radians
        ang1_rad = np.radians(ang1)
        ang2_rad = np.radians(ang2)
        
        # Convert to 3D components (z = 0)
        x1, y1 = mag1 * np.cos(ang1_rad), mag1 * np.sin(ang1_rad)
        x2, y2 = mag2 * np.cos(ang2_rad), mag2 * np.sin(ang2_rad)
        
        # Cross product in 3D
        cross_z = x1 * y2 - y1 * x2
        
        # Magnitude and direction
        cross_mag = abs(cross_z)
        direction = "+Z" if cross_z > 0 else "-Z" if cross_z < 0 else "in plane"
        
        return jsonify({
            'vector1_components': [x1, y1, 0],
            'vector2_components': [x2, y2, 0],
            'cross_product': [0, 0, cross_z],
            'magnitude': cross_mag,
            'direction': direction
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == "__main__":
    app.run(debug=True, port=8080)