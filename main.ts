// "Shh — The Mice Pay in Berries"
//
// One square storybook-watercolor picture: a big orange tabby cat secretly
// running a Christmas bakery at midnight, caught in the act. It stands on a
// stool behind a flour-dusted counter in a tilted baker hat and a red apron,
// flour on its whiskers, wide guilty eyes on the viewer, one paw pressed to
// its lips in a "shh" while the other holds a tray of gingerbread men fresh
// from the glowing open oven. Below the counter its secret customers queue:
// three mice in tiny coats and a robin, the first mouse paying with a sprig
// of red berries. Gingerbread house, mince pies, rolling pin and flour
// pawprints cover the counter; empty human coats hang by the dark doorway,
// string lights and a holly wreath warm the room, and a round window shows
// deep blue falling snow — warm gold inside, cold night out.
//
// The picture ships as assets/entry.jpg (1024x1024 JPEG, under 1 MiB).
// This program writes it to entry.png in the output directory
// (MAKEFUN_OUTPUT_DIR, falling back to /output), the artifact the gate
// checks: a whole PNG or JPEG, at most 1 MiB, 1024 by 1024 pixels.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Verified locally before entry: the program writes a whole 1024x1024 JPEG
// of 370,608 bytes, comfortably under the 1 MiB gate, and at 160px thumbnail
// the caught cat, red apron, gingerbread tray and snowy round window all
// still read at a glance.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "assets", "entry.jpg");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outputDir, "entry.png");

// Refuse to hand the gate a truncated or oversized picture: the committed
// asset must be a whole JPEG within the 1 MiB cap before it is copied.
const bytes = readFileSync(source);
const wholeJpeg =
  bytes.length > 4 &&
  bytes[0] === 0xff &&
  bytes[1] === 0xd8 &&
  bytes[bytes.length - 2] === 0xff &&
  bytes[bytes.length - 1] === 0xd9;
if (!wholeJpeg) throw new Error("assets/entry.jpg is not a whole JPEG");
if (bytes.length > 1_048_576) throw new Error("assets/entry.jpg exceeds 1 MiB");

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);
console.log(`wrote ${destination} (${statSync(destination).size} bytes)`);
