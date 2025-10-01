const express = require('express');
const router = express.Router();
const Ejercicio1Controller = require('../controllers/ejercicio1Controller');

// POST /api/ejercicio1/ejecutar - Ejecutar el ejercicio 1
router.post('/ejecutar', Ejercicio1Controller.ejecutar);

// GET /api/ejercicio1/descripcion - Obtener descripción del ejercicio 1
router.get('/descripcion', Ejercicio1Controller.getDescripcion);

module.exports = router;