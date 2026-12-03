/**
 * ✅ Solución · Ejercicio 03 · Datos desconocidos
 */

import { expect, test } from '../../utils/test';

function parseAmount(value: unknown): number {
  // Rama 1 · number. Tras este typeof, TypeScript sabe que `value` es number.
  if (typeof value === 'number') {
    // Number.isFinite descarta NaN, Infinity y -Infinity de una vez.
    if (!Number.isFinite(value)) {
      throw new Error(`Cantidad no válida: ${value}`);
    }
    return value;
  }

  // Rama 2 · string. Aquí `value` es string: podemos usar sus métodos sin miedo.
  if (typeof value === 'string') {
    const normalized = value
      .replaceAll('€', '') // Quita el símbolo de euro
      .replaceAll(',', '.') // Coma decimal → punto (lo que entiende Number)
      .trim(); // Quita espacios al principio y al final

    // ⚠️ Trampa: Number('') devuelve 0, no NaN. Por eso el vacío se rechaza a mano.
    if (normalized === '') {
      throw new Error(`Cantidad no válida: "${value}"`);
    }

    const parsed = Number(normalized);
    if (!Number.isFinite(parsed)) {
      throw new Error(`Cantidad no válida: "${value}"`);
    }
    return parsed;
  }

  // Rama 3 · cualquier otra cosa. `value` sigue siendo unknown.
  // String(value) convierte cualquier valor a texto para el mensaje de error.
  throw new Error(`Tipo de cantidad no soportado: ${typeof value} (${String(value)})`);
}

function parseAmounts(values: unknown): number[] {
  if (!Array.isArray(values)) {
    throw new Error(`Se esperaba una lista de cantidades, pero se recibió: ${typeof values}`);
  }

  // 🧠 Respuesta a la pregunta extra:
  // Array.isArray() estrecha `unknown` a `any[]`, no a `unknown[]`. Es una limitación
  // histórica de los tipos de TypeScript, y es peligrosa: cada elemento sería `any` y
  // TypeScript dejaría de protegernos sin que nos diéramos cuenta.
  // Solución: asignarlo a una variable anotada como `unknown[]`, que vuelve a ser seguro.
  const items: unknown[] = values;

  // map aplica parseAmount a cada elemento y devuelve un nuevo array con los resultados.
  // Si algún elemento es inválido, parseAmount lanza el error y map se detiene.
  return items.map((item) => parseAmount(item));
}

// ---------------------------------------------------------------------------
// 🧪 Tests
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
