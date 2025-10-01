const express = require('express');
const router = express.Router();
const Ejercicio6Controller = require('../controllers/ejercicio6Controller');

router.post('/ejecutar', Ejercicio6Controller.ejecutar);
router.get('/descripcion', Ejercicio6Controller.getDescripcion);

module.exports = router;