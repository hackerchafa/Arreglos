const express = require('express');
const router = express.Router();
const Ejercicio3Controller = require('../controllers/ejercicio3Controller');

router.post('/ejecutar', Ejercicio3Controller.ejecutar);
router.get('/descripcion', Ejercicio3Controller.getDescripcion);

module.exports = router;