/**
 * EJERCICIO 9 - ALGORITMO A* PARA PATHFINDING EN LABERINTOS
 * Descripción: Implementa el algoritmo A* (A-star) para encontrar el camino más corto
 * en un laberinto, incluyendo análisis de múltiples rutas y optimización de caminos
 */

class Ejercicio9Service {
    
    /**
     * Algoritmo A* para pathfinding avanzado
     * @param {Array} laberinto - Matriz del laberinto (0=libre, 1=pared, 2=inicio, 3=final)
     * @returns {Object} - Análisis completo de pathfinding
     */
    static ejecutar(laberinto) {
        try {
            // Validar entrada
            if (!Array.isArray(laberinto) || laberinto.length === 0) {
                throw new Error('Debe proporcionar una matriz de laberinto válida');
            }

            // Validar que sea una matriz rectangular
            const filas = laberinto.length;
            const columnas = laberinto[0].length;
            
            laberinto.forEach((fila, index) => {
                if (!Array.isArray(fila) || fila.length !== columnas) {
                    throw new Error(`La fila ${index + 1} debe tener ${columnas} elementos`);
                }
            });

            // Convertir y validar valores
            const matriz = laberinto.map((fila, i) => 
                fila.map((val, j) => {
                    const num = parseInt(val);
                    if (![0, 1, 2, 3].includes(num)) {
                        throw new Error(`Valor en posición [${i+1},${j+1}] debe ser 0(libre), 1(pared), 2(inicio) o 3(final)`);
                    }
                    return num;
                })
            );

            // Encontrar puntos de inicio y final
            const puntos = this.encontrarPuntos(matriz);
            if (!puntos.inicio || !puntos.final) {
                throw new Error('El laberinto debe tener exactamente un punto de inicio (2) y uno final (3)');
            }

            // Ejecutar algoritmo A*
            const resultadoAStar = this.algoritmoAStar(matriz, puntos.inicio, puntos.final);

            // Análisis adicional del laberinto
            const analisisLaberinto = this.analizarLaberinto(matriz);

            // Encontrar rutas alternativas
            const rutasAlternativas = this.encontrarRutasAlternativas(matriz, puntos.inicio, puntos.final);

            // Optimizar el camino encontrado
            const caminoOptimizado = resultadoAStar.camino ? 
                this.optimizarCamino(matriz, resultadoAStar.camino) : null;

            // Generar mapa de calor de distancias
            const mapaCalor = this.generarMapaCalor(matriz, puntos.final);

            const resultado = {
                laberinto: matriz,
                puntos: puntos,
                caminoPrincipal: {
                    encontrado: resultadoAStar.exito,
                    camino: resultadoAStar.camino,
                    distancia: resultadoAStar.distancia,
                    nodosExplorados: resultadoAStar.nodosExplorados,
                    tiempo: resultadoAStar.tiempo
                },
                caminoOptimizado: caminoOptimizado,
                rutasAlternativas: rutasAlternativas,
                analisisLaberinto: analisisLaberinto,
                mapaCalor: mapaCalor,
                estadisticas: {
                    dimensiones: `${filas}x${columnas}`,
                    celdasLibres: analisisLaberinto.celdasLibres,
                    porcentajePared: Math.round((analisisLaberinto.paredes / (filas * columnas)) * 100),
                    conectividad: analisisLaberinto.conectividad,
                    complejidad: this.calcularComplejidad(matriz)
                }
            };

            return {
                success: true,
                input: laberinto,
                output: resultado,
                mensaje: resultadoAStar.exito ? 
                    `Camino encontrado: ${resultadoAStar.distancia} pasos` : 
                    'No se encontró camino al destino'
            };

        } catch (error) {
            return {
                success: false,
                error: error.message,
                input: laberinto
            };
        }
    }

    /**
     * Implementación del algoritmo A*
     */
    static algoritmoAStar(matriz, inicio, final) {
        const inicioTiempo = Date.now();
        const filas = matriz.length;
        const columnas = matriz[0].length;

        // Conjunto abierto (nodos por explorar) y cerrado (nodos ya explorados)
        const abierto = new Set();
        const cerrado = new Set();
        
        // Mapas para tracking
        const gScore = new Map(); // Costo desde el inicio
        const fScore = new Map(); // Costo total estimado
        const cameFrom = new Map(); // Para reconstruir el camino

        const inicioKey = `${inicio.x},${inicio.y}`;
        const finalKey = `${final.x},${final.y}`;

        // Inicializar nodo inicial
        gScore.set(inicioKey, 0);
        fScore.set(inicioKey, this.heuristica(inicio, final));
        abierto.add(inicioKey);

        let nodosExplorados = 0;

        while (abierto.size > 0) {
            // Encontrar el nodo con menor fScore
            let current = null;
            let menorF = Infinity;
            
            for (let nodo of abierto) {
                const f = fScore.get(nodo) || Infinity;
                if (f < menorF) {
                    menorF = f;
                    current = nodo;
                }
            }

            // Si llegamos al final
            if (current === finalKey) {
                const camino = this.reconstruirCamino(cameFrom, current);
                return {
                    exito: true,
                    camino: camino,
                    distancia: gScore.get(current),
                    nodosExplorados: nodosExplorados,
                    tiempo: Date.now() - inicioTiempo
                };
            }

            // Mover de abierto a cerrado
            abierto.delete(current);
            cerrado.add(current);
            nodosExplorados++;

            const [cx, cy] = current.split(',').map(Number);

            // Explorar vecinos (4 direcciones + diagonales opcionales)
            const direcciones = [
                [-1, 0], [1, 0], [0, -1], [0, 1], // Cardinales
                [-1, -1], [-1, 1], [1, -1], [1, 1] // Diagonales
            ];

            for (let [dx, dy] of direcciones) {
                const nx = cx + dx;
                const ny = cy + dy;
                const vecinoKey = `${nx},${ny}`;

                // Validar límites y paredes
                if (nx < 0 || nx >= filas || ny < 0 || ny >= columnas) continue;
                if (matriz[nx][ny] === 1) continue; // Pared
                if (cerrado.has(vecinoKey)) continue;

                // Calcular costo del movimiento (diagonal cuesta más)
                const costMovimiento = (dx !== 0 && dy !== 0) ? 1.41421356 : 1; // √2 para diagonales
                const tentativeG = gScore.get(current) + costMovimiento;

                if (!abierto.has(vecinoKey)) {
                    abierto.add(vecinoKey);
                } else if (tentativeG >= (gScore.get(vecinoKey) || Infinity)) {
                    continue; // Este no es un mejor camino
                }

                // Este es el mejor camino hasta ahora
                cameFrom.set(vecinoKey, current);
                gScore.set(vecinoKey, tentativeG);
                fScore.set(vecinoKey, tentativeG + this.heuristica({ x: nx, y: ny }, final));
            }
        }

        return {
            exito: false,
            camino: null,
            distancia: -1,
            nodosExplorados: nodosExplorados,
            tiempo: Date.now() - inicioTiempo
        };
    }

    /**
     * Función heurística (distancia Manhattan + diagonal)
     */
    static heuristica(a, b) {
        const dx = Math.abs(a.x - b.x);
        const dy = Math.abs(a.y - b.y);
        return Math.sqrt(dx * dx + dy * dy); // Distancia Euclidiana
    }

    /**
     * Reconstruir el camino desde el final hasta el inicio
     */
    static reconstruirCamino(cameFrom, current) {
        const camino = [];
        
        while (current) {
            const [x, y] = current.split(',').map(Number);
            camino.unshift({ x, y });
            current = cameFrom.get(current);
        }
        
        return camino;
    }

    /**
     * Encontrar puntos de inicio y final
     */
    static encontrarPuntos(matriz) {
        let inicio = null;
        let final = null;

        for (let i = 0; i < matriz.length; i++) {
            for (let j = 0; j < matriz[i].length; j++) {
                if (matriz[i][j] === 2) {
                    if (inicio) throw new Error('Solo puede haber un punto de inicio');
                    inicio = { x: i, y: j };
                } else if (matriz[i][j] === 3) {
                    if (final) throw new Error('Solo puede haber un punto final');
                    final = { x: i, y: j };
                }
            }
        }

        return { inicio, final };
    }

    /**
     * Análisis completo del laberinto
     */
    static analizarLaberinto(matriz) {
        const filas = matriz.length;
        const columnas = matriz[0].length;
        let celdasLibres = 0;
        let paredes = 0;
        let callejonesSinSalida = 0;
        let intersecciones = 0;

        for (let i = 0; i < filas; i++) {
            for (let j = 0; j < columnas; j++) {
                if (matriz[i][j] === 1) {
                    paredes++;
                } else {
                    celdasLibres++;
                    
                    // Contar vecinos libres
                    const vecinosLibres = this.contarVecinosLibres(matriz, i, j);
                    
                    if (vecinosLibres === 1) callejonesSinSalida++;
                    else if (vecinosLibres > 2) intersecciones++;
                }
            }
        }

        return {
            celdasLibres,
            paredes,
            callejonesSinSalida,
            intersecciones,
            conectividad: this.calcularConectividad(matriz),
            densidadParedes: Math.round((paredes / (filas * columnas)) * 100) / 100
        };
    }

    /**
     * Encontrar rutas alternativas usando modificaciones del algoritmo
     */
    static encontrarRutasAlternativas(matriz, inicio, final) {
        const rutasAlternativas = [];
        
        // Crear versiones modificadas del laberinto bloqueando el camino principal
        const caminoPrincipal = this.algoritmoAStar(matriz, inicio, final);
        
        if (!caminoPrincipal.exito) return rutasAlternativas;

        // Intentar encontrar rutas bloqueando diferentes segmentos del camino principal
        const segmentos = Math.min(3, Math.floor(caminoPrincipal.camino.length / 3));
        
        for (let i = 0; i < segmentos; i++) {
            const matrizModificada = matriz.map(row => [...row]);
            
            // Bloquear un segmento del camino principal
            const inicioSegmento = Math.floor((caminoPrincipal.camino.length / segmentos) * i);
            const finSegmento = Math.floor((caminoPrincipal.camino.length / segmentos) * (i + 1));
            
            for (let j = inicioSegmento; j < finSegmento && j < caminoPrincipal.camino.length; j++) {
                const punto = caminoPrincipal.camino[j];
                if (matrizModificada[punto.x][punto.y] === 0) {
                    matrizModificada[punto.x][punto.y] = 1; // Temporal wall
                }
            }

            const rutaAlternativa = this.algoritmoAStar(matrizModificada, inicio, final);
            
            if (rutaAlternativa.exito) {
                rutasAlternativas.push({
                    id: i + 1,
                    camino: rutaAlternativa.camino,
                    distancia: rutaAlternativa.distancia,
                    diferencia: rutaAlternativa.distancia - caminoPrincipal.distancia,
                    nodosExplorados: rutaAlternativa.nodosExplorados
                });
            }
        }

        return rutasAlternativas;
    }

    /**
     * Optimizar el camino eliminando movimientos redundantes
     */
    static optimizarCamino(matriz, camino) {
        if (!camino || camino.length <= 2) return camino;

        const caminoOptimizado = [camino[0]]; // Siempre incluir el punto inicial

        for (let i = 1; i < camino.length - 1; i++) {
            const anterior = caminoOptimizado[caminoOptimizado.length - 1];
            const actual = camino[i];
            const siguiente = camino[i + 1];

            // Verificar si podemos ir directamente del anterior al siguiente
            if (!this.puedeIrDirecto(matriz, anterior, siguiente)) {
                caminoOptimizado.push(actual);
            }
        }

        caminoOptimizado.push(camino[camino.length - 1]); // Siempre incluir el punto final

        return {
            caminoOriginal: camino,
            caminoOptimizado: caminoOptimizado,
            ahorro: camino.length - caminoOptimizado.length,
            eficiencia: Math.round(((camino.length - caminoOptimizado.length) / camino.length) * 100)
        };
    }

    /**
     * Generar mapa de calor de distancias desde el objetivo
     */
    static generarMapaCalor(matriz, objetivo) {
        const filas = matriz.length;
        const columnas = matriz[0].length;
        const distancias = Array(filas).fill().map(() => Array(columnas).fill(Infinity));

        // BFS desde el objetivo para calcular distancias mínimas
        const cola = [objetivo];
        distancias[objetivo.x][objetivo.y] = 0;

        const direcciones = [[-1, 0], [1, 0], [0, -1], [0, 1]];

        while (cola.length > 0) {
            const actual = cola.shift();

            for (let [dx, dy] of direcciones) {
                const nx = actual.x + dx;
                const ny = actual.y + dy;

                if (nx >= 0 && nx < filas && ny >= 0 && ny < columnas && 
                    matriz[nx][ny] !== 1 && distancias[nx][ny] === Infinity) {
                    
                    distancias[nx][ny] = distancias[actual.x][actual.y] + 1;
                    cola.push({ x: nx, y: ny });
                }
            }
        }

        return distancias;
    }

    /**
     * Funciones auxiliares
     */
    static contarVecinosLibres(matriz, x, y) {
        const direcciones = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        let count = 0;

        for (let [dx, dy] of direcciones) {
            const nx = x + dx;
            const ny = y + dy;
            
            if (nx >= 0 && nx < matriz.length && ny >= 0 && ny < matriz[0].length && 
                matriz[nx][ny] !== 1) {
                count++;
            }
        }

        return count;
    }

    static calcularConectividad(matriz) {
        // Simplified connectivity analysis
        const celdasLibres = matriz.flat().filter(cell => cell !== 1).length;
        const componentesConexos = this.contarComponentesConexos(matriz);
        
        return {
            componentesConexos: componentesConexos,
            conectividad: componentesConexos === 1 ? 'Totalmente conectado' : 
                         componentesConexos <= 3 ? 'Bien conectado' : 'Fragmentado'
        };
    }

    static contarComponentesConexos(matriz) {
        const visitado = matriz.map(row => row.map(() => false));
        let componentes = 0;

        for (let i = 0; i < matriz.length; i++) {
            for (let j = 0; j < matriz[i].length; j++) {
                if (matriz[i][j] !== 1 && !visitado[i][j]) {
                    this.dfs(matriz, visitado, i, j);
                    componentes++;
                }
            }
        }

        return componentes;
    }

    static dfs(matriz, visitado, x, y) {
        if (x < 0 || x >= matriz.length || y < 0 || y >= matriz[0].length || 
            matriz[x][y] === 1 || visitado[x][y]) {
            return;
        }

        visitado[x][y] = true;

        const direcciones = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        for (let [dx, dy] of direcciones) {
            this.dfs(matriz, visitado, x + dx, y + dy);
        }
    }

    static puedeIrDirecto(matriz, desde, hasta) {
        // Implementación simplificada del algoritmo de línea de Bresenham
        const dx = Math.abs(hasta.x - desde.x);
        const dy = Math.abs(hasta.y - desde.y);
        const sx = desde.x < hasta.x ? 1 : -1;
        const sy = desde.y < hasta.y ? 1 : -1;
        let err = dx - dy;

        let x = desde.x;
        let y = desde.y;

        while (true) {
            if (matriz[x][y] === 1) return false; // Hay una pared en el camino

            if (x === hasta.x && y === hasta.y) break;

            const e2 = 2 * err;
            if (e2 > -dy) {
                err -= dy;
                x += sx;
            }
            if (e2 < dx) {
                err += dx;
                y += sy;
            }
        }

        return true;
    }

    static calcularComplejidad(matriz) {
        const analisis = this.analizarLaberinto(matriz);
        const factorParedes = analisis.densidadParedes;
        const factorIntersecciones = analisis.intersecciones / (matriz.length * matriz[0].length);
        const factorCallejones = analisis.callejonesSinSalida / (matriz.length * matriz[0].length);

        const complejidad = (factorParedes * 0.4) + (factorIntersecciones * 0.3) + (factorCallejones * 0.3);

        if (complejidad < 0.3) return 'Baja';
        if (complejidad < 0.6) return 'Media';
        return 'Alta';
    }

    /**
     * Obtiene la descripción del ejercicio
     */
    static getDescripcion() {
        return {
            id: 9,
            titulo: "Algoritmo A* para Pathfinding en Laberintos",
            descripcion: "Implementa el algoritmo A* (A-star) para encontrar el camino óptimo en laberintos. Incluye análisis de rutas alternativas, optimización de caminos, mapas de calor de distancias y métricas de conectividad del laberinto.",
            ejemplo: {
                input: [
                    [2, 0, 1, 0, 0],
                    [0, 0, 1, 0, 1],
                    [1, 0, 0, 0, 0],
                    [0, 1, 0, 1, 0],
                    [0, 0, 0, 0, 3]
                ],
                output: {
                    caminoPrincipal: "Ruta óptima encontrada con A*",
                    rutasAlternativas: "Caminos alternativos disponibles",
                    analisisLaberinto: "Métricas de conectividad y complejidad",
                    mapaCalor: "Distancias mínimas desde el objetivo"
                }
            }
        };
    }
}

module.exports = Ejercicio9Service;