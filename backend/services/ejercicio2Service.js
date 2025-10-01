/**
 * EJERCICIO 2 - ARREGLOS
 * Descripción: [Pendiente - agregar descripción del ejercicio]
 */

class Ejercicio2Service {
    
    /**
     * Función principal del ejercicio 2
     * @param {Array} arreglo - Arreglo de entrada
     * @returns {Object} - Resultado del ejercicio
     */
    static ejecutar(arreglo) {
        try {
            // TODO: Implementar lógica del ejercicio 2
            
            return {
                success: true,
                input: arreglo,
                output: null, // TODO: Agregar resultado
                mensaje: "Ejercicio 2 ejecutado correctamente"
            };
        } catch (error) {
            return {
                success: false,
                error: error.message,
                input: arreglo
            };
        }
    }
    
    /**
     * Obtiene la descripción del ejercicio
     * @returns {Object} - Información del ejercicio
     */
    static getDescripcion() {
        return {
            id: 2,
            titulo: "Ejercicio 2",
            descripcion: "Descripción pendiente del ejercicio 2",
            ejemplo: {
                input: [],
                output: null
            }
        };
    }
}

module.exports = Ejercicio2Service;