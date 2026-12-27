# Changelog

## 0.2.0

No changes in this release.

## 0.1.1

No changes in this release.

## 0.1.0

### Breaking Changes

- e694bf6: Breaking: the packages move from the `@first-commit` scope to
  `@guillaumecatel`. Replace the scope in the dependencies and the imports. The
  fluid typography extension of the tokens is renamed
  `dev.guillaumecatel.fluid`.

### Minor Changes

- e694bf6: New theme `mondrian`: off-white canvas, black lines, right angles, titles in Instrument Serif over Instrument Sans; blue for the actions, yellow for the current page and the states, red left to errors. In dark, the lines turn off-white, the actions yellow and the current page blue.

  Each theme sets the width of its lines: `control.border-width` (buttons, fields) moves to the themes, and the new `surface.border-width` (cards, dividers, tables, frame) sets the `border`, `border-t`, `divide-y`… utilities. Both are 1px in the three themes; a custom theme must define both.

  `@guillaumecatel/fonts` adds Instrument Serif, static only: `css/instrument-serif-static`.
- e694bf6: New package: Instrument Sans, Geist, Hanken Grotesk, Bricolage Grotesque and Geist Mono (all under the SIL Open Font License) in `woff2` and `ttf`, `@font-face` stylesheets for the variable (`css`, `css/<slug>`) and static (`css/all-static`, `css/<slug>-static`) faces, and a typed manifest of the families (`families`, `fontFaces`, `fontFile`, `fontStack`, `fontFaceCss`) for tools loading the files themselves.

### Patch Changes

- e694bf6: Document the scope of the package's line coverage with CI-generated badges.

## 0.0.0

### Initial release

- Workspace package structure and build scripts.
