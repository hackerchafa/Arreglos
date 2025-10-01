/**
 * EJERCICIO 5 - ARREGLOS
 * Descripción: [Pendiente - agregar descripción del ejercicio]
 */

class Ejercicio5Service {
    
    /**
     * Función principal del ejercicio 5
     * @param {Array} arreglo - Arreglo de entrada
     * @returns {Object} - Resultado del ejercicio
     */
    static ejecutar(arreglo) {
        try {
            // TODO: Implementar lógica del ejercicio 5
            
            return {
                success: true,
                input: arreglo,
                output: null, // TODO: Agregar resultado
                mensaje: "Ejercicio 5 ejecutado correctamente"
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
            id: 5,
            titulo: "Ejercicio 5",
            descripcion: "Descripción pendiente del ejercicio 5",
            ejemplo: {
                input: [],
                output: null
            }
        };
    }
}

module.exports = Ejercicio5Service;