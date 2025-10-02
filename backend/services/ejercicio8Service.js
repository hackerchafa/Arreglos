/**
 * EJERCICIO 8 - SISTEMA DE RECOMENDACIONES CON FILTRADO COLABORATIVO
 * Descripción: Implementa un algoritmo de recomendación basado en similitud de usuarios
 * usando correlación de Pearson y k-nearest neighbors
 */

class Ejercicio8Service {
    
    /**
     * Sistema de recomendaciones avanzado
     * @param {Object|Array} entrada - Datos de entrada (matriz y usuario objetivo o matriz simple)
     * @returns {Object} - Sistema de recomendaciones completo
     */
    static ejecutar(entrada) {
        try {
            let calificaciones, usuarioObjetivo;
            
            // Determinar el formato de entrada
            if (entrada && typeof entrada === 'object' && entrada.matriz && Array.isArray(entrada.matriz)) {
                // Formato específico: {matriz: [[...]], usuarioObjetivo: 0}
                calificaciones = entrada.matriz;
                usuarioObjetivo = entrada.usuarioObjetivo || 0;
            } else if (Array.isArray(entrada)) {
                // Formato de fallback: matriz directa
                calificaciones = entrada;
                usuarioObjetivo = 0;
            } else {
                throw new Error('Debe proporcionar una matriz de calificaciones válida');
            }

            // Validar entrada
            if (!Array.isArray(calificaciones) || calificaciones.length === 0) {
                throw new Error('Debe proporcionar una matriz de calificaciones válida');
            }

            // Validar que sea una matriz rectangular
            const numColumnas = calificaciones[0].length;
            calificaciones.forEach((fila, index) => {
                if (!Array.isArray(fila) || fila.length !== numColumnas) {
                    throw new Error(`La fila ${index + 1} debe tener ${numColumnas} elementos`);
                }
            });

            // Convertir a números y validar rangos (0-5, donde 0 = no calificado)
            const matriz = calificaciones.map((fila, i) => 
                fila.map((val, j) => {
                    const num = parseFloat(val);
                    if (isNaN(num) || num < 0 || num > 5) {
                        throw new Error(`Calificación en posición [${i+1},${j+1}] debe estar entre 0 y 5`);
                    }
                    return num;
                })
            );

            const numUsuarios = matriz.length;
            const numProductos = numColumnas;

            // Calcular similitudes entre usuarios usando correlación de Pearson
            const similitudes = this.calcularSimilitudes(matriz);

            // Generar recomendaciones para cada usuario
            const recomendaciones = this.generarRecomendaciones(matriz, similitudes);

            // Calcular métricas del sistema
            const metricas = this.calcularMetricas(matriz, similitudes);

            // Análisis de clusters de usuarios similares
            const clusters = this.analizarClusters(similitudes, numUsuarios);

            // Validar usuario objetivo
            if (usuarioObjetivo >= numUsuarios || usuarioObjetivo < 0) {
                usuarioObjetivo = 0; // Valor por defecto
            }

            // Generar recomendaciones específicas para el usuario objetivo
            const usuariosSimilares = this.encontrarUsuariosSimilares(similitudes, usuarioObjetivo, 3);
            const predicciones = this.predecirCalificaciones(matriz, similitudes, usuarioObjetivo);
            const recomendacionesEspecificas = this.generarRecomendacionesEspecificas(predicciones, matriz[usuarioObjetivo]);

            const resultado = {
                dimensiones: {
                    usuarios: numUsuarios,
                    productos: numProductos
                },
                usuariosSimilares: usuariosSimilares,
                predicciones: predicciones,
                recomendaciones: recomendacionesEspecificas,
                similitudes: similitudes,
                recomendacionesGenerales: recomendaciones,
                metricas: metricas,
                clusters: clusters,
                estadisticas: {
                    usuarios: numUsuarios,
                    productos: numProductos,
                    densidad: this.calcularDensidad(matriz),
                    promedioGeneral: this.calcularPromedioGeneral(matriz)
                }
            };

            return {
                success: true,
                input: { matriz: matriz, usuarioObjetivo: usuarioObjetivo },
                output: resultado,
                mensaje: `Sistema de recomendaciones generado para usuario ${usuarioObjetivo}: ${numUsuarios} usuarios, ${numProductos} productos`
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
     * Calcula la correlación de Pearson entre todos los pares de usuarios
     */
    static calcularSimilitudes(matriz) {
        const numUsuarios = matriz.length;
        const similitudes = [];

        for (let i = 0; i < numUsuarios; i++) {
            similitudes[i] = [];
            for (let j = 0; j < numUsuarios; j++) {
                if (i === j) {
                    similitudes[i][j] = 1.0; // Similitud perfecta consigo mismo
                } else {
                    similitudes[i][j] = this.correlacionPearson(matriz[i], matriz[j]);
                }
            }
        }

        return similitudes;
    }

    /**
     * Correlación de Pearson entre dos usuarios
     */
    static correlacionPearson(usuario1, usuario2) {
        // Encontrar productos calificados por ambos usuarios
        const productosComunes = [];
        for (let i = 0; i < usuario1.length; i++) {
            if (usuario1[i] > 0 && usuario2[i] > 0) {
                productosComunes.push({ u1: usuario1[i], u2: usuario2[i] });
            }
        }

        if (productosComunes.length < 2) return 0; // No hay suficientes datos

        const n = productosComunes.length;
        const suma1 = productosComunes.reduce((s, p) => s + p.u1, 0);
        const suma2 = productosComunes.reduce((s, p) => s + p.u2, 0);
        const suma1Cuad = productosComunes.reduce((s, p) => s + p.u1 * p.u1, 0);
        const suma2Cuad = productosComunes.reduce((s, p) => s + p.u2 * p.u2, 0);
        const sumaProd = productosComunes.reduce((s, p) => s + p.u1 * p.u2, 0);

        const numerador = sumaProd - (suma1 * suma2 / n);
        const denominador = Math.sqrt((suma1Cuad - suma1 * suma1 / n) * (suma2Cuad - suma2 * suma2 / n));

        return denominador === 0 ? 0 : numerador / denominador;
    }

    /**
     * Genera recomendaciones usando k-nearest neighbors
     */
    static generarRecomendaciones(matriz, similitudes) {
        const recomendaciones = [];
        const k = Math.min(3, matriz.length - 1); // Top 3 usuarios similares

        for (let usuarioId = 0; usuarioId < matriz.length; usuarioId++) {
            const usuario = matriz[usuarioId];
            const recsUsuario = [];

            // Encontrar productos no calificados
            for (let productoId = 0; productoId < usuario.length; productoId++) {
                if (usuario[productoId] === 0) {
                    // Predecir calificación usando usuarios similares
                    const prediccion = this.predecirCalificacion(
                        matriz, similitudes, usuarioId, productoId, k
                    );
                    
                    if (prediccion > 0) {
                        recsUsuario.push({
                            producto: productoId + 1,
                            calificacionPredicha: Math.round(prediccion * 100) / 100,
                            confianza: this.calcularConfianza(matriz, similitudes, usuarioId, productoId, k)
                        });
                    }
                }
            }

            // Ordenar por calificación predicha
            recsUsuario.sort((a, b) => b.calificacionPredicha - a.calificacionPredicha);
            
            recomendaciones.push({
                usuario: usuarioId + 1,
                recomendaciones: recsUsuario.slice(0, 5), // Top 5 recomendaciones
                usuariosSimilares: this.obtenerUsuariosSimilares(similitudes, usuarioId, k)
            });
        }

        return recomendaciones;
    }

    /**
     * Predice la calificación de un producto para un usuario
     */
    static predecirCalificacion(matriz, similitudes, usuarioId, productoId, k) {
        // Obtener k usuarios más similares que hayan calificado este producto
        const vecinosSimilares = [];
        
        for (let i = 0; i < matriz.length; i++) {
            if (i !== usuarioId && matriz[i][productoId] > 0) {
                vecinosSimilares.push({
                    usuario: i,
                    similitud: similitudes[usuarioId][i],
                    calificacion: matriz[i][productoId]
                });
            }
        }

        // Ordenar por similitud y tomar los k mejores
        vecinosSimilares.sort((a, b) => Math.abs(b.similitud) - Math.abs(a.similitud));
        const topVecinos = vecinosSimilares.slice(0, k);

        if (topVecinos.length === 0) return 0;

        // Calcular promedio ponderado
        let numerador = 0;
        let denominador = 0;

        topVecinos.forEach(vecino => {
            const peso = Math.abs(vecino.similitud);
            numerador += peso * vecino.calificacion;
            denominador += peso;
        });

        return denominador === 0 ? 0 : numerador / denominador;
    }

    /**
     * Calcula métricas del sistema de recomendaciones
     */
    static calcularMetricas(matriz, similitudes) {
        const similitudesPlanas = similitudes.flat().filter(s => s !== 1.0);
        
        return {
            similitudPromedio: similitudesPlanas.reduce((a, b) => a + b, 0) / similitudesPlanas.length,
            similitudMaxima: Math.max(...similitudesPlanas),
            similitudMinima: Math.min(...similitudesPlanas),
            cobertura: this.calcularCobertura(matriz),
            diversidad: this.calcularDiversidad(similitudes)
        };
    }

    /**
     * Funciones auxiliares
     */
    static calcularDensidad(matriz) {
        const total = matriz.length * matriz[0].length;
        const calificados = matriz.flat().filter(val => val > 0).length;
        return Math.round((calificados / total) * 100) / 100;
    }

    static calcularPromedioGeneral(matriz) {
        const calificaciones = matriz.flat().filter(val => val > 0);
        return Math.round((calificaciones.reduce((a, b) => a + b, 0) / calificaciones.length) * 100) / 100;
    }

    static calcularCobertura(matriz) {
        const productosCalificados = new Set();
        matriz.forEach(usuario => {
            usuario.forEach((cal, idx) => {
                if (cal > 0) productosCalificados.add(idx);
            });
        });
        return Math.round((productosCalificados.size / matriz[0].length) * 100) / 100;
    }

    static calcularDiversidad(similitudes) {
        const similitudesPositivas = similitudes.flat().filter(s => s > 0 && s !== 1.0);
        const varianza = this.calcularVarianza(similitudesPositivas);
        return Math.round(Math.sqrt(varianza) * 100) / 100;
    }

    static calcularVarianza(arr) {
        const promedio = arr.reduce((a, b) => a + b, 0) / arr.length;
        return arr.reduce((sum, val) => sum + Math.pow(val - promedio, 2), 0) / arr.length;
    }

    static calcularConfianza(matriz, similitudes, usuarioId, productoId, k) {
        const vecinosQueCalificaron = similitudes[usuarioId]
            .map((sim, idx) => ({ sim: Math.abs(sim), idx }))
            .filter(v => v.idx !== usuarioId && matriz[v.idx][productoId] > 0)
            .sort((a, b) => b.sim - a.sim)
            .slice(0, k);

        if (vecinosQueCalificaron.length === 0) return 0;
        
        const promedioSimilitud = vecinosQueCalificaron.reduce((sum, v) => sum + v.sim, 0) / vecinosQueCalificaron.length;
        return Math.round(promedioSimilitud * 100) / 100;
    }

    static obtenerUsuariosSimilares(similitudes, usuarioId, k) {
        return similitudes[usuarioId]
            .map((sim, idx) => ({ usuario: idx + 1, similitud: Math.round(sim * 100) / 100 }))
            .filter(u => u.usuario !== usuarioId + 1)
            .sort((a, b) => Math.abs(b.similitud) - Math.abs(a.similitud))
            .slice(0, k);
    }

    static analizarClusters(similitudes, numUsuarios) {
        // Algoritmo simple de clustering basado en similitud
        const visitados = new Array(numUsuarios).fill(false);
        const clusters = [];
        const umbral = 0.3; // Umbral de similitud para formar clusters

        for (let i = 0; i < numUsuarios; i++) {
            if (!visitados[i]) {
                const cluster = [i + 1];
                visitados[i] = true;

                for (let j = i + 1; j < numUsuarios; j++) {
                    if (!visitados[j] && Math.abs(similitudes[i][j]) >= umbral) {
                        cluster.push(j + 1);
                        visitados[j] = true;
                    }
                }

                if (cluster.length > 1) {
                    clusters.push({
                        id: clusters.length + 1,
                        usuarios: cluster,
                        tamaño: cluster.length,
                        similitudPromedio: this.calcularSimilitudCluster(similitudes, cluster.map(u => u - 1))
                    });
                }
            }
        }

        return clusters;
    }

    static calcularSimilitudCluster(similitudes, usuarios) {
        let suma = 0;
        let count = 0;

        for (let i = 0; i < usuarios.length; i++) {
            for (let j = i + 1; j < usuarios.length; j++) {
                suma += Math.abs(similitudes[usuarios[i]][usuarios[j]]);
                count++;
            }
        }

        return count > 0 ? Math.round((suma / count) * 100) / 100 : 0;
    }

    /**
     * Encuentra los usuarios más similares a un usuario objetivo
     */
    static encontrarUsuariosSimilares(similitudes, usuarioObjetivo, limite = 3) {
        const usuarios = [];
        
        for (let i = 0; i < similitudes[usuarioObjetivo].length; i++) {
            if (i !== usuarioObjetivo) {
                usuarios.push({
                    usuario: i,
                    similitud: similitudes[usuarioObjetivo][i]
                });
            }
        }
        
        return usuarios
            .sort((a, b) => b.similitud - a.similitud)
            .slice(0, limite);
    }

    /**
     * Predice calificaciones para productos no evaluados por el usuario objetivo
     */
    static predecirCalificaciones(matriz, similitudes, usuarioObjetivo) {
        const predicciones = {};
        const usuarioCalificaciones = matriz[usuarioObjetivo];
        
        for (let producto = 0; producto < usuarioCalificaciones.length; producto++) {
            if (usuarioCalificaciones[producto] === 0) { // No calificado
                let sumaPonderada = 0;
                let sumaSimilitudes = 0;
                
                for (let otroUsuario = 0; otroUsuario < matriz.length; otroUsuario++) {
                    if (otroUsuario !== usuarioObjetivo && matriz[otroUsuario][producto] > 0) {
                        const similitud = similitudes[usuarioObjetivo][otroUsuario];
                        sumaPonderada += similitud * matriz[otroUsuario][producto];
                        sumaSimilitudes += Math.abs(similitud);
                    }
                }
                
                if (sumaSimilitudes > 0) {
                    predicciones[producto] = sumaPonderada / sumaSimilitudes;
                }
            }
        }
        
        return predicciones;
    }

    /**
     * Genera recomendaciones específicas basadas en las predicciones
     */
    static generarRecomendacionesEspecificas(predicciones, calificacionesUsuario) {
        const recomendaciones = [];
        
        Object.entries(predicciones).forEach(([producto, puntuacion]) => {
            recomendaciones.push({
                producto: parseInt(producto),
                puntuacion: puntuacion,
                confianza: this.calcularConfianza(puntuacion)
            });
        });
        
        return recomendaciones.sort((a, b) => b.puntuacion - a.puntuacion);
    }

    /**
     * Calcula la confianza de una predicción
     */
    static calcularConfianza(puntuacion) {
        // Simple: mayor puntuación = mayor confianza
        return Math.min(puntuacion / 5, 1);
    }

    /**
     * Obtiene la descripción del ejercicio
     */
    static getDescripcion() {
        return {
            id: 8,
            titulo: "Sistema de Recomendaciones con Filtrado Colaborativo",
            descripcion: "Implementa un algoritmo avanzado de recomendaciones usando correlación de Pearson, k-nearest neighbors y análisis de clusters. Analiza patrones de comportamiento entre usuarios y predice calificaciones para productos no evaluados.",
            ejemplo: {
                input: [
                    [5, 3, 0, 1],
                    [4, 0, 0, 1],
                    [1, 1, 0, 5],
                    [1, 0, 0, 4],
                    [0, 1, 5, 4]
                ],
                output: {
                    recomendaciones: "Top productos recomendados por usuario",
                    similitudes: "Matriz de correlación entre usuarios",
                    clusters: "Grupos de usuarios con gustos similares",
                    metricas: "Estadísticas del sistema de recomendaciones"
                }
            }
        };
    }
}

module.exports = Ejercicio8Service;
