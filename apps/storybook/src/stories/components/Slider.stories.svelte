<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Slider from '@guillaumecatel/svelte/components/slider'

  import { arrowsOf } from '../../helpers/play'
  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Slider.Root>

  const { Story } = defineMeta({
    title: 'Components/Slider',
    component: Slider.Root,
    parameters: {
      docs: {
        description: {
          component: 'A control element that allows for a range of selections.',
        },
      },
    },
    args: {
      onValueChange: fn(),
      onValueChangeEnd: fn(),
    },
    argTypes: {
      orientation: {
        control: { type: 'radio' },
        options: ['horizontal', 'vertical'],
      },
      disabled: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Slider.Root {...args}>
    <Slider.Label>{m.slider_volume()}</Slider.Label>
    <Slider.ValueText />
    <Slider.Control>
      <Slider.Track>
        <Slider.Range />
      </Slider.Track>
      <Slider.Context>
        {#snippet render(slider)}
          {#each slider().value as _, index (index)}
            <Slider.Thumb {index}>
              <Slider.HiddenInput />
            </Slider.Thumb>
          {/each}
        {/snippet}
      </Slider.Context>
    </Slider.Control>
    <Slider.MarkerGroup>
      {#each [0, 50, 100] as value (value)}
        <Slider.Marker {value}>{value}</Slider.Marker>
      {/each}
    </Slider.MarkerGroup>
  </Slider.Root>
{/snippet}

<Story
  name="Default"
  args={{ defaultValue: [40] }}
  play={async ({ args, canvas, userEvent }) => {
    const thumb = canvas.getByRole('slider', { name: m.slider_volume() })

    thumb.focus()
    await userEvent.keyboard(arrowsOf(thumb).toEnd)

    await expect(thumb).toHaveAttribute('aria-valuenow', '41')
    await expect(args.onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: [41] }),
    )
  }}
/>

<Story
  name="Range"
  args={{ defaultValue: [20, 80] }}
/>

<Story
  name="Step"
  args={{ defaultValue: [40], step: 10 }}
/>

<Story
  name="Vertical"
  args={{ defaultValue: [40], orientation: 'vertical' }}
/>

<Story
  name="Disabled"
  args={{ defaultValue: [40], disabled: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    canvas.getByRole('slider', { name: m.slider_volume() }).focus()
    await userEvent.keyboard('{End}')

    await expect(canvas.getByTestId('value')).toHaveTextContent('100')
  }}
>
  {#snippet template(args)}
    {let value = $state([40])}

    <Slider.Root
      {...args}
      bind:value
    >
      <Slider.Label>{m.slider_volume()}</Slider.Label>
      <Slider.Control>
        <Slider.Track>
          <Slider.Range />
        </Slider.Track>
        <Slider.Thumb index={0}>
          <Slider.HiddenInput />
        </Slider.Thumb>
      </Slider.Control>
    </Slider.Root>
    <output data-testid="value">{value.join(', ')}</output>
  {/snippet}
</Story>
