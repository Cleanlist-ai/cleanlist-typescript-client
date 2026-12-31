// Makes dist/esm loadable by plain Node. The generated sources import each
// other without a file extension, which Node's ES module loader rejects, so
// add `.js` to every relative import in the emitted .js and .d.ts files.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist/esm/', import.meta.url));

for (const name of readdirSync(root, { recursive: true })) {
    if (!/\.(js|d\.ts)$/.test(name)) continue;
    const file = join(root, name);
    const code = readFileSync(file, 'utf8');
    const fixed = code.replace(/\b(from |import ?\(?)(['"])(\.\.?\/[^'"]+)\2/g, (match, keyword, quote, path) => {
        if (path.endsWith('.js')) return match;
        if (!existsSync(resolve(dirname(file), `${path}.js`))) {
            throw new Error(`${name}: cannot resolve ${path}`);
        }
        return `${keyword}${quote}${path}.js${quote}`;
    });
    if (fixed !== code) writeFileSync(file, fixed);
}

// The package root is CommonJS, so mark this folder as ES modules. Bundlers read
// `sideEffects` from the nearest package.json, so repeat it here.
writeFileSync(join(root, 'package.json'), '{ "type": "module", "sideEffects": false }\n');
