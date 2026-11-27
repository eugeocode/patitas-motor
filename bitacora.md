# Bitácora de Ingeniería — Patitas Motor

## MiniReto 1: El nodo como pieza mínima de una lista enlazada

### 1. Modelo de datos de una atención clínica
Cada nodo (`Nodo`) almacena dos propiedades:
* **`dato`**: Objeto con la información de la atención veterinaria (`fecha`, `motivo`, `veterinario`, `costo`).
* **`siguiente`**: Referencia (puntero) al siguiente objeto `Nodo` en la cadena, o `null` si es el último registro.

### 2. Diagrama de nodos y flechas (Historial de Lola — Gata, 4 años)

```text
  cabeza
    │
    ▼
┌───────────────────────────────────────┐     ┌───────────────────────────────────────┐     ┌───────────────────────────────────────┐
│                 NODO 1                │     │                 NODO 2                │     │                 NODO 3                │
├───────────────────────────────────────┤     ├───────────────────────────────────────┤     ├───────────────────────────────────────┤
│ dato:                                 │     │ dato:                                 │     │ dato:                                 │
│   fecha: "02/02"                      │     │   fecha: "15/03"                      │     │   fecha: "20/05"                      │
│   motivo: "Vacunación"                │     │   motivo: "Control de peso"           │     │   motivo: "Limpieza dental"           │
│   veterinario: "Dra. Ríos"            │     │   veterinario: "Dr. Gómez"            │     │   veterinario: "Dra. Ríos"            │
│   costo: 85000                        │     │   costo: 40000                        │     │   costo: 150000                       │
├───────────────────────────────────────┤     ├───────────────────────────────────────┤     ├───────────────────────────────────────┤
│ siguiente: ───────────────────────────┼────►│ siguiente: ───────────────────────────┼────►│ siguiente: null                       │
└───────────────────────────────────────┘     └───────────────────────────────────────┘     └───────────────────────────────────────┘