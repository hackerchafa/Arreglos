/**
 * EJERCICIO 1 - ARREGLOS
 * Descripción: [Pendiente - agregar descripción del ejercicio]
 */

class Ejercicio1Service {
    
    /**
     * Función principal del ejercicio 1
     * @param {Array} arreglo - Arreglo de entrada
     * @returns {Object} - Resultado del ejercicio
     */
    static ejecutar(arreglo) {
        try {
            // TODO: Implementar lógica del ejercicio 1
            
            return {
                success: true,
                input: arreglo,
                output: null, // TODO: Agregar resultado
                mensaje: "Ejercicio 1 ejecutado correctamente"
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
            id: 1,
            titulo: "Ejercicio 1",
            descripcion: "Descripción pendiente del ejercicio 1",
            ejemplo: {
                input: [],
                output: null
            }
        };
    }
}

module.exports = Ejercicio1Service;