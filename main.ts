import { mkdirSync, writeFileSync } from "node:fs";

// Final: "will not be returning" sharpens the snap in flat corporate wording; punchline still lands last.
const line =
  "Thank you for your message. I am out of office and will not be returning; prompt 10,000 asked for a breakup text to a Roomba.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
