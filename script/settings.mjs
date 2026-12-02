// Every option markdownlint 0.42 has, and the setting that stands for it
// here: lines for `.vale.ini` (`ini`), or a rule of the project's own
// (`rules`, by name, in a style called House). An option with neither has
// no setting; `why` says what is in the way. options.mjs holds each
// setting against the option.
const m = (lines) => lines.map((l) => `markdownlint.${l}`);

// markdownlint reads an address for a name where it is in an indented
// line of code, and passes over the rest of a line whose link's text is
// an address. The style leaves out the address, and nothing else.
const URL = /https?:\/\//;
const URL_WHY = "a name in or after an address";

// A rule of the project's own that starts from one of the package's.
const from = (name, body) => `extends: markdownlint.${name}\n${body}\n`;
const DEFINITIONS = String.raw`
  - '^ {0,3}\[[^\]\n]+\]:[ \t]*(?:<[^>\n]*>|\S+)(?:[ \t]+(?:"[^"\n]*"|''[^''\n]*''|\([^)\n]*\)))?[ \t]*$'
  - '^ {0,3}\[\^[^\]\n]+\]:'`;
const HEADINGS = "scope: 'raw & doc(h1, h2, h3, h4, h5, h6)'";
const TABLES = `scope: 'raw & doc(table) & ~doc(li[id^="fn"] *)'`;
const STERN = String.raw`  - '^(?:[#>\s]*\s)?\S*$'`;
const ALLOWED = String.raw`tokens:
  - '(?=<[A-Za-z])(?<!\\)<(?!(?i:br|img|a)[\s/>])[A-Za-z][A-Za-z0-9-]*(?:\s+[^\s"''<>/=]+(?:\s*=\s*(?:"[^"]*"|''[^'']*''|[^\s"''<>=`+"`"+String.raw`]+))?)*\s*/?>'`;

// Sections for a page whose front matter has a key, as the package has
// them for `title`.
const titled = (key, lines) => [key, key[0].toUpperCase() + key.slice(1)].map((k) => `[*.md if .Meta.${k} != nil]\n${m(lines).join("\n")}\n\n`).join("");

// A rule of the project's own for the languages a code block may be in.
const languages = (names) => String.raw`extends: existence
message: "Use one of the languages the project allows, not '%s'."
level: warning
nonword: true
scope: meta.class.language
tokens:
  - '\A(?!(?:${names})\z).+'
`;

// A numbered item that doesn't start at 1, after a line of indented code
// or opening a quotation under a paragraph, opens a list in goldmark;
// micromark takes it for a paragraph, so markdownlint sees no list there.
const LIST = { apart: 14, asideWhy: "a list that doesn't start at 1, which micromark takes for a paragraph" };

export const SETTINGS = [
  {
    md: "MD001",
    option: { front_matter_title: "^\\s*name\\s*[:=]" },
    tail: titled("title", ["HeadingIncrementFrontMatter = NO"]) + titled("name", ["HeadingIncrementFrontMatter = YES"]),
  },

  { md: "MD003", option: { style: "atx" }, ini: m(["HeadingStyle = NO", "HeadingStyleAtx = YES"]) },
  { md: "MD003", option: { style: "atx_closed" }, ini: m(["HeadingStyle = NO", "HeadingStyleAtxClosed = YES"]) },
  { md: "MD003", option: { style: "setext" }, ini: m(["HeadingStyle = NO", "HeadingStyleSetext = YES"]) },
  { md: "MD003", option: { style: "setext_with_atx" }, ini: m(["HeadingStyle = NO", "HeadingStyleSetextWithAtx = YES"]) },
  { md: "MD003", option: { style: "setext_with_atx_closed" }, ini: m(["HeadingStyle = NO", "HeadingStyleSetextWithAtxClosed = YES"]) },

  { md: "MD004", option: { style: "asterisk" }, ...LIST, ini: m(["UlStyle[prefer] = asterisk"]) },
  { md: "MD004", option: { style: "plus" }, ...LIST, ini: m(["UlStyle[prefer] = plus"]) },
  { md: "MD004", option: { style: "dash" }, ini: m(["UlStyle[prefer] = dash"]) },
  { md: "MD004", option: { style: "sublist" }, why: "a marker would be held against the list above it, and a rule reads one list" },

  { md: "MD007", option: { indent: 4 }, ini: m(["UlIndent[formula] = list_depth * 4", "UlIndentSameLine = NO"]) },
  { md: "MD007", option: { start_indented: true }, ini: m(["UlIndent[formula] = list_depth * 2 + 2"]) },
  { md: "MD007", option: { start_indented: true, start_indent: 4, indent: 3 }, ini: m(["UlIndent[formula] = list_depth * 3 + 4"]) },

  { md: "MD009", option: { br_spaces: 0 }, ini: m(["NoTrailingSpaces = NO", "NoTrailingSpacesBlank[br_spaces] = 0"]), rules: { NoTrailingSpaces: "extends: markdownlint.NoTrailingSpaces\ntokens:\n  - '(?=[ \\t\\u00A0]+$)(?<![ \\t\\u00A0])[ \\t\\u00A0]+$'\n" } },
  { md: "MD009", option: { br_spaces: 3 }, ini: m(["NoTrailingSpaces = NO", "NoTrailingSpacesBlank[br_spaces] = 3"]), rules: { NoTrailingSpaces: "extends: markdownlint.NoTrailingSpaces\ntokens:\n  - '(?=[ \\t\\u00A0]+$)(?<![ \\t\\u00A0])(?!   $)[ \\t\\u00A0]+$'\n" } },
  { md: "MD009", option: { code_blocks: true }, apart: 16, asideWhy: "a comment written in a code block, which markdownlint empties before it reads the lines", ini: m(["NoTrailingSpaces[scope] = raw & ~comment"]) },
  { md: "MD009", option: { list_item_empty_lines: true }, why: "an empty line is no part of the item it is in" },
  { md: "MD009", option: { strict: true }, why: "two spaces that break no line: the rule reads a line, not what follows it" },

  { md: "MD010", option: { code_blocks: false }, ini: m(["NoHardTabs = NO", "NoHardTabsOutsideCode = YES"]) },
  { md: "MD010", option: { ignore_code_languages: ["go", "makefile"] }, ini: m(["NoHardTabs = NO", "NoHardTabsOutsideCode = YES", "NoHardTabsOutsideCode[languages] = go, makefile"]) },
  { md: "MD010", option: { spaces_per_tab: 4 }, why: "it changes only the fix" },

  {
    md: "MD012",
    option: { maximum: 2 },
    ini: m(["NoMultipleBlanks = NO", "NoMultipleBlanksAtEnd = NO"]),
    rules: {
      NoMultipleBlanks: from("NoMultipleBlanks", String.raw`tokens:
  - '(?<=\n[ \t]*\n)(?<!\S[ \t]*\n)(?<!\S[ \t]*\n[ \t]*\n)[ \t]*\n'`),
      NoMultipleBlanksAtEnd: from("NoMultipleBlanksAtEnd", String.raw`tokens:
  - '(?<=\n\n)\n\z(?<!\A(?:---|\+\+\+)[ \t]*\n(?:(?!(?:---|\+\+\+)[ \t]*\n)[^\n]*\n)*(?:---|\+\+\+)[ \t]*\n+)'`),
    },
  },

  { md: "MD013", option: { line_length: 100 }, ini: m(["LineLength[max] = 100", "LineLengthTable[max] = 100", "LineLengthTableLabel[limit] = 100", "LineLengthCode[max] = 100", "LineLengthHeading[max] = 100"]) },
  { md: "MD013", option: { heading_line_length: 40 }, ini: m(["LineLengthHeading[max] = 40"]) },
  { md: "MD013", option: { code_block_line_length: 120 }, ini: m(["LineLengthCode[max] = 120"]) },
  { md: "MD013", option: { code_blocks: false }, ini: m(["LineLengthCode = NO"]) },
  { md: "MD013", option: { tables: false }, ini: m(["LineLengthTable = NO", "LineLengthTableLabel = NO"]) },
  { md: "MD013", option: { headings: false }, ini: m(["LineLengthHeading = NO"]) },
  {
    md: "MD013",
    option: { strict: true },
    // The style counts characters, markdownlint the units JavaScript
    // holds them in.
    aside: /[\u{10000}-\u{10FFFF}]/u,
    asideWhy: "a character markdownlint counts as two",
    ini: m(["LineLength = NO", "LineLengthTable = NO", "LineLengthTableLabel = NO", "LineLengthHeading = NO", "LineLengthCode[formula] = width"]),
    rules: {
      LineLength: from("LineLength", `formula: width\nexceptions:${DEFINITIONS}`),
      LineLengthTable: from("LineLengthTable", `${TABLES}\nformula: width\nexceptions: []`),
      LineLengthHeading: from("LineLengthHeading", `${HEADINGS}\nformula: width`),
    },
  },
  {
    md: "MD013",
    option: { stern: true },
    // markdownlint takes a line in an emphasis that runs over lines for a
    // link and nothing else, whatever follows the link.
    aside: /^\[[^\]]*\]\([^)]*\)[.,;:]?[*_]*$|[\u{10000}-\u{10FFFF}]/u,
    asideWhy: "a link that ends an emphasis written over several lines, or a character markdownlint counts as two",
    ini: m(["LineLength = NO", "LineLengthTable = NO", "LineLengthHeading = NO", "LineLengthCode = NO", "LineLengthTableLabel[stern] = true"]),
    rules: {
      LineLength: from("LineLength", `formula: width\nexceptions+:\n${STERN}`),
      LineLengthTable: from("LineLengthTable", `formula: width\nexceptions+:\n${STERN}`),
      LineLengthHeading: from("LineLengthHeading", `formula: width\nexceptions:\n${STERN}`),
      LineLengthCode: from("LineLengthCode", `formula: width\nexceptions:\n${STERN}`),
    },
  },

  { md: "MD022", option: { lines_above: 2 }, ini: m(["BlanksAroundHeadingsAbove[min] = 2"]) },
  { md: "MD022", option: { lines_below: 2 }, ini: m(["BlanksAroundHeadingsBelow[min] = 2"]) },
  { md: "MD022", option: { lines_above: 0, lines_below: 0 }, ini: m(["BlanksAroundHeadingsAbove = NO", "BlanksAroundHeadingsBelow = NO"]) },
  {
    md: "MD022",
    option: { lines_above: [1, 2, 2, 1, 1, 1] },
    ini: m(["BlanksAroundHeadingsAbove[scope] = raw & doc(h1, h4, h5, h6)"]),
    rules: { BlanksAroundHeadingsAbove: from("BlanksAroundHeadingsAbove", "scope: 'raw & doc(h2, h3)'\nmin: 2") },
  },

  { md: "MD024", option: { siblings_only: true }, ini: m(["NoDuplicateHeading = NO", "NoDuplicateHeadingSiblings = YES"]) },

  { md: "MD022", option: { include_front_matter: true }, ini: m(["BlanksAroundHeadingsAbove[condition] = first == 0 || after_front_matter == 1"]) },

  {
    md: "MD025",
    option: { level: 2 },
    ini: m([
      "SingleTitle[scope] = raw & doc(body > section:first-child:has(> h2:first-child) ~ section h2, body > .frontmatter + section:has(> h2:first-child) ~ section h2)",
      "SingleTitleFrontMatter[scope] = raw & doc(h2)",
    ]),
  },
  { md: "MD025", option: { front_matter_title: "" }, tail: titled("title", ["SingleTitle = YES", "SingleTitleFrontMatter = NO"]) },

  { md: "MD026", option: { punctuation: ".,;:" }, ini: m(["NoTrailingPunctuation = NO"]), rules: { NoTrailingPunctuation: "extends: markdownlint.NoTrailingPunctuation\ntokens:\n  - '[.,;:][ \\t]*#*[ \\t]*$'\n" } },

  { md: "MD027", option: { list_items: false }, ini: m(["NoMultipleSpaceBlockquoteList = NO", "NoMultipleSpaceBlockquote[scope] = raw & doc(blockquote p, blockquote h1, blockquote h2, blockquote h3, blockquote h4, blockquote h5, blockquote h6, blockquote table) & ~doc(blockquote li, pre, li blockquote *)"]) },

  { md: "MD029", option: { style: "one" }, ini: m(["OlPrefix = NO", "OlPrefixOne = YES"]) },
  { md: "MD029", option: { style: "ordered" }, ini: m(["OlPrefix = NO", "OlPrefixOrdered = YES"]) },
  { md: "MD029", option: { style: "zero" }, ini: m(["OlPrefix[formula] = 0"]) },

  { md: "MD030", option: { ul_single: 3, ol_single: 2, ul_multi: 3, ol_multi: 2 }, ...LIST, ini: m(["ListMarkerSpace = NO"]), rules: { ListMarkerSpace: "extends: markdownlint.ListMarkerSpace\ntokens:\n  - '^[ \\t>]*(?:(?:[-*+]|\\\\d+[.)])[ \\\\t]+)*[-*+](?! {3}\\S)[ \\t]+\\S'\n  - '^[ \\t>]*\\d+[.)](?! {2}\\S)[ \\t]+\\S'\n" } },
  { md: "MD030", option: { ul_multi: 3, ol_multi: 2 }, why: "one number for a list whose items run over a line, another for one whose don't" },

  { md: "MD031", option: { list_items: false }, ini: m(["BlanksAroundFencesAbove[scope] = raw & doc(pre.fenced) & ~doc(li pre)", "BlanksAroundFencesBelow[scope] = raw & doc(pre.fenced) & ~doc(li pre)"]) },

  {
    md: "MD033",
    option: { allowed_elements: ["br", "img", "a"] },
    ini: m(["NoInlineHtml = NO", "NoInlineHtmlBlock[allowed] = br, img, a"]),
    rules: { NoInlineHtml: from("NoInlineHtml", ALLOWED) },
  },
  {
    md: "MD033",
    option: { table_allowed_elements: ["br"] },
    ini: m(["NoInlineHtml[scope] = raw & doc(body) & ~doc(pre, table) & ~code & ~url & ~comment & ~math"]),
    rules: { NoInlineHtmlTable: from("NoInlineHtml", `scope: 'raw & doc(table) & ~doc(pre) & ~code & ~url & ~comment & ~math'\n${ALLOWED.replace("br|img|a", "br")}`) },
  },

  { md: "MD035", option: { style: "---" }, ini: m(["HrStyle = NO", "HrStyleDashes = YES"]) },
  { md: "MD035", option: { style: "***" }, ini: m(["HrStyle = NO", "HrStyleAsterisks = YES"]) },
  { md: "MD035", option: { style: "___" }, ini: m(["HrStyle = NO", "HrStyleUnderscores = YES"]) },
  { md: "MD035", option: { style: "- - -" }, ini: m(["HrStyle = NO"]), rules: { HrStyleDashes: "extends: markdownlint.HrStyleDashes\ntokens:\n  - '^[ \\t>]*(?!- - -[ \\t]*$)[^\\s>].*$'\n" } },

  { md: "MD036", option: { punctuation: ".,;:!" }, ini: m(["NoEmphasisAsHeading = NO"]), rules: { NoEmphasisAsHeading: "extends: markdownlint.NoEmphasisAsHeading\ntokens:\n  - '\\A[ \\t]*(?:(\\*\\*|__)(?![\\s*_])[^\\n\\\\&]*[^\\s*_.,;:!\\\\&]\\1|([*_])(?![\\s*_])[^\\n\\\\&]*[^\\s*_.,;:!\\\\&]\\2)\\z'\n" } },

  { md: "MD040", option: { allowed_languages: ["sh", "console", "yaml", "json", "text"] }, rules: { FencedCodeLanguageAllowed: languages("sh|console|yaml|json|text") } },
  {
    md: "MD040",
    option: { allowed_languages: ["sh", "console"], language_only: true },
    rules: {
      FencedCodeLanguageAllowed: languages("sh|console"),
      FencedCodeLanguageOnly: String.raw`extends: existence
message: "Give the language and nothing else."
level: warning
nonword: true
scope: 'raw & info'
tokens:
  - '\A\S+\s+\S|\s\z'
`,
    },
  },

  {
    md: "MD041",
    option: { level: 2 },
    ini: m([
      "FirstLineHeading[scope] = raw & doc(body > :first-child:not(section):not(.frontmatter)::first-line, body > section:first-child > :first-child:not(h2)::first-line, body > .frontmatter + :not(section)::first-line, body > .frontmatter + section > :first-child:not(h2)::first-line)",
      "FirstLineHeadingHtml[title_level] = 2",
    ]),
  },
  {
    md: "MD041",
    option: { allow_preamble: true },
    ini: m(["FirstLineHeading[scope] = raw & doc(body > section:first-of-type > :first-child:not(h1)::first-line)", "FirstLineHeadingHtml = NO"]),
  },
  { md: "MD041", option: { front_matter_title: "" }, tail: titled("title", ["FirstLineHeading = YES", "FirstLineHeadingHtml = YES"]) },

  { md: "MD043", option: { headings: ["# Title", "*", "## License"] }, ini: m(["RequiredHeadings = YES", "RequiredHeadings[headings] = `# Title; *; ## License`"]) },
  { md: "MD043", option: { headings: ["# title", "+"], match_case: true }, ini: m(["RequiredHeadings = YES", "RequiredHeadings[headings] = `# title; +`", "RequiredHeadings[match_case] = true"]) },

  {
    md: "MD044",
    aside: URL,
    asideWhy: URL_WHY,
    option: { names: ["JavaScript", "GitHub"] },
    ini: m(["ProperNames = NO"]),
    rules: { ProperNames: "extends: markdownlint.ProperNames\nswap:\n  javascript: JavaScript\n  github: GitHub\n" },
  },
  {
    md: "MD044",
    aside: URL,
    asideWhy: URL_WHY,
    option: { names: ["JavaScript", "GitHub"], code_blocks: false },
    ini: m(["ProperNames = NO"]),
    rules: { ProperNames: "extends: markdownlint.ProperNames\nscope: 'raw & ~frontmatter & ~url & ~label & ~doc(pre) & ~code'\nswap:\n  javascript: JavaScript\n  github: GitHub\n" },
  },
  {
    md: "MD044",
    aside: URL,
    asideWhy: URL_WHY,
    option: { names: ["JavaScript", "GitHub"], html_elements: false },
    ini: m(["ProperNames = NO"]),
    rules: { ProperNames: "extends: markdownlint.ProperNames\nscope: 'raw & ~frontmatter & ~url & ~label & ~info & ~html & ~comment'\nswap:\n  javascript: JavaScript\n  github: GitHub\n" },
  },

  { md: "MD046", option: { style: "fenced" }, ini: m(["CodeBlockStyle[prefer] = fenced"]) },
  { md: "MD046", option: { style: "indented" }, ini: m(["CodeBlockStyle[prefer] = indented"]) },
  { md: "MD048", option: { style: "backtick" }, ini: m(["CodeFenceStyle[prefer] = backtick"]) },
  { md: "MD048", option: { style: "tilde" }, ini: m(["CodeFenceStyle[prefer] = tilde"]) },
  { md: "MD049", option: { style: "asterisk" }, ini: m(["EmphasisStyle[prefer] = asterisk"]) },
  { md: "MD049", option: { style: "underscore" }, ini: m(["EmphasisStyle[prefer] = underscore"]) },
  { md: "MD050", option: { style: "asterisk" }, ini: m(["StrongStyle[prefer] = asterisk"]) },
  {
    md: "MD050",
    option: { style: "underscore" },
    // markdownlint reports both ends of a strong written over several
    // lines, the style where it opens; and the style reads `$` for math.
    aside: { test: (line) => (line.match(/\*\*/g) ?? []).length % 2 === 1 || /\$|\*\*\S+@\S+\*\*/.test(line) },
    asideWhy: "the far end of a strong written over several lines, which markdownlint reports too; a line with a dollar sign; an email address as the whole of a strong, which the style passes over",
    ini: m(["StrongStyle[prefer] = underscore"]) },

  { md: "MD051", option: { ignore_case: true }, ini: m(["LinkFragments[ignorecase] = YES"]) },
  { md: "MD051", option: { ignored_pattern: "^fig-" }, ini: m(["LinkFragments = NO"]), rules: { LinkFragments: "extends: markdownlint.LinkFragments\nexceptions:\n  - top\n  - 'L\\d+.*'\n  - 'fig-.*'\n" } },

  {
    md: "MD052",
    option: { shortcut_syntax: true },
    // The style reports a label in an HTML block and an alert's after a
    // table, which markdownlint passes over; markdownlint reports a
    // label that opens with `^`, which the style takes for a footnote's.
    aside: /^> \[!|<\/?code>|\[\\|\[\^/,
    asideWhy: "a label in an HTML block, an alert's label, and one that opens with a backslash or a caret",
    ini: m(["ReferenceLinksImages = NO"]), rules: { ReferenceLinksImages: "extends: markdownlint.ReferenceLinksImages\nscope:\n  - 'raw & link.full.undefined'\n  - 'raw & link.collapsed.undefined'\n  - 'raw & link.shortcut.undefined'\n" } },
  { md: "MD052", option: { ignored_labels: ["x", "todo"] }, ini: m(["ReferenceLinksImages = NO"]), rules: { ReferenceLinksImages: "extends: markdownlint.ReferenceLinksImages\nignorecase: true\ntokens:\n  - '\\A(?![\\s\\S]*\\[(?:x|todo)\\](?:\\[\\])?\\z)[\\s\\S]'\n" } },

  { md: "MD053", option: { ignored_definitions: ["//", "unused"] }, ini: m(["LinkImageReferenceDefinitions = NO"]), rules: { LinkImageReferenceDefinitions: "extends: markdownlint.LinkImageReferenceDefinitions\ntokens:\n  - '(?<=\\A\\[)(?!(?://|unused)\\])[^\\]]+'\n" } },

  { md: "MD054", option: { autolink: false }, ini: m(["LinkImageStyleNoAutolink = YES"]) },
  { md: "MD054", option: { inline: false }, ini: m(["LinkImageStyleNoInline = YES"]) },
  { md: "MD054", option: { full: false }, ini: m(["LinkImageStyleNoFull = YES"]) },
  { md: "MD054", option: { collapsed: false }, ini: m(["LinkImageStyleNoCollapsed = YES"]) },
  { md: "MD054", option: { shortcut: false }, ini: m(["LinkImageStyleNoShortcut = YES"]) },
  { md: "MD054", option: { url_inline: false }, ini: m(["LinkImageStyleNoUrlInline = YES"]) },

  { md: "MD055", option: { style: "leading_only" }, ini: m(["TablePipeStyle[prefer] = leading_only"]) },
  { md: "MD055", option: { style: "trailing_only" }, ini: m(["TablePipeStyle[prefer] = trailing_only"]) },
  { md: "MD055", option: { style: "leading_and_trailing" }, ini: m(["TablePipeStyle[prefer] = leading_and_trailing"]) },
  { md: "MD055", option: { style: "no_leading_or_trailing" }, ini: m(["TablePipeStyle[prefer] = no_leading_or_trailing"]) },

  { md: "MD059", option: { prohibited_texts: ["click here", "read more"] }, ini: m(["DescriptiveLinkText = NO"]), rules: { DescriptiveLinkText: "extends: markdownlint.DescriptiveLinkText\ntokens:\n  - '(?<![\\\\!])\\[[ \\t]*(?:click here|read more)[ \\t]*\\](?=\\(|\\[)'\n" } },

  { md: "MD060", option: { style: "aligned" }, ini: m(["TableColumnStyle = NO", "TableColumnStyleAligned = YES"]) },
  { md: "MD060", option: { style: "compact" }, ini: m(["TableColumnStyle = NO", "TableColumnStyleCompact = YES"]) },
  { md: "MD060", option: { style: "tight" }, ini: m(["TableColumnStyle = NO", "TableColumnStyleTight = YES"]) },
  { md: "MD060", option: { style: "aligned", aligned_delimiter: true }, why: "the delimiter row is not held to the columns" },
];
