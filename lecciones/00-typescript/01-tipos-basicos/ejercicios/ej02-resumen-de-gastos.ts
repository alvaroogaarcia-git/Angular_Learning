/**
 * ⭐⭐ Ejercicio 02 · Resumen de gastos
 *
 * Vas a escribir las primeras funciones "de negocio" de FinTrack: cálculos sobre
 * una lista de gastos.
 *
 * Para cada función:
 *   1. Añade el tipo de los parámetros y el tipo de retorno (los indica la descripción).
 *   2. Sustituye el `throw new Error('TODO')` por la implementación.
 *
 * Ejecuta: npm run comprobar -- 01-tipos-basicos/ejercicios/ej02-resumen-de-gastos.ts
 *
 * Reglas:
 *   - Prohibido `any`.
 *   - Puedes usar bucles `for...of` o métodos de array (reduce, filter, Math.max...).
 *     Si no conoces los métodos de array, un bucle es perfectamente válido.
 */

import { expect, test } from '../../utils/test';

/**
 * Suma todas las cantidades.
 * Recibe: un array de números · Devuelve: un número
 * Una lista vacía suma 0.
 */
function getTotal(amounts: number[]): number {
  let total : number = 0; // Acumulador
  for (const n of amounts){
    total = total + n;
  }
  return total;
  // throw new Error('TODO');
}

/**
 * Calcula la media de las cantidades.
 * Recibe: un array de números · Devuelve: un número
 * Para una lista vacía devuelve 0 (¡no dividas entre cero!).
 * 💡 Reutiliza getTotal().
 */
function getAverage(amounts: number[]): number {
  if (amounts.length === 0){
    return 0;
  }
  return getTotal(amounts) / amounts.length;
}

/**
 * Devuelve el gasto más alto.
 * Recibe: un array de números · Devuelve: un número, o null si la lista está vacía
 * 💡 El tipo de retorno debe reflejar que puede devolver null.
 */
function getMax(amounts: number[]) : number | null {
  if(amounts.length === 0){
    return null;
  }
  return Math.max(...amounts);
}

/**
 * Cuenta cuántos gastos superan (estrictamente) un umbral.
 * Recibe: un array de números y el umbral (número) · Devuelve: un número
 */
function countAbove(amounts: number[], threshold: number):number {
  return amounts.filter((amount) => amount > threshold).length;
}

/**
 * Formatea una cantidad con 2 decimales y el símbolo del euro.
 * Recibe: un número · Devuelve: un texto
 * Ejemplo: 12.5 → "12.50 €"
 */
function formatEuros(amount: number): string {
  return `${amount.toFixed(2)} €`;
}

/**
 * Genera un resumen en una línea, reutilizando las funciones anteriores.
 * Recibe: un array de números · Devuelve: un texto
 * Ejemplo: [12.5, 40, 7.25] → "3 gastos · total 59.75 € · media 19.92 €"
 */
function summarize(amounts: number[]): string {
  const total = formatEuros(getTotal(amounts));
  const average = formatEuros(getAverage(amounts));
  return `${amounts.length} gastos · total ${total} · media ${average}`;
}

// ---------------------------------------------------------------------------
// 🧪 Tests: no los modifiques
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
