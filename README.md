# 🅰️ Angular Learning

> Curso práctico y gratuito de **Angular moderno**: de cero a nivel profesional, en español.

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/TU_USUARIO/angular-learning)

Este repositorio es a la vez un **curso** y un **cuaderno de estudio**. Cada lección incluye teoría breve, ejemplos comentados línea a línea, ejercicios con dificultad creciente y soluciones de referencia. A lo largo del curso se construye una aplicación real: **FinTrack**, un dashboard de finanzas personales.

## ✨ Qué hace diferente a este curso

- **Solo Angular moderno.** Standalone components, Signals (`signal`, `computed`, `effect`, `input`, `output`), control de flujo nativo (`@if`, `@for`, `@switch`), `inject()`, zoneless. Los patrones antiguos (`NgModules`, `*ngIf`...) aparecen solo en una lección dedicada a código legado.
- **TypeScript completo antes de Angular.** No se da nada por supuesto.
- **Código en inglés, explicaciones en español.** Así es como se trabaja en la industria.
- **Ejercicios autocomprobables.** Cada ejercicio trae tests: ejecutas un comando y sabes si lo has resuelto.
- **Cero instalación.** Todo funciona en GitHub Codespaces con un clic.

## 🚀 Cómo empezar

### Opción A: GitHub Codespaces (recomendada)

1. Haz un **fork** de este repositorio (botón *Fork*, arriba a la derecha).
2. En tu fork: **Code → Codespaces → Create codespace on main**.
3. Espera a que termine de configurarse (la primera vez tarda unos minutos).
4. Abre `lecciones/00-typescript/README.md` y empieza.

> 💡 Codespaces tiene una cuota gratuita mensual. Usa la máquina de 2 núcleos y **detén el Codespace** cuando termines (*Codespaces → Stop*).

### Opción B: en tu ordenador

Necesitas [Node.js LTS](https://nodejs.org) y Git.

```bash
git clone https://github.com/TU_USUARIO/angular-learning.git
cd angular-learning
npm install -g @angular/cli
npm install --prefix lecciones/00-typescript
```

## 📚 Índice del curso

La hoja de ruta completa está en [`docs/roadmap.md`](docs/roadmap.md).

| Módulo | Contenido | Estado |
|---|---|---|
| [00 · TypeScript](lecciones/00-typescript/) | Todo el TypeScript que necesitas, de cero a avanzado | 🚧 En curso |
| 01 · Fundamentos de Angular | Componentes, plantillas, Signals, control de flujo, inputs/outputs | ⏳ Pendiente |
| 02 · Arquitectura | Servicios, `inject()`, routing, formularios, pipes y directivas | ⏳ Pendiente |
| 03 · Datos | HTTP, `resource`, interceptores, RxJS esencial, persistencia | ⏳ Pendiente |
| 04 · Calidad profesional | Rendimiento, testing con Vitest, arquitectura por features, despliegue | ⏳ Pendiente |
| 05 · Avanzado | SSR e hidratación, gestión de estado, accesibilidad, i18n, código legado | ⏳ Pendiente |

## 🧭 Cómo estudiar cada lección

Todas las lecciones tienen la misma estructura:

```
NN-nombre-de-la-leccion/
├── README.md      → Teoría: el "por qué" y el "para qué"
├── ejemplos/      → Código mínimo y comentado. Léelo y ejecútalo.
├── ejercicios/    → ⭐ básico · ⭐⭐ intermedio · ⭐⭐⭐ reto
└── soluciones/    → Soluciones de referencia (¡míralas solo después de intentarlo!)
```

1. Lee el `README.md` de la lección.
2. Ejecuta y modifica los ejemplos.
3. Resuelve los ejercicios **en tu rama `practica`** (mira [CONTRIBUTING.md](CONTRIBUTING.md#-tu-rama-de-práctica)), para que `main` conserve los enunciados intactos.
4. Compara tu solución con la de referencia. Si la tuya es distinta pero los tests pasan, ¡también vale!

## 🏗️ Estructura del repositorio

```
angular-learning/
├── .devcontainer/     → Configuración de Codespaces
├── .github/workflows/ → Integración continua (comprueba que las soluciones compilan)
├── docs/              → Hoja de ruta y guías
├── lecciones/         → El curso, módulo a módulo
└── workspace/         → Workspace de Angular (se crea en el módulo 01)
    └── projects/
        ├── playground/  → App para ejecutar ejemplos y ejercicios de Angular
        └── fintrack/    → El proyecto del curso
```

## 🤝 Contribuir

¿Has encontrado un error o tienes una idea para un ejercicio? Lee [CONTRIBUTING.md](CONTRIBUTING.md).

## 📄 Licencia

[MIT](LICENSE): puedes usar, copiar y adaptar este material libremente citando la fuente.
