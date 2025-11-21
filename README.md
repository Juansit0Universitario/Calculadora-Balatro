# 🎮 BALATRO MATRIX CALCULATOR

Una calculadora completa de matrices y vectores con interfaz gráfica moderna estilo gaming/retro usando Python y CustomTkinter. Inspirada en la estética visual del juego Balatro.

## ✨ Características Principales

### 🧮 Operaciones con Matrices
- **Suma de matrices** con validación de dimensiones
- **Multiplicación de matrices** con validación de compatibilidad
- **Visualización interactiva** con entrada de datos en grillas
- **Animaciones suaves** para mostrar resultados
- **Validación automática** de tipos de datos

### 🔢 Sistemas de Ecuaciones Lineales
- **Método de Cramer** con cálculo de determinantes
- **Método de Matriz Inversa** con validación de existencia
- **Visualización paso a paso** de los procedimientos
- **Validación de sistemas cuadrados**
- **Verificación de resultados** con cálculo de errores

### 📐 Operaciones con Vectores
- **Suma de vectores** (polar → rectangular → resultado)
- **Producto punto** con cálculo del ángulo entre vectores
- **Producto cruz** en 3D con dirección y magnitud
- **Conversión automática** entre coordenadas polares y rectangulares

### 🎨 Diseño Gaming/Retro
- **Paleta de colores** inspirada en Balatro:
  - Fondo principal: `#1a1f2e` (azul oscuro profundo)
  - Acentos: `#0099ff` (azul), `#ff9900` (naranja), `#ff3333` (rojo), `#33cc99` (verde)
- **Tipografía** estilo pixel/retro gaming (Consolas)
- **Animaciones fluidas** y efectos hover
- **Botones estilo gaming** con bordes neón y sombras
- **Diseño responsivo** y moderno

## 🚀 Instalación

### Requisitos Previos
- Python 3.9 o superior
- pip (gestor de paquetes de Python)

### Instalación Rápida

1. **Clonar el repositorio:**
```bash
git clone https://github.com/tu-usuario/balatro-matrix-calculator.git
cd balatro-matrix-calculator
```

2. **Crear entorno virtual (recomendado):**
```bash
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate
```

3. **Instalar dependencias:**
```bash
pip install -r requirements.txt
```

4. **Ejecutar la aplicación:**
```bash
python frontend/main.py
```

## 📁 Estructura del Proyecto

```
BalatroCalc/
├── frontend/                 # Interfaz gráfica
│   └── main.py              # Aplicación principal
├── backend/                 # Lógica de negocio
│   ├── matrix_operations.py # Operaciones con matrices
│   └── animations.py        # Sistema de animaciones
├── api/                     # API REST (para deployment)
│   └── index.py             # Flask API
├── docs/                    # Documentación
├── requirements.txt         # Dependencias Python
├── vercel.json             # Configuración Vercel
└── README.md               # Este archivo
```

## 🎯 Cómo Usar

### 1. Operaciones con Matrices
1. Selecciona "MATRICES" en el menú lateral
2. Ingresa el tamaño de las matrices (filas y columnas)
3. Haz clic en "CREAR MATRICES"
4. Llena los valores en las grillas interactivas
5. Presiona "SUMAR" o "MULTIPLICAR" según la operación deseada
6. Los resultados aparecerán con animaciones suaves

### 2. Sistemas de Ecuaciones
1. Selecciona "SISTEMAS" en el menú lateral
2. Ingresa el tamaño del sistema (n x n)
3. Haz clic en "CREAR SISTEMA"
4. Llena la matriz de coeficientes y el vector de constantes
5. Elige entre "CRAMER" o "MATRIZ INVERSA"
6. Visualiza la solución paso a paso

### 3. Operaciones con Vectores
1. Selecciona "VECTORES" en el menú lateral
2. Ingresa magnitud y ángulo de cada vector
3. Elige la operación deseada:
   - **SUMAR**: Suma vectorial con resultado en polar
   - **PRODUCTO PUNTO**: Producto escalar y ángulo entre vectores
   - **PRODUCTO CRUZ**: Vector resultante en 3D

## 🔧 API REST

La aplicación incluye una API REST completa para integración con otros servicios:

### Endpoints Disponibles

#### Matrices
- `POST /api/matrix/add` - Suma de matrices
- `POST /api/matrix/multiply` - Multiplicación de matrices

#### Sistemas de Ecuaciones
- `POST /api/system/cramer` - Método de Cramer
- `POST /api/system/inverse` - Método de Matriz Inversa

#### Vectores
- `POST /api/vector/add` - Suma de vectores
- `POST /api/vector/dot` - Producto punto
- `POST /api/vector/cross` - Producto cruz

### Ejemplo de Uso
```bash
curl -X POST http://localhost:5000/api/matrix/add \
  -H "Content-Type: application/json" \
  -d '{
    "matrix_a": [[1, 2], [3, 4]],
    "matrix_b": [[5, 6], [7, 8]]
  }'
```

## 🚀 Deployment

### Vercel (Recomendado)
1. Conecta tu repositorio de GitHub a Vercel
2. La configuración automática está en `vercel.json`
3. El deployment se realizará automáticamente

### Local con Flask
```bash
cd api
python index.py
```

### Ejecutable Independiente
```bash
# Crear ejecutable con PyInstaller
pyinstaller --onefile --windowed frontend/main.py
```

## 🎨 Personalización

### Colores
Edita `self.colors` en `frontend/main.py`:
```python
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
```

### Fuentes
Modifica `self.fonts` en `frontend/main.py`:
```python
self.fonts = {
    'title': ('Consolas', 48, 'bold'),
    'subtitle': ('Consolas', 24, 'bold'),
    'button': ('Consolas', 18, 'bold'),
    'normal': ('Consolas', 14),
    'small': ('Consolas', 12)
}
```

## 🐛 Solución de Problemas

### Error: "No se encuentra customtkinter"
```bash
pip install customtkinter --upgrade
```

### Error: "No se encuentra numpy"
```bash
pip install numpy --upgrade
```

### La interfaz no se muestra correctamente
- Asegúrate de tener Python 3.9+
- Verifica que todas las dependencias estén instaladas
- Intenta ejecutar desde el directorio principal del proyecto

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 🙏 Agradecimientos

- Inspirado en el juego [Balatro](https://www.playbalatro.com/)
- Desarrollado con [CustomTkinter](https://github.com/TomSchimansky/CustomTkinter)
- Cálculos matemáticos con [NumPy](https://numpy.org/)

## 📞 Contacto

**Juansito** - [@juansito](https://github.com/juansito)

Project Link: [https://github.com/juansito/balatro-matrix-calculator](https://github.com/juansito/balatro-matrix-calculator)

---

⭐ Si te gusta este proyecto, ¡no olvides darle una estrella!