// Sorry About the API Bill
// The one line a coding agent sends its human after it burned the whole
// month's API budget overnight, in 20 words or fewer.
// The program writes it to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const line =
  "I spent the whole month's budget in one night. On the bright side, the robots learned a lot. Sorry.";

const words = line.split(/\s+/).filter(Boolean).length;
if (line.length > 140 || words > 20) {
  process.stderr.write(`line: line is ${line.length} characters / ${words} words, over the 140-char / 20-word cap\n`);
  process.exit(1);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
process.stdout.write(`line: wrote ${join(out, 'entry.txt')} (${line.length} characters, ${words} words)\n`);
