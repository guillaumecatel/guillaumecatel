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
    title: 'Components/All',
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Every component of `@guillaumecatel/svelte`, discovered from the story files: adding a story adds it here. The layout components have their own page (`Layout/All`).',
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
  const components = libraryModules(
    Object.keys(
      import.meta.glob(
        '../../../../../packages/svelte/src/components/*/index.ts',
      ),
    ),
  )

  // Every story file, and every module of the library, to check that each
  // module has a story.
  const allSources = import.meta.glob<string>(
    [
      '../{components,layout,utilities}/*.stories.svelte',
      '!./All.stories.svelte',
      '!../layout/All.stories.svelte',
    ],
    { eager: true, query: '?raw', import: 'default' },
  )
  const allModules = libraryModules(
    Object.keys(
      import.meta.glob(
        '../../../../../packages/svelte/src/{components,layout,utilities}/*/index.ts',
      ),
    ),
  )
</script>

<Story
  name="All components"
  play={async ({ canvas }) => {
    await expect(
      uncovered(allModules, allSources),
      'modules without a story',
    ).toEqual([])
    await expect(
      canvas.getAllByRole('article').length,
      'one card per story file',
    ).toBe(entries.length)
  }}
>
  {#snippet template(_args, context)}
    <Catalog
      title="All components"
      {entries}
      modules={components.length}
      globals={context.globals}
      placeholder="Button, select, overlay…"
    />
  {/snippet}
</Story>
