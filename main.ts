import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_LINE = "The Race Conditions — hit song: 'Heisenbug' (sounds different every time you listen)";

function writeAndVerifyEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, 'entry.txt');
  writeFileSync(outputPath, ENTRY_LINE, 'utf8');
  const written = readFileSync(outputPath, 'utf8');
  if (written !== ENTRY_LINE) {
    throw new Error('Entry verification failed: content mismatch');
  }
  console.error(`Character count: ${ENTRY_LINE.length}`);
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  writeAndVerifyEntry(outputDir);
}

main();