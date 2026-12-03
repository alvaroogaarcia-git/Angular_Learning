# 🤝 Guía de trabajo y contribución

Este documento explica cómo se trabaja en el repo: ramas, commits y pull requests. Es el mismo flujo que se usa en equipos profesionales, así que **aprenderlo también forma parte del curso**.

## 🌳 Ramas

| Rama | Para qué sirve | ¿Se fusiona en `main`? |
|---|---|---|
| `main` | Contenido del curso: teoría, ejemplos, enunciados y soluciones de referencia. Siempre estable. | — |
| `leccion/<id>` | Rama temporal para crear o mejorar una lección. Ej.: `leccion/00-02-funciones` | ✅ Sí, mediante pull request |
| `practica` | **Tu** rama personal para resolver los ejercicios | ❌ Nunca |

### 🏋️ Tu rama de práctica

Si resolvieras los ejercicios en `main`, los enunciados quedarían "rellenos" para el resto de la gente. Por eso los resuelves en una rama propia:

```bash
# Crear la rama de práctica (solo la primera vez)
git switch -c practica

# ... resuelves ejercicios ...
git add .
git commit -m "practice(00-01): resuelve ej02 resumen de gastos"
git push -u origin practica   # -u: la primera vez, enlaza tu rama local con la remota

# Cuando haya lecciones nuevas en main, tráelas a tu rama de práctica
git switch practica
git merge main
```

## ✍️ Mensajes de commit

Usamos [Conventional Commits](https://www.conventionalcommits.org/es/): `tipo(ámbito): descripción en español, en imperativo`.

| Tipo | Cuándo usarlo | Ejemplo |
|---|---|---|
| `feat` | Contenido nuevo (lección, ejercicio, funcionalidad de FinTrack) | `feat(00-02): añade lección de funciones` |
| `fix` | Corregir un error | `fix(00-01): corrige test del ej03` |
| `docs` | Cambios solo en textos o documentación | `docs: actualiza índice del README` |
| `refactor` | Mejorar código sin cambiar su comportamiento | `refactor(fintrack): extrae servicio de transacciones` |
| `test` | Añadir o cambiar tests | `test(fintrack): cubre el cálculo del balance` |
| `chore` | Mantenimiento: configuración, dependencias | `chore: actualiza devcontainer` |
| `practice` | Tus soluciones (solo en la rama `practica`) | `practice(00-01): resuelve ej01` |

**Buenas prácticas:**
- Haz commits pequeños: un commit = un cambio con sentido propio.
- Escribe la descripción como una orden: "añade", no "añadido" ni "añadiendo".
- Antes de hacer commit, revisa con `git status` y `git diff --staged` lo que vas a subir.

## 🔁 Flujo para añadir o mejorar una lección

```bash
git switch main
git pull                                   # Trae los últimos cambios
git switch -c leccion/00-02-funciones      # Crea una rama para el trabajo

# ... trabajas y haces commits pequeños ...

cd lecciones/00-typescript
npm run typecheck                          # Todo debe compilar antes de subir
cd ../..

git push -u origin leccion/00-02-funciones
gh pr create --fill                        # Crea el pull request desde la terminal
```

Cuando la integración continua (CI) esté en verde, fusiona el PR desde GitHub y borra la rama.

## 📐 Convenciones de contenido

- **Código en inglés** (variables, funciones, clases, archivos). **Comentarios y textos en español.**
- Cada lección sigue la estructura `README.md` + `ejemplos/` + `ejercicios/` + `soluciones/`.
- Los ejercicios tienen dificultad ⭐, ⭐⭐ o ⭐⭐⭐ e incluyen tests autocomprobables.
- Las soluciones de referencia **deben compilar sin errores** y pasar sus tests.
- Comenta el **por qué**, no solo el **qué**.
