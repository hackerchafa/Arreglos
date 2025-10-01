/**
 * Script de prueba para los ejercicios 5 y 6
 */

const Ejercicio5Service = require('./backend/services/ejercicio5Service');
const Ejercicio6Service = require('./backend/services/ejercicio6Service');

console.log('='.repeat(80));
console.log('PRUEBA EJERCICIO 5 - Matriz 5x10 con Sumas y Promedios');
console.log('='.repeat(80));

// Probar con matriz aleatoria
const resultado5 = Ejercicio5Service.ejecutar({ generarAleatoria: true });

if (resultado5.success) {
    console.log('\n✅ Ejercicio 5 ejecutado correctamente\n');
    console.log('Matriz generada (5x10):');
    resultado5.output.matriz.forEach((fila, i) => {
        console.log(`Fila ${i + 1}:`, fila.join(', '));
    });
    
    console.log('\n📊 Resultados:');
    console.log('Arreglo A (Sumas por fila):', resultado5.output.A);
    console.log('Arreglo B (Promedios por fila):', resultado5.output.B);
    console.log('Arreglo C (Sumas por columna):', resultado5.output.C);
    console.log('Arreglo D (Promedios por columna):', resultado5.output.D);
} else {
    console.log('❌ Error:', resultado5.error);
}

console.log('\n' + '='.repeat(80));
console.log('PRUEBA EJERCICIO 6 - Análisis de Ventas');
console.log('='.repeat(80));

// Matriz de ventas del ejemplo
const matrizVentas = [
    [5, 16, 10, 12, 24],
    [40, 55, 10, 11, 18],
    [15, 41, 78, 14, 51],
    [35, 22, 81, 15, 12],
    [50, 12, 71, 10, 20],
    [70, 40, 60, 28, 22],
    [50, 50, 50, 36, 25],
    [40, 70, 40, 11, 20],
    [20, 20, 30, 12, 18],
    [10, 40, 32, 13, 16],
    [50, 3, 24, 15, 82],
    [40, 46, 15, 46, 22]
];

const resultado6 = Ejercicio6Service.ejecutar(matrizVentas);

if (resultado6.success) {
    console.log('\n✅ Ejercicio 6 ejecutado correctamente\n');
    
    console.log('📊 Análisis de Ventas:');
    console.log('─'.repeat(50));
    console.log(`💰 Venta Total: $${resultado6.output.ventaTotal}`);
    console.log(`📉 Venta Mínima: $${resultado6.output.ventaMinima.valor} en ${resultado6.output.ventaMinima.mes} (${resultado6.output.ventaMinima.dia})`);
    console.log(`📈 Venta Máxima: $${resultado6.output.ventaMaxima.valor} en ${resultado6.output.ventaMaxima.mes} (${resultado6.output.ventaMaxima.dia})`);
    
    console.log('\n📅 Ventas por Día de la Semana:');
    Object.entries(resultado6.output.ventasPorDia).forEach(([dia, venta]) => {
        console.log(`  ${dia.charAt(0).toUpperCase() + dia.slice(1)}: ${venta}`);
    });
    
    console.log('\n📊 Estadísticas Adicionales:');
    console.log(`  Promedio Mensual: $${resultado6.output.estadisticas.promedioMensual}`);
    console.log(`  Promedio Diario: $${resultado6.output.estadisticas.promedioDiario}`);
    console.log(`  Día con Mayores Ventas: ${resultado6.output.estadisticas.diaConMayoresVentas}`);
    console.log(`  Mes con Mayores Ventas: ${resultado6.output.estadisticas.mesConMayoresVentas}`);
} else {
    console.log('❌ Error:', resultado6.error);
}

console.log('\n' + '='.repeat(80));
console.log('PRUEBAS COMPLETADAS');
console.log('='.repeat(80));
