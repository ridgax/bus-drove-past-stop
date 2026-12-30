import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bus pleads its own case here: cheerfully defensive, blaming the
// passenger's wave for the whole drive-by and taking zero responsibility.
const sentence: string =
  "In my defense, you waved like a flag at a parade, so I assumed you were cheering me on past your stop.";

function validateGate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    throw new Error(`Gate failed: sentence must be 1-200 characters, got ${trimmed.length}.`);
  }
  if (!trimmed.endsWith(".")) {
    throw new Error("Gate failed: sentence must end with a period.");
  }
  const terminators = trimmed.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1) {
    throw new Error(`Gate failed: expected exactly one sentence, found ${terminators.length} terminators.`);
  }
}

validateGate(sentence);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, `${sentence}\n`, "utf8");

console.log(`Wrote ${entryPath} (${sentence.length} characters): ${sentence}`);
