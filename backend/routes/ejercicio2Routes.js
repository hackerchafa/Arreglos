const express = require('express');
const router = express.Router();
const Ejercicio2Controller = require('../controllers/ejercicio2Controller');

router.post('/ejecutar', Ejercicio2Controller.ejecutar);
router.get('/descripcion', Ejercicio2Controller.getDescripcion);

module.exports = router;