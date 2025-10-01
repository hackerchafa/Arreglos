/**
 * Template JavaScript reutilizable para todos los ejercicios
 */

// Variables globales
let descripcionEjercicio = null;

// Elementos del DOM
const arrayInput = document.getElementById('arrayInput');
const ejecutarBtn = document.getElementById('ejecutarBtn');
const limpiarBtn = document.getElementById('limpiarBtn');
const ejemploBtn = document.getElementById('ejemploBtn');
const resultadoContainer = document.getElementById('resultadoContainer');
const descripcionContent = document.getElementById('descripcionContent');
const loadingOverlay = document.getElementById('loadingOverlay');

// Event listeners
document.addEventListener('DOMContentLoaded', inicializarEjercicio);
ejecutarBtn?.addEventListener('click', ejecutarEjercicio);
limpiarBtn?.addEventListener('click', limpiarCampos);
ejemploBtn?.addEventListener('click', cargarEjemplo);

/**
 * Inicializa el ejercicio
 */
async function inicializarEjercicio() {
    try {
        const ejercicioId = window.EJERCICIO_ID || 1;
        await cargarDescripcion(ejercicioId);
    } catch (error) {
        console.error('Error al inicializar ejercicio:', error);
        mostrarError('Error al cargar el ejercicio');
    }
}

/**
 * Carga la descripción del ejercicio
 */
async function cargarDescripcion(ejercicioId) {
    try {
        descripcionEjercicio = await apiService.obtenerDescripcionEjercicio(ejercicioId);
        mostrarDescripcion(descripcionEjercicio);
    } catch (error) {
        console.error('Error al cargar descripción:', error);
        descripcionContent.innerHTML = '<p class="error">Error al cargar la descripción del ejercicio.</p>';
    }
}

/**
 * Muestra la descripción en la página
 */
function mostrarDescripcion(descripcion) {
    descripcionContent.innerHTML = `
        <h4>${descripcion.titulo}</h4>
        <p>${descripcion.descripcion}</p>
        
        ${descripcion.ejemplo.input && descripcion.ejemplo.output ? `
            <div class="ejemplo-box">
                <h5><i class="fas fa-lightbulb"></i> Ejemplo</h5>
                <div class="ejemplo-content">
                    <div class="ejemplo-item">
                        <strong>Entrada:</strong>
                        <code>${JSON.stringify(descripcion.ejemplo.input)}</code>
                    </div>
                    <div class="ejemplo-item">
                        <strong>Salida esperada:</strong>
                        <code>${JSON.stringify(descripcion.ejemplo.output)}</code>
                    </div>
                </div>
            </div>
        ` : ''}
    `;
}

/**
 * Ejecuta el ejercicio con los datos ingresados
 */
async function ejecutarEjercicio() {
    try {
        const ejercicioId = window.EJERCICIO_ID || 1;
        const arreglo = parsearArreglo(arrayInput.value);
        
        if (arreglo === null) {
            mostrarError('Por favor, ingresa un arreglo válido');
            return;
        }

        mostrarCargando(true);
        
        const resultado = await apiService.ejecutarEjercicio(ejercicioId, arreglo);
        mostrarResultado(resultado);
        
    } catch (error) {
        console.error('Error al ejecutar ejercicio:', error);
        mostrarError('Error al ejecutar el ejercicio');
    } finally {
        mostrarCargando(false);
    }
}

/**
 * Parsea el input del usuario a un arreglo
 */
function parsearArreglo(input) {
    if (!input.trim()) return null;
    
    try {
        // Dividir por comas y limpiar espacios
        const elementos = input.split(',').map(item => {
            const trimmed = item.trim();
            
            // Intentar convertir a número si es posible
            const numero = Number(trimmed);
            if (!isNaN(numero) && trimmed !== '') {
                return numero;
            }
            
            // Si no es número, devolver como string (sin comillas)
            return trimmed.replace(/^["']|["']$/g, '');
        });
        
        return elementos.filter(item => item !== '');
    } catch (error) {
        return null;
    }
}

/**
 * Muestra el resultado del ejercicio
 */
function mostrarResultado(resultado) {
    if (resultado.success) {
        resultadoContainer.innerHTML = `
            <div class="resultado-success">
                <div class="resultado-header">
                    <i class="fas fa-check-circle"></i>
                    <h4>Ejercicio ejecutado correctamente</h4>
                </div>
                
                <div class="resultado-details">
                    <div class="resultado-item">
                        <strong>Entrada:</strong>
                        <code>${JSON.stringify(resultado.input)}</code>
                    </div>
                    
                    <div class="resultado-item">
                        <strong>Resultado:</strong>
                        <code>${JSON.stringify(resultado.output)}</code>
                    </div>
                    
                    <div class="resultado-message">
                        <i class="fas fa-info-circle"></i>
                        ${resultado.mensaje}
                    </div>
                </div>
            </div>
        `;
    } else {
        resultadoContainer.innerHTML = `
            <div class="resultado-error">
                <i class="fas fa-exclamation-triangle"></i>
                <h4>Error en la ejecución</h4>
                <p>${resultado.error || 'Error desconocido'}</p>
            </div>
        `;
    }
}

/**
 * Limpia los campos de entrada
 */
function limpiarCampos() {
    arrayInput.value = '';
    resultadoContainer.innerHTML = `
        <div class="placeholder">
            <i class="fas fa-play-circle"></i>
            <p>Presiona "Ejecutar" para ver el resultado</p>
        </div>
    `;
}

/**
 * Carga un ejemplo en el campo de entrada
 */
function cargarEjemplo() {
    if (descripcionEjercicio && descripcionEjercicio.ejemplo.input) {
        const ejemplo = descripcionEjercicio.ejemplo.input;
        arrayInput.value = Array.isArray(ejemplo) ? ejemplo.join(', ') : ejemplo;
    } else {
        // Ejemplos por defecto según el ejercicio
        const ejemplos = {
            1: '1, 2, 3, 4, 5',
            2: '10, 20, 30, 40, 50',
            3: 'a, b, c, d, e',
            4: '5, 3, 8, 1, 9, 2',
            5: 'hola, mundo, javascript, array',
            6: '1, 2, 2, 3, 3, 3, 4',
            7: '100, 200, 50, 300, 25',
            8: 'apple, banana, cherry, date',
            9: '1, 5, 3, 9, 2, 8, 4'
        };
        
        const ejercicioId = window.EJERCICIO_ID || 1;
        arrayInput.value = ejemplos[ejercicioId] || '1, 2, 3, 4, 5';
    }
}

/**
 * Controla el loading overlay
 */
function mostrarCargando(mostrar) {
    loadingOverlay?.classList.toggle('show', mostrar);
    if (ejecutarBtn) ejecutarBtn.disabled = mostrar;
}

/**
 * Muestra un mensaje de error
 */
function mostrarError(mensaje) {
    resultadoContainer.innerHTML = `
        <div class="resultado-error">
            <i class="fas fa-exclamation-triangle"></i>
            <h4>Error</h4>
            <p>${mensaje}</p>
        </div>
    `;
}

/**
 * Utilidades para debugging
 */
window.debugEjercicio = {
    descripcion: () => descripcionEjercicio,
    ejercicioId: () => window.EJERCICIO_ID,
    recargarDescripcion: () => cargarDescripcion(window.EJERCICIO_ID),
    api: apiService
};