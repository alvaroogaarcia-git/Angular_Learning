/**
 * ⭐⭐⭐ Ejercicio 03 · Datos desconocidos
 *
 * Situación real: FinTrack importa gastos desde un archivo o una API externa.
 * No controlas esos datos: pueden llegar números, textos con coma decimal,
 * valores vacíos o directamente basura. Por eso entran como `unknown`.
 *
 * Tu misión: implementar dos funciones de validación robustas usando narrowing.
 * Las firmas ya están tipadas: el reto está en la lógica y en convencer a TypeScript.
 *
 * Ejecuta: npm run comprobar -- 01-tipos-basicos/ejercicios/ej03-datos-desconocidos.ts
 *
 * Reglas:
 *   - Prohibido `any` y prohibido usar `as` (aserciones de tipo). Solo narrowing.
 */

import { expect, test } from '../../utils/test';

/**
 * Convierte un valor desconocido en una cantidad numérica válida.
 *
 * Reglas:
 *   - number  → se devuelve tal cual, SIEMPRE que sea finito.
 *               NaN o Infinity → lanza un Error.
 *   - string  → se aceptan formatos como "12.5", "12,50", " 7 ", "49,99 €" o "49,99€":
 *               quita los espacios y el símbolo €, y cambia la coma decimal por un punto.
 *               Si el resultado está vacío o no es un número válido → lanza un Error.
 *   - cualquier otro tipo (boolean, null, undefined, objetos...) → lanza un Error.
 *
 * Los mensajes de error deben ser descriptivos, por ejemplo:
 *   "Cantidad no válida: "abc""
 *
 * 💡 Pistas: typeof, Number(), Number.isFinite(), string.replace() / replaceAll(), string.trim()
 */
function parseAmount(value: unknown): number {
  throw new Error('TODO');
}

/**
 * Convierte una lista desconocida en una lista de cantidades.
 *
 *   - Si `values` no es un array → lanza un Error.
 *   - Si algún elemento no es válido → lanza un Error (el de parseAmount sirve).
 *
 * 💡 typeof no distingue arrays (typeof [] === 'object'). Busca Array.isArray().
 * 🧠 Pregunta extra: pasa el ratón por encima de `values` después de Array.isArray().
 *    ¿Qué tipo tiene? ¿Por qué podría ser un problema? Explícalo en un comentario.
 */
function parseAmounts(values: unknown): number[] {
  throw new Error('TODO');
}

// ---------------------------------------------------------------------------
// 🧪 Tests: no los modifiques
// ---------------------------------------------------------------------------
test('número válido', () => expect(parseAmount(42.5)).toBe(42.5));
test('cero es válido', () => expect(parseAmount(0)).toBe(0));
test('negativo es válido (devoluciones)', () => expect(parseAmount(-10)).toBe(-10));
test('NaN no es válido', () => expect(() => parseAmount(NaN)).toThrow());
test('Infinity no es válido', () => expect(() => parseAmount(Infinity)).toThrow());
test('texto con punto', () => expect(parseAmount('12.5')).toBe(12.5));
test('texto con coma decimal', () => expect(parseAmount('12,50')).toBe(12.5));
test('texto con espacios', () => expect(parseAmount('  7 ')).toBe(7));
test('texto con símbolo €', () => expect(parseAmount('49,99 €')).toBe(49.99));
test('texto con € pegado', () => expect(parseAmount('49,99€')).toBe(49.99));
test('texto vacío no es válido', () => expect(() => parseAmount('   ')).toThrow());
test('texto no numérico no es válido', () => expect(() => parseAmount('abc')).toThrow());
test('boolean no es válido', () => expect(() => parseAmount(true)).toThrow());
test('null no es válido', () => expect(() => parseAmount(null)).toThrow());
test('undefined no es válido', () => expect(() => parseAmount(undefined)).toThrow());
test('objeto no es válido', () => expect(() => parseAmount({ amount: 5 })).toThrow());
test('parseAmounts convierte una lista mixta', () =>
  expect(parseAmounts([10, '2,5', ' 3 €'])).toEqual([10, 2.5, 3]));
test('parseAmounts acepta una lista vacía', () => expect(parseAmounts([])).toEqual([]));
test('parseAmounts rechaza lo que no es un array', () =>
  expect(() => parseAmounts('10,20')).toThrow());
test('parseAmounts rechaza elementos inválidos', () =>
  expect(() => parseAmounts([10, 'abc'])).toThrow());
