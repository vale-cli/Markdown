# The rumdl style

The rules [`rumdl`](https://github.com/rvben/rumdl) 0.3.8 has beyond `markdownlint`'s, as Vale rules.

## Rules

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
(see [Development](development.md)); `MD063`, `MD080`, `MD083`, `MD089`, `MD091`, and `MD095`
are off in `rumdl` until asked for.

## Fixes

Each fix is held to the tool's, as the `markdownlint` style's are.
Eight rules are fixed:

`MD062`, `MD064`, `MD065`, `MD067`, `MD069`, `MD071`, `MD076`, `MD077`.
