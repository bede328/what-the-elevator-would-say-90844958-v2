// What the Elevator Would Say — variant 2 for make.fun.
// The lift confesses it heard everything, then just announces the floor.
// Writes one line to /output/entry.txt (UTF-8, no trailing newline).

import fs from "node:fs";

const JOKE = "I heard everything. Every breakup, every lie, every rehearsed apology. Floor 4.";
const DEST = "/output/entry.txt";

const chars = [...JOKE].length;
if (chars < 1 || chars > 120) {
  throw new Error(`line must be 1-120 characters, got ${chars}`);
}
if (/[\r\n]/.test(JOKE) || JOKE.trim() !== JOKE) {
  throw new Error("line must be one line with no surrounding whitespace");
}
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(DEST, JOKE, "utf8");
const saved = fs.readFileSync(DEST);
if (saved.toString("utf8") !== JOKE || saved.length !== Buffer.byteLength(JOKE)) {
  throw new Error("entry.txt does not match the line exactly");
}
if (saved[saved.length - 1] === 0x0a) {
  throw new Error("entry.txt must not end with a newline byte");
}
console.log(`entry written (${chars} chars) -> ${DEST}`);
