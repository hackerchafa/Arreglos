const Ejercicio7Service = require('../services/ejercicio7Service');

class Ejercicio7Controller {
    static async ejecutar(req, res) {
        try {
            const { arreglo } = req.body;
            if (!Array.isArray(arreglo)) {
                return res.status(400).json({
                    success: false,
                    error: 'El parámetro "arreglo" debe ser un array válido'
                });
            }
            const resultado = Ejercicio7Service.ejecutar(arreglo);
            res.json(resultado);
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Error interno del servidor',
                details: error.message
            });
        }
    }
    
    static getDescripcion(req, res) {
        try {
            const descripcion = Ejercicio7Service.getDescripcion();
            res.json(descripcion);
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Error al obtener la descripción del ejercicio'
            });
        }
    }
}

module.exports = Ejercicio7Controller;