/**
 * EJERCICIO 4 - ARREGLOS
 * Descripción: [Pendiente - agregar descripción del ejercicio]
 */

class Ejercicio4Service {
    
    /**
     * Función principal del ejercicio 4
     * @param {Array} arreglo - Arreglo de entrada
     * @returns {Object} - Resultado del ejercicio
     */
    static ejecutar(arreglo) {
        try {
            // TODO: Implementar lógica del ejercicio 4
            
            return {
                success: true,
                input: arreglo,
                output: null, // TODO: Agregar resultado
                mensaje: "Ejercicio 4 ejecutado correctamente"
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
            id: 4,
            titulo: "Ejercicio 4",
            descripcion: "Descripción pendiente del ejercicio 4",
            ejemplo: {
                input: [],
                output: null
            }
        };
    }
}

module.exports = Ejercicio4Service;