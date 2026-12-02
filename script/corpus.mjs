// Holds the styles against the tools on real pages, where compare.mjs
// holds each rule against its own cases. Every Markdown file under the
// paths given is linted three ways, with each tool's defaults, and the
// lines each rule reports are counted: by both, by the style alone, and
// by the tool alone. A finding the two report a line apart counts as one
// they agree on.
//
//   node corpus.mjs [--tool markdownlint] [--rule MD013] [--show 5] path...
//
// markdownlint's own comments are ignored, as the style ignores them.
// Pages that switch Vale off with a comment are left out.
// It exits 0 whatever it finds: it is a measure, not a test.
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { lint } from "markdownlint/sync";
import { OFFSET, RULES, RUMDL } from "./rules.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const pkg = join(here, "..", "Markdown");
const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i < 0 ? fallback : args.splice(i, 2)[1];
};
const only = opt("--rule", "");
const tool = opt("--tool", "");
const show = Number(opt("--show", "3"));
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

// The pages are copied to a folder of their own, so that no configuration
// near them is read.
// A page that switches Vale off isn't held against the tool: the style
// says nothing there by the author's own choice.
const off = /<!--\s*vale\s+(off|[\w.]+\s*=\s*NO)\s*-->/;
const sources = args.flatMap((p) => walk(resolve(p), [])).filter((p) => !off.test(readFileSync(p, "utf8")));
const dir = mkdtempSync(join(tmpdir(), "corpus-"));
mkdirSync(join(dir, "pages"));
const pages = sources.map((src, i) => {
  const name = `${String(i).padStart(4, "0")}.md`;
  cpSync(src, join(dir, "pages", name));
  return { src, name, text: readFileSync(src, "utf8") };
});

// The package's own configuration, with the styles named.
const ini = readFileSync(join(pkg, ".vale.ini"), "utf8").replace("[*.md]", "[*.md]\nBasedOnStyles = markdownlint, rumdl");
writeFileSync(join(dir, ".vale.ini"), `StylesPath = ${join(pkg, "styles")}\nMinAlertLevel = suggestion\n\n${ini}`);

const run = (cmd, argv) => {
  try {
    return execFileSync(cmd, argv, { cwd: dir, encoding: "utf8", maxBuffer: 1 << 30, stdio: ["ignore", "pipe", "ignore"] });
  } catch (err) {
    return err.stdout;
  }
};

// found[tool][MDnnn] is a set of "page:line".
const found = { ours: {}, theirs: {} };
const names = {};
const add = (side, md, page, line, name) => {
  (found[side][md] ??= new Set()).add(`${page}:${line}`);
  if (name) names[`${md}:${page}:${line}`] = name;
};

const out = run(vale, ["--no-global", "--config", ".vale.ini", "--output", "JSON", "pages"]);
let ours;
try {
  ours = JSON.parse(out);
} catch {
  // Vale stopped: what it said is why.
  console.error(out);
  process.exit(2);
}
// A rule that fails on a page takes the page's other findings with it.
const errors = run(vale, ["--no-global", "--config", ".vale.ini", "--output", "line", "pages"]).split("\n").filter((l) => /:E\d+:/.test(l));
for (const e of new Set(errors)) console.log(`ERROR ${e}`);
for (const [path, alerts] of Object.entries(ours)) {
  const page = path.split(/[\\/]/).pop();
  for (const a of alerts) {
    const [style, name] = a.Check.split(".");
    const rule = style === "rumdl" ? RUMDL[name] : RULES[name];
    if (rule) add("ours", `${style}:${rule.md}`, page, a.Line - (OFFSET[name] ?? 0), name);
  }
}

const strings = Object.fromEntries(pages.map((p) => [p.name, p.text]));
for (const [page, errors] of Object.entries(lint({ strings, config: { default: true }, noInlineConfig: true }))) {
  for (const e of errors) add("theirs", `markdownlint:${e.ruleNames[0]}`, page, e.lineNumber);
}

const mine = new Set(Object.values(RUMDL).filter((r) => !r.off).map((r) => r.md));
for (const e of JSON.parse(run("rumdl", ["check", "--no-config", "--output-format", "json", "pages"]) || "[]")) {
  if (mine.has(e.rule)) add("theirs", `rumdl:${e.rule}`, e.file.split(/[\\/]/).pop(), e.line);
}

const src = Object.fromEntries(pages.map((p) => [p.name, p]));
const where = (key) => {
  const [page, line] = key.split(":");
  return `    ${src[page].src}:${line}: ${(src[page].text.split("\n")[line - 1] ?? "").slice(0, 90)}`;
};

let both = 0;
let alone = 0;
let missed = 0;
let near = 0;
const keys = [...new Set([...Object.keys(found.ours), ...Object.keys(found.theirs)])].sort();
for (const key of keys) {
  if (only && !key.endsWith(only)) continue;
  if (tool && !key.startsWith(`${tool}:`)) continue;
  const a = found.ours[key] ?? new Set();
  const b = found.theirs[key] ?? new Set();
  let extra = [...a].filter((k) => !b.has(k)).sort();
  let lost = [...b].filter((k) => !a.has(k)).sort();
  // The same finding a line apart is the same finding: an underlined
  // heading reported on its underline, say, and on its text.
  const paired = new Set();
  extra = extra.filter((k) => {
    const [page, line] = k.split(":");
    const twin = [Number(line) - 1, Number(line) + 1].map((n) => `${page}:${n}`).find((t) => lost.includes(t) && !paired.has(t));
    if (twin) paired.add(twin);
    return !twin;
  });
  lost = lost.filter((k) => !paired.has(k));
  near += paired.size;
  both += a.size - extra.length;
  alone += extra.length;
  missed += lost.length;
  if (!extra.length && !lost.length) continue;
  console.log(`${key}: ${a.size - extra.length} agree, ${extra.length} only the style, ${lost.length} only the tool`);
  for (const k of extra.slice(0, show)) console.log(`  + ${where(k).trim()}  (${names[`${key}:${k}`]})`);
  for (const k of lost.slice(0, show)) console.log(`  - ${where(k).trim()}`);
}

rmSync(dir, { recursive: true });
console.log(`${pages.length} pages: ${both} findings agree${near ? ` (${near} of them a line apart)` : ""}, ${alone} only the style, ${missed} only the tool`);
