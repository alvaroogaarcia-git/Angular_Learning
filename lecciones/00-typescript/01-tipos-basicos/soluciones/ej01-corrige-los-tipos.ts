/**
 * ✅ Solución · Ejercicio 01 · Corrige los tipos
 */

import { expect, test } from '../../utils/test';

// 1. El valor es un texto → string.
//    Aún mejor: quitar la anotación y dejar que TypeScript la infiera (const appName = 'FinTrack').
const appName: string = 'FinTrack';

// 2. `balance` se infirió como number al inicializarlo con 1000.
//    El error estaba en el valor ('1500' es un texto), no en el tipo.
let balance = 1000;
balance = 1500;

// 3. Unión `string | null`: "puede ser un texto o null".
//    En modo estricto, null solo es válido si el tipo lo permite de forma explícita.
let lastLogin: string | null = null;

// 4. Array de números.
const monthlyBudgets: number[] = [300, 150, 80];

// 5. Los parámetros SIEMPRE se anotan: TypeScript no puede adivinar qué te van a pasar.
//    El retorno se podría inferir, pero en funciones "de negocio" anotarlo es una buena
//    práctica: si te equivocas en la implementación, el error aparece aquí y no donde la usas.
function applyDiscount(price: number, percentage: number): number {
  return price - (price * percentage) / 100;
}

// 6. Una comparación (>) produce un boolean.
function isOverBudget(spent: number, budget: number): boolean {
  return spent > budget;
}

// 7. a) Con el tipo real (string), TypeScript avisa: "Property 'toFixed' does not exist on type 'string'".
//    b) Convertimos a número primero. Number('49.99') → 49.99 → toFixed(2) → "49.99".
//    Lección: `any` no elimina los errores, solo los ESCONDE hasta que el código se ejecuta.
const rawAmount: string = '49.99';
const formattedAmount = Number(rawAmount).toFixed(2);

// ---------------------------------------------------------------------------
// 🧪 Tests
// ---------------------------------------------------------------------------
test('1. appName es "FinTrack"', () => expect(appName).toBe('FinTrack'));
test('2. balance vale 1500', () => expect(balance).toBe(1500));
test('3. lastLogin empieza en null', () => expect(lastLogin).toBe(null));
test('4. monthlyBudgets contiene números', () => expect(monthlyBudgets).toEqual([300, 150, 80]));
test('5. applyDiscount(200, 10) devuelve 180', () => expect(applyDiscount(200, 10)).toBe(180));
test('6. isOverBudget(120, 100) devuelve true', () => expect(isOverBudget(120, 100)).toBe(true));
test('6. isOverBudget(80, 100) devuelve false', () => expect(isOverBudget(80, 100)).toBe(false));
test('7. formattedAmount es "49.99"', () => expect(formattedAmount).toBe('49.99'));
