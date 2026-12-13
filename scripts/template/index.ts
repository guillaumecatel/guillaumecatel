/**
 * Creates a project from this repository:
 *
 *     bun run template ../my-project --author "Ada Lovelace" --email ada@example.com
 *
 * `--help` lists the options.
 */
import { basename, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import config from '../../template.config'
import { available, createProject } from './create'

const { values, positionals } = parseArgs({
  // Bun gives `bun run template ../x` the arguments after the script.
  args: Bun.argv.slice(2),
  allowPositionals: true,
  options: {
    author: { type: 'string' },
    email: { type: 'string' },
    help: { type: 'boolean', short: 'h' },
    install: { type: 'boolean', default: true },
    locales: { type: 'string' },
    name: { type: 'string' },
    repository: { type: 'string' },
    scope: { type: 'string' },
    skills: { type: 'boolean', default: true },
    themes: { type: 'string' },
    website: { type: 'string' },
    without: { type: 'string', default: '' },
  },
  allowNegative: true,
})

const offered = await available()
const listOf = (value: string | undefined) =>
  value
    ?.split(',')
    .map((item) => item.trim())
    .filter(Boolean)

if (values.help || !positionals[0]) {
  console.log(`Usage: bun run template <directory> --author <name> --email <address>

  --name <name>          Name of the project (default: the directory)
  --scope <@scope>       Scope of the packages (default: @<name>)
  --website <url>        Website of the author (default: https://example.com)
  --repository <url>     (default: https://github.com/<name>/<name>)
  --locales <list>       The base one first (default: ${offered.locales.join(',')})
  --themes <list>        The default one first (default: ${offered.themes.join(',')})
  --without <list>       Parts to leave out:
${Object.entries(config.parts)
  .map(
    ([name, { description }]) =>
      `                           ${name}: ${description}`,
  )
  .join('\n')}
  --no-skills            Do not download the skills of the AI agents
  --no-install           Write the files only`)
  process.exit(values.help ? 0 : 1)
}

const directory = resolve(positionals[0])
const name = values.name ?? basename(directory)
const without = listOf(values.without) ?? []
const unknown = without.filter((part) => !offered.parts.includes(part))

try {
  if (unknown.length) {
    throw new Error(
      `without: no ${unknown.join(', ')} (${offered.parts.join(', ')})`,
    )
  }
  await createProject(directory, {
    identity: {
      name,
      scope: values.scope ?? `@${name}`,
      author: values.author ?? '',
      email: values.email ?? '',
      website: values.website ?? 'https://example.com',
      repository: values.repository ?? `https://github.com/${name}/${name}`,
      license: 'MIT',
    },
    locales: listOf(values.locales) ?? offered.locales,
    themes: listOf(values.themes) ?? offered.themes,
    parts: offered.parts.filter((part) => !without.includes(part)),
  })
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
}

if (values.install) {
  const steps = [
    // First: installing sets up the Git hooks.
    ['git', 'init', '--quiet', '--initial-branch=main'],
    ['bun', 'install'],
    // The new names change the order of the imports and the length of lines.
    ['bun', 'biome', 'check', '--write', '--log-level=error'],
    ['bun', 'syncpack', 'format'],
    // Those of `skills-lock.json`, in `.agents/skills` only.
    ...(values.skills
      ? [['bunx', 'skills', 'install', '--agent', 'universal', '--yes']]
      : []),
  ]
  for (const command of steps) {
    const { exitCode } = Bun.spawnSync(command, {
      cwd: directory,
      stdout: 'inherit',
      stderr: 'inherit',
    })
    if (exitCode !== 0) {
      console.error(`Failed in ${directory}: ${command.join(' ')}`)
      process.exit(exitCode)
    }
  }
}
console.log(
  `\n${name} is ready in ${directory}: its README says what to do next.`,
)
