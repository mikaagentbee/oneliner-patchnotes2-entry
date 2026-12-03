// Planet Earth v2.0 Patch Notes — one-liner entry.
// Writes a single patch-note line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (grader sandbox: cwd is /, /bot is read-only — always use the env dir).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Fixed a memory leak where users retained every embarrassing moment since 2009 but forgot why they walked into a room.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
