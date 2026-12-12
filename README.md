# Markdown [![Build + Test](https://github.com/vale-cli/Markdown/actions/workflows/main.yml/badge.svg)](https://github.com/vale-cli/Markdown/actions/workflows/main.yml) ![Vale version](https://img.shields.io/badge/vale-%3E%3D%20v3.30.0-blue.svg) ![license](https://img.shields.io/github/license/mashape/apistatus.svg)

> [!IMPORTANT]
> This package is deprecated. Its rules are now part of [Markup](https://github.com/vale-cli/Markup), which holds the markup rules for every format Vale reads. This repository gets no further changes.

The `markdownlint`, `rumdl` and `mdx` styles are unchanged there, with the same names, so a project switches by changing one line:

```ini
Packages = Markup

[*.md]
BasedOnStyles = markdownlint, rumdl
```

Markdown linters as [Vale](https://github.com/vale-cli/vale) styles: the rules each tool enforces, written as Vale rules and named as the tool names them.

These styles are for teams that already run Vale and want their markup rules in the same pass. If Markdown is all you lint, `markdownlint` and `rumdl` are the right tools, and every rule here is tested against their output.

| Style | Tool | Rules, options, and differences |
| ----- | ---- | ------------------------------- |
| `markdownlint` | [`markdownlint`](https://github.com/DavidAnson/markdownlint) 0.42.2 ([LICENSE](https://github.com/DavidAnson/markdownlint/blob/main/LICENSE)) | [docs/markdownlint.md](docs/markdownlint.md) |
| `rumdl` | [`rumdl`](https://github.com/rvben/rumdl) 0.3.8 ([LICENSE](https://github.com/rvben/rumdl/blob/main/LICENSE)), the rules it has beyond `markdownlint`'s | [docs/rumdl.md](docs/rumdl.md) |
| `mdx` | What [MDX](https://mdxjs.com/docs/what-is-mdx/#markdown) takes differently from Markdown | [docs/mdx.md](docs/mdx.md) |

## Getting Started

Add the package to your configuration file and run `vale sync`, then name the styles you want:

```ini
StylesPath = styles
MinAlertLevel = suggestion

Packages = Markdown

[*.md]
BasedOnStyles = markdownlint, rumdl
```

For MDX, add the `mdx` style. The package switches off the Markdown rules that don't hold there:

```ini
[*.mdx]
BasedOnStyles = markdownlint, rumdl, mdx
```

## Rules

A rule is named for the alias its tool gives it: `MD010`, `no-hard-tabs`, is
`markdownlint.NoHardTabs`. Each tool's page lists its rules and says which
are off until asked for.

## Options

A rule is switched off, given a level, or set, as any Vale rule is:

```ini
markdownlint.NoInlineHtml = NO
markdownlint.LineLength = error
markdownlint.LineLength[max] = 100
markdownlint.UlStyle[prefer] = dash
```

[OPTIONS.md](OPTIONS.md) has the setting for each option `markdownlint` has,
86 of its 91.

## Fixes

A rule with a fix is applied with Vale's own command. It lints the page
again after each pass, until nothing changes, and takes back a fix that
leaves another rule something new to report:

```console
$ vale fix --apply docs
```

Thirty-nine of the tools' rules are fixed, and each fix is held to the
tool's own.

## Development

```console
$ cd script
$ npm install
$ cd ..
$ ./test.sh   # run each rule's cases, then compare them with markdownlint and rumdl
```

[docs/development.md](docs/development.md) has the rest.
