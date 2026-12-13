import {
  type BoxRenderable,
  type CliRenderer,
  FrameBufferRenderable,
  type KeyEvent,
  type Renderable,
} from '@opentui/core'

import { ART, type Art } from './art'
import { LANGUAGES, type Language, type Messages } from './messages'
import type { Mode, Rgb } from './palettes'
import { clamp, easeInOut, easeOut, Pixels } from './pixels'
import { Skin, THEMES } from './skin'
import { drawTitle, TITLE_HEIGHT, TITLE_WIDTH } from './title'
import { Ui } from './ui'

/** What fits on this terminal. */
export interface Size {
  /** Columns of the content. */
  width: number
  /** Rows of the terminal. */
  height: number
  /** The name is drawn in large letters. */
  title: boolean
}
export interface Screen {
  /** The content, from top to bottom: each part comes in after the last. */
  view(size: Size): Renderable[]
  hints(): [key: string, label: string][]
  /** Returns true when it used the key. */
  key(key: KeyEvent): boolean
  /** A field has the focus: letters are text, not shortcuts. */
  typing?: boolean
  /** Shows the name above the content. */
  card?: boolean
  leave?(): void
}
export interface AppOptions {
  language: Language
  theme: string
  mode: Mode
  motion: boolean
  random?: () => number
}

const MIN = { width: 60, height: 20 }
/** Seconds the picture takes to change. */
const WIPE = 0.9

/** The whole screen: a picture, the content of a screen, and the keys. */
export class App {
  readonly ui: Ui
  readonly skin: Skin
  language: Language
  /** Commands to show again once the terminal is back. */
  farewell: string[] = []
  private readonly motion: boolean
  private readonly random: () => number
  private screen?: Screen
  private root?: BoxRenderable
  private parts: Renderable[] = []
  private canvas?: { node: FrameBufferRenderable; now: Pixels; next: Pixels }
  private titleNode?: { node: FrameBufferRenderable; pixels: Pixels }
  private art?: Art
  private nextArt?: { art: Art; progress: number }
  private time = 0
  private entered = 0

  constructor(
    readonly renderer: CliRenderer,
    { language, theme, mode, motion, random = Math.random }: AppOptions,
  ) {
    this.language = language
    this.motion = motion
    this.random = random
    this.skin = new Skin(theme, mode)
    this.ui = new Ui(renderer, this.skin.colors)

    renderer.keyInput.on('keypress', (key) => this.key(key))
    renderer.on('resize', () => {
      this.art = this.nextArt = undefined
      this.refresh()
    })
    if (motion) {
      renderer.setFrameCallback(async (delta) => this.step(delta / 1000))
      renderer.requestLive()
    } else {
      this.time = 100
    }
  }

  get messages(): Messages {
    return LANGUAGES[this.language]
  }

  go(screen: Screen) {
    this.screen?.leave?.()
    // The first screen waits for the name to be written.
    const pause = this.screen ? 0 : 0.7
    this.entered = this.motion ? this.time + pause : 0
    this.screen = screen
    this.refresh()
  }

  quit() {
    this.screen?.leave?.()
    this.renderer.destroy()
  }

  wear(theme: string, mode = this.skin.mode) {
    const before = this.skin.theme
    if (theme === before && mode === this.skin.mode) return
    this.skin.change(theme, mode, this.motion)
    if (!this.motion) this.ui.paint(this.skin.colors)
    if (this.skin.theme !== before && this.canvas) {
      const art = this.createArt()
      if (this.motion && art) this.nextArt = { art, progress: 0 }
      else this.art = art
    }
    this.refresh()
  }

  private createArt() {
    if (!this.canvas) return
    const { width, height } = this.canvas.now
    return ART[this.skin.theme]?.({
      width,
      height,
      still: !this.motion,
      random: this.random,
    })
  }

  private key(key: KeyEvent) {
    if (key.ctrl && key.name === 'c') return this.quit()
    if (this.screen?.key(key)) return key.preventDefault()
    if (this.screen?.typing || key.ctrl || key.meta) return
    if (key.name === 'q') this.quit()
    if (key.name === 't') this.nextTheme()
    if (key.name === 'd') this.switchMode()
    if (key.name === 'l') this.switchLanguage()
  }

  private nextTheme() {
    const index = THEMES.indexOf(this.skin.theme) + 1
    this.wear(THEMES[index % THEMES.length] ?? this.skin.theme)
  }

  private switchMode() {
    this.wear(this.skin.theme, this.skin.mode === 'dark' ? 'light' : 'dark')
  }

  private switchLanguage() {
    this.language = this.language === 'fr' ? 'en' : 'fr'
    this.refresh()
  }

  /** Builds what is on screen again. */
  refresh() {
    const { ui, screen, renderer, messages } = this
    if (!screen) return
    this.root?.destroyRecursively()
    this.canvas = this.titleNode = undefined
    const { width, height } = renderer
    renderer.setBackgroundColor(hex(this.skin.colors.canvas))

    if (width < MIN.width || height < MIN.height) {
      this.parts = []
      this.root = ui.box(
        {
          width: '100%',
          height: '100%',
          alignItems: 'center',
          justifyContent: 'center',
        },
        ui.text(messages.too_small),
      )
      renderer.root.add(this.root)
      return
    }

    // The picture takes a side, or a band at the top of a narrow terminal.
    const side = width >= 100
    const artWidth = side
      ? Math.max(24, Math.floor(Math.min(width / 2, width - 66) / 12) * 12)
      : width
    const artHeight = side ? height : height >= 24 ? 4 : 2
    const padding = width >= 80 ? 4 : 2
    const content = width - (side ? artWidth : 0) - padding * 2
    const rows = height - (side ? 0 : artHeight)
    const title = !!screen.card && content >= TITLE_WIDTH && rows >= 32
    const paddingY = rows >= 28 ? 2 : 1

    const art = new FrameBufferRenderable(renderer, {
      width: artWidth,
      height: artHeight,
      onMouseMove: (event) =>
        this.art?.touch(event.x - art.x, (event.y - art.y) * 2),
    })
    this.canvas = {
      node: art,
      now: new Pixels(artWidth, artHeight * 2),
      next: new Pixels(artWidth, artHeight * 2),
    }
    this.art ??= this.createArt()
    this.parts = screen.view({ width: content, height: rows, title })
    const body: Renderable[] = []
    if (title) {
      const node = new FrameBufferRenderable(renderer, {
        width: TITLE_WIDTH,
        height: TITLE_HEIGHT / 2,
      })
      this.titleNode = { node, pixels: new Pixels(TITLE_WIDTH, TITLE_HEIGHT) }
      body.push(node)
    }
    this.root = ui.box(
      {
        width: '100%',
        height: '100%',
        flexDirection: side ? 'row' : 'column',
      },
      art,
      ui.box(
        {
          flexGrow: 1,
          flexShrink: 1,
          paddingX: padding,
          paddingTop: paddingY,
          paddingBottom: 1,
          overflow: 'hidden',
        },
        ...body,
        ...this.parts,
        ui.spring(),
        ...this.footer(content),
      ),
    )
    renderer.root.add(this.root)
    this.draw()
  }

  private footer(width: number) {
    const { ui, messages, skin, screen } = this
    const hints = screen?.hints() ?? []
    const shortcut = (key: string, label: string, onPress?: () => void) =>
      ui.box(
        { flexDirection: 'row', gap: 1, onPress },
        ui.text(key, 'text', { bold: true }),
        ui.text(label, 'subtle'),
      )
    const themes = ui.box(
      { flexDirection: 'row', gap: 2, height: 1, overflow: 'hidden' },
      ui.text('t', 'text', { bold: true }),
      ...THEMES.map((theme) =>
        ui.box(
          { flexDirection: 'row', gap: 1, onPress: () => this.wear(theme) },
          ui.text(theme === skin.theme ? '●' : '○', 'text'),
          ui.text(theme, theme === skin.theme ? 'text' : 'subtle'),
        ),
      ),
      ui.spring(),
      shortcut(
        'd',
        width >= 60 ? messages.key_mode : skin.mode === 'dark' ? '☾' : '☀',
        () => this.switchMode(),
      ),
    )
    return [
      ui.box({ height: 1, border: ['top'], line: 'line' }),
      ui.box(
        { flexDirection: 'row', gap: 2, height: 1, overflow: 'hidden' },
        ...hints.map(([key, label]) => shortcut(key, label)),
        ui.spring(),
        !screen?.typing &&
          shortcut('l', messages.key_language, () => this.switchLanguage()),
      ),
      screen?.typing ? ui.gap() : themes,
    ]
  }

  /** Moves everything on by some seconds. */
  step(delta: number) {
    // After a pause of the process, go on from where it was.
    const elapsed = Math.min(delta, 0.1)
    this.time += elapsed
    if (this.skin.changing) {
      this.skin.step(elapsed)
      this.ui.paint(this.skin.colors)
      this.renderer.setBackgroundColor(hex(this.skin.colors.canvas))
    }
    this.art?.step(elapsed)
    if (this.nextArt) {
      const next = this.nextArt
      next.art.step(elapsed)
      next.progress += elapsed / WIPE
      if (next.progress >= 1) {
        this.art = next.art
        this.nextArt = undefined
      }
    }
    this.draw()
  }

  private draw() {
    const { canvas, skin, titleNode } = this
    this.parts.forEach((part, index) => {
      const shown = easeOut(
        clamp((this.time - this.entered - index * 0.05) * 4),
      )
      if (part.opacity !== shown) part.opacity = shown
    })
    if (canvas) {
      const { node, now, next } = canvas
      this.art?.draw(now, skin.colors)
      if (this.nextArt) {
        // The new picture comes in as a diagonal curtain.
        const { art, progress } = this.nextArt
        art.draw(next, skin.colors)
        const length = now.width + now.height
        const front = easeInOut(progress) * (length + 12)
        now.cover(next, (x, y) => (front - x - y) / 12)
      }
      now.paint(node.frameBuffer)
      node.requestRender()
    }
    if (titleNode) {
      const { node, pixels } = titleNode
      drawTitle(pixels, skin.theme, skin.mode, skin.colors, this.time)
      pixels.paint(node.frameBuffer)
      node.requestRender()
    }
  }
}

const hex = (color: Rgb) =>
  `#${color.map((part) => Math.round(part).toString(16).padStart(2, '0')).join('')}`
