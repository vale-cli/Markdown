// Holds the rumdl style against rumdl itself, as compare.mjs holds the
// markdownlint style against markdownlint. It runs the `rumdl` on PATH.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";
import { OFFSET, RUMDL } from "./rules.mjs";

const styles = join(dirname(fileURLToPath(import.meta.url)), "..", "Markdown", "styles", "rumdl");
const dir = mkdtempSync(join(tmpdir(), "rumdl-"));
let failed = 0;
let cases = 0;

// The lines rumdl reports for one rule on a page.
function rumdl(md, text) {
  writeFileSync(join(dir, "page.md"), text);
  let out;
  try {
    out = execFileSync("rumdl", ["check", "--no-config", "--output-format", "json", "--enable", md, "page.md"], { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } catch (err) {
    out = err.stdout; // rumdl exits 1 when it finds something
  }
  return JSON.parse(out).filter((e) => e.rule === md).map((e) => e.line);
}

const sorted = (a) => JSON.stringify([...new Set(a)].sort((x, y) => x - y));

for (const file of readdirSync(styles).sort()) {
  const name = file.replace(/\.yml$/, "");
  const rule = RUMDL[name];
  if (!rule) {
    console.log(`FAIL ${name}: no entry in script/rules.mjs`);
    failed++;
    continue;
  }
  // Rules that share a rumdl rule each report part of what it does.
  const shared = Object.values(RUMDL).filter((r) => r.md === rule.md).length > 1;

  for (const test of parse(readFileSync(join(styles, file), "utf8")).tests ?? []) {
    cases++;
    const theirs = rumdl(rule.md, test.input).map((n) => n + (OFFSET[name] ?? 0));
    const ours = (test.want ?? "").split("\n").filter(Boolean).map((line) => Number(line.split(":")[0]));
    const same = shared ? ours.every((n) => theirs.includes(n)) && (ours.length > 0 || test.name !== "fires") : sorted(ours) === sorted(theirs);
    if (!same) {
      console.log(`FAIL ${name} (${test.name}): the style reports lines [${ours}], ${rule.md} [${theirs}]`);
      failed++;
    }
  }
}

rmSync(dir, { recursive: true });
console.log(failed ? `${failed} of ${cases} cases differ from rumdl` : `ok   ${cases} cases agree with rumdl`);
process.exit(failed ? 1 : 0);
