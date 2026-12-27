<script
  lang="ts"
  module
>
  import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'

  import * as AppBar from '@guillaumecatel/svelte/components/app-bar'
  import * as Button from '@guillaumecatel/svelte/components/button'

  import { m } from '../../translations/messages.js'

  const { Story } = defineMeta({
    title: 'Components/AppBar',
    component: AppBar.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Top of a screen of an app: the way back, its title and its actions. It draws no surface: put it in `Shell.Header` or on the page. The arrow of `Back` is its content, or the `back` of `Icons.Provider`, mirrored from right to left; its `label` says where it leads. A page that opens on its subject (an album, an article) takes a `PageHeader` instead.',
        },
      },
    },
    tags: ['autodocs'],
  })
</script>

{#snippet bar(title: string)}
  <AppBar.Root>
    <AppBar.Back
      href="#projects"
      label={m.app_bar_back()}
    >
      <ArrowLeftIcon />
    </AppBar.Back>
    <AppBar.Title>{title}</AppBar.Title>
    <AppBar.Actions>
      <Button.Root size="sm">{m.common_share()}</Button.Root>
    </AppBar.Actions>
  </AppBar.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('link', { name: m.app_bar_back() }),
    ).toHaveAttribute('href', '#projects')
    await expect(
      canvas.getByRole('heading', { level: 1, name: m.app_bar_title() }),
    ).toBeVisible()
  }}
>
  {#snippet template()}
    {@render bar(m.app_bar_title())}
  {/snippet}
</Story>

<Story
  name="Long title"
  play={async ({ canvas }) => {
    // The title is cut, the actions stay whole.
    const title = canvas.getByRole('heading')
    await expect(title.scrollWidth).toBeGreaterThan(title.clientWidth)
    const action = canvas.getByRole('button', { name: m.common_share() })
    await expect(action.scrollWidth).toBeLessThanOrEqual(action.offsetWidth)
  }}
>
  {#snippet template()}
    <div class="max-w-layout-xs">
      {@render bar(m.app_bar_long_title())}
    </div>
  {/snippet}
</Story>
