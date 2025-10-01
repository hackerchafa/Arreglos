const express = require('express');
const router = express.Router();
const Ejercicio8Controller = require('../controllers/ejercicio8Controller');

router.post('/ejecutar', Ejercicio8Controller.ejecutar);
router.get('/descripcion', Ejercicio8Controller.getDescripcion);

module.exports = router;