// Every option markdownlint 0.42 has, and the setting that stands for it
// here: lines for `.vale.ini` (`ini`), or a rule of the project's own
// (`rules`, by name, in a style called House). An option with neither has
// no setting; `why` says what is in the way. options.mjs holds each
// setting against the option.
const m = (lines) => lines.map((l) => `markdownlint.${l}`);

export const SETTINGS = [
  { md: "MD001", option: { front_matter_title: "^\\s*name\\s*[:=]" }, why: "the title's key is `title`, in the package's configuration" },

  { md: "MD003", option: { style: "atx" }, ini: m(["HeadingStyle = NO", "HeadingStyleAtx = YES"]) },
  { md: "MD003", option: { style: "atx_closed" }, ini: m(["HeadingStyle = NO", "HeadingStyleAtxClosed = YES"]) },
  { md: "MD003", option: { style: "setext" }, ini: m(["HeadingStyle = NO", "HeadingStyleSetext = YES"]) },
  { md: "MD003", option: { style: "setext_with_atx" }, ini: m(["HeadingStyle = NO", "HeadingStyleSetextWithAtx = YES"]) },
  { md: "MD003", option: { style: "setext_with_atx_closed" }, ini: m(["HeadingStyle = NO", "HeadingStyleSetextWithAtxClosed = YES"]) },

  { md: "MD004", option: { style: "asterisk" }, ini: m(["UlStyle[prefer] = asterisk"]) },
  { md: "MD004", option: { style: "plus" }, ini: m(["UlStyle[prefer] = plus"]) },
  { md: "MD004", option: { style: "dash" }, ini: m(["UlStyle[prefer] = dash"]) },
  { md: "MD004", option: { style: "sublist" } },

  { md: "MD007", option: { indent: 4 }, ini: m(["UlIndent[formula] = list_depth * 4", "UlIndentSameLine = NO"]) },
  { md: "MD007", option: { start_indented: true }, ini: m(["UlIndent[formula] = list_depth * 2 + 2"]) },
  { md: "MD007", option: { start_indented: true, start_indent: 4, indent: 3 }, ini: m(["UlIndent[formula] = list_depth * 3 + 4"]) },

  { md: "MD009", option: { br_spaces: 0 } },
  { md: "MD009", option: { br_spaces: 3 } },
  { md: "MD009", option: { code_blocks: true } },
  { md: "MD009", option: { list_item_empty_lines: true } },
  { md: "MD009", option: { strict: true } },

  { md: "MD010", option: { code_blocks: false }, ini: m(["NoHardTabs = NO", "NoHardTabsOutsideCode = YES"]) },
  { md: "MD010", option: { ignore_code_languages: ["go", "makefile"] }, ini: m(["NoHardTabs = NO", "NoHardTabsOutsideCode = YES", "NoHardTabsOutsideCode[languages] = go, makefile"]) },
  { md: "MD010", option: { spaces_per_tab: 4 }, why: "it changes only the fix" },

  { md: "MD012", option: { maximum: 2 } },

  { md: "MD013", option: { line_length: 100 }, ini: m(["LineLength[max] = 100", "LineLengthTable[max] = 100", "LineLengthTableLabel[limit] = 100", "LineLengthCode[max] = 100", "LineLengthHeading[max] = 100"]) },
  { md: "MD013", option: { heading_line_length: 40 }, ini: m(["LineLengthHeading[max] = 40"]) },
  { md: "MD013", option: { code_block_line_length: 120 }, ini: m(["LineLengthCode[max] = 120"]) },
  { md: "MD013", option: { code_blocks: false }, ini: m(["LineLengthCode = NO"]) },
  { md: "MD013", option: { tables: false }, ini: m(["LineLengthTable = NO", "LineLengthTableLabel = NO"]) },
  { md: "MD013", option: { headings: false }, ini: m(["LineLengthHeading = NO"]) },
  { md: "MD013", option: { strict: true } },
  { md: "MD013", option: { stern: true } },

  { md: "MD022", option: { lines_above: 2 }, ini: m(["BlanksAroundHeadingsAbove[min] = 2"]) },
  { md: "MD022", option: { lines_below: 2 }, ini: m(["BlanksAroundHeadingsBelow[min] = 2"]) },
  { md: "MD022", option: { lines_above: 0, lines_below: 0 }, ini: m(["BlanksAroundHeadingsAbove = NO", "BlanksAroundHeadingsBelow = NO"]) },
  { md: "MD022", option: { lines_above: [1, 2, 2, 1, 1, 1] }, why: "one number for every level" },
  { md: "MD022", option: { include_front_matter: true } },

  { md: "MD024", option: { siblings_only: true }, ini: m(["NoDuplicateHeading = NO", "NoDuplicateHeadingSiblings = YES"]) },

  { md: "MD025", option: { level: 2 } },
  { md: "MD025", option: { front_matter_title: "" } },

  { md: "MD026", option: { punctuation: ".,;:" } },

  { md: "MD027", option: { list_items: false }, ini: m(["NoMultipleSpaceBlockquoteList = NO", "NoMultipleSpaceBlockquote[scope] = raw & doc(blockquote p, blockquote h1, blockquote h2, blockquote h3, blockquote h4, blockquote h5, blockquote h6, blockquote table) & ~doc(blockquote li, pre, li blockquote *)"]) },

  { md: "MD029", option: { style: "one" }, ini: m(["OlPrefix = NO", "OlPrefixOne = YES"]) },
  { md: "MD029", option: { style: "ordered" }, ini: m(["OlPrefix = NO", "OlPrefixOrdered = YES"]) },
  { md: "MD029", option: { style: "zero" } },

  { md: "MD030", option: { ul_single: 3, ol_single: 2, ul_multi: 3, ol_multi: 2 } },
  { md: "MD030", option: { ul_multi: 3, ol_multi: 2 } },

  { md: "MD031", option: { list_items: false }, ini: m(["BlanksAroundFencesAbove[scope] = raw & doc(pre.fenced) & ~doc(li pre)", "BlanksAroundFencesBelow[scope] = raw & doc(pre.fenced) & ~doc(li pre)"]) },

  { md: "MD033", option: { allowed_elements: ["br", "img", "a"] } },
  { md: "MD033", option: { table_allowed_elements: ["br"] } },

  { md: "MD035", option: { style: "---" }, ini: m(["HrStyle = NO", "HrStyleDashes = YES"]) },
  { md: "MD035", option: { style: "***" }, ini: m(["HrStyle = NO", "HrStyleAsterisks = YES"]) },
  { md: "MD035", option: { style: "___" }, ini: m(["HrStyle = NO", "HrStyleUnderscores = YES"]) },
  { md: "MD035", option: { style: "- - -" } },

  { md: "MD036", option: { punctuation: ".,;:!" } },

  { md: "MD040", option: { allowed_languages: ["sh", "console", "yaml", "json", "text"] } },
  { md: "MD040", option: { allowed_languages: ["sh", "console"], language_only: true } },

  { md: "MD041", option: { level: 2 } },
  { md: "MD041", option: { allow_preamble: true } },
  { md: "MD041", option: { front_matter_title: "" } },

  { md: "MD043", option: { headings: ["# Title", "*", "## License"] }, ini: m(["RequiredHeadings = YES", "RequiredHeadings[headings] = # Title; *; ## License"]) },
  { md: "MD043", option: { headings: ["# title", "+"], match_case: true }, ini: m(["RequiredHeadings = YES", "RequiredHeadings[headings] = # title; +", "RequiredHeadings[match_case] = true"]) },

  {
    md: "MD044",
    option: { names: ["JavaScript", "GitHub"] },
    ini: m(["ProperNames = NO"]),
    rules: { ProperNames: "extends: markdownlint.ProperNames\nswap:\n  javascript: JavaScript\n  github: GitHub\n" },
  },
  { md: "MD044", option: { names: ["JavaScript", "GitHub"], code_blocks: false } },
  { md: "MD044", option: { names: ["JavaScript", "GitHub"], html_elements: false } },

  { md: "MD046", option: { style: "fenced" }, ini: m(["CodeBlockStyle[prefer] = fenced"]) },
  { md: "MD046", option: { style: "indented" }, ini: m(["CodeBlockStyle[prefer] = indented"]) },
  { md: "MD048", option: { style: "backtick" }, ini: m(["CodeFenceStyle[prefer] = backtick"]) },
  { md: "MD048", option: { style: "tilde" }, ini: m(["CodeFenceStyle[prefer] = tilde"]) },
  { md: "MD049", option: { style: "asterisk" }, ini: m(["EmphasisStyle[prefer] = asterisk"]) },
  { md: "MD049", option: { style: "underscore" }, ini: m(["EmphasisStyle[prefer] = underscore"]) },
  { md: "MD050", option: { style: "asterisk" }, ini: m(["StrongStyle[prefer] = asterisk"]) },
  { md: "MD050", option: { style: "underscore" }, ini: m(["StrongStyle[prefer] = underscore"]) },

  { md: "MD051", option: { ignore_case: true }, ini: m(["LinkFragments[ignorecase] = YES"]) },
  { md: "MD051", option: { ignored_pattern: "^fig-" } },

  { md: "MD052", option: { shortcut_syntax: true } },
  { md: "MD052", option: { ignored_labels: ["x", "todo"] } },

  { md: "MD053", option: { ignored_definitions: ["//", "unused"] } },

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

  { md: "MD059", option: { prohibited_texts: ["click here", "read more"] } },

  { md: "MD060", option: { style: "aligned" }, ini: m(["TableColumnStyle = NO", "TableColumnStyleAligned = YES"]) },
  { md: "MD060", option: { style: "compact" }, ini: m(["TableColumnStyle = NO", "TableColumnStyleCompact = YES"]) },
  { md: "MD060", option: { style: "tight" }, ini: m(["TableColumnStyle = NO", "TableColumnStyleTight = YES"]) },
  { md: "MD060", option: { style: "aligned", aligned_delimiter: true } },
];
