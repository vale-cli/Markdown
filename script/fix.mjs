// Holds the styles' fixes against the tools' own. Each tool rule is taken
// in turn: a page is fixed by the tool, with that rule alone, and by the
// style's rules that stand for it, with `vale fix --apply`, and the two
// have to leave the same page. Both are run until nothing more changes.
//
//   node fix.mjs [--rule MD009] [--show 3] [--dump dir] [path...]
//
// With no paths, the pages are the ones each rule is tested on. With
// paths, every Markdown file under them. A rule with no fix here is
// listed, not failed: the count is what is left to do.
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { applyFixes } from "markdownlint";
import { lint } from "markdownlint/sync";
import { parse } from "yaml";
import { RULES, RUMDL } from "./rules.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const styles = join(here, "..", "Markdown", "styles");
const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i < 0 ? fallback : args.splice(i, 2)[1];
};
const only = opt("--rule", "");
const show = Number(opt("--show", "2"));
const dump = opt("--dump", "");
const vale = process.env.VALE ?? "vale";

function walk(path, out) {
  if (statSync(path).isDirectory()) {
    for (const name of readdirSync(path)) {
      if (name !== "node_modules" && name !== ".git") walk(join(path, name), out);
    }
  } else if (path.endsWith(".md")) {
    out.push(path);
  }
  return out;
}
// A page that switches Vale off is left out: nothing is fixed there, by
// the author's own choice.
const off = /<!--\s*vale\s+(off|[\w.]+\s*=\s*NO)\s*-->/;
const corpus = args
  .flatMap((p) => walk(resolve(p), []))
  .map((p) => readFileSync(p, "utf8"))
  .filter((text) => !off.test(text));

const run = (cmd, argv, cwd) => {
  try {
    return execFileSync(cmd, argv, { cwd, encoding: "utf8", maxBuffer: 1 << 30, stdio: ["ignore", "pipe", "ignore"] });
  } catch (err) {
    return err.stdout;
  }
};

// The rules of a style, read once: which have a fix, and their cases. A
// fix is an action, or what a script says each match should be.
const read = (style, table) =>
  Object.keys(table).map((name) => {
    const rule = parse(readFileSync(join(styles, style, `${name}.yml`), "utf8"));
    return { style, name, ...table[name], fixes: Boolean(rule.action) || /\bfix:/.test(rule.script ?? ""), tests: rule.tests ?? [] };
  });
const rules = [...read("markdownlint", RULES), ...read("rumdl", RUMDL)];

// A page fixed by markdownlint, with one rule.
function markdownlint(md, options, text) {
  for (let pass = 0; pass < 10; pass++) {
    // With every rule on, and this one's findings kept: a rule that reads
    // the page's definitions reports nothing when it is on alone.
    const config = { default: true, [md]: options ?? true };
    const errors = lint({ strings: { page: text }, config, noInlineConfig: true }).page.filter((e) => e.ruleNames[0] === md);
    const fixed = applyFixes(text, errors);
    if (fixed === text) break;
    text = fixed;
  }
  return text;
}

// Pages fixed in place by a command, until none of them changes.
function settle(dir, names, fix) {
  for (let pass = 0; pass < 10; pass++) {
    const before = names.map((n) => readFileSync(join(dir, n), "utf8"));
    fix();
    if (names.every((n, i) => readFileSync(join(dir, n), "utf8") === before[i])) break;
  }
  return names.map((n) => readFileSync(join(dir, n), "utf8"));
}

let failed = 0;
let agreed = 0;
const unfixed = [];
const groups = new Map();
for (const rule of rules) {
  if (rule.off) continue;
  const key = `${rule.style}:${rule.md}`;
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(rule);
}

for (const [key, group] of [...groups].sort()) {
  const [style, md] = key.split(":");
  if (only && md !== only) continue;
  const pages = corpus.length ? corpus : group.flatMap((r) => r.tests.filter((t) => !t.params).map((t) => t.input));
  if (!pages.length) continue;

  const dir = mkdtempSync(join(tmpdir(), "fix-"));
  mkdirSync(join(dir, "pages"));
  const names = pages.map((_, i) => `pages/${String(i).padStart(4, "0")}.md`);
  const reset = () => pages.forEach((text, i) => writeFileSync(join(dir, names[i]), text));

  // What the tool makes of each page.
  let theirs;
  if (style === "markdownlint") {
    theirs = pages.map((text) => markdownlint(md, group[0].options, text));
  } else {
    reset();
    theirs = settle(dir, names, () => run("rumdl", ["check", "--fix", "--no-config", "--enable", md, "pages"], dir));
  }
  const toolFixes = theirs.filter((t, i) => t !== pages[i]).length;

  // What the style makes of it, with the rules that stand for this one.
  reset();
  const on = group.map((r) => `${r.style}.${r.name} = YES`).join("\n");
  writeFileSync(join(dir, ".vale.ini"), `StylesPath = ${styles}\nMinAlertLevel = suggestion\n\n[*.md]\n${on}\n`);
  const ours = settle(dir, names, () => run(vale, ["--no-global", "--config", ".vale.ini", "fix", "--apply", "pages"], dir));
  rmSync(dir, { recursive: true });

  const differ = pages.map((_, i) => i).filter((i) => ours[i] !== theirs[i]);
  if (!group.some((r) => r.fixes)) {
    if (toolFixes) unfixed.push(`${md} (${group.map((r) => r.name).join(", ")}): the tool fixes ${toolFixes} of ${pages.length} pages`);
    continue;
  }
  if (!differ.length) {
    agreed++;
    console.log(`ok   ${md}: ${pages.length} pages, ${toolFixes} fixed, the same`);
    continue;
  }
  failed++;
  console.log(`FAIL ${md} (${group.map((r) => r.name).join(", ")}): ${differ.length} of ${pages.length} pages differ`);
  if (dump) {
    // Each page that differs, as it was and as each left it, to compare.
    mkdirSync(dump, { recursive: true });
    for (const i of differ) {
      writeFileSync(join(dump, `${md}-${i}.was.md`), pages[i]);
      writeFileSync(join(dump, `${md}-${i}.style.md`), ours[i]);
      writeFileSync(join(dump, `${md}-${i}.tool.md`), theirs[i]);
    }
  }
  for (const i of differ.slice(0, show)) {
    const a = ours[i].split("\n");
    const b = theirs[i].split("\n");
    const at = a.findIndex((line, n) => line !== b[n]);
    const n = at < 0 ? a.length : at;
    console.log(`  page ${i}, line ${n + 1}:`);
    console.log(`    was    ${JSON.stringify(pages[i].split("\n")[n] ?? "")}`);
    console.log(`    style  ${JSON.stringify(a[n] ?? "")}`);
    console.log(`    tool   ${JSON.stringify(b[n] ?? "")}`);
  }
}

if (unfixed.length) {
  console.log(`\nNo fix yet, where the tool has one:`);
  for (const line of unfixed) console.log(`  ${line}`);
}
console.log(`\n${agreed} rules fix as their tool does, ${failed} differ, ${unfixed.length} have no fix yet`);
process.exit(failed ? 1 : 0);
