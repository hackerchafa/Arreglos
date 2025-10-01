/**
 * EJERCICIO 7 - ANÁLISIS DE CALIFICACIONES DE ALUMNOS
 * Descripción: Analiza una tabla de calificaciones y calcula estadísticas de rendimiento académico
 */

class Ejercicio7Service {
    
    /**
     * Función principal del ejercicio 7 - Análisis de calificaciones
     * @param {Array} calificaciones - Arreglo de calificaciones [materia1, materia2, materia3]
     * @returns {Object} - Resultado del análisis de calificaciones
     */
    static ejecutar(calificaciones) {
        try {
            // Validar que el arreglo tenga exactamente 3 elementos (3 materias)
            if (!Array.isArray(calificaciones) || calificaciones.length !== 3) {
                throw new Error('Debe ingresar exactamente 3 calificaciones (una por materia)');
            }

            // Convertir a números y validar
            const notas = calificaciones.map((nota, index) => {
                const num = parseFloat(nota);
                if (isNaN(num) || num < 0 || num > 10) {
                    throw new Error(`La calificación ${index + 1} debe ser un número entre 0 y 10`);
                }
                return num;
            });

            // Calcular promedio del alumno
            const promedio = notas.reduce((sum, nota) => sum + nota, 0) / notas.length;

            // Determinar el promedio más alto y más bajo
            const promedioMasAlto = Math.max(...notas);
            const promedioMasBajo = Math.min(...notas);

            // Contar materias reprobadas (menores a 7.0)
            const materiasReprobadas = notas.filter(nota => nota < 7.0).length;

            // Calcular distribución de calificaciones finales
            const distribucionCalificaciones = this.calcularDistribucion(promedio);

            // Determinar estado académico
            const estadoAcademico = this.determinarEstadoAcademico(promedio, materiasReprobadas);

            const resultado = {
                alumno: {
                    calificaciones: notas,
                    promedio: Math.round(promedio * 100) / 100
                },
                analisis: {
                    promedioMasAlto: promedioMasAlto,
                    promedioMasBajo: promedioMasBajo,
                    materiasReprobadas: materiasReprobadas,
                    distribucion: distribucionCalificaciones,
                    estadoAcademico: estadoAcademico
                }
            };
            
            return {
                success: true,
                input: calificaciones,
                output: resultado,
                mensaje: `Análisis completado: Promedio ${resultado.alumno.promedio}, Estado: ${estadoAcademico}`
            };
        } catch (error) {
            return {
                success: false,
                error: error.message,
                input: calificaciones
            };
        }
    }

    /**
     * Calcula la distribución de calificaciones según rangos
     * @param {number} promedio - Promedio del alumno
     * @returns {Object} - Distribución por rangos
     */
    static calcularDistribucion(promedio) {
        if (promedio >= 0 && promedio < 5.0) {
            return { rango: '0 - 4.9', descripcion: 'Reprobado', alumnos: 1 };
        } else if (promedio >= 5.0 && promedio < 6.0) {
            return { rango: '5.0 - 5.9', descripcion: 'Suficiente', alumnos: 1 };
        } else if (promedio >= 6.0 && promedio < 7.0) {
            return { rango: '6.0 - 6.9', descripcion: 'Regular', alumnos: 1 };
        } else if (promedio >= 7.0 && promedio < 8.0) {
            return { rango: '7.0 - 7.9', descripcion: 'Bueno', alumnos: 1 };
        } else if (promedio >= 8.0 && promedio < 9.0) {
            return { rango: '8.0 - 8.9', descripcion: 'Muy Bueno', alumnos: 1 };
        } else if (promedio >= 9.0 && promedio <= 10) {
            return { rango: '9.0 - 10', descripcion: 'Excelente', alumnos: 1 };
        }
    }

    /**
     * Determina el estado académico del alumno
     * @param {number} promedio - Promedio general
     * @param {number} materiasReprobadas - Número de materias reprobadas
     * @returns {string} - Estado académico
     */
    static determinarEstadoAcademico(promedio, materiasReprobadas) {
        if (materiasReprobadas >= 2) {
            return 'En Riesgo Académico';
        } else if (materiasReprobadas === 1) {
            return 'A Examen Extraordinario';
        } else if (promedio >= 9.0) {
            return 'Excelencia Académica';
        } else if (promedio >= 8.0) {
            return 'Buen Rendimiento';
        } else if (promedio >= 7.0) {
            return 'Aprobado';
        } else {
            return 'Requiere Apoyo';
        }
    }
    
    /**
     * Obtiene la descripción del ejercicio
     * @returns {Object} - Información del ejercicio
     */
    static getDescripcion() {
        return {
            id: 7,
            titulo: "Análisis de Calificaciones de Alumnos",
            descripcion: "Analiza las calificaciones de un alumno en 3 materias y genera un reporte completo con: promedio general, calificación más alta/baja, materias reprobadas, distribución de calificaciones y estado académico del estudiante.",
            ejemplo: {
                input: [8.5, 7.2, 9.1],
                output: {
                    alumno: {
                        calificaciones: [8.5, 7.2, 9.1],
                        promedio: 8.27
                    },
                    analisis: {
                        promedioMasAlto: 9.1,
                        promedioMasBajo: 7.2,
                        materiasReprobadas: 0,
                        distribucion: { rango: '8.0 - 8.9', descripcion: 'Muy Bueno' },
                        estadoAcademico: 'Buen Rendimiento'
                    }
                }
            }
        };
    }
}

module.exports = Ejercicio7Service;