const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Importar rutas de ejercicios
const ejercicio1Routes = require('./routes/ejercicio1Routes');
const ejercicio2Routes = require('./routes/ejercicio2Routes');
const ejercicio3Routes = require('./routes/ejercicio3Routes');
const ejercicio4Routes = require('./routes/ejercicio4Routes');
const ejercicio5Routes = require('./routes/ejercicio5Routes');
const ejercicio6Routes = require('./routes/ejercicio6Routes');
const ejercicio7Routes = require('./routes/ejercicio7Routes');
const ejercicio8Routes = require('./routes/ejercicio8Routes');
const ejercicio9Routes = require('./routes/ejercicio9Routes');

// Rutas principales
app.use('/api/ejercicio1', ejercicio1Routes);
app.use('/api/ejercicio2', ejercicio2Routes);
app.use('/api/ejercicio3', ejercicio3Routes);
app.use('/api/ejercicio4', ejercicio4Routes);
app.use('/api/ejercicio5', ejercicio5Routes);
app.use('/api/ejercicio6', ejercicio6Routes);
app.use('/api/ejercicio7', ejercicio7Routes);
app.use('/api/ejercicio8', ejercicio8Routes);
app.use('/api/ejercicio9', ejercicio9Routes);

// Ruta para obtener lista de ejercicios disponibles
app.get('/api/ejercicios', (req, res) => {
    const ejercicios = [
        { id: 1, titulo: 'Ejercicio 1', descripcion: 'Descripción del ejercicio 1', ruta: '/ejercicio1.html' },
        { id: 2, titulo: 'Ejercicio 2', descripcion: 'Descripción del ejercicio 2', ruta: '/ejercicio2.html' },
        { id: 3, titulo: 'Ejercicio 3', descripcion: 'Descripción del ejercicio 3', ruta: '/ejercicio3.html' },
        { id: 4, titulo: 'Ejercicio 4', descripcion: 'Descripción del ejercicio 4', ruta: '/ejercicio4.html' },
        { id: 5, titulo: 'Matriz 5x10 - Sumas y Promedios', descripcion: 'Genera matriz aleatoria y calcula sumas/promedios por filas y columnas', ruta: '/ejercicio5.html' },
        { id: 6, titulo: 'Análisis de Ventas Mensuales', descripcion: 'Analiza ventas anuales: mínima, máxima, total y ventas por día de la semana', ruta: '/ejercicio6.html' },
        { id: 7, titulo: 'Análisis de Calificaciones', descripcion: 'Sistema completo de análisis académico con estadísticas avanzadas', ruta: '/ejercicio7.html' },
        { id: 8, titulo: 'Sistema de Recomendaciones', descripcion: 'Algoritmo de filtrado colaborativo con machine learning y clustering', ruta: '/ejercicio8.html' },
        { id: 9, titulo: 'Pathfinding A* en Laberintos', descripcion: 'Algoritmo A-star para encontrar rutas óptimas con análisis topológico', ruta: '/ejercicio9.html' }
    ];
    res.json(ejercicios);
});

// Ruta raíz - servir página principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📚 Ejercicios de arreglos disponibles`);
});

module.exports = app;