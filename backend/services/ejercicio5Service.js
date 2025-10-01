/**
 * EJERCICIO 5 - OPERACIONES CON MATRIZ 5x10
 * Descripción: Genera una matriz de 5x10 con números aleatorios y calcula:
 * - Arreglo A: Suma y promedio de cada fila
 * - Arreglo B: Suma y promedio de cada fila (alternado)
 * - Arreglo C: Suma de cada columna
 * - Arreglo D: Promedio de cada columna
 */

class Ejercicio5Service {
    
    /**
     * Función principal del ejercicio 5
     * @param {Object} params - Parámetros opcionales { generarAleatoria: true/false, matriz: [[]] }
     * @returns {Object} - Resultado del ejercicio
     */
    static ejecutar(params = {}) {
        try {
            let matriz;
            
            // Si se proporciona una matriz, usarla; si no, generar aleatoria
            if (params.matriz && Array.isArray(params.matriz)) {
                matriz = params.matriz;
                // Validar dimensiones
                if (matriz.length !== 5 || matriz.some(fila => fila.length !== 10)) {
                    throw new Error('La matriz debe ser de 5 filas x 10 columnas');
                }
            } else {
                // Generar matriz aleatoria 5x10
                matriz = this.generarMatrizAleatoria(5, 10);
            }
            
            // Calcular arreglos A, B, C, D
            const A = this.calcularSumasFilas(matriz);        // Sumas de filas
            const B = this.calcularPromediosFilas(matriz);    // Promedios de filas
            const C = this.calcularSumasColumnas(matriz);     // Sumas de columnas
            const D = this.calcularPromediosColumnas(matriz); // Promedios de columnas
            
            const resultado = {
                matriz: matriz,
                A: A,  // Arreglo de sumas por fila (5 elementos)
                B: B,  // Arreglo de promedios por fila (5 elementos)
                C: C,  // Arreglo de sumas por columna (10 elementos)
                D: D,  // Arreglo de promedios por columna (10 elementos)
                explicacion: {
                    A: 'Suma de cada fila (5 valores)',
                    B: 'Promedio de cada fila (5 valores)',
                    C: 'Suma de cada columna (10 valores)',
                    D: 'Promedio de cada columna (10 valores)'
                }
            };
            
            return {
                success: true,
                input: params,
                output: resultado,
                mensaje: "Matriz 5x10 procesada correctamente con sumas y promedios"
            };
        } catch (error) {
            return {
                success: false,
                error: error.message,
                input: params
            };
        }
    }
    
    /**
     * Genera una matriz aleatoria de dimensiones especificadas
     */
    static generarMatrizAleatoria(filas, columnas, min = 1, max = 9) {
        const matriz = [];
        for (let i = 0; i < filas; i++) {
            const fila = [];
            for (let j = 0; j < columnas; j++) {
                fila.push(Math.floor(Math.random() * (max - min + 1)) + min);
            }
            matriz.push(fila);
        }
        return matriz;
    }
    
    /**
     * Calcula el arreglo A: suma de cada fila (5 valores)
     */
    static calcularSumasFilas(matriz) {
        const A = [];
        matriz.forEach(fila => {
            const suma = fila.reduce((acc, val) => acc + val, 0);
            A.push(suma);
        });
        return A;
    }
    
    /**
     * Calcula el arreglo B: promedio de cada fila (5 valores)
     */
    static calcularPromediosFilas(matriz) {
        const B = [];
        matriz.forEach(fila => {
            const suma = fila.reduce((acc, val) => acc + val, 0);
            const promedio = Math.round((suma / fila.length) * 10) / 10;
            B.push(promedio);
        });
        return B;
    }
    
    /**
     * Calcula el arreglo C: suma de cada columna
     */
    static calcularSumasColumnas(matriz) {
        const C = [];
        const numColumnas = matriz[0].length;
        
        for (let col = 0; col < numColumnas; col++) {
            let suma = 0;
            for (let fila = 0; fila < matriz.length; fila++) {
                suma += matriz[fila][col];
            }
            C.push(suma);
        }
        return C;
    }
    
    /**
     * Calcula el arreglo D: promedio de cada columna
     */
    static calcularPromediosColumnas(matriz) {
        const D = [];
        const numColumnas = matriz[0].length;
        const numFilas = matriz.length;
        
        for (let col = 0; col < numColumnas; col++) {
            let suma = 0;
            for (let fila = 0; fila < numFilas; fila++) {
                suma += matriz[fila][col];
            }
            const promedio = Math.round((suma / numFilas) * 10) / 10;
            D.push(promedio);
        }
        return D;
    }
    
    /**
     * Obtiene la descripción del ejercicio
     * @returns {Object} - Información del ejercicio
     */
    static getDescripcion() {
        return {
            id: 5,
            titulo: "Matriz 5x10 - Sumas y Promedios",
            descripcion: "Genera una matriz de 5x10 con números aleatorios y calcula sumas y promedios por filas y columnas",
            ejemplo: {
                input: { generarAleatoria: true },
                output: {
                    matriz: '5 filas x 10 columnas',
                    A: '[suma_fila0, suma_fila1, ..., suma_fila4] (5 valores)',
                    B: '[prom_fila0, prom_fila1, ..., prom_fila4] (5 valores)',
                    C: '[suma_col0, suma_col1, ..., suma_col9] (10 valores)',
                    D: '[prom_col0, prom_col1, ..., prom_col9] (10 valores)'
                }
            }
        };
    }
}

module.exports = Ejercicio5Service;