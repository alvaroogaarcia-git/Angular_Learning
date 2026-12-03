/**
 * Ejemplo 02 · any vs unknown, y narrowing con typeof
 *
 * Ejecuta: npm run ejecutar -- 01-tipos-basicos/ejemplos/02-any-vs-unknown.ts
 */

export {};

// ---------------------------------------------------------------------------
// Simulamos datos que llegan "de fuera": una API, localStorage, un formulario...
// JSON.parse no puede saber qué hay dentro del texto, así que lo que devuelve
// no es seguro. Aquí lo guardamos como `unknown` a propósito.
// ---------------------------------------------------------------------------
const rawFromApi: unknown = JSON.parse('"125.40"'); // ¡La API manda un texto, no un número!

// ---------------------------------------------------------------------------
// ❌ Con `any`, TypeScript deja de ayudarte
// ---------------------------------------------------------------------------
const dangerous: any = rawFromApi;
// Esto compila sin errores... pero si lo descomentas, falla al ejecutar:
// TypeError: dangerous.toFixed is not a function
// console.log(dangerous.toFixed(2));

// ---------------------------------------------------------------------------
// ✅ Con `unknown`, TypeScript te obliga a comprobar el tipo primero
// ---------------------------------------------------------------------------
// rawFromApi.toFixed(2);  // ❌ Error de compilación: 'rawFromApi' is of type 'unknown'

/**
 * Convierte un valor desconocido en un número, o devuelve null si no es posible.
 * El parámetro es `unknown`: aceptamos CUALQUIER cosa, y la revisamos dentro.
 */
function toAmount(value: unknown): number | null {
  // Narrowing: dentro de cada `if`, TypeScript sabe el tipo exacto de `value`
  if (typeof value === 'number') {
    return value; // Aquí `value` es number
  }

  if (typeof value === 'string') {
    // Aquí `value` es string → podemos usar métodos de string con seguridad
    const parsed = Number(value.trim());
    return Number.isNaN(parsed) ? null : parsed; // Number('abc') → NaN
  }

  // Aquí `value` sigue siendo unknown: no sabemos qué es, así que lo rechazamos
  return null;
}

console.log(toAmount(rawFromApi)); // 125.4
console.log(toAmount(42)); // 42
console.log(toAmount('  9.99 ')); // 9.99
console.log(toAmount('hola')); // null
console.log(toAmount(true)); // null

// ---------------------------------------------------------------------------
// void y never
// ---------------------------------------------------------------------------

// void: la función hace algo (un efecto), pero no devuelve un valor útil
function logInfo(message: string): void {
  console.log(`ℹ️  ${message}`);
}

// never: la función NUNCA termina con normalidad (siempre lanza un error)
function fail(message: string): never {
  throw new Error(message);
}

logInfo('Los ejemplos han terminado');
// fail('Algo ha ido mal'); // Descomenta para ver cómo se lanza el error
