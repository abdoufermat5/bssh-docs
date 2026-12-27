#!/usr/bin/env node
// Verify 100% file parity across all 4 locales (en, fr, es, zh-cn) in content/docs/.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(process.cwd(), 'content/docs');
const BASE = 'en';
const LOCALES = ['fr', 'es', 'zh-cn'];

function walk(dir, prefix = '') {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      out.push(...walk(path.join(dir, entry.name), rel));
    } else if (entry.name.endsWith('.mdx') || entry.name === 'meta.json') {
      out.push(rel);
    }
  }
  return out.sort();
}

const baseFiles = new Set(walk(path.join(ROOT, BASE)));
let failed = false;

for (const locale of LOCALES) {
  const dir = path.join(ROOT, locale);
  if (!fs.existsSync(dir)) {
    console.error(`[check-locales] missing locale directory: ${locale}`);
    failed = true;
    continue;
  }
  const files = new Set(walk(dir));
  for (const f of baseFiles) {
    if (!files.has(f)) {
      console.error(`[check-locales] ${locale}: missing ${f}`);
      failed = true;
    }
  }
  for (const f of files) {
    if (!baseFiles.has(f)) {
      console.error(`[check-locales] ${locale}: extra file not in ${BASE}: ${f}`);
      failed = true;
    }
  }
}

if (failed) {
  process.exit(1);
}
console.log(
  `[check-locales] ok (${baseFiles.size} files × ${LOCALES.length + 1} locales = ${baseFiles.size * (LOCALES.length + 1)} verified)`
);
