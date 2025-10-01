/**
 * EJERCICIO 6 - ANÁLISIS DE VENTAS MENSUALES
 * Descripción: Analiza una tabla de ventas (12 meses x 5 días de semana)
 * Encuentra venta mínima/máxima, calcula venta total y ventas por día de la semana
 */

class Ejercicio6Service {
    
    // Nombres de meses y días
    static MESES = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    
    static DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
    
    /**
     * Función principal del ejercicio 6
     * @param {Array} matriz - Matriz de ventas 12x5 (meses x días)
     * @returns {Object} - Resultado del análisis de ventas
     */
    static ejecutar(matriz) {
        try {
            // Validar entrada
            if (!Array.isArray(matriz) || matriz.length !== 12) {
                throw new Error('La matriz debe tener 12 filas (meses del año)');
            }
            
            // Validar que cada fila tenga 5 columnas
            matriz.forEach((fila, index) => {
                if (!Array.isArray(fila) || fila.length !== 5) {
                    throw new Error(`La fila ${index + 1} (${this.MESES[index]}) debe tener 5 columnas (días de la semana)`);
                }
            });
            
            // Convertir valores a números
            const matrizNumerica = matriz.map(fila => 
                fila.map(val => {
                    const num = parseFloat(val);
                    if (isNaN(num) || num < 0) {
                        throw new Error('Todos los valores deben ser números positivos');
                    }
                    return num;
                })
            );
            
            // a) Inicializar arreglo (ya está inicializado como matrizNumerica)
            
            // b) Encontrar venta mínima con mes y día
            const ventaMinima = this.encontrarVentaMinima(matrizNumerica);
            
            // c) Encontrar venta máxima con mes y día
            const ventaMaxima = this.encontrarVentaMaxima(matrizNumerica);
            
            // d) Calcular venta total
            const ventaTotal = this.calcularVentaTotal(matrizNumerica);
            
            // e) Calcular venta por día de la semana (suma de cada columna)
            const ventasPorDia = this.calcularVentasPorDia(matrizNumerica);
            
            const resultado = {
                matriz: matrizNumerica,
                ventaMinima: ventaMinima,
                ventaMaxima: ventaMaxima,
                ventaTotal: ventaTotal,
                ventasPorDia: ventasPorDia,
                estadisticas: {
                    promedioMensual: Math.round((ventaTotal / 12) * 100) / 100,
                    promedioDiario: Math.round((ventaTotal / 60) * 100) / 100,
                    diaConMayoresVentas: this.obtenerDiaConMayoresVentas(ventasPorDia),
                    mesConMayoresVentas: this.obtenerMesConMayoresVentas(matrizNumerica)
                }
            };
            
            return {
                success: true,
                input: matriz,
                output: resultado,
                mensaje: `Análisis completado: Venta total $${ventaTotal}, Día con más ventas: ${resultado.estadisticas.diaConMayoresVentas}`
            };
        } catch (error) {
            return {
                success: false,
                error: error.message,
                input: matriz
            };
        }
    }
    
    /**
     * Encuentra la venta mínima con su ubicación
     */
    static encontrarVentaMinima(matriz) {
        let min = Infinity;
        let mesIndex = 0;
        let diaIndex = 0;
        
        matriz.forEach((fila, i) => {
            fila.forEach((venta, j) => {
                if (venta < min) {
                    min = venta;
                    mesIndex = i;
                    diaIndex = j;
                }
            });
        });
        
        return {
            valor: min,
            mes: this.MESES[mesIndex],
            dia: this.DIAS[diaIndex],
            posicion: `Fila ${mesIndex + 1}, Columna ${diaIndex + 1}`
        };
    }
    
    /**
     * Encuentra la venta máxima con su ubicación
     */
    static encontrarVentaMaxima(matriz) {
        let max = -Infinity;
        let mesIndex = 0;
        let diaIndex = 0;
        
        matriz.forEach((fila, i) => {
            fila.forEach((venta, j) => {
                if (venta > max) {
                    max = venta;
                    mesIndex = i;
                    diaIndex = j;
                }
            });
        });
        
        return {
            valor: max,
            mes: this.MESES[mesIndex],
            dia: this.DIAS[diaIndex],
            posicion: `Fila ${mesIndex + 1}, Columna ${diaIndex + 1}`
        };
    }
    
    /**
     * Calcula la venta total del año
     */
    static calcularVentaTotal(matriz) {
        let total = 0;
        matriz.forEach(fila => {
            fila.forEach(venta => {
                total += venta;
            });
        });
        return Math.round(total * 100) / 100;
    }
    
    /**
     * Calcula las ventas totales por día de la semana
     */
    static calcularVentasPorDia(matriz) {
        const ventasPorDia = {};
        
        for (let dia = 0; dia < 5; dia++) {
            let sumaColumna = 0;
            for (let mes = 0; mes < 12; mes++) {
                sumaColumna += matriz[mes][dia];
            }
            ventasPorDia[this.DIAS[dia].toLowerCase()] = `$${Math.round(sumaColumna * 100) / 100}`;
        }
        
        return ventasPorDia;
    }
    
    /**
     * Obtiene el día con mayores ventas
     */
    static obtenerDiaConMayoresVentas(ventasPorDia) {
        let maxDia = '';
        let maxVenta = 0;
        
        Object.entries(ventasPorDia).forEach(([dia, venta]) => {
            const valor = parseFloat(venta.replace('$', ''));
            if (valor > maxVenta) {
                maxVenta = valor;
                maxDia = dia.charAt(0).toUpperCase() + dia.slice(1);
            }
        });
        
        return maxDia;
    }
    
    /**
     * Obtiene el mes con mayores ventas
     */
    static obtenerMesConMayoresVentas(matriz) {
        let maxMes = '';
        let maxVenta = 0;
        
        matriz.forEach((fila, index) => {
            const sumaFila = fila.reduce((acc, val) => acc + val, 0);
            if (sumaFila > maxVenta) {
                maxVenta = sumaFila;
                maxMes = this.MESES[index];
            }
        });
        
        return maxMes;
    }
    
    /**
     * Obtiene la descripción del ejercicio
     * @returns {Object} - Información del ejercicio
     */
    static getDescripcion() {
        return {
            id: 6,
            titulo: "Análisis de Ventas Mensuales",
            descripcion: "Analiza una tabla de ventas (12 meses x 5 días) y encuentra venta mínima/máxima, calcula total y ventas por día",
            ejemplo: {
                input: [
                    [5, 16, 10, 12, 24],
                    [40, 55, 10, 11, 18]
                ],
                output: {
                    ventaMinima: { valor: 5, mes: 'Enero', dia: 'Lunes' },
                    ventaMaxima: { valor: 55, mes: 'Febrero', dia: 'Martes' },
                    ventaTotal: 201,
                    ventasPorDia: { lunes: '$45', martes: '$71', miercoles: '$20', jueves: '$23', viernes: '$42' }
                }
            }
        };
    }
}

module.exports = Ejercicio6Service;

module.exports = Ejercicio6Service;