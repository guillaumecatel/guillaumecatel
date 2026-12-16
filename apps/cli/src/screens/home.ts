import type { App, Screen } from '../app'
import { CARD } from '../identity'
import { copy, open } from '../open'
import { project } from './project'

interface Item {
  label: string
  hint: string
  run(): void
}

/** The card: who it is, and what to do next. */
export function home(app: App, from?: string, selected = 0): Screen {
  const { ui } = app
  let notice = ''
  const tell = (text: string) => {
    notice = text
    app.refresh()
  }
  const visit = async (url: string) => {
    const { opened, not_opened } = app.messages
    tell((await open(url)) ? opened(url) : not_opened(url))
  }
  const write = async () => {
    // The system says the mail is open even when the application it gives the
    // address to shows nothing, as a browser without a webmail does.
    const copied = await copy(CARD.email)
    open(`mailto:${CARD.email}`)
    const { mail, mail_copied } = app.messages
    tell(`${mail(CARD.email)}${copied ? `\n${mail_copied}` : ''}`)
  }
  const items = (): Item[] => {
    const m = app.messages
    return [
      {
        label: m.portfolio,
        hint: m.portfolio_hint,
        run: () => visit(CARD.website),
      },
      {
        label: m.project,
        hint: m.project_hint,
        run: () =>
          app.go(project(app, from, () => app.go(home(app, from, selected)))),
      },
      {
        label: m.resume,
        hint: m.resume_hint,
        run: () => visit(CARD.resume),
      },
      {
        label: m.contact,
        hint: m.contact_hint,
        run: write,
      },
    ]
  }
  const select = (index: number) => {
    const { length } = items()
    selected = (index + length) % length
    notice = ''
    app.refresh()
  }

  return {
    card: true,
    hints: () => {
      const m = app.messages
      return [
        ['↑↓', m.key_move],
        ['↵', m.key_select],
        ['q', m.key_quit],
      ]
    },
    key({ name }) {
      const list = items()
      if (name === 'up' || name === 'k') select(selected - 1)
      else if (name === 'down' || name === 'j') select(selected + 1)
      else if (name === 'return') list[selected]?.run()
      else if (/^[1-9]$/.test(name) && Number(name) <= list.length) {
        select(Number(name) - 1)
      } else return false
      return true
    },
    view({ height, title }) {
      const m = app.messages
      const list = items()
      const asks = height >= 24
      // Rows left for the menu, once the rest is on screen.
      const free = height - (title ? 27 : asks ? 16 : 14)
      const roomy = free >= list.length * 3 - 1
      const hinted = free >= list.length * 2
      return [
        ...(title
          ? [ui.gap()]
          : [
              ui.box(
                { flexDirection: 'row', justifyContent: 'space-between' },
                ui.text(CARD.name.toUpperCase(), 'heading', { bold: true }),
                ui.text(`v${CARD.version}`, 'subtle'),
              ),
            ]),
        ui.box(
          { flexDirection: 'row', justifyContent: 'space-between' },
          ui.text(m.role, 'muted'),
        ),
        ui.gap(height >= 34 ? 2 : 1),
        ui.text(m.welcome, 'heading', { bold: true }),
        ...(height >= 20 ? [ui.text(m.pitch, 'muted')] : []),
        ui.gap(),
        ...(asks ? [ui.text(m.question, 'text'), ui.gap()] : []),
        ...list.map((item, index) => {
          const active = index === selected
          return ui.box(
            {
              flexDirection: 'row',
              bg: active ? 'selected' : 'canvas',
              marginBottom: roomy && index < list.length - 1 ? 1 : 0,
              onPress: () => {
                select(index)
                item.run()
              },
            },
            ui.box({ width: 1, bg: active ? 'action' : 'canvas' }),
            ui.box(
              { flexGrow: 1, paddingLeft: 2 },
              ui.text(item.label, active ? 'heading' : 'text', {
                bold: active,
              }),
              (hinted || active) &&
                ui.text(item.hint, active ? 'text' : 'subtle'),
            ),
            ui.box(
              { width: 4, justifyContent: 'center', alignItems: 'center' },
              ui.text(active ? '→' : ' ', 'heading'),
            ),
          )
        }),
        ui.gap(),
        ui.text(notice || ' ', 'accentText', { selectable: true }),
      ]
    },
  }
}
