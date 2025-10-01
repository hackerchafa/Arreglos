const Ejercicio1Service = require('../services/ejercicio1Service');

class Ejercicio1Controller {
    
    /**
     * Ejecuta el ejercicio 1
     */
    static async ejecutar(req, res) {
        try {
            const { arreglo } = req.body;
            
            if (!Array.isArray(arreglo)) {
                return res.status(400).json({
                    success: false,
                    error: 'El parámetro "arreglo" debe ser un array válido'
                });
            }
            
            const resultado = Ejercicio1Service.ejecutar(arreglo);
            res.json(resultado);
            
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Error interno del servidor',
                details: error.message
            });
        }
    }
    
    /**
     * Obtiene la descripción del ejercicio 1
     */
    static getDescripcion(req, res) {
        try {
            const descripcion = Ejercicio1Service.getDescripcion();
            res.json(descripcion);
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Error al obtener la descripción del ejercicio'
            });
        }
    }
}

module.exports = Ejercicio1Controller;