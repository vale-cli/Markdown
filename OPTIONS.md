# markdownlint's options

<!-- Written by script/options-doc.mjs from script/settings.mjs. -->

Each option `markdownlint` 0.42 has, and the setting that stands for it
in `.vale.ini`. `script/options.mjs` gives each option to `markdownlint`
and its setting to the style, over the same pages, and the two have to
report the same lines.

A setting goes under the pages it is for, after `BasedOnStyles`:

```ini
[*.md]
BasedOnStyles = markdownlint

markdownlint.LineLength[max] = 100
```

Where a setting is a rule of your own, it goes in a style of yours,
`House` here, that is added to `BasedOnStyles`.

85 of the 91 have a setting. The 6 that have none say why.

## MD001

### MD001: `"front_matter_title": "^\\s*name\\s*[:=]"`

Sections of their own, after `[*.md]`:

```ini
[*.md if .Meta.title != nil]
markdownlint.HeadingIncrementFrontMatter = NO

[*.md if .Meta.Title != nil]
markdownlint.HeadingIncrementFrontMatter = NO

[*.md if .Meta.name != nil]
markdownlint.HeadingIncrementFrontMatter = YES

[*.md if .Meta.Name != nil]
markdownlint.HeadingIncrementFrontMatter = YES
```

## MD003

### MD003: `"style": "atx"`

```ini
markdownlint.HeadingStyle = NO
markdownlint.HeadingStyleAtx = YES
```

### MD003: `"style": "atx_closed"`

```ini
markdownlint.HeadingStyle = NO
markdownlint.HeadingStyleAtxClosed = YES
```

### MD003: `"style": "setext"`

```ini
markdownlint.HeadingStyle = NO
markdownlint.HeadingStyleSetext = YES
```

### MD003: `"style": "setext_with_atx"`

```ini
markdownlint.HeadingStyle = NO
markdownlint.HeadingStyleSetextWithAtx = YES
```

### MD003: `"style": "setext_with_atx_closed"`

```ini
markdownlint.HeadingStyle = NO
markdownlint.HeadingStyleSetextWithAtxClosed = YES
```

## MD004

### MD004: `"style": "asterisk"`

```ini
markdownlint.UlStyle[prefer] = asterisk
```

The two still differ on: a list that doesn't start at 1, which micromark takes for a paragraph.

### MD004: `"style": "plus"`

```ini
markdownlint.UlStyle[prefer] = plus
```

The two still differ on: a list that doesn't start at 1, which micromark takes for a paragraph.

### MD004: `"style": "dash"`

```ini
markdownlint.UlStyle[prefer] = dash
```

### MD004: `"style": "sublist"`

No setting: a marker would be held against the list above it, and a rule reads one list.

## MD007

### MD007: `"indent": 4`

```ini
markdownlint.UlIndent[formula] = list_depth * 4
markdownlint.UlIndentSameLine = NO
```

### MD007: `"start_indented": true`

```ini
markdownlint.UlIndent[formula] = list_depth * 2 + 2
```

### MD007: `"start_indented": true, "start_indent": 4, "indent": 3`

```ini
markdownlint.UlIndent[formula] = list_depth * 3 + 4
```

## MD009

### MD009: `"br_spaces": 0`

```ini
markdownlint.NoTrailingSpaces = NO
markdownlint.NoTrailingSpacesBlank[br_spaces] = 0
```

And a rule of your own, `styles/House/NoTrailingSpaces.yml`:

```yaml
extends: markdownlint.NoTrailingSpaces
tokens:
  - '(?=[ \t\u00A0]+$)(?<![ \t\u00A0])[ \t\u00A0]+$'
```

### MD009: `"br_spaces": 3`

```ini
markdownlint.NoTrailingSpaces = NO
markdownlint.NoTrailingSpacesBlank[br_spaces] = 3
```

And a rule of your own, `styles/House/NoTrailingSpaces.yml`:

```yaml
extends: markdownlint.NoTrailingSpaces
tokens:
  - '(?=[ \t\u00A0]+$)(?<![ \t\u00A0])(?!   $)[ \t\u00A0]+$'
```

### MD009: `"code_blocks": true`

```ini
markdownlint.NoTrailingSpaces[scope] = raw & ~comment
```

The two still differ on: a comment written in a code block, which markdownlint empties before it reads the lines.

### MD009: `"list_item_empty_lines": true`

No setting: an empty line is no part of the item it is in.

### MD009: `"strict": true`

No setting: two spaces that break no line: the rule reads a line, not what follows it.

## MD010

### MD010: `"code_blocks": false`

```ini
markdownlint.NoHardTabs = NO
markdownlint.NoHardTabsOutsideCode = YES
```

### MD010: `"ignore_code_languages": ["go", "makefile"]`

```ini
markdownlint.NoHardTabs = NO
markdownlint.NoHardTabsOutsideCode = YES
markdownlint.NoHardTabsOutsideCode[languages] = go, makefile
```

### MD010: `"spaces_per_tab": 4`

No setting: it changes only the fix.

## MD012

### MD012: `"maximum": 2`

```ini
markdownlint.NoMultipleBlanks = NO
markdownlint.NoMultipleBlanksAtEnd = NO
```

And a rule of your own, `styles/House/NoMultipleBlanks.yml`:

```yaml
extends: markdownlint.NoMultipleBlanks
tokens:
  - '(?<=\n[ \t]*\n)(?<!\S[ \t]*\n)(?<!\S[ \t]*\n[ \t]*\n)[ \t]*\n'
```

And a rule of your own, `styles/House/NoMultipleBlanksAtEnd.yml`:

```yaml
extends: markdownlint.NoMultipleBlanksAtEnd
tokens:
  - '(?<=\n\n)\n\z(?<!\A(?:---|\+\+\+)[ \t]*\n(?:(?!(?:---|\+\+\+)[ \t]*\n)[^\n]*\n)*(?:---|\+\+\+)[ \t]*\n+)'
```

## MD013

### MD013: `"line_length": 100`

```ini
markdownlint.LineLength[max] = 100
markdownlint.LineLengthTable[max] = 100
markdownlint.LineLengthTableLabel[limit] = 100
markdownlint.LineLengthCode[max] = 100
markdownlint.LineLengthHeading[max] = 100
```

### MD013: `"heading_line_length": 40`

```ini
markdownlint.LineLengthHeading[max] = 40
```

### MD013: `"code_block_line_length": 120`

```ini
markdownlint.LineLengthCode[max] = 120
```

### MD013: `"code_blocks": false`

```ini
markdownlint.LineLengthCode = NO
```

### MD013: `"tables": false`

```ini
markdownlint.LineLengthTable = NO
markdownlint.LineLengthTableLabel = NO
```

### MD013: `"headings": false`

```ini
markdownlint.LineLengthHeading = NO
```

### MD013: `"strict": true`

```ini
markdownlint.LineLength = NO
markdownlint.LineLengthTable = NO
markdownlint.LineLengthTableLabel = NO
markdownlint.LineLengthHeading = NO
markdownlint.LineLengthCode[formula] = width
```

And a rule of your own, `styles/House/LineLength.yml`:

```yaml
extends: markdownlint.LineLength
formula: width
exceptions:
  - '^ {0,3}\[[^\]\n]+\]:[ \t]*(?:<[^>\n]*>|\S+)(?:[ \t]+(?:"[^"\n]*"|''[^''\n]*''|\([^)\n]*\)))?[ \t]*$'
  - '^ {0,3}\[\^[^\]\n]+\]:'
```

And a rule of your own, `styles/House/LineLengthTable.yml`:

```yaml
extends: markdownlint.LineLengthTable
scope: 'raw & doc(table) & ~doc(li[id^="fn"] *)'
formula: width
exceptions: []
```

And a rule of your own, `styles/House/LineLengthHeading.yml`:

```yaml
extends: markdownlint.LineLengthHeading
scope: 'raw & doc(h1, h2, h3, h4, h5, h6)'
formula: width
```

The two still differ on: a character markdownlint counts as two.

### MD013: `"stern": true`

```ini
markdownlint.LineLength = NO
markdownlint.LineLengthTable = NO
markdownlint.LineLengthHeading = NO
markdownlint.LineLengthCode = NO
markdownlint.LineLengthTableLabel[stern] = true
```

And a rule of your own, `styles/House/LineLength.yml`:

```yaml
extends: markdownlint.LineLength
formula: width
exceptions+:
  - '^(?:[#>\s]*\s)?\S*$'
```

And a rule of your own, `styles/House/LineLengthTable.yml`:

```yaml
extends: markdownlint.LineLengthTable
formula: width
exceptions+:
  - '^(?:[#>\s]*\s)?\S*$'
```

And a rule of your own, `styles/House/LineLengthHeading.yml`:

```yaml
extends: markdownlint.LineLengthHeading
formula: width
exceptions:
  - '^(?:[#>\s]*\s)?\S*$'
```

And a rule of your own, `styles/House/LineLengthCode.yml`:

```yaml
extends: markdownlint.LineLengthCode
formula: width
exceptions:
  - '^(?:[#>\s]*\s)?\S*$'
```

The two still differ on: a link that ends an emphasis written over several lines, or a character markdownlint counts as two.

## MD022

### MD022: `"lines_above": 2`

```ini
markdownlint.BlanksAroundHeadingsAbove[min] = 2
```

### MD022: `"lines_below": 2`

```ini
markdownlint.BlanksAroundHeadingsBelow[min] = 2
```

### MD022: `"lines_above": 0, "lines_below": 0`

```ini
markdownlint.BlanksAroundHeadingsAbove = NO
markdownlint.BlanksAroundHeadingsBelow = NO
```

### MD022: `"lines_above": [1,2,2,1,1,1]`

```ini
markdownlint.BlanksAroundHeadingsAbove[scope] = raw & doc(h1, h4, h5, h6)
```

And a rule of your own, `styles/House/BlanksAroundHeadingsAbove.yml`:

```yaml
extends: markdownlint.BlanksAroundHeadingsAbove
scope: 'raw & doc(h2, h3)'
min: 2
```

## MD024

### MD024: `"siblings_only": true`

```ini
markdownlint.NoDuplicateHeading = NO
markdownlint.NoDuplicateHeadingSiblings = YES
```

## MD022

### MD022: `"include_front_matter": true`

```ini
markdownlint.BlanksAroundHeadingsAbove[condition] = first == 0 || after_front_matter == 1
```

## MD025

### MD025: `"level": 2`

```ini
markdownlint.SingleTitle[scope] = raw & doc(body > section:first-child:has(> h2:first-child) ~ section h2, body > .frontmatter + section:has(> h2:first-child) ~ section h2)
markdownlint.SingleTitleFrontMatter[scope] = raw & doc(h2)
```

### MD025: `"front_matter_title": ""`

Sections of their own, after `[*.md]`:

```ini
[*.md if .Meta.title != nil]
markdownlint.SingleTitle = YES
markdownlint.SingleTitleFrontMatter = NO

[*.md if .Meta.Title != nil]
markdownlint.SingleTitle = YES
markdownlint.SingleTitleFrontMatter = NO
```

## MD026

### MD026: `"punctuation": ".,;:"`

```ini
markdownlint.NoTrailingPunctuation = NO
```

And a rule of your own, `styles/House/NoTrailingPunctuation.yml`:

```yaml
extends: markdownlint.NoTrailingPunctuation
tokens:
  - '[.,;:][ \t]*#*[ \t]*$'
```

## MD027

### MD027: `"list_items": false`

```ini
markdownlint.NoMultipleSpaceBlockquoteList = NO
markdownlint.NoMultipleSpaceBlockquote[scope] = raw & doc(blockquote p, blockquote h1, blockquote h2, blockquote h3, blockquote h4, blockquote h5, blockquote h6, blockquote table) & ~doc(blockquote li, pre, li blockquote *)
```

## MD029

### MD029: `"style": "one"`

```ini
markdownlint.OlPrefix = NO
markdownlint.OlPrefixOne = YES
```

### MD029: `"style": "ordered"`

```ini
markdownlint.OlPrefix = NO
markdownlint.OlPrefixOrdered = YES
```

### MD029: `"style": "zero"`

```ini
markdownlint.OlPrefix[formula] = 0
```

## MD030

### MD030: `"ul_single": 3, "ol_single": 2, "ul_multi": 3, "ol_multi": 2`

```ini
markdownlint.ListMarkerSpace = NO
```

And a rule of your own, `styles/House/ListMarkerSpace.yml`:

```yaml
extends: markdownlint.ListMarkerSpace
tokens:
  - '^[ \t>]*(?:(?:[-*+]|\\d+[.)])[ \\t]+)*[-*+](?! {3}\S)[ \t]+\S'
  - '^[ \t>]*\d+[.)](?! {2}\S)[ \t]+\S'
```

The two still differ on: a list that doesn't start at 1, which micromark takes for a paragraph.

### MD030: `"ul_multi": 3, "ol_multi": 2`

No setting: one number for a list whose items run over a line, another for one whose don't.

## MD031

### MD031: `"list_items": false`

```ini
markdownlint.BlanksAroundFencesAbove[scope] = raw & doc(pre.fenced) & ~doc(li pre)
markdownlint.BlanksAroundFencesBelow[scope] = raw & doc(pre.fenced) & ~doc(li pre)
```

## MD033

### MD033: `"allowed_elements": ["br", "img", "a"]`

```ini
markdownlint.NoInlineHtml = NO
markdownlint.NoInlineHtmlBlock[allowed] = br, img, a
```

And a rule of your own, `styles/House/NoInlineHtml.yml`:

```yaml
extends: markdownlint.NoInlineHtml
tokens:
  - '(?=<[A-Za-z])(?<!\\)<(?!(?i:br|img|a)[\s/>])[A-Za-z][A-Za-z0-9-]*(?:\s+[^\s"''<>/=]+(?:\s*=\s*(?:"[^"]*"|''[^'']*''|[^\s"''<>=`]+))?)*\s*/?>'
```

### MD033: `"table_allowed_elements": ["br"]`

```ini
markdownlint.NoInlineHtml[scope] = raw & doc(body) & ~doc(pre, table) & ~code & ~url & ~comment & ~math
```

And a rule of your own, `styles/House/NoInlineHtmlTable.yml`:

```yaml
extends: markdownlint.NoInlineHtml
scope: 'raw & doc(table) & ~doc(pre) & ~code & ~url & ~comment & ~math'
tokens:
  - '(?=<[A-Za-z])(?<!\\)<(?!(?i:br)[\s/>])[A-Za-z][A-Za-z0-9-]*(?:\s+[^\s"''<>/=]+(?:\s*=\s*(?:"[^"]*"|''[^'']*''|[^\s"''<>=`]+))?)*\s*/?>'
```

## MD035

### MD035: `"style": "---"`

```ini
markdownlint.HrStyle = NO
markdownlint.HrStyleDashes = YES
```

### MD035: `"style": "***"`

```ini
markdownlint.HrStyle = NO
markdownlint.HrStyleAsterisks = YES
```

### MD035: `"style": "___"`

```ini
markdownlint.HrStyle = NO
markdownlint.HrStyleUnderscores = YES
```

### MD035: `"style": "- - -"`

```ini
markdownlint.HrStyle = NO
```

And a rule of your own, `styles/House/HrStyleDashes.yml`:

```yaml
extends: markdownlint.HrStyleDashes
tokens:
  - '^[ \t>]*(?!- - -[ \t]*$)[^\s>].*$'
```

## MD036

### MD036: `"punctuation": ".,;:!"`

```ini
markdownlint.NoEmphasisAsHeading = NO
```

And a rule of your own, `styles/House/NoEmphasisAsHeading.yml`:

```yaml
extends: markdownlint.NoEmphasisAsHeading
tokens:
  - '\A[ \t]*(?:(\*\*|__)(?![\s*_])[^\n\\&]*[^\s*_.,;:!\\&]\1|([*_])(?![\s*_])[^\n\\&]*[^\s*_.,;:!\\&]\2)\z'
```

## MD040

### MD040: `"allowed_languages": ["sh", "console", "yaml", "json", "text"]`

A rule of your own, `styles/House/FencedCodeLanguageAllowed.yml`:

```yaml
extends: existence
message: "Use one of the languages the project allows, not '%s'."
level: warning
nonword: true
scope: meta.class.language
tokens:
  - '\A(?!(?:sh|console|yaml|json|text)\z).+'
```

### MD040: `"allowed_languages": ["sh", "console"], "language_only": true`

A rule of your own, `styles/House/FencedCodeLanguageAllowed.yml`:

```yaml
extends: existence
message: "Use one of the languages the project allows, not '%s'."
level: warning
nonword: true
scope: meta.class.language
tokens:
  - '\A(?!(?:sh|console)\z).+'
```

A rule of your own, `styles/House/FencedCodeLanguageOnly.yml`:

```yaml
extends: existence
message: "Give the language and nothing else."
level: warning
nonword: true
scope: 'raw & info'
tokens:
  - '\A\S+\s+\S|\s\z'
```

## MD041

### MD041: `"level": 2`

```ini
markdownlint.FirstLineHeading[scope] = raw & doc(body > :first-child:not(section):not(.frontmatter)::first-line, body > section:first-child > :first-child:not(h2)::first-line, body > .frontmatter + :not(section)::first-line, body > .frontmatter + section > :first-child:not(h2)::first-line)
markdownlint.FirstLineHeadingHtml[title_level] = 2
```

### MD041: `"allow_preamble": true`

```ini
markdownlint.FirstLineHeading[scope] = raw & doc(body > section:first-of-type > :first-child:not(h1)::first-line)
markdownlint.FirstLineHeadingHtml = NO
```

### MD041: `"front_matter_title": ""`

Sections of their own, after `[*.md]`:

```ini
[*.md if .Meta.title != nil]
markdownlint.FirstLineHeading = YES
markdownlint.FirstLineHeadingHtml = YES

[*.md if .Meta.Title != nil]
markdownlint.FirstLineHeading = YES
markdownlint.FirstLineHeadingHtml = YES
```

## MD043

### MD043: `"headings": ["# Title", "*", "## License"]`

```ini
markdownlint.RequiredHeadings = YES
markdownlint.RequiredHeadings[headings] = `# Title; *; ## License`
```

### MD043: `"headings": ["# title", "+"], "match_case": true`

```ini
markdownlint.RequiredHeadings = YES
markdownlint.RequiredHeadings[headings] = `# title; +`
markdownlint.RequiredHeadings[match_case] = true
```

## MD044

### MD044: `"names": ["JavaScript", "GitHub"]`

```ini
markdownlint.ProperNames = NO
```

And a rule of your own, `styles/House/ProperNames.yml`:

```yaml
extends: markdownlint.ProperNames
swap:
  javascript: JavaScript
  github: GitHub
```

The two still differ on: a name in or after an address.

### MD044: `"names": ["JavaScript", "GitHub"], "code_blocks": false`

```ini
markdownlint.ProperNames = NO
```

And a rule of your own, `styles/House/ProperNames.yml`:

```yaml
extends: markdownlint.ProperNames
scope: 'raw & ~frontmatter & ~url & ~label & ~doc(pre) & ~code'
swap:
  javascript: JavaScript
  github: GitHub
```

The two still differ on: a name in or after an address.

### MD044: `"names": ["JavaScript", "GitHub"], "html_elements": false`

```ini
markdownlint.ProperNames = NO
```

And a rule of your own, `styles/House/ProperNames.yml`:

```yaml
extends: markdownlint.ProperNames
scope: 'raw & ~frontmatter & ~url & ~label & ~info & ~html & ~comment'
swap:
  javascript: JavaScript
  github: GitHub
```

The two still differ on: a name in or after an address.

## MD046

### MD046: `"style": "fenced"`

```ini
markdownlint.CodeBlockStyle[prefer] = fenced
```

### MD046: `"style": "indented"`

```ini
markdownlint.CodeBlockStyle[prefer] = indented
```

## MD048

### MD048: `"style": "backtick"`

```ini
markdownlint.CodeFenceStyle[prefer] = backtick
```

### MD048: `"style": "tilde"`

```ini
markdownlint.CodeFenceStyle[prefer] = tilde
```

## MD049

### MD049: `"style": "asterisk"`

```ini
markdownlint.EmphasisStyle[prefer] = asterisk
```

### MD049: `"style": "underscore"`

```ini
markdownlint.EmphasisStyle[prefer] = underscore
```

## MD050

### MD050: `"style": "asterisk"`

```ini
markdownlint.StrongStyle[prefer] = asterisk
```

### MD050: `"style": "underscore"`

```ini
markdownlint.StrongStyle[prefer] = underscore
```

The two still differ on: the far end of a strong written over several lines, which markdownlint reports too; a line with a dollar sign; an email address as the whole of a strong, which the style passes over.

## MD051

### MD051: `"ignore_case": true`

```ini
markdownlint.LinkFragments[ignorecase] = YES
```

### MD051: `"ignored_pattern": "^fig-"`

```ini
markdownlint.LinkFragments = NO
```

And a rule of your own, `styles/House/LinkFragments.yml`:

```yaml
extends: markdownlint.LinkFragments
exceptions:
  - top
  - 'L\d+.*'
  - 'fig-.*'
```

## MD052

### MD052: `"shortcut_syntax": true`

```ini
markdownlint.ReferenceLinksImages = NO
```

And a rule of your own, `styles/House/ReferenceLinksImages.yml`:

```yaml
extends: markdownlint.ReferenceLinksImages
scope:
  - 'raw & link.full.undefined'
  - 'raw & link.collapsed.undefined'
  - 'raw & link.shortcut.undefined'
```

The two still differ on: a label in an HTML block, an alert's label, and one that opens with a backslash or a caret.

### MD052: `"ignored_labels": ["x", "todo"]`

```ini
markdownlint.ReferenceLinksImages = NO
```

And a rule of your own, `styles/House/ReferenceLinksImages.yml`:

```yaml
extends: markdownlint.ReferenceLinksImages
ignorecase: true
tokens:
  - '\A(?![\s\S]*\[(?:x|todo)\](?:\[\])?\z)[\s\S]'
```

## MD053

### MD053: `"ignored_definitions": ["//", "unused"]`

```ini
markdownlint.LinkImageReferenceDefinitions = NO
```

And a rule of your own, `styles/House/LinkImageReferenceDefinitions.yml`:

```yaml
extends: markdownlint.LinkImageReferenceDefinitions
tokens:
  - '(?<=\A\[)(?!(?://|unused)\])[^\]]+'
```

## MD054

### MD054: `"autolink": false`

```ini
markdownlint.LinkImageStyleNoAutolink = YES
```

### MD054: `"inline": false`

```ini
markdownlint.LinkImageStyleNoInline = YES
```

### MD054: `"full": false`

```ini
markdownlint.LinkImageStyleNoFull = YES
```

### MD054: `"collapsed": false`

```ini
markdownlint.LinkImageStyleNoCollapsed = YES
```

### MD054: `"shortcut": false`

```ini
markdownlint.LinkImageStyleNoShortcut = YES
```

### MD054: `"url_inline": false`

```ini
markdownlint.LinkImageStyleNoUrlInline = YES
```

## MD055

### MD055: `"style": "leading_only"`

```ini
markdownlint.TablePipeStyle[prefer] = leading_only
```

### MD055: `"style": "trailing_only"`

```ini
markdownlint.TablePipeStyle[prefer] = trailing_only
```

### MD055: `"style": "leading_and_trailing"`

```ini
markdownlint.TablePipeStyle[prefer] = leading_and_trailing
```

### MD055: `"style": "no_leading_or_trailing"`

```ini
markdownlint.TablePipeStyle[prefer] = no_leading_or_trailing
```

## MD059

### MD059: `"prohibited_texts": ["click here", "read more"]`

```ini
markdownlint.DescriptiveLinkText = NO
```

And a rule of your own, `styles/House/DescriptiveLinkText.yml`:

```yaml
extends: markdownlint.DescriptiveLinkText
tokens:
  - '(?<![\\!])\[[ \t]*(?:click here|read more)[ \t]*\](?=\(|\[)'
```

## MD060

### MD060: `"style": "aligned"`

```ini
markdownlint.TableColumnStyle = NO
markdownlint.TableColumnStyleAligned = YES
```

### MD060: `"style": "compact"`

```ini
markdownlint.TableColumnStyle = NO
markdownlint.TableColumnStyleCompact = YES
```

### MD060: `"style": "tight"`

```ini
markdownlint.TableColumnStyle = NO
markdownlint.TableColumnStyleTight = YES
```

### MD060: `"style": "aligned", "aligned_delimiter": true`

No setting: the delimiter row is not held to the columns.
