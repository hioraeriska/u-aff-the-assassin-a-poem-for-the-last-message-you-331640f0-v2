import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = [
  "The kettle boiled and went cold again.",
  "In my Notes app, under a list for milk and bread:",
  "come back, come back, the bed is cold on your side,",
  "the dog still waits by the door at six.",
  "The cursor blinked like a held breath.",
  "I deleted it word by word until the page was white,",
  "until the only thing left was the list:",
  "milk, bread, and the shape of a sentence",
  "I will carry to the shop in the morning",
  "and never put in anyone's hands.",
].join("\n");

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), POEM, "utf8");
}

main();
