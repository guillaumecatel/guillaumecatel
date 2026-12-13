<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'

  import Catalog from '../../helpers/Catalog.svelte'
  import {
    catalogEntries,
    libraryModules,
    type StoryModule,
    uncovered,
  } from '../../helpers/catalog'

  const { Story } = defineMeta({
    title: 'Layout/All',
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Every layout component of `@guillaumecatel/svelte` (`layout/`), discovered from the story files: adding a story adds it here.',
        },
      },
    },
    tags: ['!autodocs'],
  })

  // The story files of the group but this one (import.meta.glob needs
  // literal patterns).
  const modules = import.meta.glob<StoryModule>(
    ['./*.stories.svelte', '!./All.stories.svelte'],
    { eager: true },
  )
  const sources = import.meta.glob<string>(
    ['./*.stories.svelte', '!./All.stories.svelte'],
    { eager: true, query: '?raw', import: 'default' },
  )
  const entries = catalogEntries(modules, sources)
  const layouts = libraryModules(
    Object.keys(
      import.meta.glob('../../../../../packages/svelte/src/layout/*/index.ts'),
    ),
  )
</script>

<Story
  name="All layout components"
  play={async ({ canvas }) => {
    await expect(
      uncovered(layouts, sources),
      'layout components without a story',
    ).toEqual([])
    await expect(
      canvas.getAllByRole('article').length,
      'one card per story file',
    ).toBe(entries.length)
  }}
>
  {#snippet template(_args, context)}
    <Catalog
      title="All layout components"
      {entries}
      modules={layouts.length}
      globals={context.globals}
      placeholder="Stack, grid, container…"
    />
  {/snippet}
</Story>
