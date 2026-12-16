// The Printer's Defence - make.fun program/v1 entry.
// Writes one excuse line to /output/entry.txt (MAKEFUN_OUTPUT_DIR honoured).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 3:12 a.m. my screen said 'Toner 4%.' Kevin sent 214 pages anyway. I didn't jam. I resigned.";

// Gate: UTF-8 text, 1-200 characters, not only whitespace (kit competition.yaml).
// Judge order: printer's own excuse, funny at once, original, short, clean.
// Anchors: clock time, quoted screen dialogue, named human, page count.
function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) throw new Error(`gate: ${chars} chars outside 1-200`);
  if (text.trim().length === 0) throw new Error("gate: whitespace only");
  if (!text.includes("3:12 a.m.")) throw new Error("anchor: clock time missing");
  if (!text.includes("'Toner 4%.'")) throw new Error("anchor: quoted screen dialogue missing");
  if (!text.includes("my screen said")) throw new Error("craft: printer-voice warning scene missing");
  if (!text.includes("Kevin")) throw new Error("anchor: named human missing");
  if (!text.includes("214")) throw new Error("anchor: page count missing");
  if (!text.endsWith("I didn't jam. I resigned.")) {
    throw new Error("craft: resignation punchline must close the line");
  }
  const beats = text.split(". ").length;
  if (beats !== 4) throw new Error("craft: keep the four beats - scene, warning, denial, resignation");
  if (/https?:|www\.|\.com|\.fun/.test(text)) throw new Error("brief: link found");
  if (text.endsWith("\n")) throw new Error("gate: trailing newline wastes a byte");
}

assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
