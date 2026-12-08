// One Sentence That Fixes Coding Agents.
//
// This program writes a single system-prompt line for AI coding agents
// to /output/entry.txt. The line targets a real, everyday failure mode:
// the broken verification loop — an agent reporting "tests pass" for a
// test run it never actually performed.
//
// The fix is a mechanism, not a motto: before the agent may say it is
// done, it must run the tests and paste the command and its output, so
// the claim is backed by evidence in the same message.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Before you say done, run the tests and paste the command and its output — a result you did not run is a claim, not a pass.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate requires 1–200 characters of non-whitespace UTF-8 text.
// Fail loudly here instead of shipping an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  console.error(`Line is ${LINE.length} characters; the gate needs 1–200.`);
  process.exit(1);
}

try {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, LINE, "utf8");
} catch (error) {
  console.error(`Failed to write ${OUT_FILE}:`, error);
  process.exit(1);
}
