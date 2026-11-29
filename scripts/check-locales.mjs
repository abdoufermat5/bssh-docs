#!/usr/bin/env node
// Verifies 100% .mdx page parity across English (root) and all translated locales (fr, es, zh-cn).
// Exits with code 1 if any locale is missing an English page or has an orphaned page.

import { readdir } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS_ROOT = fileURLToPath(new URL('../src/content/docs', import.meta.url));
const LOCALES = ['fr', 'es', 'zh-cn'];
const LOCALE_SET = new Set(LOCALES);

async function walkMdx(dir, baseDir = dir, skipTopLevel = null) {
	const entries = await readdir(dir, { withFileTypes: true });
	const files = [];

	for (const entry of entries) {
		if (dir === baseDir && skipTopLevel?.has(entry.name)) {
			continue;
		}
		const fullPath = join(dir, entry.name);
		if (entry.isDirectory()) {
			files.push(...(await walkMdx(fullPath, baseDir, null)));
		} else if (entry.isFile() && entry.name.endsWith('.mdx')) {
			const rel = relative(baseDir, fullPath).split(sep).join('/');
			files.push(rel);
		}
	}

	return files.sort();
}

async function main() {
	const enFiles = await walkMdx(DOCS_ROOT, DOCS_ROOT, LOCALE_SET);
	const enSet = new Set(enFiles);
	let hasErrors = false;

	console.log(`English source pages: ${enFiles.length}`);

	for (const locale of LOCALES) {
		const localeDir = join(DOCS_ROOT, locale);
		let localeFiles = [];
		try {
			localeFiles = await walkMdx(localeDir, localeDir);
		} catch (err) {
			console.error(`[${locale}] Failed to read directory: ${err.message}`);
			hasErrors = true;
			continue;
		}

		const localeSet = new Set(localeFiles);
		const missing = enFiles.filter((file) => !localeSet.has(file));
		const orphaned = localeFiles.filter((file) => !enSet.has(file));

		if (missing.length === 0 && orphaned.length === 0) {
			console.log(`[${locale}] OK (${localeFiles.length} pages)`);
		} else {
			hasErrors = true;
			console.error(`[${locale}] MISMATCH (${localeFiles.length}/${enFiles.length} pages):`);
			for (const file of missing) {
				console.error(`  missing:  ${locale}/${file}`);
			}
			for (const file of orphaned) {
				console.error(`  orphaned: ${locale}/${file}`);
			}
		}
	}

	if (hasErrors) {
		process.exit(1);
	}
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});
