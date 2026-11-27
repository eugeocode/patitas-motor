const Nodo = require("../src/Nodo");

// 1. Crear los tres nodos con las atenciones clínicas de Lola (gata, 4 años)
const nodo1 = new Nodo({
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
});

const nodo2 = new Nodo({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

const nodo3 = new Nodo({
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

// 2. Enlazar los nodos manualmente en orden cronológico
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

// Referencia al primer nodo de la lista
const cabeza = nodo1;

// 3. Primer recorrido: imprimir cada atención en orden cronológico
console.log("=== HISTORIAL CLÍNICO DE LOLA (GATA, 4 AÑOS) ===");
let actual = cabeza;
let numeroAtencion = 1;

while (actual !== null) {
    const atencion = actual.dato;
    console.log(
        `${numeroAtencion}. [${atencion.fecha}] ${atencion.motivo} - ${atencion.veterinario} ($${atencion.costo.toLocaleString("es-CO")})`
    );
    actual = actual.siguiente;
    numeroAtencion++;
}

// 4. Segundo recorrido: calcular el costo total del historial
let costoTotal = 0;
actual = cabeza;

while (actual !== null) {
    costoTotal += actual.dato.costo;
    actual = actual.siguiente;
}

console.log(`\nCosto total del historial: $${costoTotal.toLocaleString("es-CO")}`);

// 5. Demostración de enlace perdido (Paso 6)
console.log("\n=== SIMULACIÓN: ENLACE PERDIDO (cabeza.siguiente = null) ===");
cabeza.siguiente = null;

actual = cabeza;
while (actual !== null) {
    const atencion = actual.dato;
    console.log(`[${atencion.fecha}] ${atencion.motivo} - $${atencion.costo.toLocaleString("es-CO")}`);
    actual = actual.siguiente;
}