<script
  lang="ts"
  module
>
  import PlayIcon from '@lucide/svelte/icons/play'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Image from '@guillaumecatel/svelte/components/image'
  import * as Link from '@guillaumecatel/svelte/components/link'
  import * as MediaCard from '@guillaumecatel/svelte/components/media-card'
  import * as Grid from '@guillaumecatel/svelte/layout/grid'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof MediaCard.Root>

  const { Story } = defineMeta({
    title: 'Components/MediaCard',
    component: MediaCard.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A large visual (`Media`: a cover, a poster) above a title and a description, with an optional `Action` over the visual. An overlay `Link` in the title makes the whole card clickable; the action stays above it. The parts need no context, so they also work in an Astro page.',
        },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet card(args: Args, image: string)}
  <MediaCard.Root {...args}>
    <MediaCard.Media>
      <Image.Root
        src="/images/{image}.svg"
        alt=""
        ratio="square"
        loading="eager"
        bordered
      />
      <MediaCard.Action>
        <Button.Root
          iconOnly
          aria-label={m.media_card_play()}
        >
          <PlayIcon fill="currentColor" />
        </Button.Root>
      </MediaCard.Action>
    </MediaCard.Media>
    <MediaCard.Content>
      <MediaCard.Title>
        <Link.Root
          href="#night-drive"
          underline="hover"
          overlay
          >{m.media_card_title()}</Link.Root
        >
      </MediaCard.Title>
      <MediaCard.Description
        >{m.media_card_description()}</MediaCard.Description
      >
    </MediaCard.Content>
  </MediaCard.Root>
{/snippet}

{#snippet template(args: Args)}
  <div class="max-w-7xl">
    {@render card(args, 'slide-1')}
  </div>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: m.media_card_title() })
    const action = canvas.getByRole('button', { name: m.media_card_play() })
    await expect(link).toBeVisible()

    // With a mouse, the action shows on hover (CSS, which synthetic events
    // do not trigger), and on focus for the keyboard.
    action.focus()
    await waitFor(() => expect(action).toBeVisible())
  }}
/>

<Story name="Grid">
  {#snippet template(args)}
    <Grid.Root
      as="ul"
      minItemWidth="6xl"
      gap="lg"
    >
      {#each [
        'slide-1',
        'slide-2',
        'slide-3',
        'slide-4',
        'slide-5',
      ] as image (image)}
        <li>{@render card(args, image)}</li>
      {/each}
    </Grid.Root>
  {/snippet}
</Story>
