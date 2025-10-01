const Ejercicio6Service = require('../services/ejercicio6Service');

class Ejercicio6Controller {
    static async ejecutar(req, res) {
        try {
            const { matriz } = req.body;
            
            // Validar que se envíe una matriz
            if (!matriz || !Array.isArray(matriz)) {
                return res.status(400).json({
                    success: false,
                    error: 'El parámetro "matriz" debe ser un array válido (12 filas x 5 columnas)'
                });
            }
            
            const resultado = Ejercicio6Service.ejecutar(matriz);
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
            const descripcion = Ejercicio6Service.getDescripcion();
            res.json(descripcion);
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Error al obtener la descripción del ejercicio'
            });
        }
    }
}

module.exports = Ejercicio6Controller;