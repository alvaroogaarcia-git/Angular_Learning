# Lección 01 · Tipos básicos, inferencia, `any` vs `unknown`

> ⏱️ Tiempo estimado: 1–1,5 h · 🎯 Nivel: desde cero

## 🤔 ¿Por qué TypeScript?

JavaScript es un lenguaje de **tipado dinámico**: una variable puede contener un número y, una línea después, un texto. Los errores de tipos solo aparecen **al ejecutar**, a veces en producción y delante del usuario:

```js
// JavaScript
const price = '10';
const total = price * 2 + 1;  // 21... funciona "por casualidad"
const label = price + 1;      // "101" 😱 concatena en lugar de sumar
```

**TypeScript = JavaScript + un sistema de tipos estático.** Describes qué tipo tiene cada cosa y el compilador revisa el código **antes de ejecutarlo**:

```ts
const price: number = '10';
//    ^^^^^ Error: Type 'string' is not assignable to type 'number'.
```

¿Qué ganas?

| Ventaja | En la práctica |
|---|---|
| Errores en tiempo de compilación | Detectas fallos mientras escribes, no cuando el usuario los sufre |
| Autocompletado | El editor sabe qué propiedades y métodos existen |
| Refactorización segura | Cambias un nombre y el compilador te dice todo lo que se rompe |
| Código autodocumentado | La firma `(amount: number): string` ya te explica la función |

### 🧠 Idea clave: los tipos desaparecen al ejecutar

El navegador y Node.js no entienden TypeScript. El código **se transforma en JavaScript** y en esa transformación **se borran todos los tipos** (en inglés, *type erasure*). Esto tiene una consecuencia importante: **los tipos no existen en tiempo de ejecución**. No te protegen de datos externos (una API, un formulario...) que no cumplan lo prometido. Lo veremos con `unknown`.

```
 tu-codigo.ts  ──(tsc comprueba tipos)──►  ✅ / ❌ errores
       │
       └──(tsx / compilador elimina los tipos)──►  JavaScript  ──►  se ejecuta
```

En este curso, `tsc` comprueba los tipos y `tsx` ejecuta. El comando `npm run comprobar` hace las dos cosas.

## 1️⃣ Anotaciones de tipo

La sintaxis es `nombre: tipo`:

```ts
let userName: string = 'Ada';
let age: number = 36;
let isAdmin: boolean = false;
```

## 2️⃣ Inferencia de tipos

Casi nunca hace falta escribir el tipo de una variable: **TypeScript lo deduce** a partir del valor inicial.

```ts
let city = 'Madrid';   // TypeScript infiere: string
city = 42;             // ❌ Error: Type 'number' is not assignable to type 'string'
```

Y con `const` infiere algo todavía más preciso, un **tipo literal**, porque el valor nunca podrá cambiar:

```ts
let a = 'hola';    // tipo: string   (puede cambiar a cualquier otro texto)
const b = 'hola';  // tipo: "hola"   (solo puede ser exactamente "hola")
```

> ✅ **Buena práctica profesional:** deja que TypeScript infiera los tipos de las variables locales, y **anota explícitamente las "fronteras"**: los parámetros de funciones, los valores que devuelven las funciones públicas y los datos que vienen de fuera.

## 3️⃣ Tipos primitivos

| Tipo | Ejemplos | Notas |
|---|---|---|
| `string` | `'hola'`, `"hola"`, `` `Hola ${name}` `` | Las *template strings* (con comillas invertidas) permiten interpolar |
| `number` | `42`, `3.14`, `-1`, `NaN`, `Infinity` | Enteros y decimales son el mismo tipo |
| `boolean` | `true`, `false` | |
| `bigint` | `9007199254740993n` | Enteros enormes (poco frecuente) |
| `symbol` | `Symbol('id')` | Identificadores únicos (poco frecuente) |
| `null` | `null` | "No hay valor", de forma intencionada |
| `undefined` | `undefined` | "Todavía no tiene valor" |

En `number`, recuerda que **los decimales no son exactos**: `0.1 + 0.2` da `0.30000000000000004`. Con dinero, lo habitual es trabajar en céntimos (enteros) o redondear al mostrar.

## 4️⃣ Arrays

Dos sintaxis equivalentes:

```ts
const prices: number[] = [10, 20, 30];       // ✅ la más habitual
const names: Array<string> = ['Ana', 'Luis']; // forma genérica (lección 07)
```

## 5️⃣ `null`, `undefined` y el modo estricto

Con `strict: true` (activado en este curso y en Angular), `null` y `undefined` **no** se pueden asignar a cualquier tipo. Tienes que declararlo de forma explícita con una **unión** (`|`, que veremos a fondo en la lección 04):

```ts
let nickname: string = null;          // ❌ Error en modo estricto
let nickname2: string | null = null;  // ✅ "string o null"
```

Esto elimina la familia de errores más común de JavaScript: `Cannot read properties of undefined`.

## 6️⃣ Tipos especiales: `any`, `unknown`, `void`, `never`

| Tipo | Significado | ¿Cuándo usarlo? |
|---|---|---|
| `any` | "Desactiva el sistema de tipos para este valor" | ❌ Prácticamente nunca. Es una trampa |
| `unknown` | "No sé qué es: compruébalo antes de usarlo" | ✅ Datos externos: APIs, `JSON.parse`, `localStorage`... |
| `void` | "Esta función no devuelve nada útil" | ✅ Tipo de retorno de funciones como `log()` |
| `never` | "Esto nunca puede ocurrir" | Funciones que siempre lanzan un error; casos imposibles (lección 05) |

### `any` vs `unknown`: la diferencia más importante de la lección

```ts
const a: any = 'hola';
a.toFixed(2);   // ✅ compila... y 💥 explota al ejecutar (los strings no tienen toFixed)

const u: unknown = 'hola';
u.toFixed(2);   // ❌ Error de compilación: no sabes qué es, no puedes usarlo

if (typeof u === 'number') {
  u.toFixed(2); // ✅ Dentro del if, TypeScript SABE que u es un number
}
```

Con `any`, TypeScript **deja de ayudarte**. Con `unknown`, te **obliga a comprobar** el tipo antes de usar el valor. Esa comprobación con `typeof` se llama ***narrowing*** (estrechamiento de tipos) y es una de las ideas centrales de TypeScript.

Valores que puede devolver `typeof`: `'string'`, `'number'`, `'boolean'`, `'bigint'`, `'symbol'`, `'undefined'`, `'function'` y `'object'`. Ojo: `typeof null` también devuelve `'object'`, un error histórico de JavaScript.

## 7️⃣ Un adelanto: tipar funciones

Las funciones se ven a fondo en la lección 02, pero las necesitas para los ejercicios:

```ts
//              parámetros tipados          tipo de retorno
//                    ▼                           ▼
function addVat(amount: number, rate: number): number {
  return amount * (1 + rate);
}

addVat(100, 0.21);   // ✅ 121
addVat('100', 0.21); // ❌ Error: '100' es un string
```

## 📂 Ejemplos

Ejecútalos, léelos y **modifícalos** para provocar errores a propósito:

```bash
npm run ejecutar -- 01-tipos-basicos/ejemplos/01-anotaciones-e-inferencia.ts
npm run ejecutar -- 01-tipos-basicos/ejemplos/02-any-vs-unknown.ts
```

## 🏋️ Ejercicios

| Ejercicio | Dificultad | Qué practicas |
|---|---|---|
| [`ej01-corrige-los-tipos.ts`](ejercicios/ej01-corrige-los-tipos.ts) | ⭐ | Leer errores del compilador, anotaciones, `null` en modo estricto |
| [`ej02-resumen-de-gastos.ts`](ejercicios/ej02-resumen-de-gastos.ts) | ⭐⭐ | Arrays tipados, funciones con parámetros y retorno tipados |
| [`ej03-datos-desconocidos.ts`](ejercicios/ej03-datos-desconocidos.ts) | ⭐⭐⭐ | `unknown`, *narrowing* con `typeof`, validación de datos externos |

```bash
npm run comprobar -- 01-tipos-basicos/ejercicios/ej01-corrige-los-tipos.ts
```

Cuando veas `🎉 X/X tests superados`, lo has resuelto. Después compara con [`soluciones/`](soluciones/).

## ✅ Autoevaluación

Antes de pasar a la siguiente lección, deberías poder responder:

1. ¿Por qué los tipos de TypeScript no te protegen de una API que devuelve datos incorrectos?
2. ¿Qué tipo infiere TypeScript para `let x = 5` y para `const y = 5`? ¿Por qué son distintos?
3. ¿Cuándo anotarías el tipo de forma explícita y cuándo dejarías que se infiera?
4. Explica con tus palabras la diferencia entre `any` y `unknown`.
5. ¿Qué significa *narrowing*?
