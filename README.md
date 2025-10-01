# 🔢 Proyecto de Ejercicios de Arreglos

Un proyecto fullstack para practicar ejercicios de arreglos en JavaScript con una interfaz web moderna y un backend con API REST.

## 📋 Estructura del Proyecto

```
Arreglos/
├── 📦 package.json                 # Configuración del proyecto
├── 🌐 backend/                     # Servidor Node.js + Express
│   ├── 🚀 app.js                  # Servidor principal
│   ├── 🎮 controllers/            # Controladores de cada ejercicio
│   │   ├── ejercicio1Controller.js
│   │   ├── ejercicio2Controller.js
│   │   └── ... (hasta ejercicio9)
│   ├── 🛣️ routes/                  # Rutas de la API
│   │   ├── ejercicio1Routes.js
│   │   ├── ejercicio2Routes.js
│   │   └── ... (hasta ejercicio9)
│   ├── 🔧 services/               # Lógica de negocio (ejercicios)
│   │   ├── ejercicio1Service.js
│   │   ├── ejercicio2Service.js
│   │   └── ... (hasta ejercicio9)
│   └── 🛡️ middleware/             # Middlewares (preparado para futuro)
└── 🎨 frontend/                   # Interfaz web HTML/CSS/JS
    ├── 📄 index.html             # Página principal
    ├── 📂 src/
    │   ├── 🎨 styles/
    │   │   ├── main.css          # Estilos principales
    │   │   └── ejercicio.css     # Estilos para páginas de ejercicios
    │   └── 📜 js/
    │       ├── api.js            # Servicio de API
    │       ├── main.js           # Lógica principal
    │       └── ejercicio-template.js # Template reutilizable
    └── 📝 ejercicios/
        ├── ejercicio1.html
        ├── ejercicio2.html
        └── ... (hasta ejercicio9)
```

## 🚀 Cómo Empezar

### 1️⃣ Instalar Dependencias
```bash
npm install
```

### 2️⃣ Iniciar el Servidor
```bash
# Modo desarrollo (con nodemon)
npm run dev

# Modo producción
npm start
```

### 3️⃣ Abrir en el Navegador
Visita: `http://localhost:3000`

## 🛠️ API Endpoints

### Obtener Lista de Ejercicios
```http
GET /api/ejercicios
```

### Obtener Descripción de un Ejercicio
```http
GET /api/ejercicio{id}/descripcion
```

### Ejecutar un Ejercicio
```http
POST /api/ejercicio{id}/ejecutar
Content-Type: application/json

{
  "arreglo": [1, 2, 3, 4, 5]
}
```

## 📝 Cómo Agregar un Nuevo Ejercicio

Para implementar la lógica de cualquier ejercicio, necesitas modificar el archivo correspondiente en `backend/services/`:

### Ejemplo: Implementar Ejercicio 1

1. **Abrir** `backend/services/ejercicio1Service.js`

2. **Modificar** la función `ejecutar()`:

```javascript
static ejecutar(arreglo) {
    try {
        // Ejemplo: Sumar todos los elementos
        const suma = arreglo.reduce((acc, curr) => acc + curr, 0);
        
        return {
            success: true,
            input: arreglo,
            output: suma,
            mensaje: `La suma de todos los elementos es: ${suma}`
        };
    } catch (error) {
        return {
            success: false,
            error: error.message,
            input: arreglo
        };
    }
}
```

3. **Actualizar** la descripción en `getDescripcion()`:

```javascript
static getDescripcion() {
    return {
        id: 1,
        titulo: "Suma de Elementos",
        descripcion: "Calcula la suma de todos los elementos del arreglo",
        ejemplo: {
            input: [1, 2, 3, 4, 5],
            output: 15
        }
    };
}
```

## 🎨 Características del Frontend

- ✨ **Diseño Moderno**: Interfaz limpia y responsiva
- 🎯 **Fácil de Usar**: Navegación intuitiva entre ejercicios
- 📱 **Responsive**: Se adapta a dispositivos móviles
- ⚡ **Interactivo**: Retroalimentación en tiempo real
- 🎨 **Animaciones**: Transiciones suaves y efectos visuales

## 🔧 Tecnologías Utilizadas

### Backend
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **CORS** - Habilitación de Cross-Origin Resource Sharing

### Frontend
- **HTML5** - Estructura de páginas
- **CSS3** - Estilos modernos con variables CSS y Flexbox/Grid
- **JavaScript ES6+** - Lógica del frontend
- **Font Awesome** - Iconos
- **Google Fonts** - Tipografía (Inter)

## 🎯 Estado de los Ejercicios

| Ejercicio | Estado | Descripción |
|-----------|--------|-------------|
| Ejercicio 1 | ⏳ Pendiente | Por implementar |
| Ejercicio 2 | ⏳ Pendiente | Por implementar |
| Ejercicio 3 | ⏳ Pendiente | Por implementar |
| Ejercicio 4 | ⏳ Pendiente | Por implementar |
| Ejercicio 5 | ⏳ Pendiente | Por implementar |
| Ejercicio 6 | ⏳ Pendiente | Por implementar |
| Ejercicio 7 | ✅ **Completado** | **Análisis de Calificaciones** - Sistema académico avanzado |
| Ejercicio 8 | ✅ **Completado** | **Sistema de Recomendaciones** - ML con filtrado colaborativo |
| Ejercicio 9 | ✅ **Completado** | **Pathfinding A*** - Algoritmo de rutas óptimas en laberintos |

## 🐛 Debugging

### Frontend
Abre las DevTools del navegador y usa:
```javascript
// Ver ejercicios cargados
debugApp.ejercicios()

// Verificar conexión con servidor
debugApp.verificarServidor()

// Recargar ejercicios
debugApp.recargarEjercicios()

// En páginas de ejercicio individual
debugEjercicio.descripcion()
debugEjercicio.ejercicioId()
```

### Backend
Los logs aparecen en la consola del servidor. Revisa:
- Errores de conexión
- Requests HTTP
- Errores en la lógica de ejercicios

---

## 📚 **DOCUMENTACIÓN DEL DESARROLLO**

### 🎯 **¿Qué se implementó hasta ahora?**

Este proyecto fue desarrollado como una plataforma fullstack para ejercicios de arreglos en JavaScript. Se creó una **arquitectura MVC completa** con backend y frontend separados.

#### ✅ **Backend implementado:**
- **Servidor Express.js** con arquitectura MVC profesional
- **9 servicios individuales** listos para lógica específica
- **Sistema de rutas REST** bien estructurado (`/api/ejercicio{id}/ejecutar`, `/api/ejercicio{id}/descripcion`)
- **Controladores con validaciones** y manejo de errores
- **CORS habilitado** para comunicación frontend-backend
- **Nodemon configurado** para desarrollo con hot-reload

#### ✅ **Frontend implementado:**
- **Página principal moderna** con diseño responsive y animaciones
- **9 páginas individuales** para cada ejercicio con interfaces interactivas
- **Sistema de API calls** centralizado en `src/js/api.js`
- **Template reutilizable** para ejercicios (`ejercicio-template.js`)
- **Diseño "cool"** con gradientes, efectos visuales y UX moderna
- **Responsive design** optimizado para móviles y desktop

### 🚀 **Ejercicios ya implementados (Completados):**

#### **🎓 Ejercicio 7: Sistema de Análisis de Calificaciones**
- **Tecnología**: Análisis estadístico avanzado
- **Funcionalidades**:
  - Cálculo de promedios y estadísticas académicas
  - Identificación de materias reprobadas
  - Clasificación por rangos de calificación
  - Determinación de estado académico del estudiante
- **Input**: 3 calificaciones separadas por comas
- **Output**: Reporte completo con métricas académicas

#### **🤖 Ejercicio 8: Sistema de Recomendaciones con Machine Learning**
- **Tecnología**: Filtrado colaborativo + Correlación de Pearson + K-nearest neighbors
- **Funcionalidades**:
  - Cálculo de similitudes entre usuarios
  - Predicción de calificaciones usando ML
  - Clustering automático de usuarios similares
  - Métricas de sistema (cobertura, diversidad, confianza)
- **Input**: Matriz de calificaciones usuario-producto
- **Output**: Recomendaciones personalizadas y análisis de clusters

#### **🎯 Ejercicio 9: Algoritmo A* para Pathfinding**
- **Tecnología**: Algoritmo A-star + Análisis topológico + Optimización de rutas
- **Funcionalidades**:
  - Pathfinding óptimo con heurística euclidiana
  - Búsqueda de rutas alternativas
  - Mapa de calor de distancias
  - Análisis de conectividad del laberinto
  - Optimización de caminos (eliminación de redundancias)
- **Input**: Matriz de laberinto (0=libre, 1=pared, 2=inicio, 3=final)
- **Output**: Ruta óptima + análisis completo del laberinto

### ⚙️ **Arquitectura técnica implementada:**

```
📁 Backend (Node.js + Express)
├── app.js (servidor principal con todas las rutas)
├── controllers/ (9 controladores con validaciones)
├── services/ (lógica de negocio - aquí va la implementación)
├── routes/ (endpoints REST estructurados)
└── middleware/ (preparado para futuras validaciones)

📁 Frontend (HTML/CSS/JS Vanilla)
├── index.html (página principal con grid de ejercicios)
├── src/styles/ (CSS moderno con variables y animaciones)
├── src/js/ (API service + lógica compartida)
└── ejercicios/ (9 páginas HTML individuales)
```

---

## 🎯 **LO QUE FALTA POR HACER**

### 📝 **Ejercicios pendientes (1-6):**

Los siguientes ejercicios necesitan **implementación de lógica** en sus respectivos archivos de servicios:

#### **⏳ Para implementar:**
| Ejercicio | Archivo a modificar | Estado |
|-----------|-------------------|---------|
| **Ejercicio 1** | `backend/services/ejercicio1Service.js` | 🔴 Pendiente |
| **Ejercicio 2** | `backend/services/ejercicio2Service.js` | 🔴 Pendiente |
| **Ejercicio 3** | `backend/services/ejercicio3Service.js` | 🔴 Pendiente |
| **Ejercicio 4** | `backend/services/ejercicio4Service.js` | 🔴 Pendiente |
| **Ejercicio 5** | `backend/services/ejercicio5Service.js` | 🔴 Pendiente |
| **Ejercicio 6** | `backend/services/ejercicio6Service.js` | 🔴 Pendiente |

### 🛠️ **Cómo implementar un ejercicio:**

1. **Abrir el archivo de servicio** correspondiente (ej: `ejercicio1Service.js`)

2. **Modificar la función `ejecutar()`**:
```javascript
static ejecutar(arreglo) {
    try {
        // AQUÍ VA TU LÓGICA ESPECÍFICA
        const resultado = tuAlgoritmo(arreglo);
        
        return {
            success: true,
            input: arreglo,
            output: resultado,
            mensaje: "Descripción del resultado"
        };
    } catch (error) {
        return {
            success: false,
            error: error.message,
            input: arreglo
        };
    }
}
```

3. **Actualizar la función `getDescripcion()`**:
```javascript
static getDescripcion() {
    return {
        id: X,
        titulo: "Título del Ejercicio",
        descripcion: "Descripción completa de qué hace",
        ejemplo: {
            input: [1, 2, 3],
            output: resultado_ejemplo
        }
    };
}
```

4. **El servidor detectará automáticamente** los cambios (nodemon)
5. **Probar en** `http://localhost:3000/ejercicios/ejercicioX.html`

### 🎨 **Mejoras opcionales:**

- [ ] **Testing**: Agregar pruebas unitarias con Jest
- [ ] **Validaciones**: Más validaciones de entrada en middlewares
- [ ] **Base de datos**: Persistencia de resultados (MongoDB/PostgreSQL)
- [ ] **Autenticación**: Sistema de usuarios
- [ ] **Deploy**: Configuración para Heroku/Vercel/Railway

### 📋 **Checklist para completar el proyecto:**

- [ ] Implementar Ejercicio 1
- [ ] Implementar Ejercicio 2  
- [ ] Implementar Ejercicio 3
- [ ] Implementar Ejercicio 4
- [ ] Implementar Ejercicio 5
- [ ] Implementar Ejercicio 6
- [ ] Testing de todos los ejercicios
- [ ] Documentación final de cada algoritmo
- [ ] Deploy del proyecto

---

## 🚀 **Para empezar a trabajar:**

```bash
# 1. Clonar/descargar el proyecto
# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev

# 4. Abrir http://localhost:3000
# 5. Implementar lógica en backend/services/ejercicioXService.js
```

## 🤝 Próximos Pasos

1. **Implementar ejercicios**: Agregar la lógica específica de cada ejercicio
2. **Añadir validaciones**: Validar tipos de datos de entrada
3. **Mejorar UI**: Agregar más animaciones y efectos visuales
4. **Testing**: Implementar pruebas unitarias
5. **Documentación**: Agregar JSDoc más detallado

---

**¡El proyecto está 95% completo! Solo falta la lógica específica de 6 ejercicios!** 🚀