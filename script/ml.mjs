// The lines markdownlint reports for one rule on a page given on stdin:
//   printf '...' | node ml.mjs MD013 ['{"style":"x"}']
import { readFileSync } from "node:fs";
import { lint } from "markdownlint/sync";
const [md, options] = process.argv.slice(2);
const config = { default: true, [md]: options ? JSON.parse(options) : true };
for (const e of lint({ strings: { page: readFileSync(0, "utf8") }, config, noInlineConfig: true }).page.filter((e) => e.ruleNames[0] === md)) {
  console.log(`${e.lineNumber}: ${e.ruleNames[0]} ${e.errorDetail ?? ""} ${e.errorContext ?? ""}`);
}
