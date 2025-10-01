/**
 * Funciones principales de la aplicación
 */

// Estado global de la aplicación
let ejercicios = [];
let isLoading = false;

// Elementos del DOM
const exercisesGrid = document.getElementById('exercisesGrid');
const loading = document.getElementById('loading');

/**
 * Inicializa la aplicación cuando se carga la página
 */
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 Iniciando aplicación de ejercicios de arreglos');
    await inicializarApp();
});

/**
 * Función principal de inicialización
 */
async function inicializarApp() {
    try {
        mostrarCargando(true);
        
        // Verificar si el servidor está disponible
        const servidorDisponible = await apiService.verificarServidor();
        
        if (!servidorDisponible) {
            mostrarError('No se pudo conectar con el servidor. Asegúrate de que esté corriendo en el puerto 3000.');
            return;
        }

        // Cargar ejercicios
        await cargarEjercicios();
        
    } catch (error) {
        console.error('Error al inicializar la aplicación:', error);
        mostrarError('Error al inicializar la aplicación. Por favor, recarga la página.');
    } finally {
        mostrarCargando(false);
    }
}

/**
 * Carga la lista de ejercicios desde el backend
 */
async function cargarEjercicios() {
    try {
        ejercicios = await apiService.obtenerEjercicios();
        renderizarEjercicios();
        console.log(`✅ ${ejercicios.length} ejercicios cargados correctamente`);
    } catch (error) {
        console.error('Error al cargar ejercicios:', error);
        mostrarError('Error al cargar la lista de ejercicios.');
    }
}

/**
 * Renderiza los ejercicios en el DOM
 */
function renderizarEjercicios() {
    if (!exercisesGrid) {
        console.error('Elemento exercisesGrid no encontrado');
        return;
    }

    // Limpiar contenido previo
    exercisesGrid.innerHTML = '';

    ejercicios.forEach((ejercicio, index) => {
        const ejercicioCard = crearEjercicioCard(ejercicio, index);
        exercisesGrid.appendChild(ejercicioCard);
    });
}

/**
 * Crea una tarjeta de ejercicio
 * @param {Object} ejercicio - Datos del ejercicio
 * @param {number} index - Índice del ejercicio
 */
function crearEjercicioCard(ejercicio, index) {
    const card = document.createElement('div');
    card.className = 'exercise-card';
    card.style.animationDelay = `${(index + 1) * 0.1}s`;

    card.innerHTML = `
        <div class="exercise-header">
            <div class="exercise-number">${ejercicio.id}</div>
            <div class="exercise-status">Pendiente</div>
        </div>
        
        <h3 class="exercise-title">${ejercicio.titulo}</h3>
        <p class="exercise-description">${ejercicio.descripcion}</p>
        
        <div class="exercise-actions">
            <a href="ejercicios/ejercicio${ejercicio.id}.html" class="btn btn-primary">
                <i class="fas fa-play"></i>
                Resolver
            </a>
            <button class="btn btn-secondary" onclick="verDescripcion(${ejercicio.id})">
                <i class="fas fa-info"></i>
                Info
            </button>
        </div>
    `;

    return card;
}

/**
 * Muestra la descripción detallada de un ejercicio
 * @param {number} ejercicioId - ID del ejercicio
 */
async function verDescripcion(ejercicioId) {
    try {
        mostrarCargando(true);
        const descripcion = await apiService.obtenerDescripcionEjercicio(ejercicioId);
        mostrarModalDescripcion(descripcion);
    } catch (error) {
        console.error(`Error al obtener descripción del ejercicio ${ejercicioId}:`, error);
        mostrarError('Error al cargar la descripción del ejercicio.');
    } finally {
        mostrarCargando(false);
    }
}

/**
 * Muestra un modal con la descripción del ejercicio
 * @param {Object} descripcion - Datos de la descripción
 */
function mostrarModalDescripcion(descripcion) {
    // Por ahora mostraremos un alert, luego se puede implementar un modal más elaborado
    alert(`
${descripcion.titulo}

${descripcion.descripcion}

Ejemplo:
Entrada: ${JSON.stringify(descripcion.ejemplo.input)}
Salida esperada: ${JSON.stringify(descripcion.ejemplo.output)}
    `);
}

/**
 * Controla el estado de carga
 * @param {boolean} mostrar - Si debe mostrar el indicador de carga
 */
function mostrarCargando(mostrar) {
    isLoading = mostrar;
    
    if (loading) {
        loading.classList.toggle('show', mostrar);
    }
    
    if (exercisesGrid) {
        exercisesGrid.style.opacity = mostrar ? '0.5' : '1';
        exercisesGrid.style.pointerEvents = mostrar ? 'none' : 'auto';
    }
}

/**
 * Muestra un mensaje de error
 * @param {string} mensaje - Mensaje de error a mostrar
 */
function mostrarError(mensaje) {
    console.error('❌ Error:', mensaje);
    
    // Crear y mostrar notificación de error
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-notification';
    errorDiv.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        <span>${mensaje}</span>
        <button onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Insertar al inicio del body
    document.body.insertBefore(errorDiv, document.body.firstChild);
    
    // Auto-remover después de 5 segundos
    setTimeout(() => {
        if (errorDiv.parentElement) {
            errorDiv.remove();
        }
    }, 5000);
}

/**
 * Muestra un mensaje de éxito
 * @param {string} mensaje - Mensaje de éxito a mostrar
 */
function mostrarExito(mensaje) {
    console.log('✅ Éxito:', mensaje);
    
    // Similar al error pero con estilo de éxito
    const successDiv = document.createElement('div');
    successDiv.className = 'success-notification';
    successDiv.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${mensaje}</span>
        <button onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.insertBefore(successDiv, document.body.firstChild);
    
    setTimeout(() => {
        if (successDiv.parentElement) {
            successDiv.remove();
        }
    }, 3000);
}

/**
 * Utilidades para debugging
 */
window.debugApp = {
    ejercicios: () => ejercicios,
    recargarEjercicios: cargarEjercicios,
    verificarServidor: () => apiService.verificarServidor(),
    api: apiService
};