/**
 * API Service para comunicarse con el backend
 */
class ApiService {
    constructor() {
        this.baseUrl = 'http://localhost:3000/api';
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
     * Ejecuta un ejercicio específico con un arreglo de datos
     * @param {number} ejercicioId - ID del ejercicio
     * @param {Array} arreglo - Arreglo de datos para procesar
     */
    async ejecutarEjercicio(ejercicioId, arreglo) {
        try {
            const response = await fetch(`${this.baseUrl}/ejercicio${ejercicioId}/ejecutar`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ arreglo })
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