/**
 * Ejemplo 01 · Anotaciones, inferencia y tipos primitivos
 *
 * Ejecuta: npm run ejecutar -- 01-tipos-basicos/ejemplos/01-anotaciones-e-inferencia.ts
 *
 * 💡 Truco: en VS Code, pasa el ratón por encima de cualquier variable
 *    para ver el tipo que TypeScript ha inferido.
 */

// `export {}` convierte este archivo en un "módulo": sus variables quedan aisladas
// y no chocan con las de otros archivos. (Lo explicaremos en la lección 10.)
export {};

// ---------------------------------------------------------------------------
// 1. Anotación explícita: `nombre: tipo`
// ---------------------------------------------------------------------------
const appName: string = 'FinTrack'; // Texto
const version: number = 1.0; // Número (entero o decimal, da igual)
const isBeta: boolean = true; // Verdadero o falso

console.log(`${appName} v${version} (beta: ${isBeta})`);

// ---------------------------------------------------------------------------
// 2. Inferencia: TypeScript deduce el tipo por el valor inicial
// ---------------------------------------------------------------------------
let currency = 'EUR'; // Inferido: string
currency = 'USD'; // ✅ Sigue siendo un string
// currency = 100;            // ❌ Descomenta esta línea: Type 'number' is not assignable to type 'string'

// Con `const`, el tipo inferido es el LITERAL exacto, porque nunca podrá cambiar
const defaultCurrency = 'EUR'; // Inferido: "EUR" (no string)
console.log(`Moneda: ${currency} · Moneda por defecto: ${defaultCurrency}`);

// ---------------------------------------------------------------------------
// 3. Números: cuidado con los decimales
// ---------------------------------------------------------------------------
const coffee = 0.1;
const croissant = 0.2;
console.log(`0.1 + 0.2 = ${coffee + croissant}`); // 0.30000000000000004 😬

// Solución habitual con dinero: trabajar en céntimos (números enteros)
const coffeeCents = 10;
const croissantCents = 20;
const totalCents = coffeeCents + croissantCents; // 30, exacto
console.log(`Total: ${(totalCents / 100).toFixed(2)} €`); // toFixed(2) → texto con 2 decimales

// ---------------------------------------------------------------------------
// 4. Arrays tipados
// ---------------------------------------------------------------------------
const expenses: number[] = [12.5, 40, 7.25]; // Solo admite números
expenses.push(3); // ✅
// expenses.push('3');        // ❌ Argument of type 'string' is not assignable to parameter of type 'number'

const categories = ['comida', 'transporte', 'ocio']; // Inferido: string[]
console.log(`Gastos: ${expenses.length} · Categorías: ${categories.join(', ')}`);

// ---------------------------------------------------------------------------
// 5. null en modo estricto: hay que declararlo
// ---------------------------------------------------------------------------
let selectedCategory: string | null = null; // "string o null": aún no se ha elegido
console.log(`Categoría seleccionada: ${selectedCategory}`);

selectedCategory = 'ocio';
// Aquí TypeScript ya sabe que es un string (porque acabamos de asignarlo),
// así que nos deja usar los métodos de string sin quejarse:
console.log(`En mayúsculas: ${selectedCategory.toUpperCase()}`);

// ---------------------------------------------------------------------------
// 6. Funciones: parámetros y retorno tipados (más en la lección 02)
// ---------------------------------------------------------------------------
function formatAmount(amount: number, currencyCode: string): string {
  return `${amount.toFixed(2)} ${currencyCode}`;
}

console.log(formatAmount(1250.5, 'EUR')); // "1250.50 EUR"
// formatAmount('1250', 'EUR');           // ❌ Descomenta: el primer argumento debe ser number
