// Writes OPTIONS.md from settings.mjs: each option markdownlint has, and
// the setting that stands for it. options.mjs is what holds each setting
// to its option; this only writes them down.
//
//   node options-doc.mjs
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SETTINGS } from "./settings.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const fence = (lang, body) => `\`\`\`${lang}\n${body.trim()}\n\`\`\`\n`;
// An option as a `.markdownlint.json` writes it.
const written = (option) => JSON.stringify(option).replace(/^\{|\}$/g, "").replace(/,"/g, ', "').replace(/":/g, '": ');

const out = [
  "# markdownlint's options",
  "",
  "<!-- Written by script/options-doc.mjs from script/settings.mjs. -->",
  "",
  "Each option `markdownlint` 0.42 has, and the setting that stands for it",
  "in `.vale.ini`. `script/options.mjs` gives each option to `markdownlint`",
  "and its setting to the style, over the same pages, and the two have to",
  "report the same lines.",
  "",
  "A setting goes under the pages it is for, after `BasedOnStyles`:",
  "",
  fence("ini", "[*.md]\nBasedOnStyles = markdownlint\n\nmarkdownlint.LineLength[max] = 100"),
  "Where a setting is a rule of your own, it goes in a style of yours,",
  "`House` here, that is added to `BasedOnStyles`.",
  "",
];

const total = SETTINGS.length;
const without = SETTINGS.filter((s) => !s.ini && !s.rules && !s.tail);
out.push(`${total - without.length} of the ${total} have a setting. The ${without.length} that have none say why.`, "");

let rule = "";
for (const s of SETTINGS) {
  if (s.md !== rule) {
    rule = s.md;
    out.push(`## ${rule}`, "");
  }
  out.push(`### ${rule}: \`${written(s.option)}\``, "");
  if (!s.ini && !s.rules && !s.tail) {
    out.push(`No setting: ${s.why}.`, "");
    continue;
  }
  if (s.ini) out.push(fence("ini", s.ini.join("\n")));
  for (const [name, body] of Object.entries(s.rules ?? {})) {
    out.push(`${s.ini ? "And a" : "A"} rule of your own, \`styles/House/${name}.yml\`:`, "", fence("yaml", body));
  }
  if (s.tail) out.push(`${s.ini || s.rules ? "And sections" : "Sections"} of their own, after \`[*.md]\`:`, "", fence("ini", s.tail));
  if (s.asideWhy) out.push(`The two differ on one thing, where the style is right: ${s.asideWhy}.`, "");
}

writeFileSync(join(here, "..", "OPTIONS.md"), `${out.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd()}\n`);
console.log(`OPTIONS.md: ${total} options, ${without.length} with no setting`);
