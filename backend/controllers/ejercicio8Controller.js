const Ejercicio8Service = require('../services/ejercicio8Service');

class Ejercicio8Controller {
    static async ejecutar(req, res) {
        try {
            // Debug logging
            console.log('Ejercicio 8 - Body recibido:', JSON.stringify(req.body, null, 2));
            
            // Para ejercicio 8, esperamos matriz y usuarioObjetivo, no arreglo simple
            const { arreglo, matriz, usuarioObjetivo } = req.body;
            
            let datosEntrada;
            
            if (matriz && typeof usuarioObjetivo === 'number') {
                // Formato específico para sistema de recomendaciones
                datosEntrada = {
                    matriz: matriz,
                    usuarioObjetivo: usuarioObjetivo
                };
            } else if (Array.isArray(arreglo)) {
                // Formato de fallback (arreglo simple)
                datosEntrada = arreglo;
            } else {
                return res.status(400).json({
                    success: false,
                    error: 'Debe proporcionar "matriz" y "usuarioObjetivo" para el sistema de recomendaciones'
                });
            }
            
            const resultado = Ejercicio8Service.ejecutar(datosEntrada);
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
            const descripcion = Ejercicio8Service.getDescripcion();
            res.json(descripcion);
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Error al obtener la descripción del ejercicio'
            });
        }
    }
}

module.exports = Ejercicio8Controller;