// Holds the style against markdownlint itself. Each rule carries the pages
// it is tested on; markdownlint is run over the same pages with the rule
// that one stands for, and has to report the same lines.
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { lint } from "markdownlint/sync";
import { parse } from "yaml";
import { OFFSET, RULES } from "./rules.mjs";

const styles = join(dirname(fileURLToPath(import.meta.url)), "..", "Markdown", "styles", "markdownlint");
let failed = 0;
let cases = 0;

for (const file of readdirSync(styles).sort()) {
  const name = file.replace(/\.yml$/, "");
  const rule = RULES[name];
  if (!rule) {
    console.log(`FAIL ${name}: no entry in script/rules.mjs`);
    failed++;
    continue;
  }
  const offset = OFFSET[name] ?? 0;

  for (const test of parse(readFileSync(join(styles, file), "utf8")).tests ?? []) {
    cases++;
    // A case that holds the rule to one way holds markdownlint to it too:
    // an option here has the name of the `style` it stands for.
    let options = test.params?.prefer ? { style: test.params.prefer } : rule.options;
    // An outline is given to markdownlint as the list it is.
    if (test.params?.headings) {
      options = { headings: test.params.headings.split(";").map((h) => h.trim()), match_case: test.params.match_case === "true" };
    }
    // A parameter that stands for one of markdownlint's options.
    if (test.params?.title_level) options = { level: Number(test.params.title_level) };
    if (test.params?.allowed) options = { allowed_elements: test.params.allowed.split(",").map((e) => e.trim()) };
    if (test.params?.br_spaces) options = { br_spaces: Number(test.params.br_spaces) };
    const config = { default: true, [rule.md]: options ?? true };
    const theirs = lint({ strings: { page: test.input }, config })
      .page.filter((e) => e.ruleNames[0] === rule.md)
      .map((e) => e.lineNumber + offset);
    const ours = (test.want ?? "")
      .split("\n")
      .filter(Boolean)
      .map((line) => Number(line.split(":")[0]));

    const same = (a, b) => JSON.stringify([...new Set(a)].sort((x, y) => x - y)) === JSON.stringify([...new Set(b)].sort((x, y) => x - y));
    if (!same(ours, theirs)) {
      console.log(`FAIL ${name} (${test.name}): the style reports lines [${ours}], ${rule.md} [${theirs}]`);
      failed++;
    }
  }
}

console.log(failed ? `${failed} of ${cases} cases differ from markdownlint` : `ok   ${cases} cases agree with markdownlint`);
process.exit(failed ? 1 : 0);
