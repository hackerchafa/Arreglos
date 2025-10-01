const express = require('express');
const router = express.Router();
const Ejercicio7Controller = require('../controllers/ejercicio7Controller');

router.post('/ejecutar', Ejercicio7Controller.ejecutar);
router.get('/descripcion', Ejercicio7Controller.getDescripcion);

module.exports = router;