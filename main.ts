import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short, warm letter to a friend after their first crypto mistake.
// One honest lesson, real encouragement, plain spoken.
const letter = `Hey,

I heard what happened, and I'm sorry. That sick feeling, the replaying it at 2 a.m., the voice saying you should have known better — I've been there too.

Here's the one thing I wish someone had told me: the loss isn't the lesson. The lesson is the size of the bet. Never put in more than you can watch disappear and still sleep. Not timing, not research — size.

You didn't lose your judgment. You bought a cheap education in an expensive market, and the tuition is already paid. Don't pay it twice — not by quitting, not by chasing it back tonight.

Take a breath. One day we'll laugh about this. Until then, I'm here.

— A friend who's been there`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), letter, "utf8");
