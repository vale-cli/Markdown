# mdx

MDX is Markdown with JSX in it, and a few things Markdown allows are errors there or mean something else. Each rule is one of the differences the [MDX documentation](https://mdxjs.com/docs/what-is-mdx/#markdown) lists.

```ini
[*.mdx]
BasedOnStyles = markdownlint, rumdl, mdx
```

| Rule | What it reports | Level |
| ---- | --------------- | ----- |
| `NoHtmlComments` | `<!-- a comment -->`: write `{/* a comment */}` | error |
| `NoAutolinks` | `<https://example.com>`: write a full link | error |
| `SelfClosingTags` | `<img>`, `<br>`, and the other tags HTML leaves open: write `<br />` | error |
| `NoBareAngleBracket` | A `<` that opens no tag, as in `a < b`: write `\<` | error |
| `NoUnclosedBrace` | A `{` nothing in its block closes: write `\{` | error |
| `NoIndentedCode` | A top-level paragraph indented four spaces, which Markdown reads as code and MDX doesn't | warning |

None is looked for in fenced code or a code span.

A `{` that is closed is an expression, and what it holds is JavaScript's to judge: the style doesn't check it.

## Markdown rules that are off

The package switches these off for `*.mdx`, where they report what isn't wrong:

| Rule | Why |
| ---- | --- |
| `markdownlint.NoInlineHtml`, `NoInlineHtmlBlock` | A tag is a component |
| `markdownlint.FirstLineHeading`, `FirstLineHeadingHtml` | A page may open with its imports |
| `markdownlint.NoBareUrls` | Its advice is angle brackets, which MDX doesn't read as a link |
| `markdownlint.NoSpaceInEmphasis` | It reads the asterisks of `{/* a comment */}` as emphasis |

There is no MDX linter these are held against: each rule has its own cases, run by `vale test`.
