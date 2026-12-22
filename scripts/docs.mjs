// Assemble the three language editions from root-docs with polydoc.
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {buildRootDocs, checkRootDocs, configure, writeRootDocs} from '@ktav-lang/polydoc';

/** Project root. */
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Output paths without language or Markdown suffixes. */
const DOCUMENTS = [
    'README', 'LICENSE', 'THIRD-PARTY-NOTICES', 'libraries/typescript/README',
    'docs/RULE-7-22', 'docs/ZODIAC', 'docs/lessons',
];

/** Generates the root documents, or checks them when `--check` is passed. */
function main() {
    configure({langs: ['en', 'ru', 'he'], rootDocuments: DOCUMENTS});
    const docs = buildRootDocs(ROOT);
    if (!process.argv.includes('--check')) {
        writeRootDocs(ROOT, docs);
        console.log('Markdown written: English, Russian, Hebrew');
        return;
    }
    const problems = checkRootDocs(ROOT, docs);
    if (problems.length > 0) {
        console.error(problems.join('\n'));
        process.exitCode = 1;
    }
}

main();
