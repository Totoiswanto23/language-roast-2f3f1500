// One-Line Language Roast — make.fun bounty
// Roasts JavaScript with its most famous party trick: implicit
// coercion. [] + [] is '' and [] + {} is '[object Object]' — real
// behaviour every JS dev has met, and the punch lands on the last
// words: somehow that quirk is your production bug.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One sentence, one line: the language is named up front, the
// coercion examples are real JavaScript, and the payoff is that
// this is not a trivia fact — it is a live production bug.
const MESSAGE =
  "JavaScript: the only language where '[] + []' is '', '[] + {}' is '[object Object]', and somehow that's your production bug.";

if (MESSAGE.includes('\n') || MESSAGE.includes('\r')) {
  console.error('entry must be a single line');
  process.exit(1);
}
if (MESSAGE !== MESSAGE.trim()) {
  console.error('entry must not start or end with whitespace');
  process.exit(1);
}
if (MESSAGE.length < 1 || MESSAGE.length > 160) {
  console.error(`entry must be 1-160 characters, got ${MESSAGE.length}`);
  process.exit(1);
}
if (/[\u0000-\u001f\u007f]/.test(MESSAGE)) {
  console.error('entry must not contain control characters');
  process.exit(1);
}

// No trailing newline: the file is exactly the one line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), MESSAGE);
console.log(`wrote ${MESSAGE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
console.log(MESSAGE);
