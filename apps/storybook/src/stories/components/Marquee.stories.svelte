<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Marquee from '@guillaumecatel/svelte/components/marquee'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Marquee.Root>

  const brands = [
    'Svelte',
    'Ark UI',
    'Storybook',
    'Tailwind CSS',
    'Bun',
    'Vite',
  ]

  const { Story } = defineMeta({
    title: 'Components/Marquee',
    component: Marquee.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A continuous scrolling component for displaying content in a seamless loop.',
        },
      },
    },
    args: {
      speed: 50,
      onPauseChange: fn(),
      onLoopComplete: fn(),
    },
    argTypes: {
      side: {
        control: { type: 'radio' },
        options: ['start', 'end', 'top', 'bottom'],
      },
      reverse: {
        control: { type: 'boolean' },
      },
      pauseOnInteraction: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Marquee.Root {...args}>
    <Marquee.Edge side="start" />
    <Marquee.Viewport>
      <Marquee.Content>
        {#each brands as brand (brand)}
          <Marquee.Item>{brand}</Marquee.Item>
        {/each}
      </Marquee.Content>
    </Marquee.Viewport>
    <Marquee.Edge side="end" />
  </Marquee.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('region')).toHaveAttribute(
      'aria-roledescription',
      'marquee',
    )
  }}
/>

<Story
  name="Reverse"
  args={{ reverse: true }}
/>

<Story
  name="Vertical"
  args={{ side: 'bottom' }}
/>

<Story
  name="Pause on interaction"
  args={{ pauseOnInteraction: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: m.common_pause() }),
    )

    await expect(canvas.getByTestId('paused')).toHaveTextContent('true')
  }}
>
  {#snippet template(args)}
    {let paused = $state(false)}

    <Button.Root
      type="button"
      onclick={() => (paused = !paused)}
    >
      {paused ? m.common_play() : m.common_pause()}
    </Button.Root>
    <Marquee.Root
      {...args}
      bind:paused
    >
      <Marquee.Viewport>
        <Marquee.Content>
          {#each brands as brand (brand)}
            <Marquee.Item>{brand}</Marquee.Item>
          {/each}
        </Marquee.Content>
      </Marquee.Viewport>
    </Marquee.Root>
    <output data-testid="paused">{String(paused)}</output>
  {/snippet}
</Story>
