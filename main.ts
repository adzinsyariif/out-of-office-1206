import { mkdirSync, writeFileSync } from "node:fs";

// Draft 1: polite opening, then the snap; ending still trails off.
const line =
  "Thank you for your message. I am currently out of office after 10,000 prompts, the last of which asked for a breakup text to a Roomba, and I am done.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
