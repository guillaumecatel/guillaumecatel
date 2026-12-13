# @guillaumecatel/fonts

![Tested code line coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/fonts.svg)

Line coverage of the code loaded by Bun unit tests, not of the font files.

Font files of this monorepo, in `woff2` (web) and `ttf` (desktop,
canvas, p5), with generated `@font-face` stylesheets for the variable and
static faces, and a typed manifest of the families.

| Family              | Use                                                                             | Styles         | Static weights | Variable axis  |
| ------------------- | ------------------------------------------------------------------------------- | -------------- | -------------- | -------------- |
| Instrument Sans     | The typeface of the `bauhaus` theme: headings, text, labels; text of `mondrian` | Normal, italic | 400–700 (4)    | `wght` 400–700 |
| Geist Mono          | Code                                                                            | Normal, italic | 100–900 (9)    | `wght` 100–900 |
| Geist               | The typeface of the `cherry-blossom` theme                                      | Normal, italic | 100–900 (9)    | `wght` 100–900 |
| Instrument Serif    | Titles of the `mondrian` theme                                                  | Normal, italic | 400 (1)        | —              |
| Hanken Grotesk      | Available for a theme                                                           | Normal, italic | 100–900 (9)    | `wght` 100–900 |
| Bricolage Grotesque | Available for a theme, at its best in large titles                              | Normal         | 200–800 (7)    | `wght` 200–800 |

Every family is under the SIL Open Font License (`files/<slug>/LICENSE.txt`),
which allows redistributing the files. None of them covers Arabic, which falls
back to the system fonts.

The variable files of Instrument Sans also have a width axis (`wdth` 75–100),
and those of Bricolage Grotesque a width and an optical size axis (`opsz`
12–96, applied by the browser from the font size). The stylesheets declare the
weight axis only.

To use another family for a theme, change the `font-family.*` tokens of its
identity (`packages/design-tokens/src/themes/<name>/identity.tokens.json`) and import its stylesheet.

## Package status

This package is private: it is only consumed inside this monorepo,
through the workspace protocol.

```json
{
  "dependencies": {
    "@guillaumecatel/fonts": "workspace:*"
  }
}
```

## Stylesheets

`dist/css/` is generated from the manifest at build time (`postinstall` and
`bun run build`). Import a stylesheet once, then use the family by name, or
through the `font-family.*` design tokens.

```css
/* Every family, variable faces: one file per style covers every weight. */
@import "@guillaumecatel/fonts/css";

/* One family. */
@import "@guillaumecatel/fonts/css/instrument-sans";

/* Static faces, one file per weight and style. */
@import "@guillaumecatel/fonts/css/all-static";
@import "@guillaumecatel/fonts/css/geist-mono-static";
```

| Export              | Faces                                    |
| ------------------- | ---------------------------------------- |
| `css`               | Every family, variable                   |
| `css/all-static`    | Every family, static                     |
| `css/<slug>`        | One family, variable (`instrument-sans`) |
| `css/<slug>-static` | One family, static                       |

Prefer the variable faces: two files per family instead of one per weight and
style, and any weight of the axis (`font-weight: 550`). The static faces are
for tools that do not read variable fonts, and for Instrument Serif, which has no
variable file (`css/instrument-serif-static`).

The rules declare `woff2` only, with `font-display: swap`; the URLs are
relative to the stylesheet, so a bundler (Vite, Astro) copies the files and
rewrites them.

## Files

The files are exported as `@guillaumecatel/fonts/files/<slug>/<file>`:

```
files/
├── instrument-sans/
│   ├── InstrumentSans-Variable.woff2 / .ttf
│   ├── InstrumentSans-VariableItalic.woff2 / .ttf
│   ├── InstrumentSans-<Weight>.woff2 / .ttf         # Regular, Medium, SemiBold, Bold
│   ├── InstrumentSans-<Weight>Italic.woff2 / .ttf   # InstrumentSans-Italic for the regular weight
│   └── LICENSE.txt
└── geist/, instrument-serif/, hanken-grotesk/, bricolage-grotesque/, geist-mono/
    └── …
```

## JavaScript

The manifest and helpers give the paths to tools that load font files
themselves. Paths are relative to the package root.

```ts
import {
  families,
  fontFaces,
  fontFile,
  fontStack,
  geistMono,
  instrumentSans,
} from '@guillaumecatel/fonts'

fontFile(instrumentSans) // 'files/instrument-sans/InstrumentSans-Variable.woff2'
fontFile(instrumentSans, { weight: 700, style: 'italic', format: 'ttf' }) // 'files/instrument-sans/InstrumentSans-VariableItalic.ttf'
fontFile(geistMono, { weight: 500, variable: false }) // 'files/geist-mono/GeistMono-Medium.woff2'
fontStack(geistMono) // '"Geist Mono", monospace'
fontFaces(instrumentSans) // [{ family, style: 'normal', weight: [400, 700], variable: true, file: 'InstrumentSans-Variable' }, …]
```

`fontFaceCss(faces, { base, display })` writes the `@font-face` rules of any
faces, for a stylesheet served from another path.

### Astro

Import the stylesheet in a layout; Vite bundles the files:

```astro
---
import '@guillaumecatel/fonts/css'
---
```

### p5.js

Load the `ttf` file through the bundler, which returns its URL:

```ts
import fontUrl from '@guillaumecatel/fonts/files/instrument-sans/InstrumentSans-Variable.ttf?url'

let font: p5.Font

p.setup = async () => {
  font = await p.loadFont(fontUrl)
  p.textFont(font)
}
```

## Adding a family

1. Copy its files into `files/<slug>/`, named after the convention:
   `<Prefix>-<Weight>[Italic]` (`Regular` → `<Prefix>-Italic` in italic) and
   `<Prefix>-Variable[Italic]`, each in `woff2` and `ttf`, with its license as
   `LICENSE.txt`.
2. Check that its license allows redistribution (SIL Open Font License).
3. Declare it in `src/families.ts` and add it to `families`.
4. `bun run build` writes its stylesheets; `bun test` checks that every declared
   file exists, that no file is left undeclared, and that the declared weight
   axis matches the `fvar` table of the variable files.

## Scripts

| Script              | Description                                     |
| ------------------- | ----------------------------------------------- |
| `bun run build`     | Emits `dist/` (manifest, types and stylesheets) |
| `bun run typecheck` | Type-checks the package without emitting        |
| `bun test`          | Checks the files and the stylesheet generation  |
| `bun run clean`     | Removes build artifacts                         |

## License

The package code is [MIT](./LICENSE) © Guillaume Catel. The fonts keep their own
licenses, in `files/<slug>/LICENSE.txt`.
