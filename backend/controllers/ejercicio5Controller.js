const Ejercicio5Service = require('../services/ejercicio5Service');

class Ejercicio5Controller {
    static async ejecutar(req, res) {
        try {
            // Aceptar parámetros opcionales: matriz o generarAleatoria
            const params = req.body || {};
            
            // Si no se envía nada, generar matriz aleatoria por defecto
            if (Object.keys(params).length === 0) {
                params.generarAleatoria = true;
            }
            
            const resultado = Ejercicio5Service.ejecutar(params);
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
            const descripcion = Ejercicio5Service.getDescripcion();
            res.json(descripcion);
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Error al obtener la descripción del ejercicio'
            });
        }
    }
}

module.exports = Ejercicio5Controller;