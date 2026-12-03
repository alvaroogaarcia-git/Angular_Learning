// Ejecuta TODAS las soluciones de referencia del módulo y falla si algún test no pasa.
// Lo usa la integración continua para garantizar que las soluciones publicadas son correctas.
//
// Uso: npm run soluciones

import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const moduleRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Busca recursivamente los archivos .ts dentro de carpetas llamadas "soluciones"
function findSolutions(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.name === 'node_modules') return [];
    if (entry.isDirectory()) return findSolutions(path);
    return path.includes('/soluciones/') && entry.name.endsWith('.ts') ? [path] : [];
  });
}

const files = findSolutions(moduleRoot).sort();
let failed = 0;

for (const file of files) {
  console.log(`\n📄 ${relative(moduleRoot, file)}`);
  const result = spawnSync('tsx', [file], { stdio: 'inherit', cwd: moduleRoot, shell: true });
  if (result.status !== 0) failed++;
}

console.log(`\n${failed === 0 ? '✅' : '❌'} ${files.length - failed}/${files.length} soluciones correctas\n`);
process.exit(failed === 0 ? 0 : 1);
