#!/usr/bin/env python3
"""
BALATRO Matrix Calculator - Startup Script
"""

import sys
import os
import subprocess
import platform

def check_python_version():
    """Check if Python version is compatible"""
    if sys.version_info < (3, 9):
        print("❌ Python 3.9 o superior es requerido")
        print(f"Versión actual: {sys.version}")
        return False
    return True

def install_requirements():
    """Install required packages"""
    print("📦 Instalando dependencias...")
    try:
        subprocess.check_call([sys.executable, '-m', 'pip', 'install', '-r', 'requirements.txt'])
        print("✅ Dependencias instaladas correctamente")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Error instalando dependencias: {e}")
        return False

def start_application():
    """Start the web application"""
    print("🚀 Iniciando Calculadora Visual (Web)...")
    try:
        base_dir = os.path.dirname(os.path.abspath(__file__))
        api_proc = subprocess.Popen([sys.executable, os.path.join(base_dir, 'api', 'index.py')])
        web_proc = subprocess.Popen([sys.executable, '-m', 'http.server', '3000'], cwd=base_dir)
        print("🌐 Abre http://localhost:3000/web/index.html")
        print("🔗 API en http://localhost:8080/")
        api_proc.poll()
        web_proc.poll()
        return True
    except Exception as e:
        print(f"❌ Error iniciando la aplicación web: {e}")
        return False

def main():
    """Main function"""
    print("🎮 Calculadora Visual - Setup")
    print("=" * 50)
    
    # Check Python version
    if not check_python_version():
        return 1
    
    # Check if requirements.txt exists
    if not os.path.exists('requirements.txt'):
        print("❌ No se encuentra requirements.txt")
        return 1
    
    # Ask user if they want to install requirements
    response = input("¿Deseas instalar/actualizar las dependencias? (s/n): ").lower().strip()
    if response in ['s', 'si', 'yes', 'y']:
        if not install_requirements():
            return 1
    
    # Start the application
    if start_application():
        print("✅ Aplicación cerrada correctamente")
        return 0
    else:
        return 1

if __name__ == "__main__":
    exit_code = main()
    sys.exit(exit_code)