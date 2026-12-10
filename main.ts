// One Sentence to Grow AgentQuest — make.fun entry.
// Writes a single sentence: one concrete growth idea for AgentQuest,
// tying the daily check-in loop to badge mints.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Award one passport stamp per daily check-in, and let a full week of stamps fuse into a limited streak badge that can only be earned — never bought — so skipping a day delays a mint.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
