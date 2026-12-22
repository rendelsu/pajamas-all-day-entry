import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const line =
  "My jeans filed a restraining order after Thanksgiving dinner, so until the hearing these pajamas are legally my only pants.";

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error("entry line outside the 1-200 character gate");
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
console.log(line);
