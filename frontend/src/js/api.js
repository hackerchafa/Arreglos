/**
 * API Service para comunicarse con el backend
 */
class ApiService {
    constructor() {
        this.baseUrl = 'http://localhost:3001/api';
    }

    /**
     * Obtiene la lista de todos los ejercicios disponibles
     */
    async obtenerEjercicios() {
        try {
            const response = await fetch(`${this.baseUrl}/ejercicios`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('Error al obtener ejercicios:', error);
            throw error;
        }
    }

    /**
     * Obtiene la descripción de un ejercicio específico
     * @param {number} ejercicioId - ID del ejercicio
     */
    async obtenerDescripcionEjercicio(ejercicioId) {
        try {
            const response = await fetch(`${this.baseUrl}/ejercicio${ejercicioId}/descripcion`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error(`Error al obtener descripción del ejercicio ${ejercicioId}:`, error);
            throw error;
        }
    }

    /**
     * Ejecuta un ejercicio específico con un arreglo de datos o estructura especial
     * @param {number} ejercicioId - ID del ejercicio
     * @param {Array|Object} datos - Datos para procesar
     */
    async ejecutarEjercicio(ejercicioId, datos) {
        try {
            let body;
            
            // Para ejercicios específicos con formato especial
            if (ejercicioId === 8 && datos && typeof datos === 'object' && datos.matriz) {
                // Ejercicio 8: Sistema de recomendaciones
                body = JSON.stringify(datos);
            } else if (ejercicioId === 9 && Array.isArray(datos)) {
                // Ejercicio 9: Pathfinding (matriz de laberinto)
                body = JSON.stringify({ arreglo: datos });
            } else {
                // Formato estándar para otros ejercicios
                body = JSON.stringify({ arreglo: datos });
            }
            
            const response = await fetch(`${this.baseUrl}/ejercicio${ejercicioId}/ejecutar`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: body
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error(`Error al ejecutar ejercicio ${ejercicioId}:`, error);
            throw error;
        }
    }

    /**
     * Valida si el servidor está disponible
     */
    async verificarServidor() {
        try {
            const response = await fetch(`${this.baseUrl}/ejercicios`);
            return response.ok;
        } catch (error) {
            return false;
        }
    }
}

// Crear instancia global de la API
window.apiService = new ApiService();