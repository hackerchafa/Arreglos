// Creando controladores y rutas para ejercicios 2-9 de forma similar
// Para mantener la estructura consistente, voy a crear archivos similares para todos los ejercicios

// Ejercicio 2 Controller
const Ejercicio2Service = require('../services/ejercicio2Service');

class Ejercicio2Controller {
    static async ejecutar(req, res) {
        try {
            const { arreglo } = req.body;
            if (!Array.isArray(arreglo)) {
                return res.status(400).json({
                    success: false,
                    error: 'El parámetro "arreglo" debe ser un array válido'
                });
            }
            const resultado = Ejercicio2Service.ejecutar(arreglo);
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
            const descripcion = Ejercicio2Service.getDescripcion();
            res.json(descripcion);
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Error al obtener la descripción del ejercicio'
            });
        }
    }
}

module.exports = Ejercicio2Controller;