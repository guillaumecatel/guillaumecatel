# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.2.0] - 2026-12-27

### Added

- The components of content and navigation: `Components/List`, `DataList`,
  `FeatureList`, `TaskList`, `Stat`, `StepBar`, `AppBar`, `SegmentNav` and
  `SkipLink`
- The assembled fields (`Components/TextField`, `SelectField`, `NumberField`,
  `CodeField`…) and `Utilities/Icons`
- `Motion/Reveal` and `Motion/Sequence`: the animations of
  `@guillaumecatel/motion`, tested with full and reduced motion
- `Motion/Text` and `Motion/Count`, and the animations that wait for the scroll
- `Motion/Page`: its page transitions, from a list to a page and back

## [0.1.1] - 2026-12-16

### Fixed

- The types of the ERP example pass in a project without English

## [0.1.0] - 2026-12-16

### Added

- The test variants, the theme samples and the theme editor follow the themes and
  the languages of the project, whatever they are
- `Theme editor`: a new theme from the colors, typefaces, corners,
  rhythm and pace of another one, with a live preview in light and dark, the
  contrasts checked in the six schemes and the token files to export. It
  explains each setting, in English, French and Arabic
- An LCOV report and a badge for the Svelte component coverage
- `Components/Input`: a "With icon" story (`Input.Group`, `Addon`,
  `Control`)
- `Components/MediaPlayer` (contained and overlay video with captions,
  minimal audio, sizes, a narrow player), with local sample media in
  `public/media`
- `Components/Comment` (a thread with nested replies, replying, liking,
  hiding the replies) and `Components/Chat` (a conversation, sending with
  Enter, typing indicator); their demos live in `src/helpers`
- Initial Storybook setup with Vite, Svelte and Tailwind CSS
- Stories for every `@guillaumecatel/svelte` component and the `portal`
  utility, with autodocs, variants and controlled (`bind:`) examples
- Play functions testing the behavior of each component, run by Vitest in
  Chromium through `@storybook/addon-vitest`
- Accessibility checks failing the tests on violations (`a11y.test: 'error'`)
- Local images in `public/images`, so stories and tests do not depend on the
  network
- README documenting scripts and story conventions
- Toolbar for the theme, mode, contrast, density and motion, applied on
  `<html>` and to the docs pages; side-by-side modes layout
- Foundations pages in MDX (architecture, colors, typography, spacing, radius
  and elevation, motion, component tokens, themes)
- Play functions and accessibility checks run once per scheme (light and dark, in
  standard, high and low contrast), with coverage thresholds on the component library
- A Docker image serving the static build with nginx
- `Components/Alert`, `Components/Breadcrumb` and `Components/EmptyState`
- Three more variants of the tests and of the visual baselines: Cherry Blossom on
  a phone (320px), Mondrian in compact density, and Arabic from right to left
- Visual regression project with committed Linux baselines, run in the CI's
  Playwright image by `bun run test:visual:docker` from any OS
- ERP administration and SaaS landing page examples (`src/stories/examples`),
  with a mode toggle built with `Swap`
- Components catalog (`Components/All`) discovered from the story files
- Lucide icons (`@lucide/svelte`) in the stories and examples, and stories
  showing icons in buttons, badges, menus, tabs and avatars
- `Root provider` stories driving components from their Ark UI hook
- **Language** toolbar menu: Paraglide JS messages (`translations/` at the
  root), `lang` and text direction (`rtl` for Arabic) on `<html>`, and
  `Locale.Provider` around every story
- Mock messages in English, French and Arabic for the text of every story,
  helper and example; play functions query elements by their message
- Instrument Sans, Instrument Serif, Geist and Geist Mono from `@guillaumecatel/fonts`; visual tests wait for the
  web fonts before taking a screenshot
- Examples in the monochrome studio style: audio player, video platform,
  design agency, art museum, blog, music label, music festival and e-commerce,
  each with a play function and a `Mobile` story
- Shared example helpers: `Artwork` (seeded generative monochrome artwork
  standing in for images), `NewsletterForm` and locale-aware formatters
- Stories for the new building block props: `Text` (`Truncate`, `Numeric`,
  `overline`), `Heading` (`Responsive size`, display sizes), `Button`
  (`Link`), `Icon` (`Mirrored`) and `Card` (`Parts without root`)
- Stories of the layout components: `Box`, `Stack`, `Inline`, `Grid`,
  `Container` and `Show`
- Stories of the content components: `Link`, `Image`, `Item`, `MediaCard`,
  `PageHeader`, `Table` and `VisuallyHidden`
- Stories of the `Shell` (with a resizable sidebar, and a Workbench example:
  fixed header, resizable sidebars at the start and at the end and a
  resizable bottom panel) and `Nav` components

### Changed

- The coverage is measured in the default variant only (`test:coverage`), the
  others run without it (`test:variants`): same figure, in much less time
- Screenshots show the poster of a video instead of its current frame, which a
  slow machine paints late
- Storybook 11. Svelte CSF comes from `@storybook/svelte-vite` (the
  `addon-svelte-csf` package and its patch are gone), the props tables are read
  on the server, and "Show code" shows the imports and the snippets of a story
- The **Theme** menu chooses the identity (bauhaus, cherry-blossom, mondrian); **Mode** and
  **Contrast** are separate menus. Visual baselines add the dark high contrast, and
  `Foundations/Themes` shows every mode and contrast
- The typography foundation page documents the three steps of titles
- The examples follow the corner roles, documented in `Foundations/Radius &
  elevation`
- The default theme is `bauhaus`; buttons and navigation use the `action` role,
  the color is left to states
- Layout components (`Shell`, `Box`, `Container`, `Grid`, `Inline`,
  `Show`, `Stack`) in their own `Layout` section (`src/stories/layout`), and
  `VisuallyHidden` in `Utilities`; the visual baselines follow their new ids
- `Layout/All`: the layout components with live previews, like
  `Components/All`, which now shows the components only (both share
  `src/helpers/Catalog.svelte`)
- SaaS landing page restyled to the studio look: left-aligned display hero,
  numbered section overlines, hairline stats, no decorative grid or glow
- Typography foundation page documents the fluid display styles
- Typography foundation page documents the font families, the display
  scale, `action`, `label` and `overline`; visual baselines updated for the monochrome default brand
- One stories file per component (Textarea no longer lives in Input)
- Components are described without referring to Ark UI

### Fixed

- `Components/Editable`: the names of its buttons are translated, as their text
- `Components/Avatar`: the fallback no longer waits for a missing image
