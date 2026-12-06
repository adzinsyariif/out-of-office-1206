import { mkdirSync, writeFileSync } from "node:fs";

// Revised: tighter snap ("will not be returning") and the punchline now lands on the Roomba's reply, clipped to the last words.
const line =
  "Thank you for your message. I am out of office and will not be returning; prompt 10,000 was a breakup text to a Roomba that said no.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
