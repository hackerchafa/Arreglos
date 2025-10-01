# 📚 Documentación - Ejercicios 5 y 6

## 📋 Tabla de Contenidos
- [Ejercicio 5: Matriz 5x10 - Sumas y Promedios](#ejercicio-5-matriz-5x10---sumas-y-promedios)
- [Ejercicio 6: Análisis de Ventas Mensuales](#ejercicio-6-análisis-de-ventas-mensuales)

---

## 🎯 Ejercicio 5: Matriz 5x10 - Sumas y Promedios

### 📝 Descripción
Desarrolla una aplicación para llenar una matriz de 5 x 10 con números aleatorios y calcule la suma y promedio por cada fila y por cada columna, almacenándolos en arreglos separados.

### 📍 Ubicación de Archivos
```
backend/
├── services/ejercicio5Service.js    ← Lógica de negocio (CLASE PRINCIPAL)
├── controllers/ejercicio5Controller.js  ← Manejo de HTTP
└── routes/ejercicio5Routes.js      ← Definición de endpoints

frontend/
└── ejercicios/ejercicio5.html      ← Interfaz de usuario
```

---

### 📥 Datos de Entrada

#### Opción 1: Generar Matriz Aleatoria
```json
{
  "generarAleatoria": true
}
```
**O enviar body vacío:** `{}`

#### Opción 2: Proporcionar Matriz Personalizada
```json
{
  "matriz": [
    [2, 4, 5, 1, 2, 1, 1, 4, 4, 2],
    [3, 4, 4, 8, 4, 2, 3, 6, 5, 4],
    [5, 2, 9, 4, 6, 7, 7, 8, 4, 8],
    [8, 8, 7, 9, 3, 8, 6, 2, 9, 3],
    [9, 4, 2, 6, 1, 5, 2, 7, 2, 5]
  ]
}
```

**Validaciones:**
- Debe ser una matriz de exactamente **5 filas x 10 columnas**
- Todos los valores deben ser números

---

### 📤 Datos de Salida

```json
{
  "success": true,
  "input": { "generarAleatoria": true },
  "output": {
    "matriz": [
      [2, 4, 5, 1, 2, 1, 1, 4, 4, 2],
      [3, 4, 4, 8, 4, 2, 3, 6, 5, 4],
      [5, 2, 9, 4, 6, 7, 7, 8, 4, 8],
      [8, 8, 7, 9, 3, 8, 6, 2, 9, 3],
      [9, 4, 2, 6, 1, 5, 2, 7, 2, 5]
    ],
    "A": [26, 43, 60, 63, 43],
    "B": [2.6, 4.3, 6.0, 6.3, 4.3],
    "C": [27, 22, 27, 28, 16, 23, 19, 27, 24, 22],
    "D": [5.4, 4.4, 5.4, 5.6, 3.2, 4.6, 3.8, 5.4, 4.8, 4.4],
    "explicacion": {
      "A": "Suma de cada fila (5 valores)",
      "B": "Promedio de cada fila (5 valores)",
      "C": "Suma de cada columna (10 valores)",
      "D": "Promedio de cada columna (10 valores)"
    }
  },
  "mensaje": "Matriz 5x10 procesada correctamente con sumas y promedios"
}
```

#### Estructura de Arreglos:
- **Arreglo A** (5 elementos): Suma de cada fila
  - `A[0]` = Suma de fila 1 = 26
  - `A[1]` = Suma de fila 2 = 43
  - ...
  
- **Arreglo B** (5 elementos): Promedio de cada fila
  - `B[0]` = Promedio de fila 1 = 2.6
  - `B[1]` = Promedio de fila 2 = 4.3
  - ...

- **Arreglo C** (10 elementos): Suma de cada columna
  - `C[0]` = Suma de columna 1 = 27
  - `C[1]` = Suma de columna 2 = 22
  - ...

- **Arreglo D** (10 elementos): Promedio de cada columna
  - `D[0]` = Promedio de columna 1 = 5.4
  - `D[1]` = Promedio de columna 2 = 4.4
  - ...

---

### 🔑 Código Clave - Lógica Principal

#### 📍 Ubicación: `backend/services/ejercicio5Service.js`

#### 1️⃣ Generación de Matriz Aleatoria
```javascript
// Líneas 69-80
static generarMatrizAleatoria(filas, columnas, min = 1, max = 9) {
    const matriz = [];
    for (let i = 0; i < filas; i++) {
        const fila = [];
        for (let j = 0; j < columnas; j++) {
            fila.push(Math.floor(Math.random() * (max - min + 1)) + min);
        }
        matriz.push(fila);
    }
    return matriz;
}
```

#### 2️⃣ Cálculo de Sumas por Fila (Arreglo A)
```javascript
// Líneas 85-93
static calcularSumasFilas(matriz) {
    const A = [];
    matriz.forEach(fila => {
        const suma = fila.reduce((acc, val) => acc + val, 0);
        A.push(suma);
    });
    return A;
}
```

#### 3️⃣ Cálculo de Promedios por Fila (Arreglo B)
```javascript
// Líneas 98-107
static calcularPromediosFilas(matriz) {
    const B = [];
    matriz.forEach(fila => {
        const suma = fila.reduce((acc, val) => acc + val, 0);
        const promedio = Math.round((suma / fila.length) * 10) / 10;
        B.push(promedio);
    });
    return B;
}
```

#### 4️⃣ Cálculo de Sumas por Columna (Arreglo C)
```javascript
// Líneas 112-124
static calcularSumasColumnas(matriz) {
    const C = [];
    const numColumnas = matriz[0].length;
    
    for (let col = 0; col < numColumnas; col++) {
        let suma = 0;
        for (let fila = 0; fila < matriz.length; fila++) {
            suma += matriz[fila][col];
        }
        C.push(suma);
    }
    return C;
}
```

#### 5️⃣ Cálculo de Promedios por Columna (Arreglo D)
```javascript
// Líneas 129-143
static calcularPromediosColumnas(matriz) {
    const D = [];
    const numColumnas = matriz[0].length;
    const numFilas = matriz.length;
    
    for (let col = 0; col < numColumnas; col++) {
        let suma = 0;
        for (let fila = 0; fila < numFilas; fila++) {
            suma += matriz[fila][col];
        }
        const promedio = Math.round((suma / numFilas) * 10) / 10;
        D.push(promedio);
    }
    return D;
}
```

#### 6️⃣ Función Principal que Orquesta Todo
```javascript
// Líneas 17-60
static ejecutar(params = {}) {
    try {
        let matriz;
        
        // Si se proporciona una matriz, usarla; si no, generar aleatoria
        if (params.matriz && Array.isArray(params.matriz)) {
            matriz = params.matriz;
            // Validar dimensiones
            if (matriz.length !== 5 || matriz.some(fila => fila.length !== 10)) {
                throw new Error('La matriz debe ser de 5 filas x 10 columnas');
            }
        } else {
            // Generar matriz aleatoria 5x10
            matriz = this.generarMatrizAleatoria(5, 10);
        }
        
        // Calcular arreglos A, B, C, D
        const A = this.calcularSumasFilas(matriz);        // Sumas de filas
        const B = this.calcularPromediosFilas(matriz);    // Promedios de filas
        const C = this.calcularSumasColumnas(matriz);     // Sumas de columnas
        const D = this.calcularPromediosColumnas(matriz); // Promedios de columnas
        
        const resultado = {
            matriz: matriz,
            A: A,  // Arreglo de sumas por fila (5 elementos)
            B: B,  // Arreglo de promedios por fila (5 elementos)
            C: C,  // Arreglo de sumas por columna (10 elementos)
            D: D,  // Arreglo de promedios por columna (10 elementos)
            explicacion: {
                A: 'Suma de cada fila (5 valores)',
                B: 'Promedio de cada fila (5 valores)',
                C: 'Suma de cada columna (10 valores)',
                D: 'Promedio de cada columna (10 valores)'
            }
        };
        
        return {
            success: true,
            input: params,
            output: resultado,
            mensaje: "Matriz 5x10 procesada correctamente con sumas y promedios"
        };
    } catch (error) {
        return {
            success: false,
            error: error.message,
            input: params
        };
    }
}
```

---

### ⚠️ Mensajes de Error

#### 📍 Ubicación: `backend/services/ejercicio5Service.js` (Líneas 24-26)

```javascript
// Error de validación de dimensiones
if (matriz.length !== 5 || matriz.some(fila => fila.length !== 10)) {
    throw new Error('La matriz debe ser de 5 filas x 10 columnas');
}
```

**Ejemplo de respuesta de error:**
```json
{
  "success": false,
  "error": "La matriz debe ser de 5 filas x 10 columnas",
  "input": { "matriz": [[1,2,3]] }
}
```

#### 📍 Ubicación: `backend/controllers/ejercicio5Controller.js` (Líneas 17-21)

```javascript
// Error de servidor
res.status(500).json({
    success: false,
    error: 'Error interno del servidor',
    details: error.message
});
```

---

### 🔗 API Endpoints

#### 1. Obtener Descripción
```http
GET http://localhost:3000/api/ejercicio5/descripcion
```

**Respuesta:**
```json
{
  "id": 5,
  "titulo": "Matriz 5x10 - Sumas y Promedios",
  "descripcion": "Genera una matriz de 5x10 con números aleatorios y calcula sumas y promedios por filas y columnas",
  "ejemplo": {
    "input": { "generarAleatoria": true },
    "output": {
      "matriz": "5 filas x 10 columnas",
      "A": "[suma_fila0, suma_fila1, ..., suma_fila4] (5 valores)",
      "B": "[prom_fila0, prom_fila1, ..., prom_fila4] (5 valores)",
      "C": "[suma_col0, suma_col1, ..., suma_col9] (10 valores)",
      "D": "[prom_col0, prom_col1, ..., prom_col9] (10 valores)"
    }
  }
}
```

#### 2. Ejecutar Ejercicio
```http
POST http://localhost:3000/api/ejercicio5/ejecutar
Content-Type: application/json

{}
```

---

### 🎨 Frontend

#### 📍 Ubicación: `frontend/ejercicios/ejercicio5.html`

El frontend incluye:
- ✅ Botón para generar matriz aleatoria
- ✅ Visualización de la matriz en formato tabla
- ✅ Visualización de arreglos A, B, C, D
- ✅ Diseño moderno y responsivo

---

## 📊 Ejercicio 6: Análisis de Ventas Mensuales

### 📝 Descripción
Analiza una tabla de ventas (12 meses × 5 días de la semana) y calcula:
- Venta mínima con ubicación (mes y día)
- Venta máxima con ubicación (mes y día)
- Venta total anual
- Venta por día de la semana

### 📍 Ubicación de Archivos
```
backend/
├── services/ejercicio6Service.js    ← Lógica de negocio (CLASE PRINCIPAL)
├── controllers/ejercicio6Controller.js  ← Manejo de HTTP
└── routes/ejercicio6Routes.js      ← Definición de endpoints

frontend/
└── ejercicios/ejercicio6.html      ← Interfaz de usuario
```

---

### 📥 Datos de Entrada

```json
{
  "matriz": [
    [5, 16, 10, 12, 24],
    [40, 55, 10, 11, 18],
    [15, 41, 78, 14, 51],
    [35, 22, 81, 15, 12],
    [50, 12, 71, 10, 20],
    [70, 40, 60, 28, 22],
    [50, 50, 50, 36, 25],
    [40, 70, 40, 11, 20],
    [20, 20, 30, 12, 18],
    [10, 40, 32, 13, 16],
    [50, 3, 24, 15, 82],
    [40, 46, 15, 46, 22]
  ]
}
```

**Estructura:**
- **12 filas** = 12 meses (Enero a Diciembre)
- **5 columnas** = 5 días de la semana (Lunes a Viernes)

**Validaciones:**
- Debe ser una matriz de exactamente **12 filas x 5 columnas**
- Todos los valores deben ser números positivos

---

### 📤 Datos de Salida

```json
{
  "success": true,
  "input": [[...]],
  "output": {
    "matriz": [[...]],
    "ventaMinima": {
      "valor": 3,
      "mes": "Noviembre",
      "dia": "Martes",
      "posicion": "Fila 11, Columna 2"
    },
    "ventaMaxima": {
      "valor": 82,
      "mes": "Noviembre",
      "dia": "Viernes",
      "posicion": "Fila 11, Columna 5"
    },
    "ventaTotal": 1894,
    "ventasPorDia": {
      "lunes": "$425",
      "martes": "$415",
      "miércoles": "$501",
      "jueves": "$223",
      "viernes": "$330"
    },
    "estadisticas": {
      "promedioMensual": 157.83,
      "promedioDiario": 31.57,
      "diaConMayoresVentas": "Miércoles",
      "mesConMayoresVentas": "Junio"
    }
  },
  "mensaje": "Análisis completado: Venta total $1894, Día con más ventas: Miércoles"
}
```

---

### 🔑 Código Clave - Lógica Principal

#### 📍 Ubicación: `backend/services/ejercicio6Service.js`

#### 1️⃣ Constantes de Meses y Días
```javascript
// Líneas 9-16
static MESES = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

static DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
```

#### 2️⃣ Encontrar Venta Mínima
```javascript
// Líneas 88-107
static encontrarVentaMinima(matriz) {
    let min = Infinity;
    let mesIndex = 0;
    let diaIndex = 0;
    
    matriz.forEach((fila, i) => {
        fila.forEach((venta, j) => {
            if (venta < min) {
                min = venta;
                mesIndex = i;
                diaIndex = j;
            }
        });
    });
    
    return {
        valor: min,
        mes: this.MESES[mesIndex],
        dia: this.DIAS[diaIndex],
        posicion: `Fila ${mesIndex + 1}, Columna ${diaIndex + 1}`
    };
}
```

#### 3️⃣ Encontrar Venta Máxima
```javascript
// Líneas 112-131
static encontrarVentaMaxima(matriz) {
    let max = -Infinity;
    let mesIndex = 0;
    let diaIndex = 0;
    
    matriz.forEach((fila, i) => {
        fila.forEach((venta, j) => {
            if (venta > max) {
                max = venta;
                mesIndex = i;
                diaIndex = j;
            }
        });
    });
    
    return {
        valor: max,
        mes: this.MESES[mesIndex],
        dia: this.DIAS[diaIndex],
        posicion: `Fila ${mesIndex + 1}, Columna ${diaIndex + 1}`
    };
}
```

#### 4️⃣ Calcular Venta Total
```javascript
// Líneas 136-145
static calcularVentaTotal(matriz) {
    let total = 0;
    matriz.forEach(fila => {
        fila.forEach(venta => {
            total += venta;
        });
    });
    return Math.round(total * 100) / 100;
}
```

#### 5️⃣ Calcular Ventas por Día de la Semana
```javascript
// Líneas 150-162
static calcularVentasPorDia(matriz) {
    const ventasPorDia = {};
    
    for (let dia = 0; dia < 5; dia++) {
        let sumaColumna = 0;
        for (let mes = 0; mes < 12; mes++) {
            sumaColumna += matriz[mes][dia];
        }
        ventasPorDia[this.DIAS[dia].toLowerCase()] = `$${Math.round(sumaColumna * 100) / 100}`;
    }
    
    return ventasPorDia;
}
```

#### 6️⃣ Obtener Día con Mayores Ventas
```javascript
// Líneas 167-179
static obtenerDiaConMayoresVentas(ventasPorDia) {
    let maxDia = '';
    let maxVenta = 0;
    
    Object.entries(ventasPorDia).forEach(([dia, venta]) => {
        const valor = parseFloat(venta.replace('$', ''));
        if (valor > maxVenta) {
            maxVenta = valor;
            maxDia = dia.charAt(0).toUpperCase() + dia.slice(1);
        }
    });
    
    return maxDia;
}
```

#### 7️⃣ Obtener Mes con Mayores Ventas
```javascript
// Líneas 184-197
static obtenerMesConMayoresVentas(matriz) {
    let maxMes = '';
    let maxVenta = 0;
    
    matriz.forEach((fila, index) => {
        const sumaFila = fila.reduce((acc, val) => acc + val, 0);
        if (sumaFila > maxVenta) {
            maxVenta = sumaFila;
            maxMes = this.MESES[index];
        }
    });
    
    return maxMes;
}
```

#### 8️⃣ Función Principal que Orquesta Todo
```javascript
// Líneas 24-82
static ejecutar(matriz) {
    try {
        // Validar entrada
        if (!Array.isArray(matriz) || matriz.length !== 12) {
            throw new Error('La matriz debe tener 12 filas (meses del año)');
        }
        
        // Validar que cada fila tenga 5 columnas
        matriz.forEach((fila, index) => {
            if (!Array.isArray(fila) || fila.length !== 5) {
                throw new Error(`La fila ${index + 1} (${this.MESES[index]}) debe tener 5 columnas (días de la semana)`);
            }
        });
        
        // Convertir valores a números
        const matrizNumerica = matriz.map(fila => 
            fila.map(val => {
                const num = parseFloat(val);
                if (isNaN(num) || num < 0) {
                    throw new Error('Todos los valores deben ser números positivos');
                }
                return num;
            })
        );
        
        // a) Inicializar arreglo (ya está inicializado como matrizNumerica)
        
        // b) Encontrar venta mínima con mes y día
        const ventaMinima = this.encontrarVentaMinima(matrizNumerica);
        
        // c) Encontrar venta máxima con mes y día
        const ventaMaxima = this.encontrarVentaMaxima(matrizNumerica);
        
        // d) Calcular venta total
        const ventaTotal = this.calcularVentaTotal(matrizNumerica);
        
        // e) Calcular venta por día de la semana (suma de cada columna)
        const ventasPorDia = this.calcularVentasPorDia(matrizNumerica);
        
        const resultado = {
            matriz: matrizNumerica,
            ventaMinima: ventaMinima,
            ventaMaxima: ventaMaxima,
            ventaTotal: ventaTotal,
            ventasPorDia: ventasPorDia,
            estadisticas: {
                promedioMensual: Math.round((ventaTotal / 12) * 100) / 100,
                promedioDiario: Math.round((ventaTotal / 60) * 100) / 100,
                diaConMayoresVentas: this.obtenerDiaConMayoresVentas(ventasPorDia),
                mesConMayoresVentas: this.obtenerMesConMayoresVentas(matrizNumerica)
            }
        };
        
        return {
            success: true,
            input: matriz,
            output: resultado,
            mensaje: `Análisis completado: Venta total $${ventaTotal}, Día con más ventas: ${resultado.estadisticas.diaConMayoresVentas}`
        };
    } catch (error) {
        return {
            success: false,
            error: error.message,
            input: matriz
        };
    }
}
```

---

### ⚠️ Mensajes de Error

#### 📍 Ubicación: `backend/services/ejercicio6Service.js`

#### 1️⃣ Error de Validación de Filas
```javascript
// Líneas 27-29
if (!Array.isArray(matriz) || matriz.length !== 12) {
    throw new Error('La matriz debe tener 12 filas (meses del año)');
}
```

**Respuesta:**
```json
{
  "success": false,
  "error": "La matriz debe tener 12 filas (meses del año)",
  "input": [[...]]
}
```

#### 2️⃣ Error de Validación de Columnas
```javascript
// Líneas 32-36
matriz.forEach((fila, index) => {
    if (!Array.isArray(fila) || fila.length !== 5) {
        throw new Error(`La fila ${index + 1} (${this.MESES[index]}) debe tener 5 columnas (días de la semana)`);
    }
});
```

**Respuesta:**
```json
{
  "success": false,
  "error": "La fila 3 (Marzo) debe tener 5 columnas (días de la semana)",
  "input": [[...]]
}
```

#### 3️⃣ Error de Validación de Valores
```javascript
// Líneas 39-46
const matrizNumerica = matriz.map(fila => 
    fila.map(val => {
        const num = parseFloat(val);
        if (isNaN(num) || num < 0) {
            throw new Error('Todos los valores deben ser números positivos');
        }
        return num;
    })
);
```

**Respuesta:**
```json
{
  "success": false,
  "error": "Todos los valores deben ser números positivos",
  "input": [[...]]
}
```

#### 📍 Ubicación: `backend/controllers/ejercicio6Controller.js` (Líneas 12-16)

```javascript
// Error de parámetro faltante
if (!matriz || !Array.isArray(matriz)) {
    return res.status(400).json({
        success: false,
        error: 'El parámetro "matriz" debe ser un array válido (12 filas x 5 columnas)'
    });
}
```

#### 📍 Ubicación: `backend/controllers/ejercicio6Controller.js` (Líneas 21-26)

```javascript
// Error de servidor
res.status(500).json({
    success: false,
    error: 'Error interno del servidor',
    details: error.message
});
```

---

### 🔗 API Endpoints

#### 1. Obtener Descripción
```http
GET http://localhost:3000/api/ejercicio6/descripcion
```

**Respuesta:**
```json
{
  "id": 6,
  "titulo": "Análisis de Ventas Mensuales",
  "descripcion": "Analiza una tabla de ventas (12 meses x 5 días) y encuentra venta mínima/máxima, calcula total y ventas por día",
  "ejemplo": {
    "input": [
      [5, 16, 10, 12, 24],
      [40, 55, 10, 11, 18]
    ],
    "output": {
      "ventaMinima": { "valor": 5, "mes": "Enero", "dia": "Lunes" },
      "ventaMaxima": { "valor": 55, "mes": "Febrero", "dia": "Martes" },
      "ventaTotal": 201,
      "ventasPorDia": { "lunes": "$45", "martes": "$71", "miercoles": "$20", "jueves": "$23", "viernes": "$42" }
    }
  }
}
```

#### 2. Ejecutar Ejercicio
```http
POST http://localhost:3000/api/ejercicio6/ejecutar
Content-Type: application/json

{
  "matriz": [
    [5, 16, 10, 12, 24],
    ...
  ]
}
```

---

### 🎨 Frontend

#### 📍 Ubicación: `frontend/ejercicios/ejercicio6.html`

El frontend incluye:
- ✅ Formulario para ingresar matriz 12×5
- ✅ Botón para cargar datos de ejemplo
- ✅ Visualización de resultados en tarjetas
- ✅ Gráficos de ventas por día
- ✅ Diseño moderno y responsivo

---

## 🚀 Cómo Ejecutar

### 1. Iniciar el Servidor
```powershell
cd Arreglos
npm run dev
```

### 2. Acceder a la Aplicación
```
http://localhost:3000
```

### 3. Navegar a los Ejercicios
- **Ejercicio 5:** `http://localhost:3000/ejercicios/ejercicio5.html`
- **Ejercicio 6:** `http://localhost:3000/ejercicios/ejercicio6.html`

---

## 🧪 Pruebas Manuales

### Prueba Rápida con cURL

#### Ejercicio 5
```powershell
# Generar matriz aleatoria
curl -X POST http://localhost:3000/api/ejercicio5/ejecutar `
  -H "Content-Type: application/json" `
  -d '{}'
```

#### Ejercicio 6
```powershell
# Analizar ventas
curl -X POST http://localhost:3000/api/ejercicio6/ejecutar `
  -H "Content-Type: application/json" `
  -d '{"matriz":[[5,16,10,12,24],[40,55,10,11,18],[15,41,78,14,51],[35,22,81,15,12],[50,12,71,10,20],[70,40,60,28,22],[50,50,50,36,25],[40,70,40,11,20],[20,20,30,12,18],[10,40,32,13,16],[50,3,24,15,82],[40,46,15,46,22]]}'
```

---

## 📊 Ejemplos de Uso

### Ejercicio 5: Ejemplo Completo

**Request:**
```javascript
fetch('http://localhost:3000/api/ejercicio5/ejecutar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({})
})
.then(res => res.json())
.then(data => console.log(data));
```

**Response:**
```json
{
  "success": true,
  "output": {
    "matriz": [...],
    "A": [56, 44, 61, 57, 57],
    "B": [5.6, 4.4, 6.1, 5.7, 5.7],
    "C": [25, 30, 34, 28, 24, 23, 29, 26, 29, 27],
    "D": [5, 6, 6.8, 5.6, 4.8, 4.6, 5.8, 5.2, 5.8, 5.4]
  }
}
```

### Ejercicio 6: Ejemplo Completo

**Request:**
```javascript
fetch('http://localhost:3000/api/ejercicio6/ejecutar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        matriz: [
            [5, 16, 10, 12, 24],
            [40, 55, 10, 11, 18],
            // ... 10 filas más
        ]
    })
})
.then(res => res.json())
.then(data => console.log(data));
```

**Response:**
```json
{
  "success": true,
  "output": {
    "ventaMinima": { "valor": 3, "mes": "Noviembre", "dia": "Martes" },
    "ventaMaxima": { "valor": 82, "mes": "Noviembre", "dia": "Viernes" },
    "ventaTotal": 1894,
    "ventasPorDia": {
      "lunes": "$425",
      "martes": "$415",
      "miércoles": "$501",
      "jueves": "$223",
      "viernes": "$330"
    }
  }
}
```

---

## 📖 Arquitectura del Código

### Patrón Service Layer

```
Client Request
    ↓
Routes (ejercicio5Routes.js)
    ↓
Controller (ejercicio5Controller.js)
    ↓
Service (ejercicio5Service.js) ← LÓGICA DE NEGOCIO
    ↓
Response
```

**Ventajas:**
- ✅ Separación de responsabilidades
- ✅ Código reutilizable
- ✅ Fácil de testear
- ✅ Mantenible y escalable

---

## 🎯 Conclusión

Ambos ejercicios están **completamente implementados** y funcionando:

- ✅ **Backend**: Lógica de negocio en Services
- ✅ **API**: Endpoints REST funcionales
- ✅ **Frontend**: Interfaces de usuario modernas
- ✅ **Validaciones**: Manejo completo de errores
- ✅ **Documentación**: README detallado

---

## 📞 Soporte

Para más información sobre otros ejercicios, consulta el `README.md` principal del proyecto.

**Fecha de última actualización:** 30 de septiembre de 2025
