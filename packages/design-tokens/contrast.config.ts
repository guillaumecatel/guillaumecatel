/**
 * Color pairs that must meet WCAG 2.2 level AA in every theme and scheme, low
 * contrast included.
 *
 * - Text: 4.5:1 (1.4.3 Contrast Minimum), 7:1 in high contrast (1.4.6 Contrast
 *   Enhanced, level AAA).
 * - Large text and non-text UI (borders of controls, focus indicators, state
 *   indicators): 3:1 (1.4.3 and 1.4.11 Non-text Contrast). Flagged `largeText`,
 *   which is the 3:1 threshold of Terrazzo's `a11y/min-contrast` rule.
 *
 * Disabled colors are exempt and intentionally absent.
 */
export interface ContrastPair {
  foreground: string
  background: string
  largeText?: boolean
}

const TONES = [
  'action',
  'accent',
  'neutral',
  'danger',
  'warning',
  'success',
  'info',
]
const SURFACES = [
  'color.bg.canvas',
  'color.bg.subtle',
  'color.surface.default',
  'color.surface.raised',
  'color.surface.overlay',
]

const FRAME = ['color.bg.frame', 'color.bg.bar']

const text = (foreground: string, backgrounds: string[]): ContrastPair[] =>
  backgrounds.map((background) => ({ foreground, background }))

const ui = (foreground: string, backgrounds: string[]): ContrastPair[] =>
  backgrounds.map((background) => ({ foreground, background, largeText: true }))

export const contrastPairs: ContrastPair[] = [
  // Text on every surface.
  ...text('color.fg.default', [...SURFACES, 'color.surface.sunken']),
  ...text('color.fg.muted', [...SURFACES, 'color.surface.sunken']),
  ...text('color.fg.subtle', SURFACES),
  // Titles and lone icons, on every surface.
  ...text('color.fg.heading', [...SURFACES, ...FRAME]),
  ...text('color.fg.icon', [
    ...SURFACES,
    ...FRAME,
    'color.neutral.subtle',
    'color.neutral.subtle-hover',
  ]),
  // The frame of an application (sidebars, bottom bar): text, pages.
  ...text('color.fg.default', FRAME),
  ...text('color.fg.muted', FRAME),
  ...text('color.fg.subtle', FRAME),
  ...text('color.action.fg', FRAME),
  ...text('color.fg.inverse', ['color.neutral.solid']),

  // Controls.
  ...text('color.fg.default', ['color.control.bg', 'color.control.bg-hover']),
  ...text('color.control.placeholder', ['color.control.bg']),
  // Subtle fields (no border): text and placeholder on their fill.
  ...text('color.fg.default', [
    'color.control.subtle-bg',
    'color.control.subtle-bg-hover',
  ]),
  ...text('color.control.placeholder', ['color.control.subtle-bg']),
  ...ui('color.control.border', [
    'color.control.bg',
    'color.bg.canvas',
    'color.surface.default',
  ]),
  ...ui('color.border.strong', [
    'color.bg.canvas',
    'color.surface.default',
    'color.surface.raised',
  ]),

  // Highlighted options and pressed toggles.
  ...text('color.fg.default', [
    'color.neutral.subtle',
    'color.neutral.subtle-hover',
  ]),
  // Metadata on hovered rows (subtle) and selected or pressed rows
  // (subtle-hover).
  ...text('color.fg.muted', [
    'color.neutral.subtle',
    'color.neutral.subtle-hover',
  ]),
  // Index numbers and metadata on hovered and selected rows.
  ...text('color.fg.subtle', ['color.neutral.subtle']),

  // Text and icons over pictures and videos (`color.media.*`).
  ...text('color.media.fg', ['color.media.bg']),
  ...text('color.media.fg-muted', ['color.media.bg']),

  // Focus indicator, drawn outside the element.
  ...ui('color.focus-ring', [...SURFACES, ...FRAME]),

  // Tones.
  ...TONES.flatMap((tone) => [
    ...text(`color.${tone}.on-solid`, [
      `color.${tone}.solid`,
      `color.${tone}.solid-hover`,
      `color.${tone}.solid-active`,
    ]),
    ...text(`color.${tone}.fg`, [
      `color.${tone}.subtle`,
      `color.${tone}.subtle-hover`,
      'color.bg.canvas',
      'color.surface.default',
      'color.surface.raised',
    ]),
  ]),
  // The text of an alert, on the tint of its tone.
  ...text(
    'color.fg.default',
    TONES.map((tone) => `color.${tone}.subtle`),
  ),
  // Solid elements identified by their background alone (checked checkbox,
  // slider range, selected tab indicator…). Warning solids are light by
  // design and always carry an icon or text; accent solids may be light too
  // (acid green), their edge or their track identifies them.
  ...TONES.filter((tone) => tone !== 'warning' && tone !== 'accent').flatMap(
    (tone) =>
      ui(`color.${tone}.solid`, ['color.bg.canvas', 'color.surface.default']),
  ),
  ...ui('color.accent.edge', [...SURFACES, ...FRAME]),
  ...ui('color.accent.solid', [
    'color.accent.track',
    'color.accent.track-loaded',
  ]),
]
