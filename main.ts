import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const line = 'Stir in one spoonful of chili crisp, and its crunchy garlic, fiery oil, and Sichuan tingle turn thin broth into a glossy, clinging sauce on every springy strand.';

if (line.length === 0 || line.length > 180 || /[\r\n]/.test(line)) {
  throw new Error('Output must be non-empty, at most 180 characters, and contain no line breaks.');
}

if (Buffer.byteLength(line, 'utf8') !== 161) {
  throw new Error('Output must be exactly 161 UTF-8 bytes.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, 'entry.txt'), line, 'utf8');
