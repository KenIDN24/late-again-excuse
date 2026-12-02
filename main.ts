import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entry = "Sorry I'm late — my neighbor was locked out, so I let him climb through my window and he got stuck, and honestly the fire department was very nice about it.";
mkdirSync(O, { recursive: true });
writeFileSync(O + '/entry.txt', entry);
const back = readFileSync(O + '/entry.txt', 'utf8');
// Sealed gate: 1-159 chars, single line. Verify the exact bytes round-trip.
if (back !== entry) throw new Error('gate failed: output differs from entry');
if (back.length < 1 || back.length > 159 || back.includes('\n')) throw new Error('gate failed: ' + back.length + ' chars');
