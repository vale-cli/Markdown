# Markdown [![Build + Test](https://github.com/vale-cli/Markdown/actions/workflows/main.yml/badge.svg)](https://github.com/vale-cli/Markdown/actions/workflows/main.yml) ![Vale version](https://img.shields.io/badge/vale-%3E%3D%20v3.30.0-blue.svg) ![license](https://img.shields.io/github/license/mashape/apistatus.svg)

Markdown linters as [Vale](https://github.com/vale-cli/vale) styles: the rules each tool enforces, written as Vale rules and named as the tool names them.

| Style | Tool |
| ----- | ---- |
| `markdownlint` | [`markdownlint`](https://github.com/DavidAnson/markdownlint) 0.42.2 ([LICENSE](https://github.com/DavidAnson/markdownlint/blob/main/LICENSE)) |
| `rumdl` | [`rumdl`](https://github.com/rvben/rumdl) 0.3.8 ([LICENSE](https://github.com/rvben/rumdl/blob/main/LICENSE)), the rules it has beyond `markdownlint`'s |

## Getting Started

Add the package to your configuration file and run `vale sync`, then name the styles you want:

```ini
StylesPath = styles
MinAlertLevel = suggestion

Packages = https://github.com/vale-cli/Markdown/releases/latest/download/Markdown.zip

[*.md]
BasedOnStyles = markdownlint, rumdl
```

## Rules

### markdownlint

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

### rumdl

`rumdl` has `markdownlint`'s rules and more of its own. The `rumdl` style
holds the ones here so far, named the same way, so it is used beside the
`markdownlint` style. A rule `rumdl` leaves off until asked is off here too.

| `rumdl` rule | Name | Rules |
| ------------ | ---- | ----- |
| `MD062` | `link-destination-whitespace` | `LinkDestinationWhitespace` |
| `MD064` | `no-multiple-consecutive-spaces` | `NoMultipleConsecutiveSpaces`, `NoMultipleConsecutiveSpacesList` |
| `MD065` | `blanks-around-horizontal-rules` | `BlanksAroundHorizontalRulesAbove`, `BlanksAroundHorizontalRulesBelow` |
| `MD066` | `footnote-validation` | `FootnoteValidation`, `FootnoteValidationUnused` |
| `MD067` | `footnote-definition-order` | `FootnoteOrder` |
| `MD068` | `empty-footnote-definition` | `EmptyFootnoteDefinition` |
| `MD069` | `no-duplicate-list-markers` | `NoDuplicateListMarkers` |
| `MD070` | `nested-code-fence` | `NestedCodeFence` (off) |
| `MD071` | `blank-line-after-frontmatter` | `BlankLineAfterFrontmatter` |
| `MD075` | `orphaned-table-rows` | `OrphanedTableRows` |
| `MD076` | `list-item-spacing` | `ListItemSpacing`, `ListItemSpacingBlank` |
| `MD077` | `list-continuation-indent` | `ListContinuationIndent` |
| `MD082` | `no-empty-sections` | `NoEmptySections` (off) |
| `MD085` | `paragraph-continuation-indent` | `ParagraphContinuationIndent` (off) |
| `MD086` | `no-unclosed-comments` | `NoUnclosedComments` |
| `MD088` | `quotes-dashes` | `QuotesDashes` (off) |
| `MD090` | `no-hr-before-heading` | `NoHrBeforeHeading` (off) |
| `MD092` | `merge-conflict` | `MergeConflict` |
| `MD093` | `no-formatting-in-headings` | `NoFormattingInHeadings` (off) |

The rest of `rumdl`'s own rules have none yet: `MD057`, `MD061`, `MD063`, `MD072`, `MD073`, `MD074`, `MD078`, `MD079`, `MD080`, `MD081`, `MD083`, `MD084`, `MD087`, `MD089`, `MD091`, `MD094`, `MD095`, `MD096`.
`MD057` asks whether a file exists, which a rule can't. None of the
rest reported anything on the pages the styles were measured against
(see Development); `MD063`, `MD080`, `MD083`, `MD089`, `MD091`, and `MD095`
are off in `rumdl` until asked for.

## Options

[OPTIONS.md](OPTIONS.md) has the setting for each option `markdownlint`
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

A rule with a fix is applied with Vale's own command. It lints the page
again after each pass, until nothing changes, and takes back a fix that
leaves another rule something new to report:

```console
$ vale fix --apply docs
```

Each fix is held to the tool's: `script/fix.mjs` has the tool fix a page
with one rule, and the style with the rules that stand for it, and the two
have to leave the same page. Thirty-nine of the tools' rules are fixed,
which is every rule on by default that `markdownlint` has a fix for:

`MD004`, `MD005`, `MD007`, `MD009`, `MD010`, `MD011`, `MD012`, `MD014`,
`MD018`, `MD019`, `MD020`, `MD021`, `MD022`, `MD023`, `MD026`, `MD027`,
`MD029`, `MD030`, `MD031`, `MD032`, `MD034`, `MD037`, `MD038`, `MD039`,
`MD047`, `MD049`, `MD050`, `MD051`, `MD053`, `MD058`, `MD060`, and `rumdl`'s `MD062`, `MD064`,
`MD065`, `MD067`, `MD069`, `MD071`, `MD076`, and `MD077`.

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

## Development

```console
$ cd script
$ npm install
$ cd ..
$ ./test.sh   # run each rule's cases, then compare them with markdownlint and rumdl
```

Each rule carries a `fires` and a `clean` case under `tests:`.
`script/compare.mjs` runs `markdownlint` over the same pages, with the rule
and options that `script/rules.mjs` names for each, and fails when the two
report different lines. `script/compare-rumdl.mjs` does the same for the
`rumdl` style, with the `rumdl` on your `PATH`. A new rule needs an entry in
`script/rules.mjs`.

A `script` rule's `params` are values its script reads by name: one script
serves each way of a rule, and a rule that extends it sets its own with
`params+`, as `TableColumnStyleAligned` does.

A rule that should pass over inline code says so in its scope, with
`& ~code`: what it finds inside a code span is left out. `~comment`,
`~link`, `~url` (where a link goes) and `~html` (a tag) do the same.
Without the `~`, each is what the rule reads: `raw & code` is every code
span, `raw & url` where every link goes, and `raw & link.inline` every link
written `[text](to)`. `raw & delimiter` is every pair of emphasis markers
that made no emphasis, `* like this *`, from the first to the second: the
parser left them as text, so a rule about them reads the pair and needs no
pattern to find it.

In `doc(...)`, `:heading` is a heading of any level, and `:is(p, li)` any
of a group: `doc(:heading:has(em))`, `doc(blockquote :is(p, table))`.

A `script` rule that works a line at a time reads `lines`, `line_starts`,
`line_code`, and `fences` without declaring them: Vale fills them in, the
scope's lines and where its fenced code is, so that no script splits the
page or follows its fences itself.

The cases are small. `script/corpus.mjs` holds the styles against the
tools on real pages: it lints every Markdown file under the paths it is
given three ways, with each tool's defaults, and lists the lines a rule
reports that its tool doesn't, and the other way round. A finding the two
report a line apart is one they agree on:

```console
$ node script/corpus.mjs ~/src/some-project/docs
$ node script/corpus.mjs --rule MD013 --show 20 ~/src/some-project/docs
```

`script/ml.mjs` prints what `markdownlint` makes of a page on its standard
input, for one rule: `printf '# A\n\n# B\n' | node script/ml.mjs MD025`.

`script/fix.mjs` does for fixes what `corpus.mjs` does for findings, on
the pages it is given: `node script/fix.mjs --rule MD022 --dump out docs`
writes each page the two fix differently, as each left it.

To move to a newer `markdownlint`, change its version in
`script/package.json` and run the same steps.
