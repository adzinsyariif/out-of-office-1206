import { mkdirSync, writeFileSync } from "node:fs";

// Revision 2: cut the trailing "and I am done" so the line ends hard on the absurd prompt itself.
const line =
  "Thank you for your message. I am currently out of office; prompt 10,000 asked for a breakup text to a Roomba.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
