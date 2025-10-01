const express = require('express');
const router = express.Router();
const Ejercicio4Controller = require('../controllers/ejercicio4Controller');

router.post('/ejecutar', Ejercicio4Controller.ejecutar);
router.get('/descripcion', Ejercicio4Controller.getDescripcion);

module.exports = router;