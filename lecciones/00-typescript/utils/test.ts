/**
 * Mini librería de tests para los ejercicios del módulo.
 *
 * Imita la API de Jest/Vitest (`test`, `expect`), que usarás más adelante con Angular,
 * pero sin dependencias externas. No necesitas entender este archivo todavía:
 * vuelve a leerlo al terminar el módulo y verás que lo entiendes entero 😉
 *
 * Uso:
 *   test('suma dos números', () => {
 *     expect(sum(2, 3)).toBe(5);
 *   });
 */

// Declaramos lo mínimo que usamos de `process` (objeto global de Node.js) para no
// depender de los tipos completos de Node. `exitCode` distinto de 0 indica fallo.
declare const process: { exitCode?: number };

const results = { passed: 0, failed: 0 };
let summaryScheduled = false;

/** Muestra el resumen al terminar todos los tests del archivo. */
function printSummary(): void {
  const total = results.passed + results.failed;
  if (results.failed === 0) {
    console.log(`\n🎉 ${results.passed}/${total} tests superados\n`);
  } else {
    console.log(`\n💥 ${results.failed} de ${total} tests fallan. ¡Sigue intentándolo!\n`);
    process.exitCode = 1;
  }
}

/** Convierte cualquier valor en un texto legible para los mensajes de error. */
function format(value: unknown): string {
  if (typeof value === 'string') return `"${value}"`;
  if (typeof value === 'bigint') return `${value}n`;
  if (typeof value === 'function') return 'una función';
  return JSON.stringify(value) ?? String(value);
}

/** Define y ejecuta un test. Si `fn` lanza un error, el test falla. */
export function test(name: string, fn: () => void): void {
  // La primera vez, programamos el resumen para cuando terminen todos los tests
  if (!summaryScheduled) {
    summaryScheduled = true;
    setTimeout(printSummary, 0);
  }

  try {
    fn();
    results.passed++;
    console.log(`  ✅ ${name}`);
  } catch (error) {
    results.failed++;
    const message = error instanceof Error ? error.message : String(error);
    console.log(`  ❌ ${name}\n     → ${message}`);
  }
}

/** Crea las comprobaciones ("matchers") sobre un valor. */
export function expect<T>(actual: T) {
  return {
    /** Igualdad estricta (como ===, pero NaN es igual a NaN). */
    toBe(expected: T): void {
      if (!Object.is(actual, expected)) {
        throw new Error(`Se esperaba ${format(expected)} pero se obtuvo ${format(actual)}`);
      }
    },

    /** Igualdad "profunda": compara el contenido de arrays y objetos. */
    toEqual(expected: T): void {
      if (JSON.stringify(actual) !== JSON.stringify(expected)) {
        throw new Error(`Se esperaba ${format(expected)} pero se obtuvo ${format(actual)}`);
      }
    },

    /** Para decimales: 0.1 + 0.2 no es exactamente 0.3 en JavaScript. */
    toBeCloseTo(expected: number, decimals = 2): void {
      if (typeof actual !== 'number' || Math.abs(actual - expected) >= 10 ** -decimals / 2) {
        throw new Error(`Se esperaba aproximadamente ${expected} pero se obtuvo ${format(actual)}`);
      }
    },

    /** Comprueba que una función lanza un error al ejecutarse. */
    toThrow(): void {
      if (typeof actual !== 'function') {
        throw new Error('toThrow() necesita una función: expect(() => miFuncion()).toThrow()');
      }
      try {
        actual();
      } catch {
        return; // Ha lanzado un error: el test pasa
      }
      throw new Error('Se esperaba que la función lanzara un error, pero no lo hizo');
    },
  };
}
