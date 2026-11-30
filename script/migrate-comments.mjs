// Rewrites markdownlint's inline comments as Vale's, in place, keeping every
// line where it is: `<!-- markdownlint-disable MD013 -->` becomes
// `<!-- vale markdownlint.LineLength = NO -->`.
//
//     node script/migrate-comments.mjs .vale.ini docs
//
// The configuration says which rules the project runs. A rule of
// markdownlint's is often several here, and a comment must switch back on
// only the ones that were on. A rule the project extends in a style of its
// own goes by the name it has there.
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { ALIASES, RULES } from "./rules.mjs";

const STYLE = "markdownlint";

// The rules a configuration leaves on, and the project's own names for the
// ones it extends.
export function project(ini) {
  const text = readFileSync(ini, "utf8");
  const on = new Set(Object.keys(RULES).filter((name) => !RULES[name].off));
  for (const [, rule, value] of text.matchAll(new RegExp(`^${STYLE}\\.(\\w+)\\s*=\\s*(YES|NO)\\s*$`, "gm"))) {
    if (value === "YES") on.add(rule);
    else on.delete(rule);
  }
  const own = {};
  const styles = text.match(/^StylesPath\s*=\s*(.+)$/m);
  if (styles) {
    for (const file of walk(join(dirname(ini), styles[1].trim()), ".yml")) {
      const m = readFileSync(file, "utf8").match(new RegExp(`^extends:\\s*${STYLE}\\.(\\w+)\\s*$`, "m"));
      const style = basename(dirname(file));
      if (m && style !== STYLE) {
        own[m[1]] = `${style}.${basename(file, ".yml")}`;
        on.add(m[1]);
      }
    }
  }
  return { on, own };
}

function walk(dir, ext) {
  let out = [];
  let names = [];
  try {
    names = readdirSync(dir);
  } catch {
    return out;
  }
  for (const name of names) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out = out.concat(walk(path, ext));
    else if (path.endsWith(ext)) out.push(path);
  }
  return out;
}

// markdownlint's rule for a name a comment gives: `MD013` or `line-length`.
function ruleOf(name) {
  const upper = name.toUpperCase();
  if (ALIASES[upper]) return upper;
  return Object.keys(ALIASES).find((md) => ALIASES[md].includes(name.toLowerCase()));
}

const pattern = /<!--\s*markdownlint-(disable-next-line|disable-line|disable|enable)((?:\s+[\w-]+)*)\s*-->/g;

// The text with its comments rewritten, for a project that runs `on`.
export function migrate(text, { on, own }) {
  const comments = (names, value) => {
    if (names.length === 0) return `<!-- vale ${STYLE} = ${value} -->`;
    const mds = names.map(ruleOf).filter(Boolean);
    const rules = Object.keys(RULES).filter((rule) => mds.includes(RULES[rule].md) && on.has(rule));
    return rules.map((rule) => `<!-- vale ${own[rule] ?? `${STYLE}.${rule}`} = ${value} -->`).join(" ");
  };

  const lines = text.split("\n");
  const after = {};
  lines.forEach((line, i) => {
    let lead = "";
    lines[i] = line.replace(pattern, (whole, kind, list) => {
      const names = list.split(/\s+/).filter(Boolean);
      // A comment about rules the project doesn't run is left as it is:
      // taking it out could leave a blank line that ends a block.
      if (comments(names, "NO") === "") return whole;
      if (kind === "disable") return comments(names, "NO");
      if (kind === "enable") return comments(names, "YES");
      if (kind === "disable-next-line") {
        after[i + 1] = comments(names, "YES");
        return comments(names, "NO");
      }
      // disable-line: off before the line's text, and on again after it.
      lead = comments(names, "NO");
      after[i] = comments(names, "YES");
      return "";
    });
    if (lead) lines[i] = `${lead} ${lines[i].trimEnd()}`;
  });
  for (const [i, end] of Object.entries(after)) {
    if (i < lines.length && end) lines[i] = `${lines[i]} ${end}`;
  }
  return lines.join("\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [ini, ...roots] = process.argv.slice(2);
  if (!ini || roots.length === 0) {
    console.error("usage: node migrate-comments.mjs <.vale.ini> <folder>...");
    process.exit(2);
  }
  const settings = project(ini);
  let changed = 0;
  for (const root of roots) {
    for (const file of walk(root, ".md")) {
      const text = readFileSync(file, "utf8");
      if (!text.includes("markdownlint-")) continue;
      const next = migrate(text, settings);
      if (next !== text) {
        writeFileSync(file, next);
        changed++;
      }
    }
  }
  console.log(`${changed} files rewritten`);
}
