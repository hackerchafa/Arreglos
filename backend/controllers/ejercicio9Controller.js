const Ejercicio9Service = require('../services/ejercicio9Service');

class Ejercicio9Controller {
    static async ejecutar(req, res) {
        try {
            // Para ejercicio 9, esperamos una matriz de laberinto, no un arreglo simple
            const { arreglo } = req.body;
            
            if (!Array.isArray(arreglo)) {
                return res.status(400).json({
                    success: false,
                    error: 'El parámetro "arreglo" debe ser un array válido (matriz del laberinto)'
                });
            }
            
            // Validar que sea una matriz (array de arrays)
            if (!arreglo.every(fila => Array.isArray(fila))) {
                return res.status(400).json({
                    success: false,
                    error: 'Debe proporcionar una matriz válida del laberinto'
                });
            }
            
            const resultado = Ejercicio9Service.ejecutar(arreglo);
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
            const descripcion = Ejercicio9Service.getDescripcion();
            res.json(descripcion);
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Error al obtener la descripción del ejercicio'
            });
        }
    }
}

module.exports = Ejercicio9Controller;