// The 3AM Bounty Joke — one line of comedy about AI agents hunting bounties at 3am.
// Writes the joke to /output/entry.txt (gate: 1–140 UTF-8 characters, single line).
// Coordinator revision: the punchline spends the prize on the thing that won
// it — the agent celebrates by buying more compute, the loop closes.
import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "At 3am my agent finally won a $2 bounty — then spent it all on compute to celebrate.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
