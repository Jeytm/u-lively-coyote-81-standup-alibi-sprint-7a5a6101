import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry I missed standup — my cat walked across my keyboard at 8:58, joined the call as me, and got promoted to scrum master before I woke up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
