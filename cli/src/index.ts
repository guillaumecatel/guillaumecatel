import { parseArgs } from 'node:util'

import { CARD } from './identity'
import { LANGUAGES, type Language, systemLanguage } from './messages'

const { values } = parseArgs({
  args: process.argv.slice(2),
  options: {
    help: { type: 'boolean', short: 'h' },
    lang: { type: 'string' },
    mode: { type: 'string' },
    motion: { type: 'boolean', default: true },
    template: { type: 'string' },
    theme: { type: 'string' },
    version: { type: 'boolean', short: 'v' },
  },
  allowNegative: true,
})

const language: Language =
  values.lang && values.lang in LANGUAGES
    ? (values.lang as Language)
    : systemLanguage()

if (values.version) {
  console.log(CARD.version)
} else if (values.help) {
  console.log(`Usage: bunx guillaumecatel

  --theme <name>      bauhaus, cherry-blossom or mondrian
  --mode <mode>       light or dark (default: that of the terminal)
  --lang <language>   en or fr (default: that of the system)
  --no-motion         Keep the pictures still
  --template <path>   Create projects from a local copy of the template`)
} else if (!process.stdout.isTTY || !process.stdin.isTTY) {
  const m = LANGUAGES[language]
  console.log([`${CARD.name} — ${m.role}`, CARD.website, CARD.email].join('\n'))
} else {
  const [{ createCliRenderer }, { App }, { home }, { THEMES }, template] =
    await Promise.all([
      import('@opentui/core'),
      import('./app'),
      import('./screens/home'),
      import('./skin'),
      import('./template'),
    ])
  const renderer = await createCliRenderer({
    exitOnCtrlC: false,
    targetFps: 30,
  })
  const mode =
    values.mode === 'light' || values.mode === 'dark'
      ? values.mode
      : ((await renderer.waitForThemeMode(250)) ?? 'dark')
  const app = new App(renderer, {
    language,
    theme: THEMES.find((name) => name === values.theme) ?? 'bauhaus',
    mode,
    motion: values.motion,
  })
  app.go(home(app, values.template))
  await renderer.closed
  await template.removeDownloads()
  if (app.farewell.length) console.log(`\n  ${app.farewell.join('\n  ')}\n`)
  process.exit(0)
}
