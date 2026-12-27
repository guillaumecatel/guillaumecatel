<script
  lang="ts"
  module
>
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis'
  import PlayIcon from '@lucide/svelte/icons/play'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Image from '@guillaumecatel/svelte/components/image'
  import * as Item from '@guillaumecatel/svelte/components/item'
  import * as Link from '@guillaumecatel/svelte/components/link'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Item.Root>

  const { Story } = defineMeta({
    title: 'Components/Item',
    component: Item.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Media object: a thumbnail (`Media`, with an optional `MediaOverlay` over it: a play button, shown when `visible`, under a keyboard focus and on touch screens), a title and a description (`Content`) and actions (`Actions`), for lists of playlists, tracks, people or files. An overlay `Link` in the title makes the whole row clickable; actions stay above it. The parts need no context, so they also work in an Astro page.',
        },
      },
    },
    args: { interactive: true, current: false, padding: 'sm' },
    argTypes: {
      as: { control: 'inline-radio', options: ['div', 'li', 'article'] },
      interactive: { control: 'boolean' },
      current: { control: 'boolean' },
      padding: { control: 'inline-radio', options: ['none', 'sm', 'md'] },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Item.Root
    {...args}
    class="max-w-layout-sm"
  >
    <Item.Media>
      <Image.Root
        src="/images/slide-2.svg"
        alt=""
        size="md"
        ratio="square"
        loading="eager"
        bordered
      />
    </Item.Media>
    <Item.Content>
      <Item.Title>
        <Link.Root
          href="#mix"
          underline="none"
          overlay
          >{m.item_title()}</Link.Root
        >
      </Item.Title>
      <Item.Description>{m.item_description()}</Item.Description>
    </Item.Content>
    <Item.Actions>
      <Button.Root
        variant="ghost"
        tone="neutral"
        size="sm"
        iconOnly
        aria-label={m.item_more()}
      >
        <EllipsisIcon />
      </Button.Root>
    </Item.Actions>
  </Item.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole('link', { name: m.item_title() }),
    ).toHaveAttribute('href', '#mix')
    // The action stays clickable above the overlay link.
    const more = canvas.getByRole('button', { name: m.item_more() })
    await userEvent.click(more)
    await expect(more).toBeVisible()
  }}
/>

<Story
  name="Current"
  args={{ current: true }}
/>

<Story name="List">
  {#snippet template(args)}
    <Stack.Root
      as="ul"
      gap="2xs"
      class="max-w-layout-sm"
    >
      {#each ['slide-3', 'slide-4', 'slide-5'] as image (image)}
        <Item.Root
          {...args}
          as="li"
        >
          <Item.Media>
            <Image.Root
              src="/images/{image}.svg"
              alt=""
              size="md"
              ratio="square"
              loading="eager"
              bordered
            />
          </Item.Media>
          <Item.Content>
            <Item.Title>{m.item_title()}</Item.Title>
            <Item.Description>{m.item_description()}</Item.Description>
          </Item.Content>
        </Item.Root>
      {/each}
    </Stack.Root>
  {/snippet}
</Story>

<Story
  name="Media overlay"
  play={async ({ canvas, userEvent }) => {
    const play = canvas.getByRole('button', { name: m.common_play() })
    // Hidden with a mouse until visible; the keyboard focus shows it.
    await userEvent.tab()
    await expect(play).toHaveFocus()
    await expect(getComputedStyle(play).opacity).toBe('1')
  }}
>
  {#snippet template(args)}
    <Item.Root
      {...args}
      class="max-w-layout-sm"
    >
      <Item.Media>
        <Image.Root
          src="/images/slide-2.svg"
          alt=""
          size="md"
          ratio="square"
          shape="rounded"
          loading="eager"
        />
        <Item.MediaOverlay
          as="button"
          shape="rounded"
          aria-label={m.common_play()}
        >
          <PlayIcon fill="currentColor" />
        </Item.MediaOverlay>
      </Item.Media>
      <Item.Content>
        <Item.Title>{m.item_title()}</Item.Title>
        <Item.Description>{m.item_description()}</Item.Description>
      </Item.Content>
    </Item.Root>
  {/snippet}
</Story>
