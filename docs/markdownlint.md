# The markdownlint style

The rules of [`markdownlint`](https://github.com/DavidAnson/markdownlint) 0.42.2, as Vale rules.

- [Rules](#rules)
- [Options](#options)
- [Fixes](#fixes)
- [Moving from markdownlint](#moving-from-markdownlint)
- [Differences from markdownlint](#differences-from-markdownlint)

## Rules

Each rule of the `markdownlint` style is named for the alias `markdownlint` gives its rule: `MD010`, `no-hard-tabs`,
is `markdownlint.NoHardTabs`. Where one rule checks more than one thing, or
can be set to check in more than one way, it is several rules here:

- A rule with a `style` option keeps what a page uses first, and is held
  to one value with `prefer`: `markdownlint.UlStyle[prefer] = dash`. So for
  `CodeBlockStyle`, `CodeFenceStyle`, `EmphasisStyle`, `StrongStyle`, and
  `UlStyle`. For `HeadingStyle`, `HrStyle`, `OlPrefix`, and
  `TableColumnStyle` each other value is a rule of its own, which is off.
- `HeadingIncrementFrontMatter` and `SingleTitleFrontMatter` are on only for
  a page whose front matter gives it a title, which the package's
  configuration decides.
- A rule about the blank lines around something is `...Above` and
  `...Below`. `MD013` is one rule each for text, code, headings, and tables.
  `LineLengthTableLabel` is the part of the table rule that needs the
  page's definitions.
- `ProperNames` is off: it has no names until you give it some.
- `RequiredHeadings` is off: it has no outline until you give it one.
- `MD054` reports nothing until a way of writing a link is ruled out, so
  each of its options is a rule that is off: `LinkImageStyleNoInline` is
  `inline: false`.
- `CommandsShowOutput`, `FirstLineHeadingHtml`, `LinkImageReferenceDefinitionsDuplicate`, `LineLengthTableLabel`, `LinkImageStyleNoShortcut`, `NoInlineHtmlBlock`, `NoTrailingSpacesBlank`, `ReferenceLinksImages`, `TableColumnStyle`, `TablePipeStyle`
  are `script` rules; the rest are `existence`, `metric`, `consistency`,
  `occurrence`, `conditional`, and `substitution`.

| `markdownlint` rule | Alias | Rules |
| ------------------- | ----- | ----- |
| `MD001` | `heading-increment` | `HeadingIncrement`, `HeadingIncrementFrontMatter` (off) |
| `MD003` | `heading-style` | `HeadingStyle`, `HeadingStyleAtx` (off), `HeadingStyleAtxClosed` (off), `HeadingStyleSetext` (off) |
| `MD004` | `ul-style` | `UlStyle` |
| `MD005` | `list-indent` | `ListIndent` |
| `MD007` | `ul-indent` | `UlIndent`, `UlIndentSameLine` |
| `MD009` | `no-trailing-spaces` | `NoTrailingSpaces`, `NoTrailingSpacesBlank` |
| `MD010` | `no-hard-tabs` | `NoHardTabs` |
| `MD011` | `no-reversed-links` | `NoReversedLinks` |
| `MD012` | `no-multiple-blanks` | `NoMultipleBlanks`, `NoMultipleBlanksAtEnd` |
| `MD013` | `line-length` | `LineLength`, `LineLengthCode`, `LineLengthHeading`, `LineLengthTable`, `LineLengthTableLabel` |
| `MD014` | `commands-show-output` | `CommandsShowOutput` |
| `MD018` | `no-missing-space-atx` | `NoMissingSpaceAtx` |
| `MD019` | `no-multiple-space-atx` | `NoMultipleSpaceAtx` |
| `MD020` | `no-missing-space-closed-atx` | `NoMissingSpaceClosedAtx` |
| `MD021` | `no-multiple-space-closed-atx` | `NoMultipleSpaceClosedAtx` |
| `MD022` | `blanks-around-headings` | `BlanksAroundHeadingsAbove`, `BlanksAroundHeadingsBelow` |
| `MD023` | `heading-start-left` | `HeadingStartLeft` |
| `MD024` | `no-duplicate-heading` | `NoDuplicateHeading`, `NoDuplicateHeadingSiblings` (off) |
| `MD025` | `single-title` | `SingleTitle`, `SingleTitleFrontMatter` (off) |
| `MD026` | `no-trailing-punctuation` | `NoTrailingPunctuation` |
| `MD027` | `no-multiple-space-blockquote` | `NoMultipleSpaceBlockquote`, `NoMultipleSpaceBlockquoteList` |
| `MD028` | `no-blanks-blockquote` | `NoBlanksBlockquote` |
| `MD029` | `ol-prefix` | `OlPrefix`, `OlPrefixOne` (off), `OlPrefixOrdered` (off) |
| `MD030` | `list-marker-space` | `ListMarkerSpace` |
| `MD031` | `blanks-around-fences` | `BlanksAroundFencesAbove`, `BlanksAroundFencesBelow` |
| `MD032` | `blanks-around-lists` | `BlanksAroundListsAbove`, `BlanksAroundListsBelow` |
| `MD033` | `no-inline-html` | `NoInlineHtml`, `NoInlineHtmlBlock` |
| `MD034` | `no-bare-urls` | `NoBareUrls` |
| `MD035` | `hr-style` | `HrStyle`, `HrStyleAsterisks` (off), `HrStyleDashes` (off), `HrStyleUnderscores` (off) |
| `MD036` | `no-emphasis-as-heading` | `NoEmphasisAsHeading` |
| `MD037` | `no-space-in-emphasis` | `NoSpaceInEmphasis` |
| `MD038` | `no-space-in-code` | `NoSpaceInCode` |
| `MD039` | `no-space-in-links` | `NoSpaceInLinks` |
| `MD040` | `fenced-code-language` | `FencedCodeLanguage` |
| `MD041` | `first-line-heading` | `FirstLineHeading`, `FirstLineHeadingHtml` |
| `MD042` | `no-empty-links` | `NoEmptyLinks` |
| `MD043` | `required-headings` | `RequiredHeadings` (off) |
| `MD044` | `proper-names` | `ProperNames` (off) |
| `MD045` | `no-alt-text` | `NoAltText` |
| `MD046` | `code-block-style` | `CodeBlockStyle` |
| `MD047` | `single-trailing-newline` | `SingleTrailingNewline` |
| `MD048` | `code-fence-style` | `CodeFenceStyle` |
| `MD049` | `emphasis-style` | `EmphasisStyle` |
| `MD050` | `strong-style` | `StrongStyle` |
| `MD051` | `link-fragments` | `LinkFragments` |
| `MD052` | `reference-links-images` | `ReferenceLinksImages` |
| `MD053` | `link-image-reference-definitions` | `LinkImageReferenceDefinitions`, `LinkImageReferenceDefinitionsDuplicate` |
| `MD054` | `link-image-style` | `LinkImageStyleNoAutolink` (off), `LinkImageStyleNoCollapsed` (off), `LinkImageStyleNoFull` (off), `LinkImageStyleNoInline` (off), `LinkImageStyleNoShortcut` (off), `LinkImageStyleNoUrlInline` (off) |
| `MD055` | `table-pipe-style` | `TablePipeStyle` |
| `MD056` | `table-column-count` | `TableColumnCount` |
| `MD058` | `blanks-around-tables` | `BlanksAroundTablesAbove`, `BlanksAroundTablesBelow` |
| `MD059` | `descriptive-link-text` | `DescriptiveLinkText` |
| `MD060` | `table-column-style` | `TableColumnStyle`, `TableColumnStyleAligned` (off), `TableColumnStyleCompact` (off), `TableColumnStyleTight` (off) |

## Options

[OPTIONS.md](../OPTIONS.md) has the setting for each option `markdownlint`
has: 85 of its 91, each held to `markdownlint` over the same pages by
`script/options.mjs`. This is how they are written.

A rule is switched off, or given a level, as any Vale rule is:

```ini
markdownlint.NoInlineHtml = NO
markdownlint.LineLength = error
```

A number, or anything else a rule holds one of, is set with a bracket key:

| `markdownlint` option | Setting |
| --------------------- | ------- |
| `MD007` `indent` | `markdownlint.UlIndent[formula] = list_depth * 4` and `markdownlint.UlIndentSameLine = NO` |
| `MD013` `line_length` | `[max] = 100` on `LineLength`, `LineLengthCode`, `LineLengthHeading` and `LineLengthTable`, and `LineLengthTableLabel[limit] = 100` |
| `MD013` `code_block_line_length` | `markdownlint.LineLengthCode[max] = 120` |
| `MD013` `heading_line_length` | `markdownlint.LineLengthHeading[max] = 100` |
| `MD013` `code_blocks`, `tables`, `headings` | `markdownlint.LineLengthCode = NO`, and so on |
| `MD022` `lines_above`, `lines_below` | `markdownlint.BlanksAroundHeadingsAbove[min] = 2` |
| `MD027` `list_items` | `markdownlint.NoMultipleSpaceBlockquoteList = NO` |
| `MD029` `style: zero` | `markdownlint.OlPrefix[formula] = 0` |
| `MD043` `headings`, `match_case` | `markdownlint.RequiredHeadings = YES` and ``markdownlint.RequiredHeadings[headings] = `# Title; *; ## License` `` |

A `style` is chosen with `prefer`, by the name `markdownlint` gives it:

| `markdownlint` option | Setting |
| --------------------- | ------- |
| `MD004` `style` | `markdownlint.UlStyle[prefer] = dash`, `asterisk`, or `plus` |
| `MD046` `style` | `markdownlint.CodeBlockStyle[prefer] = fenced`, or `indented` |
| `MD048` `style` | `markdownlint.CodeFenceStyle[prefer] = backtick`, or `tilde` |
| `MD049` `style` | `markdownlint.EmphasisStyle[prefer] = asterisk`, or `underscore` |
| `MD050` `style` | `markdownlint.StrongStyle[prefer] = asterisk`, or `underscore` |
| `MD055` `style` | `markdownlint.TablePipeStyle[prefer] = leading_and_trailing`, and so on |

For others the default is switched off and the one you want on:

```ini
# MD003, heading-style: atx
markdownlint.HeadingStyle = NO
markdownlint.HeadingStyleAtx = YES

# MD024, no-duplicate-heading: siblings_only
markdownlint.NoDuplicateHeading = NO
markdownlint.NoDuplicateHeadingSiblings = YES

# MD054, link-image-style: inline: false, url_inline: false
markdownlint.LinkImageStyleNoInline = YES
markdownlint.LinkImageStyleNoUrlInline = YES
```

A list is a rule of your own that extends the one here, and replaces
what it has to. For `MD044`, `proper-names`:

```yaml
# styles/House/ProperNames.yml
extends: markdownlint.ProperNames
swap:
  javascript: JavaScript
  github: GitHub
```

Six options have no setting: `MD004`'s `sublist`, `MD009`'s `strict` and
`list_item_empty_lines`, `MD010`'s `spaces_per_tab` (it changes only the
fix), `MD030`'s `ul_multi` and `ol_multi` where they differ from the
single ones, and `MD060`'s `aligned_delimiter`.

## Fixes

Each fix is held to the tool's: `script/fix.mjs` has `markdownlint` fix a
page with one rule, and the style with the rules that stand for it, and the
two have to leave the same page. Thirty-one rules are fixed, which is every
rule on by default that `markdownlint` has a fix for:

`MD004`, `MD005`, `MD007`, `MD009`, `MD010`, `MD011`, `MD012`, `MD014`,
`MD018`, `MD019`, `MD020`, `MD021`, `MD022`, `MD023`, `MD026`, `MD027`,
`MD029`, `MD030`, `MD031`, `MD032`, `MD034`, `MD037`, `MD038`, `MD039`,
`MD047`, `MD049`, `MD050`, `MD051`, `MD053`, `MD058`, `MD060`.

One fix differs from `markdownlint`'s: the blank line it puts between a
heading and a quotation beside it is `>`, and here it is empty.

## Moving from markdownlint

An inline `<!-- markdownlint-disable MD013 -->` becomes
`<!-- vale markdownlint.LineLength = NO -->`, and `markdownlint-enable`
becomes `= YES`. `script/migrate-comments.mjs` rewrites them in place, by
number or by alias, keeping every line where it is:

```console
$ node script/migrate-comments.mjs .vale.ini docs
```

It reads your `.vale.ini` to name only the rules you run, and leaves a
comment about a rule you don't run as it is.

## Differences from markdownlint

- Three rules report the same finding one line away. `NoBlanksBlockquote`
  reports the second quotation, where `markdownlint` reports the blank line
  before it. `NoMultipleBlanksAtEnd` reports the line before.
  `BlanksAroundHeadingsBelow` reports an underlined heading on its
  underline, where `markdownlint` reports the line above it.
- A page with `title` in its front matter has a title, as in
  `markdownlint`. This is decided by the package's configuration, so a
  different `front_matter_title` is a section of your own.
- `LineLength` counts characters. `markdownlint` counts an emoji as two.
- The rules read Markdown as Vale does. Inside `<!-- vale off -->` nothing is
  reported, and a comment written inside a code block is code, where
  `markdownlint` still obeys it.
