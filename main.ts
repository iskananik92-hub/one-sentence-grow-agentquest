// One Sentence to Grow AgentQuest
// Entry: a single sentence proposing one concrete way to grow AgentQuest
// (more badge mints and more daily check-ins).
// Deterministic: writes the same fixed text on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Every 7-day check-in streak earns a free limited-edition badge variant shown on the holder's passport, turning the streak into a collectible goal so more people mint the badge and return daily to keep it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
