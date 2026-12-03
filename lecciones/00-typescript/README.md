# Módulo 00 · TypeScript

Angular está escrito en TypeScript y se programa en TypeScript. Este módulo cubre **todo** el lenguaje que vas a necesitar, desde lo más básico hasta los tipos avanzados que encontrarás en el código de Angular y de sus librerías.

> 🎯 **Requisito previo:** saber programar un poco en cualquier lenguaje (variables, condicionales, bucles, funciones). Si conoces JavaScript, avanzarás más rápido, pero no es imprescindible.

## 📋 Lecciones

| # | Lección | Ejercicios |
|---|---|---|
| 01 | [Tipos básicos, inferencia, `any` vs `unknown`](01-tipos-basicos/) | ⭐ ⭐⭐ ⭐⭐⭐ |
| 02 | Funciones | ⏳ |
| 03 | Objetos, arrays y tuplas; `type` vs `interface` | ⏳ |
| 04 | Uniones, intersecciones y *narrowing* | ⏳ |
| 05 | Enums, `as const` y uniones discriminadas | ⏳ |
| 06 | Clases | ⏳ |
| 07 | Genéricos | ⏳ |
| 08 | Utility types, `keyof`, `typeof` | ⏳ |
| 09 | Tipos avanzados y `satisfies` | ⏳ |
| 10 | Módulos ES | ⏳ |
| 11 | Asincronía | ⏳ |
| 12 | Decoradores y `tsconfig` | ⏳ |
| 13 | 🏁 Proyecto final | ⏳ |

## 🛠️ Comandos del módulo

Ejecútalos dentro de `lecciones/00-typescript/`:

```bash
cd lecciones/00-typescript
npm install          # Solo la primera vez (en Codespaces ya se hace solo)

# Comprueba los tipos de un archivo y, si no hay errores, lo ejecuta (con sus tests)
npm run comprobar -- 01-tipos-basicos/ejercicios/ej01-corrige-los-tipos.ts

# Lo mismo, pensado para los ejemplos
npm run ejecutar -- 01-tipos-basicos/ejemplos/01-anotaciones-e-inferencia.ts

# Comprueba los tipos de todo el módulo (sin los ejercicios)
npm run typecheck

# Ejecuta los tests de todas las soluciones de referencia
npm run soluciones
```

> 💡 El `--` separa los argumentos de npm de los argumentos del script: todo lo que va detrás se le pasa a nuestro script.

## ⚙️ Configuración

El archivo [`tsconfig.json`](tsconfig.json) usa las **mismas opciones estrictas que un proyecto Angular nuevo**. Es más exigente que la configuración por defecto, a propósito: así te acostumbras desde el primer día a trabajar como en un proyecto real.
