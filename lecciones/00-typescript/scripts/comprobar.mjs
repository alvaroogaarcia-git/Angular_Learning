// Comprueba un archivo .ts en dos pasos:
//   1) Errores de tipos (tsc), con la configuración estricta del módulo.
//   2) Si no hay errores, lo ejecuta (tsx) para que se vean sus tests o su salida.
//
// Uso (desde lecciones/00-typescript o cualquier subcarpeta):
//   npm run comprobar -- 01-tipos-basicos/ejercicios/ej01-corrige-los-tipos.ts

import { spawnSync } from 'node:child_process';
import { existsSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const moduleRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const input = process.argv[2];

if (!input) {
  console.error('❗ Indica el archivo. Ejemplo:\n   npm run comprobar -- 01-tipos-basicos/ejemplos/01-anotaciones-e-inferencia.ts');
  process.exit(1);
}

// npm ejecuta los scripts desde la carpeta del package.json; INIT_CWD es la carpeta
// donde TÚ escribiste el comando, así las rutas relativas funcionan desde cualquier sitio.
const file = resolve(process.env.INIT_CWD ?? process.cwd(), input);
if (!existsSync(file)) {
  console.error(`❗ No existe el archivo: ${file}`);
  process.exit(1);
}

// tsc no permite combinar un tsconfig con un archivo suelto, así que creamos
// un tsconfig temporal que hereda las opciones del módulo y solo incluye ese archivo.
const tmpConfig = resolve(moduleRoot, 'tsconfig.comprobar.json');
writeFileSync(
  tmpConfig,
  JSON.stringify({ extends: './tsconfig.json', include: [], files: [relative(moduleRoot, file)] }),
);

console.log(`\n🔎 Comprobando tipos: ${relative(moduleRoot, file)}`);
const typecheck = spawnSync('tsc', ['-p', tmpConfig, '--pretty'], { stdio: 'inherit', cwd: moduleRoot, shell: true });
rmSync(tmpConfig, { force: true });

if (typecheck.status !== 0) {
  console.log('\n❌ Hay errores de tipos. Corrígelos y vuelve a comprobar.\n');
  process.exit(1);
}
console.log('✅ Sin errores de tipos\n');

console.log('▶️  Ejecutando...\n');
const run = spawnSync('tsx', [file], { stdio: 'inherit', cwd: moduleRoot, shell: true });
process.exit(run.status ?? 1);
