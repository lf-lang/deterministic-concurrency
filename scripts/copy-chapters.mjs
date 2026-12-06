import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const files = [
  ['DeterministicConcurrency_FrontMatter.pdf', 'front-matter.pdf'],
  ['DeterministicConcurrency_Ch2_Concurrency.pdf', 'chapter-2-concurrency.pdf'],
  ['DeterministicConcurrency_Ch7_DE.pdf', 'chapter-7-discrete-event.pdf'],
  ['DeterministicConcurrency_Ch8_Reactors.pdf', 'chapter-8-reactors.pdf'],
];

/** Copy manuscript PDFs from Chapters/ into public/chapters/ for the static site. */
export function copySampleChapters() {
  const outDir = join(root, 'public', 'chapters');
  mkdirSync(outDir, { recursive: true });
  for (const [srcName, destName] of files) {
    const from = join(root, 'Chapters', srcName);
    if (!existsSync(from)) {
      throw new Error(`Missing sample chapter: Chapters/${srcName}`);
    }
    copyFileSync(from, join(outDir, destName));
  }
}
