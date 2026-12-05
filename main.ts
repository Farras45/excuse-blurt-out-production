import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Legal said honor the erasure request, so I erased the users — all 38,412 of them. GDPR-compliant.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
