import { resolve } from 'node:path'
import type { Renderable } from '@opentui/core'

import type { App, Screen } from '../app'
import type { Messages } from '../messages'
import type { Role } from '../palettes'
import { BLUE, paletteOf, THEMES } from '../skin'
import {
  createProject,
  findTemplate,
  isFree,
  type Project,
  type Step,
  type Template,
} from '../template'

const STEPS = [
  'project',
  'author',
  'themes',
  'locales',
  'parts',
  'summary',
] as const
type StepName = (typeof STEPS)[number]
type Choice = 'themes' | 'locales' | 'parts'
type Field = Exclude<keyof Project, Choice>

const FIELDS: Partial<Record<StepName, Field[]>> = {
  project: ['name', 'directory', 'scope'],
  author: ['author', 'email', 'website'],
}

const gitConfig = (key: string) =>
  Bun.spawnSync(['git', 'config', key], { env: process.env, stderr: 'ignore' })
    .stdout.toString()
    .trim()

const CHECKS: Record<
  Field,
  (value: string, m: Messages) => string | false | Promise<string | false>
> = {
  name: (value, m) => !/^[a-z0-9][a-z0-9-]*$/.test(value) && m.error_name,
  directory: async (value, m) =>
    !value
      ? m.error_required
      : !(await isFree(resolve(value))) && m.error_directory,
  scope: (value, m) => !/^@[a-z0-9][a-z0-9-]*$/.test(value) && m.error_scope,
  author: (value, m) => !value.trim() && m.error_required,
  email: (value, m) =>
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value) && m.error_email,
  website: (value, m) => !/^https?:\/\/\S+$/.test(value) && m.error_website,
}

const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1)

/** The questions of a new project, one subject at a time. */
export function project(
  app: App,
  from: string | undefined,
  back: () => void,
): Screen {
  const { ui } = app
  const theme = app.skin.theme
  const answers: Project = {
    name: 'my-project',
    directory: './my-project',
    scope: '@my-project',
    author: gitConfig('user.name'),
    email: gitConfig('user.email'),
    website: 'https://example.com',
    themes: [],
    locales: [],
    parts: [],
  }
  /** The folder and the scope follow the name until they are edited. */
  const edited = new Set<Field>()
  let step = 0
  let focus = 0
  let cursor = 0
  let errors: Partial<Record<Field, string>> = {}
  let notice = ''
  let template: Template | undefined
  let failure = ''
  let inputs: Partial<Record<Field, ReturnType<typeof ui.input>>> = {}

  // It downloads while the first questions are answered.
  const load = async () => {
    failure = ''
    try {
      template = await findTemplate(from)
      answers.themes = template.themes.filter((name) => name === theme)
      if (!answers.themes.length) answers.themes = template.themes.slice(0, 1)
      answers.locales = [
        template.locales.includes(app.language)
          ? app.language
          : (template.locales[0] ?? 'en'),
      ]
      answers.parts = template.parts.map(({ name }) => name)
    } catch (error) {
      failure = error instanceof Error ? error.message : String(error)
    }
    if (step > 1) app.refresh()
  }
  load()

  const name = () => STEPS[step] ?? 'project'
  const fields = () => FIELDS[name()]
  const choice = () =>
    (['themes', 'locales', 'parts'] as const).find((key) => key === name())
  const optionsOf = (key: Choice) =>
    (key === 'parts'
      ? template?.parts.map((part) => part.name)
      : template?.[key]) ?? []

  const preview = () => {
    const option = optionsOf('themes')[cursor]
    const chosen = name() === 'themes' ? option : answers.themes[0]
    app.wear(chosen && THEMES.includes(chosen) ? chosen : theme)
  }
  const move = (to: number) => {
    step = to
    focus = cursor = 0
    notice = ''
    const key = choice()
    const [first] = key ? answers[key] : []
    if (key && first) cursor = Math.max(0, optionsOf(key).indexOf(first))
    app.refresh()
    if (step >= 2) preview()
  }
  /** The card has its own theme, whatever the project takes. */
  const leave = () => {
    app.wear(theme)
    back()
  }
  const previous = () => {
    if (step > 0) return move(step - 1)
    leave()
  }
  const next = async () => {
    const m = app.messages
    const asked = fields()
    if (asked) {
      errors = {}
      for (const field of asked) {
        const error = await CHECKS[field](answers[field], m)
        if (error) errors[field] = error
      }
      const wrong = asked.findIndex((field) => errors[field])
      if (wrong >= 0) {
        focus = wrong
        return app.refresh()
      }
      return move(step + 1)
    }
    if (!template) {
      if (failure) {
        load()
        app.refresh()
      }
      return
    }
    const key = choice()
    if (key) {
      if (key !== 'parts' && !answers[key].length) {
        notice = m.error_one
        return app.refresh()
      }
      return move(step + 1)
    }
    app.go(creation(app, template, answers, leave))
  }
  const toggle = () => {
    const key = choice()
    const option = key && optionsOf(key)[cursor]
    if (!option) return
    const list = answers[key]
    answers[key] = list.includes(option)
      ? list.filter((item) => item !== option)
      : [...list, option]
    notice = ''
    app.refresh()
  }

  const labelOf = (key: Choice, option: string) => {
    const m = app.messages
    if (key === 'locales') {
      const names = new Intl.DisplayNames([app.language], { type: 'language' })
      return capitalize(names.of(option) ?? option)
    }
    if (key === 'parts') {
      return (
        m[`part_${option}` as keyof Messages]?.toString() ??
        template?.parts.find((part) => part.name === option)?.description ??
        option
      )
    }
    return capitalize(option.replaceAll('-', ' '))
  }

  const fieldsView = (asked: Field[], roomy: boolean) => {
    const m = app.messages
    inputs = {}
    const nodes = asked.map((field, index) => {
      const input = ui.input(answers[field], (value) => {
        answers[field] = value
        edited.add(field)
        if (field !== 'name') return
        for (const [other, derived] of [
          ['directory', `./${value}`],
          ['scope', `@${value}`],
        ] as const) {
          const node = inputs[other]
          if (edited.has(other) || !node) continue
          node.value = derived
          answers[other] = derived
          edited.delete(other)
        }
      })
      inputs[field] = input
      const error = errors[field]
      const active = index === focus
      const line: Role = error ? 'danger' : active ? 'action' : 'line'
      return ui.box(
        {
          border: true,
          borderStyle: active ? 'heavy' : 'single',
          line,
          titleInk: error ? 'danger' : active ? 'heading' : 'muted',
          paddingX: 1,
          marginBottom: roomy ? 1 : 0,
          height: 3,
          title: ` ${m[`field_${field}`]}${error ? ` · ${error}` : ''} `,
          onPress: () => {
            focus = index
            app.refresh()
          },
        },
        input,
      )
    })
    // Once the nodes are on screen, unless others took their place meanwhile.
    const focused = inputs[asked[focus] as Field]
    queueMicrotask(() => {
      if (focused && !focused.isDestroyed) focused.focus()
    })
    return nodes
  }

  const choiceView = (key: Choice, roomy: boolean) =>
    optionsOf(key).map((option, index) => {
      const m = app.messages
      const active = index === cursor
      const checked = answers[key].includes(option)
      const first = key !== 'parts' && answers[key][0] === option
      const known = key === 'themes' && THEMES.includes(option)
      const swatches = known
        ? (() => {
            const colors = paletteOf(option, app.skin.mode)
            const { red, canvas, selected, accent, heading } = colors
            const sample =
              option === 'mondrian'
                ? [red, BLUE, accent, heading]
                : [canvas, selected, accent, heading]
            return sample.map((color) => ui.text('███', color))
          })()
        : []
      return ui.box(
        {
          flexDirection: 'row',
          height: key === 'themes' && roomy ? 3 : 1,
          alignItems: 'center',
          bg: active ? 'selected' : 'canvas',
          onPress: () => {
            cursor = index
            toggle()
            if (key === 'themes') preview()
          },
        },
        ui.box({
          width: 1,
          height: '100%',
          bg: active ? 'action' : 'canvas',
        }),
        ui.box(
          { flexDirection: 'row', flexGrow: 1, paddingX: 2, gap: 2 },
          ui.text(checked ? '■' : '□', 'heading'),
          ui.text(labelOf(key, option), active ? 'heading' : 'text', {
            bold: checked,
          }),
          first && ui.text(key === 'themes' ? m.default : m.base, 'muted'),
          ui.spring(),
          ui.row(...swatches),
        ),
      )
    })

  const summaryView = (roomy: boolean) => {
    const m = app.messages
    const rows: [string, string][] = [
      [m.step_project, `${answers.name}  ${answers.scope}`],
      [m.field_directory, resolve(answers.directory)],
      [m.step_author, `${answers.author}  ${answers.email}`],
      [
        m.step_themes,
        answers.themes.map((option) => labelOf('themes', option)).join(', '),
      ],
      [
        m.step_locales,
        answers.locales.map((option) => labelOf('locales', option)).join(', '),
      ],
      [
        m.step_parts,
        answers.parts
          .map((option) => labelOf('parts', option).split(',')[0])
          .join('\n') || m.none,
      ],
    ]
    return [
      ...rows.map(([label, value]) =>
        ui.box(
          { flexDirection: 'row' },
          ui.box({ width: 14 }, ui.text(label, 'subtle')),
          ui.box({ flexShrink: 1, flexGrow: 1 }, ui.text(value)),
        ),
      ),
      ui.gap(),
      ui.box(
        { flexDirection: 'row' },
        ui.box(
          { bg: 'action', paddingX: 3, paddingY: roomy ? 1 : 0, onPress: next },
          ui.text(`${m.create}  ↵`, 'onAction', { bold: true }),
        ),
      ),
    ]
  }

  return {
    get typing() {
      return !!fields()
    },
    hints: () => {
      const m = app.messages
      const asked = fields()
      return [
        ...(asked ? [['⇥', m.key_field] as [string, string]] : []),
        ...(choice()
          ? ([
              ['↑↓', m.key_move],
              ['␣', m.key_check],
            ] as [string, string][])
          : []),
        ['↵', step === STEPS.length - 1 ? m.create : m.key_continue],
        ['esc', m.key_back],
      ]
    },
    key({ name: key, shift }) {
      const asked = fields()
      if (key === 'escape') previous()
      else if (key === 'return') {
        // Enter goes to the next field, then to the next step.
        if (asked && focus < asked.length - 1) {
          focus++
          app.refresh()
        } else next()
      } else if (asked) {
        const down = key === 'down' || (key === 'tab' && !shift)
        const up = key === 'up' || (key === 'tab' && shift)
        if (!down && !up) return false
        focus = (focus + (down ? 1 : asked.length - 1)) % asked.length
        app.refresh()
      } else if (key === 'space') toggle()
      else if (key === 'up' || key === 'down') {
        const count = optionsOf(choice() ?? 'parts').length
        if (!choice() || !count) return false
        cursor = (cursor + (key === 'down' ? 1 : count - 1)) % count
        app.refresh()
        if (name() === 'themes') preview()
      } else return false
      return true
    },
    view({ height }) {
      const m = app.messages
      const asked = fields()
      const key = choice()
      const content: Renderable[] = asked
        ? fieldsView(asked, height >= 30)
        : !template
          ? [
              ui.text(
                failure ? m.failed : m.loading,
                failure ? 'danger' : 'text',
              ),
              ui.text(failure ? `${failure}\n\n${m.retry}` : ' ', 'muted'),
            ]
          : key
            ? choiceView(key, height >= 26)
            : summaryView(height >= 26)
      return [
        ui.box(
          { flexDirection: 'row', justifyContent: 'space-between' },
          ui.text(m.project, 'muted'),
          ui.text(`${step + 1}/${STEPS.length}`, 'muted'),
        ),
        ui.box(
          { flexDirection: 'row', gap: 1 },
          ...STEPS.map((item, index) =>
            ui.box(
              { flexGrow: 1, flexBasis: 0 },
              ui.box({
                height: 1,
                border: ['top'],
                borderStyle: index <= step ? 'heavy' : 'single',
                line: index <= step ? 'heading' : 'line',
              }),
              ui.text(
                m[`step_${item}`],
                index === step ? 'heading' : 'subtle',
                { bold: index === step, wrapMode: 'none', truncate: true },
              ),
            ),
          ),
        ),
        ui.gap(height >= 28 ? 2 : 1),
        ui.text(m[`ask_${name()}`], 'heading', { bold: true }),
        ui.text(key ? m[`ask_${key}_hint`] : ' ', 'muted'),
        ...(key ? [ui.gap()] : []),
        ...content,
        ui.gap(),
        ui.text(notice || ' ', 'danger'),
      ]
    },
  }
}

const SPINNER = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏']

/** The project being made, then what to do with it. */
function creation(
  app: App,
  template: Template,
  answers: Project,
  back: () => void,
): Screen {
  const { ui } = app
  const started = Date.now()
  const steps: Step[] = []
  const skipped = new Set<string>()
  const lines: string[] = []
  let state: 'running' | 'done' | 'failed' = 'running'
  let frame = 0

  const run = createProject(template, answers, {
    step(step) {
      steps.push(step)
      app.refresh()
    },
    skip(id) {
      skipped.add(id)
      app.refresh()
    },
    line(text) {
      lines.push(text)
      app.refresh()
    },
  })
  const timer = setInterval(() => {
    frame++
    app.refresh()
  }, 100)
  run.done.then((success) => {
    clearInterval(timer)
    state = success ? 'done' : 'failed'
    if (success) app.farewell = [`cd ${answers.directory}`, 'bun run dev']
    app.refresh()
  })

  return {
    leave() {
      clearInterval(timer)
      if (state === 'running') run.stop()
    },
    hints: () => {
      const m = app.messages
      return state === 'running'
        ? [['q', m.key_quit]]
        : [
            ['↵', m.key_back],
            ['q', m.key_quit],
          ]
    },
    key({ name }) {
      if (state === 'running' || !['return', 'escape'].includes(name)) {
        return false
      }
      back()
      return true
    },
    view({ width, height }) {
      const m = app.messages
      const current = steps.at(-1)
      const count = current?.count ?? 6
      const finished =
        state === 'done' ? count : Math.max(0, (current?.index ?? 1) - 1)
      const filled = Math.round((finished / count) * width)
      const title = {
        running: m.creating,
        done: m.created,
        failed: m.create_failed,
      }[state]
      const seconds = Math.round((Date.now() - started) / 1000)
      return [
        ui.box(
          { flexDirection: 'row', justifyContent: 'space-between' },
          ui.text(title, 'heading', { bold: true }),
          state === 'running' && ui.text(`${seconds} s`, 'muted'),
        ),
        ui.text(resolve(answers.directory), 'muted'),
        ui.gap(),
        ui.row(
          ui.text('━'.repeat(filled), 'heading'),
          ui.text('─'.repeat(width - filled), 'line'),
        ),
        ui.gap(),
        ...steps.map((item, index) => {
          const last = index === steps.length - 1
          const busy = last && state === 'running'
          const broken = last && state === 'failed'
          const missed = skipped.has(item.id)
          const mark = busy
            ? (SPINNER[frame % SPINNER.length] ?? '')
            : broken || missed
              ? '✕'
              : '✓'
          const label =
            m[`run_${item.id}` as keyof Messages]?.toString() ?? item.id
          return ui.box(
            { flexDirection: 'row', gap: 2 },
            ui.text(
              mark,
              broken || missed ? 'danger' : busy ? 'heading' : 'success',
            ),
            ui.text(
              missed ? `${label} · ${m.skipped}` : label,
              busy ? 'text' : 'muted',
            ),
          )
        }),
        ui.gap(),
        ...(state === 'done'
          ? [
              ui.text(m.next, 'heading', { bold: true }),
              ui.gap(),
              ...app.farewell.map((command) =>
                ui.box(
                  { flexDirection: 'row', gap: 2 },
                  ui.text('$', 'subtle'),
                  ui.text(command, 'text', { bold: true, selectable: true }),
                ),
              ),
            ]
          : lines
              .slice(state === 'failed' ? -Math.max(3, height - 22) : -1)
              .map((line) =>
                ui.text(line, 'subtle', { wrapMode: 'none', truncate: true }),
              )),
      ]
    },
  }
}
