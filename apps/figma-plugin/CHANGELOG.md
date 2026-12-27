# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.0] - 2026-12-27

### Changed

- The disabled controls fade as a whole, as in the code; the disabled options of
  a list keep their color
- The empty cells of `Pin input` show a filled dot, as in the code

### Fixed

- The plugin runs again on a file it already filled: it loads the fonts before it
  changes the variables its text styles are bound to ("unloaded font"). A font of
  the file that is not installed is reported, and the rest is still updated
- `Generate components` draws again a component of an older version that another
  one needs, where it stopped ("no "Label" property")
- The properties of a component are read from the component, not from its
  instance: an instance made right after its component may not list them
- The variables that no longer match a token are listed with their collection
- `Regenerate components` no longer reads the height of a component it has just
  removed
- `Generate components` loads every page before it updates the instances of a
  component a failed run left unfinished

## [0.1.1] - 2026-12-16

No changes in this release.

## [0.1.0] - 2026-12-16

### Added

- An LCOV report and a badge for code loaded by the unit tests
- "Sync tokens" command: variable collections and modes, variables, text
  styles and effect styles from `@guillaumecatel/design-tokens/figma`, updated in
  place so the bindings survive a token change
- "Generate components" command: Icon, Button, Badge, Input, Avatar, Checkbox,
  Switch and Card as component sets, every fill, stroke, size, spacing, radius,
  text style and shadow bound to a token
- Forms, navigation, overlays and content components: about 75 components
  and parts in all, compositions made of instances
- Prototype interactions: hover, press and click change the variants
- "Regenerate components" command, pointing the existing instances to the new
  components
- "Themes" page previewing the components in every Scheme × Density mode, and
  an end message naming the modes refused by the Figma plan
- Fonts Figma lists but cannot load fall back without stopping the sync
- A failed run leaves nothing half drawn, and a component left unfinished is
  drawn again on the next run; errors name the component
- Tests building every component against a fake Figma API with the real
  tokens, and comparing the Button colors with the recipe of the code

### Changed

- The `Theme` collection holds the themes (bauhaus, cherry-blossom, mondrian) and the new `Scheme`
  collection their modes and contrasts, dark high contrast and both low contrasts
  included. A file made by an earlier version is migrated by renaming its
  collections, so the layers keep their bindings
- The spacing, the control sizes, the durations and the colors of the shadows
  follow the mode of the `Theme` collection
- Field labels are in sentence case, and the options of a radio group in a
  regular weight
- The text styles of the titles are bound to the sizes and the weight of the
  theme (`title.size.*`, `title.weight`). The case of the labels, which Figma
  cannot bind, is the one of the default theme
- Corners are bound to the roles of the theme (`control.radius`, `surface.radius`,
  `element.radius`), which the `Theme` collection holds
- Text styles set their letter spacing in percent, no longer bound to a variable
- Buttons, navigation and selected rows use the `action` role; the `accent` tone
  of Button is renamed `action`
