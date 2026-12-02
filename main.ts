import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-280 chars, not only whitespace.
// One line: the excuse the microwave gives when the food comes out cold
// but the plate has been turning the whole time.
const MAX_CHARS = 280;

// Winner-study rounds 3-4: premise fresh - "microwave's excuse" has 0 hits
// in used-premises.md (the one microwave mention is a roast-agent metaphor,
// a different premise) and the dev leaderboard hides entry texts (blind
// rounds), so no board collision could be read. Shells copied: (1) fridge
// witness voice - first-person appliance, specific scene, short kicker;
// (2) "logged it as a smoothie / Delete this text" - evidence + deadpan
// relabel; (3) patch-note two-twist shape - fix, then a worse truth.
// Concrete object: the soup, the plate, 47 laps. The joke turns on the
// plate spinning vs. the food heating - the microwave thinks spinning IS
// the job. Countable absurdity: 3 minutes, 47 laps, 2 beeps. Kicker:
// "spinning the plate like that's the job" - short, ends on the twist,
// no explanation. Cold soup relabelled gazpacho is the second beat:
// gazpacho IS cold soup, so the excuse is technically true. Length check:
// 149 chars = 53.2% of the 280 gate, inside the 50-65% winner band.
const ENTRY =
  "Three minutes, 47 laps, two beeps \u2014 and your soup is still cold in the middle, so I'm calling it gazpacho and spinning the plate like that's the job.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
