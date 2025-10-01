const express = require('express');
const router = express.Router();
const Ejercicio5Controller = require('../controllers/ejercicio5Controller');

router.post('/ejecutar', Ejercicio5Controller.ejecutar);
router.get('/descripcion', Ejercicio5Controller.getDescripcion);

module.exports = router;