import { describe, expect, test } from 'bun:test'

import {
  candidates,
  classErrors,
  combinations,
  conflicts,
  declarations,
  recipeName,
  unreadFamilies,
} from './style-rules'

const DEFINED = new Set(['--ds-space-md', '--ds-button-height-md'])

describe('candidates', () => {
  test('reads classes from strings with their line', () => {
    const source = "export const a = tv({\n  base: 'flex gap-md',\n})"
    expect(candidates(source)).toEqual([
      { candidate: 'flex', line: 2 },
      { candidate: 'gap-md', line: 2 },
    ])
  })

  test('skips imports, object keys, variant values and comments', () => {
    const source = [
      "import { tv } from 'tailwind-variants/lite'",
      "// 'commented-out'",
      "const s = { 'data-x': 1, size: 'md' }",
      "defaultVariants: { tone: 'accent-subtle' }",
    ].join('\n')
    expect(candidates(source)).toEqual([])
  })

  test('skips a lone word but keeps a lone utility', () => {
    expect(candidates("const a = 'md'")).toEqual([])
    expect(candidates("const a = 'grow'")).toEqual([])
    expect(candidates("const a = 'p-md'")).toEqual([
      { candidate: 'p-md', line: 1 },
    ])
  })

  test('drops template expressions and group markers', () => {
    expect(
      // biome-ignore lint/suspicious/noTemplateCurlyInString: a style source
      candidates('const a = `group ${base} hover:bg-accent-solid`'),
    ).toEqual([{ candidate: 'hover:bg-accent-solid', line: 1 }])
  })
})

describe('classErrors', () => {
  test('accepts token utilities and runtime variables', () => {
    expect(classErrors('p-md', DEFINED)).toEqual([])
    expect(classErrors('h-(--ds-button-height-md)', DEFINED)).toEqual([])
    expect(classErrors('w-(--reference-width)', DEFINED)).toEqual([])
    expect(classErrors('[--swap-scale:0.4]', DEFINED)).toEqual([])
  })

  test('rejects hard-coded colors and lengths', () => {
    expect(classErrors('bg-[#fff]', DEFINED)).toEqual([
      'hard-codes a value: use a design token',
    ])
    expect(classErrors('p-[13px]', DEFINED)).toEqual([
      'hard-codes a value: use a design token',
    ])
    expect(classErrors('text-[oklch(0.5_0.1_200)]', DEFINED)).toHaveLength(1)
  })

  test('rejects unknown and undefined variables', () => {
    expect(classErrors('w-(--my-width)', DEFINED)).toEqual([
      'reads --my-width, which is not a design token',
    ])
    expect(classErrors('p-(--ds-space-huge)', DEFINED)).toEqual([
      'reads --ds-space-huge, which no token defines',
    ])
  })

  test('rejects background colors used as text', () => {
    expect(classErrors('text-accent-solid', DEFINED)).toHaveLength(1)
    expect(classErrors('hover:text-surface-raised', DEFINED)).toHaveLength(1)
    expect(classErrors('text-accent-fg', DEFINED)).toEqual([])
    expect(classErrors('text-accent-on-solid', DEFINED)).toEqual([])
  })

  test('rejects numbers bypassing the token scales', () => {
    for (const candidate of ['opacity-50', 'z-10', 'hover:duration-300']) {
      expect(classErrors(candidate, DEFINED)).toEqual([
        'bypasses the token scale',
      ])
    }
    expect(classErrors('border', DEFINED)).toEqual([])
    expect(classErrors('opacity-disabled', DEFINED)).toEqual([])
  })

  test('rejects one-pixel lines, which ignore the theme', () => {
    for (const candidate of ['h-px', 'hover:w-px', 'border-t-px']) {
      expect(classErrors(candidate, DEFINED)).toHaveLength(1)
    }
    expect(
      classErrors(
        'h-(--ds-separator-thickness)',
        new Set(['--ds-separator-thickness']),
      ),
    ).toEqual([])
  })

  test('rejects the radius scale, not the roles', () => {
    const defined = new Set(['--ds-radius-sm', '--ds-card-radius'])
    for (const candidate of [
      'rounded-md',
      'hover:rounded-t-xl',
      'rounded-(--ds-radius-sm)',
    ]) {
      expect(classErrors(candidate, defined)).toHaveLength(1)
    }
    for (const candidate of [
      'rounded-control',
      'rounded-element-sm',
      'rounded-full',
      'rounded-none',
      'rounded-(--ds-card-radius)',
    ]) {
      expect(classErrors(candidate, defined)).toEqual([])
    }
  })
})

describe('unreadFamilies', () => {
  test('lists the families no source reads', () => {
    const sources = ["base: 'h-(--ds-button-height-md)'"]
    expect(unreadFamilies(['button', 'badge'], sources)).toEqual(['badge'])
  })
})

describe('declarations', () => {
  test('keys properties by variant chain and pseudo-element', () => {
    const css =
      '.hover\\:x { &:hover { @media (hover: hover) { color: red; } } }'
    expect(declarations('hover:text-fg', css)).toEqual(['hover:color'])
    expect(
      declarations('before:p-md', '.x { &::before { padding: 1rem; } }'),
    ).toEqual(['before:&::beforepadding'])
  })

  test('ignores variables, content, @property and --tw-* compositions', () => {
    const css = [
      '.x { --tw-ring: 1px; content: var(--tw-content);',
      'letter-spacing: var(--tw-tracking, 0); color: red; }',
      '@property --tw-ring { syntax: "*"; inherits: false; }',
    ].join('\n')
    expect(declarations('x', css)).toEqual(['color'])
  })
})

describe('combinations', () => {
  test('expands every variant value, with booleans', () => {
    expect(
      combinations({ size: { sm: '', md: '' }, iconOnly: { true: '' } }),
    ).toEqual([
      { size: 'sm', iconOnly: true },
      { size: 'md', iconOnly: true },
    ])
    expect(combinations({})).toEqual([{}])
  })
})

describe('conflicts', () => {
  test('reports two classes setting the same property', () => {
    expect(
      conflicts(
        ['p-sm', 'p-md', 'text-fg'],
        [
          '.p-sm { padding: 1px; }',
          '.p-md { padding: 2px; }',
          '.text-fg { color: red; }',
        ],
      ),
    ).toEqual([{ first: 'p-sm', second: 'p-md', property: 'padding' }])
  })

  test('allows the same property in different states', () => {
    expect(
      conflicts(
        ['bg-bg', 'hover:bg-bg-subtle'],
        [
          '.bg-bg { background-color: red; }',
          '.x { &:hover { background-color: blue; } }',
        ],
      ),
    ).toEqual([])
  })
})

describe('recipeName', () => {
  test('is the module in camel case', () => {
    expect(recipeName('button')).toBe('button')
    expect(recipeName('date-picker')).toBe('datePicker')
  })

  test('is never a reserved word', () => {
    expect(recipeName('switch')).toBe('switchRecipe')
  })
})
