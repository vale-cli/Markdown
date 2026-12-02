// Holds the style's settings against markdownlint's options. Each option
// in settings.mjs is given to markdownlint, and the setting that stands
// for it to the style, over the same pages: the pages every rule is
// tested on, and every Markdown file under the paths given. The two have
// to report the same lines.
//
//   node options.mjs [--rule MD013] [--show 3] [--keep] [path...]
//
// An option with no setting is listed with how many lines it changes of
// what markdownlint reports on those pages: what is lost without it.
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { lint } from "markdownlint/sync";
import { parse } from "yaml";
import { OFFSET, RULES } from "./rules.mjs";
import { SETTINGS } from "./settings.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const pkg = join(here, "..", "Markdown");
const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i < 0 ? fallback : args.splice(i, 2)[1];
};
const only = opt("--rule", "");
const show = Number(opt("--show", "2"));
const keep = args.includes("--keep") && args.splice(args.indexOf("--keep"), 1);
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

// The pages: each rule's cases, and the files given. One that switches
// Vale off, or holds a comment of markdownlint's, is left out.
const skip = /<!--\s*(vale\s+(off|[\w.]+\s*=\s*NO)|markdownlint-)/;
const texts = [];
for (const file of readdirSync(join(pkg, "styles", "markdownlint"))) {
  for (const test of parse(readFileSync(join(pkg, "styles", "markdownlint", file), "utf8")).tests ?? []) {
    if (!test.params) texts.push(test.input);
  }
}
for (const path of args.flatMap((p) => walk(resolve(p), []))) texts.push(readFileSync(path, "utf8"));
const pages = texts.filter((t) => !skip.test(t)).map((text, i) => ({ name: `${String(i).padStart(5, "0")}.md`, text }));
const strings = Object.fromEntries(pages.map((p) => [p.name, p.text]));

const dir = mkdtempSync(join(tmpdir(), "options-"));
mkdirSync(join(dir, "pages"));
for (const p of pages) writeFileSync(join(dir, "pages", p.name), p.text);
const base = readFileSync(join(pkg, ".vale.ini"), "utf8");

// The lines markdownlint reports for a rule, as "page:line". A page it
// stops on is left out of the comparison.
const broken = new Set();
function theirs(md, option) {
  const out = new Set();
  // A rule that reads the page's definitions reports nothing when it is
  // on alone, so those are run with every rule on.
  const config = { default: ["MD052", "MD053", "MD054"].includes(md), [md]: option };
  const add = (results) => {
    for (const [page, errors] of Object.entries(results)) {
      for (const e of errors) if (e.ruleNames[0] === md) out.add(`${page}:${e.lineNumber}`);
    }
  };
  try {
    add(lint({ strings, config, noInlineConfig: true }));
  } catch {
    // markdownlint stops on a page now and then: the rest, a page at a time.
    for (const p of pages) {
      try {
        add(lint({ strings: { [p.name]: p.text }, config, noInlineConfig: true }));
      } catch {
        broken.add(p.name);
      }
    }
  }
  return out;
}

// The lines the style reports for it, with a setting.
function ours(md, setting) {
  // The package's style, and beside it one of the project's own.
  const styles = join(dir, "styles");
  rmSync(styles, { recursive: true, force: true });
  mkdirSync(join(styles, "House"), { recursive: true });
  symlinkSync(join(pkg, "styles", "markdownlint"), join(styles, "markdownlint"));
  for (const [name, body] of Object.entries(setting.rules ?? {})) writeFileSync(join(styles, "House", `${name}.yml`), body);
  // A rule of the project's own stands for the rule it extends.
  const stands = Object.fromEntries(Object.keys(setting.rules ?? {}).map((n) => [`House.${n}`, md]));
  const based = setting.rules ? "markdownlint, House" : "markdownlint";
  // The setting comes after the package's own, as a project's does.
  const [head, ...rest] = base.replace("[*.md]", `[*.md]\nBasedOnStyles = ${based}`).split(/\n(?=\[\*\.md if)/);
  // `tail` is sections of the project's own, after the package's.
  const ini = [`${head}\n${(setting.ini ?? []).join("\n")}\n`, ...rest, setting.tail ?? ""].join("\n");
  writeFileSync(join(dir, ".vale.ini"), `StylesPath = styles\nMinAlertLevel = suggestion\n\n${ini}`);
  let out;
  try {
    out = execFileSync(vale, ["--no-global", "--config", ".vale.ini", "--output", "JSON", "pages"], { cwd: dir, encoding: "utf8", maxBuffer: 1 << 30, stdio: ["ignore", "pipe", "ignore"] });
  } catch (err) {
    out = err.stdout;
  }
  let alerts;
  try {
    alerts = JSON.parse(out);
  } catch {
    return undefined;
  }
  const found = new Set();
  for (const [path, list] of Object.entries(alerts)) {
    const page = path.split(/[\\/]/).pop();
    for (const a of list) {
      const [style, name] = a.Check.split(".");
      const rule = style === "House" ? stands[a.Check] : RULES[name]?.md;
      if (rule === md && !broken.has(page)) found.add(`${page}:${a.Line - (OFFSET[name] ?? 0)}`);
    }
  }
  return found;
}

const where = (key) => {
  const [page, line] = key.split(":");
  return `${page}:${line}: ${JSON.stringify((strings[page].split("\n")[line - 1] ?? "").slice(0, 80))}`;
};

let same = 0;
let differ = 0;
let none = 0;
const defaults = {};
const known = {};
const differing = (a, b) => new Set([...[...a].filter((k) => !b.has(k)), ...[...b].filter((k) => !a.has(k))]);
for (const s of SETTINGS) {
  if (only && s.md !== only) continue;
  const label = `${s.md} ${JSON.stringify(s.option)}`;
  const b = theirs(s.md, s.option);
  if (!s.ini && !s.rules && !s.tail) {
    none++;
    defaults[s.md] ??= theirs(s.md, true);
    const d = defaults[s.md];
    const changed = [...b].filter((k) => !d.has(k)).length + [...d].filter((k) => !b.has(k)).length;
    console.log(`none ${label}: changes ${changed} lines of what markdownlint reports${s.why ? ` (${s.why})` : ""}`);
    continue;
  }
  const a = ours(s.md, s);
  if (!a) {
    differ++;
    console.log(`FAIL ${label}: Vale did not run with this setting`);
    continue;
  }
  // What the two differ on with no option set is not this option's.
  known[s.md] ??= differing(ours(s.md, {}) ?? new Set(), (defaults[s.md] ??= theirs(s.md, true)));
  let extra = [...a].filter((k) => !b.has(k) && !known[s.md].has(k)).sort();
  let lost = [...b].filter((k) => !a.has(k) && !known[s.md].has(k)).sort();
  // The same finding a line apart is the same finding.
  const paired = new Set();
  extra = extra.filter((k) => {
    const [page, line] = k.split(":");
    const twin = [Number(line) - 1, Number(line) + 1].map((n) => `${page}:${n}`).find((t) => lost.includes(t) && !paired.has(t));
    if (twin) paired.add(twin);
    return !twin;
  });
  lost = lost.filter((k) => !paired.has(k));
  // Where markdownlint is known to be wrong, the line is set aside, and
  // counted.
  let aside = 0;
  if (s.aside) {
    const line = (k) => strings[k.split(":")[0]].split("\n")[k.split(":")[1] - 1] ?? "";
    const keep = (k) => !s.aside.test(line(k)) || !++aside;
    extra = extra.filter(keep);
    lost = lost.filter(keep);
  }
  // And a page the two parsers read differently is its lines, whatever
  // the option.
  if (s.apart && extra.length + lost.length <= s.apart) {
    aside += extra.length + lost.length;
    extra = [];
    lost = [];
  }
  if (!extra.length && !lost.length) {
    same++;
    console.log(`ok   ${label}: ${b.size} lines, the same${aside ? `, but for ${aside} set aside (${s.asideWhy})` : ""}`);
    continue;
  }
  differ++;
  console.log(`FAIL ${label}: ${a.size - extra.length} agree, ${extra.length} only the style, ${lost.length} only markdownlint`);
  for (const k of extra.slice(0, show)) console.log(`  + ${where(k)}`);
  for (const k of lost.slice(0, show)) console.log(`  - ${where(k)}`);
}

if (keep) console.log(`the pages are in ${dir}/pages`);
else rmSync(dir, { recursive: true });
console.log(`\n${pages.length} pages: ${same} options have a setting that reports the same, ${differ} differ, ${none} have no setting`);
process.exit(differ ? 1 : 0);
