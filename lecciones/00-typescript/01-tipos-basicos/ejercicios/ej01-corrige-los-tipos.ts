/**
 * ⭐ Ejercicio 01 · Corrige los tipos
 *
 * Este archivo tiene ERRORES DE TIPOS a propósito. Tu misión:
 *   1. Ejecuta: npm run comprobar -- 01-tipos-basicos/ejercicios/ej01-corrige-los-tipos.ts
 *   2. Lee con calma cada error del compilador: te dice el archivo, la línea y el motivo.
 *   3. Corrige el código siguiendo las instrucciones de cada bloque.
 *   4. Repite hasta que no haya errores de tipos y todos los tests pasen (🎉).
 *
 * Reglas:
 *   - NO uses `any` para "silenciar" errores.
 *   - NO modifiques los tests del final.
 */

import { expect, test } from '../../utils/test';

// 1. El nombre de la app es un texto. Corrige la anotación de tipo.
const appName: string = 'FinTrack';

// 2. El saldo es un número y debe acabar valiendo 1500.
//    Corrige la asignación, NO el tipo.
let balance = 1000;
balance = 1500;

// 3. El usuario aún no ha iniciado sesión nunca, así que lastLogin empieza en null.
//    Más adelante guardará una fecha en texto. Corrige el TIPO para que admita ambas cosas.
let lastLogin: string | null = null;

// 4. Los presupuestos mensuales son cantidades numéricas. Corrige la anotación.
const monthlyBudgets: number[] = [300, 150, 80];

// 5. En modo estricto, los parámetros sin tipo dan error ("implicitly has an 'any' type").
//    Añade los tipos a los parámetros y el tipo de retorno.
function applyDiscount(price: number, percentage: number): number {
  return price - (price * percentage) / 100;
}

// 6. Esta función debe indicar SI se ha superado el presupuesto (sí o no).
//    El tipo de retorno es incorrecto: corrígelo.
function isOverBudget(spent: number, budget: number): boolean {
  return spent > budget;
}

// 7. ⚠️ La trampa de `any`: este bloque COMPILA, pero explota al ejecutarse,
//    porque los strings no tienen el método toFixed().
//    a) Cambia `any` por el tipo real del valor y observa cómo TypeScript ahora SÍ detecta el error.
//    b) Arréglalo: convierte el texto a número antes de llamar a toFixed(2). Pista: Number(...)
const rawAmount: string = '49.99';
const formattedAmount = Number(rawAmount).toFixed(2);

// ---------------------------------------------------------------------------
// 🧪 Tests: no los modifiques
// ---------------------------------------------------------------------------
test('1. appName es "FinTrack"', () => expect(appName).toBe('FinTrack'));
test('2. balance vale 1500', () => expect(balance).toBe(1500));
test('3. lastLogin empieza en null', () => expect(lastLogin).toBe(null));
test('4. monthlyBudgets contiene números', () => expect(monthlyBudgets).toEqual([300, 150, 80]));
test('5. applyDiscount(200, 10) devuelve 180', () => expect(applyDiscount(200, 10)).toBe(180));
test('6. isOverBudget(120, 100) devuelve true', () => expect(isOverBudget(120, 100)).toBe(true));
test('6. isOverBudget(80, 100) devuelve false', () => expect(isOverBudget(80, 100)).toBe(false));
test('7. formattedAmount es "49.99"', () => expect(formattedAmount).toBe('49.99'));
