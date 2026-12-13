import { create } from 'storybook/theming/create'

type ThemeVars = ReturnType<typeof create>

/*
 * Docs pages render in the preview iframe, where the design tokens follow the
 * toolbar modifiers (`data-theme`, `data-mode`… on <html>). Storybook's docs
 * theme must hold literal sRGB colors (it runs them through `polished`, which
 * reads neither `var()` nor `oklch()`): resolve the tokens in the browser and
 * convert them through a canvas.
 */
const canvas = document.createElement('canvas')
canvas.width = canvas.height = 1
const context2d = canvas.getContext('2d', { willReadFrequently: true })

const toRgb = (color: string) => {
  if (!context2d) return color
  context2d.clearRect(0, 0, 1, 1)
  context2d.fillStyle = color
  context2d.fillRect(0, 0, 1, 1)
  const [r = 0, g = 0, b = 0, a = 255] = context2d.getImageData(0, 0, 1, 1).data
  return `rgba(${r}, ${g}, ${b}, ${Math.round((a / 255) * 100) / 100})`
}

/** Docs theme for the modifiers currently applied on <html>. */
export const createDocsTheme = (): ThemeVars => {
  const root = document.documentElement
  const styles = getComputedStyle(root)
  const token = (name: string) =>
    toRgb(styles.getPropertyValue(`--ds-${name}`).trim())
  const font = (name: string) => styles.getPropertyValue(`--ds-${name}`).trim()

  return create({
    base: root.dataset.mode === 'dark' ? 'dark' : 'light',

    colorPrimary: token('color-accent-solid'),
    colorSecondary: token('color-accent-solid'),

    appBg: token('color-bg-canvas'),
    appContentBg: token('color-bg-canvas'),
    appPreviewBg: token('color-bg-canvas'),
    appBorderColor: token('color-border-default'),
    appBorderRadius: 8,

    fontBase: font('font-family-sans'),
    fontCode: font('font-family-mono'),

    textColor: token('color-fg-default'),
    textMutedColor: token('color-fg-muted'),
    textInverseColor: token('color-fg-inverse'),

    barBg: token('color-surface-default'),
    barTextColor: token('color-fg-muted'),
    barSelectedColor: token('color-accent-fg'),
    barHoverColor: token('color-accent-fg'),

    inputBg: token('color-surface-default'),
    inputBorder: token('color-border-default'),
    inputTextColor: token('color-fg-default'),
    inputBorderRadius: 6,

    buttonBg: token('color-surface-default'),
    buttonBorder: token('color-border-default'),
    booleanBg: token('color-neutral-subtle'),
    booleanSelectedBg: token('color-surface-raised'),
  })
}
