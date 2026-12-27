/**
 * Generates the Svelte wrappers of an Ark UI component, following the
 * conventions documented in `packages/svelte/README.md`.
 *
 * The anatomy is read from the installed Ark UI sources: each part of the
 * component namespace (`dist/components/<name>/<name>.d.ts`) is classified from
 * its Svelte source, then wrapped with the matching template. Its recipe goes to
 * `packages/recipes`.
 */
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'

import { recipeName } from '../../packages/recipes/scripts/lib/style-rules'

const VOID_ELEMENTS = new Set([
  'input',
  'img',
  'br',
  'hr',
  'area',
  'base',
  'col',
  'embed',
  'link',
  'meta',
  'source',
  'track',
  'wbr',
])

/**
 * Parts rendered outside of their component root: they cannot read the styles
 * context and resolve their own slots. Add new entries as `component:Part`.
 */
const STANDALONE_PARTS = new Set([
  'checkbox:Group',
  'checkbox:GroupProvider',
  'drawer:Indent',
  'drawer:IndentBackground',
])

/** Runtime helpers a module cannot be used without, re-exported from Ark UI. */
const EXTRA_EXPORTS: Record<string, string[]> = {
  combobox: ['createListCollection', 'useListCollection'],
  listbox: ['createListCollection'],
  select: ['createListCollection'],
  'tree-view': ['createTreeCollection', 'createFileTreeCollection'],
  toast: ['createToaster'],
}

interface Part {
  name: string
  /** Whether the Ark UI namespace exports `<Part>Props`. */
  hasProps: boolean
  tag: string | null
  binds: string[]
  ref: boolean
  /** Ark UI renders its own content (e.g. the options of a native select). */
  ownContent: boolean
  /** The children snippet takes parameters. */
  paramChildren: boolean
  /** Ark UI renders default content when no children are given. */
  defaultContent: boolean
  void: boolean
  /** Generic constraint and default of the props, e.g. `CollectionItem`. */
  generic: { type: string; fallback: string } | null
}

type Kind = 'render' | 'root' | 'standalone' | 'element'

/**
 * Variant props of every generated component. Sizes follow the density tokens;
 * remove the variant from the recipe and the root when it makes no sense.
 */
const VARIANTS = ['size']

const pascal = (name: string) =>
  name
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('')

const camel = (name: string) => name.charAt(0).toLowerCase() + name.slice(1)

/** Import path of the recipe of a component. */
const recipePath = (component: string) =>
  `@guillaumecatel/recipes/components/${component}`

/** Resolves `@ark-ui/svelte/dist/components` from the components package. */
export function arkComponentsDir(componentsPackageDir: string): string {
  const require = createRequire(join(componentsPackageDir, 'package.json'))
  return join(dirname(require.resolve('@ark-ui/svelte')), 'components')
}

/** Groups of modules in `src` (`src/components/button`, `src/layout/box`). */
const MODULE_GROUPS = ['components', 'layout', 'utilities']

/**
 * Ark UI components that expose an anatomy and are not wrapped yet, in one
 * of the groups of `src` (`portal` is in `src/utilities`).
 */
export function availableComponents(arkDir: string, srcDir: string): string[] {
  const wrapped = (name: string) =>
    MODULE_GROUPS.some((group) => existsSync(join(srcDir, group, name)))
  return readdirSync(arkDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => existsSync(join(arkDir, name, `${name}.d.ts`)))
    .filter((name) => !wrapped(name))
    .sort()
}

function analyze(arkDir: string, component: string) {
  const dir = join(arkDir, component)
  const namespace = readFileSync(join(dir, `${component}.d.ts`), 'utf-8')
  const parts: Part[] = []
  const exportPattern =
    /export \{ default as (\w+)(.*?)\} from '\.\/([\w-]+)\.svelte\.js'/gs

  for (const [, name = '', rest = '', file = ''] of namespace.matchAll(
    exportPattern,
  )) {
    const propsAlias = new RegExp(`type (\\w+) as ${name}Props\\b`).exec(rest)
    const src = readFileSync(join(dir, `${file}.svelte`), 'utf-8')

    let tag = /<Ark\b[^>]*?\sas="(\w+)"/.exec(src)?.[1] ?? null
    if (!tag && /<(Collapsible\.\w+|svelte:element)/.test(src)) tag = 'div'

    const ark = /<Ark\b[^>]*?(\/>|>(.*?)<\/Ark>)/s.exec(src)
    const generic = propsAlias
      ? new RegExp(
          `interface ${propsAlias[1]}<T extends (\\w+)( = \\w+)?>`,
        ).exec(src)
      : null

    parts.push({
      name,
      hasProps: Boolean(propsAlias),
      tag,
      binds: [...src.matchAll(/(\w+) = \$bindable(?:<[^(]*>)?\(\)/g)].flatMap(
        (match) => match[1] ?? [],
      ),
      ref: src.includes('ref = $bindable(null)'),
      ownContent: Boolean(ark?.[2] && !ark[2].includes('children')),
      paramChildren: /children\??:\s*Snippet<\[/.test(src),
      defaultContent:
        /\{#if [^}]*children[^}]*\}/.test(src) && src.includes('{:else}'),
      void: tag !== null && VOID_ELEMENTS.has(tag),
      generic: generic?.[1]
        ? { type: generic[1], fallback: generic[2] ?? '' }
        : null,
    })
  }

  const index = readFileSync(join(dir, 'index.d.ts'), 'utf-8')
  const hooks = [
    ...index.matchAll(
      new RegExp(`export \\{ (use${pascal(component)})\\b`, 'g'),
    ),
  ].map((match) => match[1])

  return { parts, hooks }
}

function kind(component: string, part: Part): Kind {
  if (STANDALONE_PARTS.has(`${component}:${part.name}`)) return 'standalone'
  if (part.name === 'Root' || part.name === 'RootProvider') return 'root'
  if (!part.ref && !part.tag) return 'render'
  return 'element'
}

function script(generics: string, imports: string[], body: string): string {
  const from = (line: string) => /from '([^']+)'/.exec(line)?.[1] ?? ''
  const external = imports
    .filter((line) => !line.includes("from './"))
    .sort((a, b) => from(a).localeCompare(from(b)))
  const local = imports.filter((line) => line.includes("from './")).sort()
  let head = external.join('\n')
  if (local.length) head += `\n\n${local.join('\n')}`
  return `<script lang="ts"${generics}>\n${head}\n\n${body}\n</script>\n\n`
}

function generatePart(component: string, ns: string, part: Part): string {
  const partKind = kind(component, part)
  const hook = `use${ns}Variants`
  const recipe = recipeName(component)
  const slot = partKind === 'root' ? 'root' : camel(part.name)
  const imports = [`  import { ${ns} } from '@ark-ui/svelte/${component}'`]
  if (!part.hasProps)
    imports.push("  import type { ComponentProps } from 'svelte'")

  let generics = ''
  let propsType = part.hasProps
    ? `${ns}.${part.name}Props`
    : `ComponentProps<typeof ${ns}.${part.name}>`
  if (part.generic) {
    imports.push(
      `  import type { ${part.generic.type} } from '@ark-ui/svelte/collection'`,
    )
    generics = ` generics="T extends ${part.generic.type}${part.generic.fallback}"`
    propsType += '<T>'
  }

  if (partKind === 'render') {
    const body = `  interface Props extends ${propsType} {}\n\n  let props: Props = $props()`
    return `${script(generics, imports, body)}<${ns}.${part.name} {...props} />\n`
  }

  const hasElement = Boolean(part.tag)
  const noChildren = part.void || part.ownContent
  const forwardChildren =
    (part.paramChildren || part.defaultContent) && !noChildren
  if (noChildren) propsType = `Omit<${propsType}, 'children'>`

  const destructured: string[] = []
  if (part.ref) destructured.push('ref = $bindable(null)')
  destructured.push(...part.binds.map((bind) => `${bind} = $bindable()`))
  if (!noChildren && !forwardChildren) destructured.push('children')
  if (hasElement) destructured.push('class: className')
  // Roots take the variant props of the styles and share the resolved slots.
  if (partKind === 'root') destructured.push(...VARIANTS)
  destructured.push('...props')

  const extendsList =
    partKind === 'root'
      ? `${propsType}, VariantProps<typeof ${recipe}>`
      : propsType
  const lines = [`  interface Props extends ${extendsList} {}`, '']
  if (destructured.length <= 3 && destructured.join(', ').length < 50) {
    lines.push(`  let { ${destructured.join(', ')} }: Props = $props()`)
  } else {
    const fields = destructured.map((field, i) =>
      i < destructured.length - 1 ? `    ${field},` : `    ${field}`,
    )
    lines.push(`  let {\n${fields.join('\n')}\n  }: Props = $props()`)
  }
  lines.push('')

  let className: string
  if (partKind === 'root') {
    imports.push(`  import { set${ns}Variants } from './context'`)
    imports.push(`  import { ${recipe} } from '${recipePath(component)}'`)
    lines.push(
      `  const slots = $derived(${recipe}({ ${VARIANTS.join(', ')} }))\n`,
    )
    lines.push(
      `  set${ns}Variants({\n    get slots() {\n      return slots\n    },\n  })`,
    )
    className = 'slots.root()'
  } else if (partKind === 'standalone') {
    imports.push(`  import { ${recipe} } from '${recipePath(component)}'`)
    lines.push(
      `  // ${ns}.${part.name} is rendered outside of ${ns}.Root, so it sits outside\n` +
        '  // the styles context and resolves its own slots.',
    )
    lines.push(`  const slots = ${recipe}()`)
    className = `slots.${slot}()`
  } else {
    imports.push(`  import { ${hook} } from './context'`)
    lines.push(`  const tw = ${hook}()`)
    className = `tw.slots.${slot}()`
  }
  const helpers = [
    ...(hasElement ? ['cx'] : []),
    ...(partKind === 'root' ? ['type VariantProps'] : []),
  ].join(', ')
  if (helpers) {
    imports.push(
      `  import { ${helpers} } from '@guillaumecatel/recipes/lib/variants'`,
    )
  }

  const attributes: string[] = []
  // Names the element after the part (`Dialog.Trigger`), before the props, so
  // a component wrapping it renames it.
  if (hasElement) attributes.push(`data-component="${ns}.${part.name}"`)
  if (part.ref) attributes.push('bind:ref')
  attributes.push(...part.binds.map((bind) => `bind:${bind}`))
  if (hasElement) attributes.push(`class={cx(${className}, className)}`)
  attributes.push('{...props}')

  const tag = `${ns}.${part.name}`
  const openTag =
    attributes.length === 1
      ? `<${tag} ${attributes[0]}`
      : `<${tag}\n${attributes.map((attribute) => `  ${attribute}\n`).join('')}`
  const closeSelf = attributes.length === 1 ? ' />\n' : '/>\n'
  const markup =
    noChildren || forwardChildren
      ? openTag + closeSelf
      : `${openTag}>\n  {@render children?.()}\n</${tag}>\n`

  return script(generics, imports, lines.join('\n')) + markup
}

function generateStory(
  component: string,
  ns: string,
  description: string,
): string {
  return `<script
  lang="ts"
  module
>
  import * as ${ns} from '@guillaumecatel/svelte/components/${component}'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof ${ns}.Root>

  const { Story } = defineMeta({
    title: 'Components/${ns}',
    component: ${ns}.Root,
    parameters: {
      docs: {
        description: {
          component:
            '${description.replaceAll("'", "\\'")}',
        },
      },
    },
    args: { size: 'md' },
    argTypes: {
      size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>

<!--
  Accessibility checklist (axe runs on every story, in every scheme):
  - [ ] Keyboard: every interaction works with the keyboard (Tab, arrows,
        Enter/Space, Escape); a play function covers the main path.
  - [ ] Name: every interactive part has an accessible name (label, aria-label).
  - [ ] Focus: the focused part shows \`focus-visible:focus-ring\` (or
        \`data-focus-visible:\` when Ark UI forwards focus).
  - [ ] Contrast: text uses \`text-fg*\` / \`text-<tone>-fg\` /
        \`text-<tone>-on-solid\`; new color pairs go to contrast.config.ts.
  - [ ] States: hover, checked, disabled and invalid use the state tokens.
  - [ ] Target size: small controls use \`target-min\` (24px).
  - [ ] Motion: animations use the duration tokens (0 for reduced motion).
-->

{#snippet template(args: Args)}
  <${ns}.Root {...args}>
    <!-- TODO: compose the ${ns} anatomy. -->
  </${ns}.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvasElement }) => {
    // TODO: interact with the component and assert its state.
    await expect(canvasElement).toBeInTheDocument()
  }}
/>
`
}

export interface GenerateOptions {
  component: string
  description: string
  arkDir: string
  srcDir: string
  /** `src` of the recipes package. */
  recipesDir: string
  storiesDir: string
}

/** Writes the module, its recipe and its story skeleton, and returns the written paths. */
export function generateComponent(options: GenerateOptions): string[] {
  const { component, description, arkDir, srcDir, recipesDir, storiesDir } =
    options
  const ns = pascal(component)
  const recipe = recipeName(component)
  const { parts, hooks } = analyze(arkDir, component)
  const dir = join(srcDir, 'components', component)
  mkdirSync(dir, { recursive: true })
  const written: string[] = []
  const write = (path: string, content: string) => {
    writeFileSync(path, content)
    written.push(path)
  }

  for (const part of parts) {
    write(join(dir, `${part.name}.svelte`), generatePart(component, ns, part))
  }

  const styled = parts.filter((part) => {
    const partKind = kind(component, part)
    return (
      partKind === 'element' ||
      partKind === 'standalone' ||
      (partKind === 'root' && part.tag)
    )
  })
  const slots = [
    'root',
    ...[
      ...new Set(
        styled
          .filter((part) => kind(component, part) !== 'root')
          .map((part) => camel(part.name)),
      ),
    ].sort(),
  ]
  mkdirSync(join(recipesDir, 'components'), { recursive: true })
  write(
    join(recipesDir, 'components', `${component}.ts`),
    [
      "import { tv } from 'tailwind-variants/lite'",
      '',
      '// Design tokens only: semantic utilities (`bg-surface-raised`, `text-fg-muted`),',
      '// component tokens (`h-(--ds-input-height-md)`) and the shared looks',
      "// (`import { input, listItem, popoverSurface } from '../shared'`).",
      '// `bun run test` in this package rejects anything else.',
      `export const ${recipe} = tv({`,
      '  slots: {',
      ...slots.map((slot) => `    ${slot}: '',`),
      '  },',
      '  variants: {',
      '    size: {',
      '      sm: {},',
      '      md: {},',
      '      lg: {},',
      '    },',
      '  },',
      "  defaultVariants: { size: 'md' },",
      '})',
      '',
    ].join('\n'),
  )

  write(
    join(dir, 'context.ts'),
    `import { createContext } from 'svelte'

import type { ${recipe} } from '${recipePath(component)}'

type Slots = ReturnType<typeof ${recipe}>

export const [get${ns}Variants, set${ns}Variants] = createContext<{
  readonly slots: Slots
}>()

export const use${ns}Variants = get${ns}Variants
`,
  )

  const names = parts.map((part) => part.name).sort()
  const values = [
    ...new Set([...hooks, ...(EXTRA_EXPORTS[component] ?? [])]),
  ].sort()
  const index = ["import type { ComponentProps } from 'svelte'", '']
  index.push(
    ...names.map((name) => `import type ${name} from './${name}.svelte'`),
    '',
  )
  if (values.length) {
    index.push(
      `export { ${values.join(', ')} } from '@ark-ui/svelte/${component}'`,
      '',
    )
  }
  index.push(
    ...names.map(
      (name) => `export { default as ${name} } from './${name}.svelte'`,
    ),
    '',
  )
  index.push(
    ...names.map(
      (name) => `export type ${name}Props = ComponentProps<typeof ${name}>`,
    ),
  )
  write(join(dir, 'index.ts'), `${index.join('\n')}\n`)

  const story = join(storiesDir, `${ns}.stories.svelte`)
  if (!existsSync(story))
    write(story, generateStory(component, ns, description))

  return written
}
