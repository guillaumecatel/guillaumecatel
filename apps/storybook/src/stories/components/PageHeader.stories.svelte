<script
  lang="ts"
  module
>
  import PlayIcon from '@lucide/svelte/icons/play'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Image from '@guillaumecatel/svelte/components/image'
  import * as PageHeader from '@guillaumecatel/svelte/components/page-header'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof PageHeader.Root>

  const { Story } = defineMeta({
    title: 'Components/PageHeader',
    component: PageHeader.Root,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Header of a page: a visual (`Media`) next to an eyebrow, a fluid display title, metadata and actions. The header is a container: the visual moves next to the text once the header is wide enough (`container-query.lg`), whatever the screen. The parts need no context, so they also work in an Astro page.',
        },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet header(args: Args)}
  <PageHeader.Root
    {...args}
    class="p-2xl"
  >
    <PageHeader.Media>
      <Image.Root
        src="/images/slide-4.svg"
        alt={m.page_header_cover()}
        ratio="square"
        loading="eager"
        bordered
      />
    </PageHeader.Media>
    <PageHeader.Content>
      <PageHeader.Eyebrow>{m.page_header_eyebrow()}</PageHeader.Eyebrow>
      <PageHeader.Title>{m.page_header_title()}</PageHeader.Title>
      <PageHeader.Meta>{m.page_header_meta()}</PageHeader.Meta>
      <PageHeader.Actions>
        <Button.Root size="lg"
          ><PlayIcon fill="currentColor" />{m.common_play()}</Button.Root
        >
        <Button.Root
          size="lg"
          variant="ghost"
          tone="neutral"
          >{m.common_save()}</Button.Root
        >
      </PageHeader.Actions>
    </PageHeader.Content>
  </PageHeader.Root>
{/snippet}

{#snippet template(args: Args)}
  {@render header(args)}
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { level: 1, name: m.page_header_title() }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('img', { name: m.page_header_cover() }),
    ).toBeVisible()
  }}
/>

<Story
  name="Narrow container"
  play={async ({ canvas }) => {
    // Narrower than `container-query.lg`: the visual sits above the text.
    const layout = canvas.getByRole('img').closest('div')?.parentElement
    if (!layout) throw new Error('Missing layout')
    await expect(getComputedStyle(layout).flexDirection).toBe('column')
  }}
>
  {#snippet template(args)}
    <div class="max-w-layout-md">
      {@render header(args)}
    </div>
  {/snippet}
</Story>
