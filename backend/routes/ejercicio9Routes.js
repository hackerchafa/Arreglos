const express = require('express');
const router = express.Router();
const Ejercicio9Controller = require('../controllers/ejercicio9Controller');

router.post('/ejecutar', Ejercicio9Controller.ejecutar);
router.get('/descripcion', Ejercicio9Controller.getDescripcion);

module.exports = router;