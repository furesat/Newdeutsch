// Vercel runs api/*.ts as native ESM ("type": "module"): every relative runtime import must
// carry an explicit .js extension, otherwise the function crashes with ERR_MODULE_NOT_FOUND (500).
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { describe, expect, it } from 'vitest';

const IMPORT = /^\s*(import|export)\s+(?!type\b)[^'"]*?from\s+['"](\.[^'"]+)['"]/gm;

function walk(file: string, seen: Set<string>, bad: string[]) {
  if (seen.has(file)) return;
  seen.add(file);
  const src = readFileSync(file, 'utf8');
  for (const m of src.matchAll(IMPORT)) {
    const spec = m[2];
    if (!spec.endsWith('.js')) {
      bad.push(`${file}: ${spec}`);
      continue;
    }
    const target = normalize(join(dirname(file), spec.replace(/\.js$/, '.ts')));
    if (!existsSync(target)) bad.push(`${file}: ${spec} (missing ${target})`);
    else walk(target, seen, bad);
  }
  // Path aliases do not exist at runtime on Vercel.
  for (const m of src.matchAll(/^\s*import\s+(?!type\b)[^'"]*?from\s+['"](@\/[^'"]+)['"]/gm)) bad.push(`${file}: ${m[1]}`);
}

describe('serverless functions load as native ESM', () => {
  it('every relative runtime import from api/ ends with .js and exists', () => {
    const bad: string[] = [];
    const seen = new Set<string>();
    for (const f of readdirSync('api').filter((f) => f.endsWith('.ts'))) walk(join('api', f), seen, bad);
    expect(bad).toEqual([]);
    expect(seen.size).toBeGreaterThan(6);
  });
});
