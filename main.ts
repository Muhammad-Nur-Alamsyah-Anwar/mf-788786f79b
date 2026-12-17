import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "A single caption-free cartoon frame, no text or numerals. A huge round orange tabby lies belly-up on a rumpled bed, eyes shut, grinning blissfully, drooling, hugging a fish toy. A tiny dented yellow wind-up alarm clock with spindly arms and one crooked bell stands on the cat's chest, braces both feet on its nose and leans back with all its weight to pry one eyelid open; its bell rattles, a spring pops out, its face is red with effort. The cat stays asleep. Warm morning light, bold flat colors, clean silhouettes, exaggerated expressions, simple uncluttered background.";

if (entry.trim().length === 0 || entry.length > 600) {
  throw new Error(`bad entry length: ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
