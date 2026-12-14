// The alarm clock speaks for itself: it rang, got overruled by
// snooze, and treated that treaty as binding on both parties.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "I did ring at seven, but you hit snooze with the confidence of a man signing a treaty, so I respected the agreement and went back to sleep too.";

const MAX_CHARS = 200;

function insist(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

// One line, under the 200-character cap, no links.
insist(line.length >= 40, "too short to land");
insist(line.length <= MAX_CHARS, `over ${MAX_CHARS} chars: ${line.length}`);
insist(!/[\r\n]/.test(line), "must stay on one line");
insist(line.trim() === line, "no padded edges");
insist(!line.includes("  "), "no double spaces");
insist(line.endsWith("."), "end it like you mean it");
insist(!/https?:|www\./i.test(line), "no links");

// Plain ASCII only, so it pastes cleanly into any chat box.
insist(/^[\x20-\x7e]+$/.test(line), "plain ASCII only");

// The clock's own voice: first person, its ring, your snooze, the treaty.
insist(line.startsWith("I did ring"), "the clock defends itself first");
insist(line.includes("snooze"), "name the snooze");
insist(line.includes("treaty"), "the treaty is the punchline");
insist(line.includes("went back to sleep too"), "the clock slept in as well");
insist(!line.includes("!"), "a treaty is signed calmly, not shouted");

const outputDir: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, "entry.txt");
const payload = line + "\n";
writeFileSync(target, payload, "utf8");

const roundTrip = readFileSync(target, "utf8");
insist(roundTrip === payload, "entry.txt differs from the line");

process.stdout.write(payload);
