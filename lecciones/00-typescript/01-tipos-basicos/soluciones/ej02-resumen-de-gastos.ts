/**
 * ✅ Solución · Ejercicio 02 · Resumen de gastos
 *
 * Se muestran dos estilos: con bucles (más explícito) y con métodos de array
 * (más idiomático en TypeScript/JavaScript moderno). Ambos son correctos.
 */

import { expect, test } from '../../utils/test';

// Estilo 1: bucle for...of. Recorre cada elemento del array.
function getTotal(amounts: number[]): number {
  let total = 0; // Inferido como number
  for (const amount of amounts) {
    total += amount;
  }
  return total;
}

// Alternativa idiomática con reduce:
//   return amounts.reduce((sum, amount) => sum + amount, 0);
// El 0 es el valor inicial: así una lista vacía devuelve 0 en lugar de lanzar un error.

function getAverage(amounts: number[]): number {
  // "Guard clause": tratamos primero el caso especial y salimos pronto.
  // Así evitamos dividir 0 / 0, que en JavaScript da NaN (no un error).
  if (amounts.length === 0) {
    return 0;
  }
  return getTotal(amounts) / amounts.length;
}

// El tipo de retorno `number | null` obliga a quien llame a esta función
// a tener en cuenta el caso "no hay datos". Esa es la gracia del modo estricto.
function getMax(amounts: number[]): number | null {
  if (amounts.length === 0) {
    return null;
  }
  // Math.max no acepta un array, pero sí argumentos sueltos: el operador
  // "spread" (...) expande el array. Ojo: Math.max() sin argumentos devuelve -Infinity,
  // por eso el caso vacío se comprueba antes.
  return Math.max(...amounts);
}

// Estilo 2: filter crea un nuevo array solo con los elementos que cumplen la condición.
function countAbove(amounts: number[], threshold: number): number {
  return amounts.filter((amount) => amount > threshold).length;
}

function formatEuros(amount: number): string {
  // toFixed devuelve un string con el número de decimales indicado (y redondea).
  return `${amount.toFixed(2)} €`;
}

// Composición: una función pequeña que reutiliza otras pequeñas.
// Cada pieza se puede probar por separado: así se escribe código mantenible.
function summarize(amounts: number[]): string {
  const total = formatEuros(getTotal(amounts));
  const average = formatEuros(getAverage(amounts));
  return `${amounts.length} gastos · total ${total} · media ${average}`;
}

// ---------------------------------------------------------------------------
// 🧪 Tests
// ---------------------------------------------------------------------------
const expenses = [12.5, 40, 7.25];

test('getTotal suma los gastos', () => expect(getTotal(expenses)).toBeCloseTo(59.75));
test('getTotal de una lista vacía es 0', () => expect(getTotal([])).toBe(0));
test('getAverage calcula la media', () => expect(getAverage(expenses)).toBeCloseTo(19.92));
test('getAverage de una lista vacía es 0', () => expect(getAverage([])).toBe(0));
test('getMax devuelve el mayor', () => expect(getMax(expenses)).toBe(40));
test('getMax funciona con negativos', () => expect(getMax([-5, -2, -9])).toBe(-2));
test('getMax de una lista vacía es null', () => expect(getMax([])).toBe(null));
test('countAbove cuenta los que superan el umbral', () => expect(countAbove(expenses, 10)).toBe(2));
test('countAbove no cuenta los iguales al umbral', () => expect(countAbove(expenses, 40)).toBe(0));
test('formatEuros usa 2 decimales', () => expect(formatEuros(12.5)).toBe('12.50 €'));
test('summarize genera el resumen', () =>
  expect(summarize(expenses)).toBe('3 gastos · total 59.75 € · media 19.92 €'));
