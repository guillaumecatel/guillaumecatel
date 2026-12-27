<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as SliderField from '@guillaumecatel/svelte/components/slider-field'

  import { m } from '../../translations/messages.js'

  type Args = Omit<ComponentProps<typeof SliderField.Root>, 'label' | 'format'>

  const { Story } = defineMeta({
    title: 'Components/SliderField',
    component: SliderField.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A slider of one value, with its label and its value, assembled from the parts of `Slider`. `format` writes the value beside the label, and assistive technologies read it the same way. Use `Slider` for a range.',
        },
      },
    },
    args: { onValueChange: fn() },
    argTypes: {
      size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <SliderField.Root
    {...args}
    label={m.slider_field_distance()}
    format={(value) => m.slider_field_kilometers({ value })}
  />
{/snippet}

<Story
  name="Default"
  args={{ value: 18, min: 3, max: 90 }}
  play={async ({ args, canvas, userEvent }) => {
    const slider = canvas.getByRole('slider', {
      name: m.slider_field_distance(),
    })

    await expect(slider).toHaveAttribute(
      'aria-valuetext',
      m.slider_field_kilometers({ value: 18 }),
    )
    slider.focus()
    await userEvent.keyboard('{End}')
    await waitFor(() =>
      expect(
        canvas.getByText(m.slider_field_kilometers({ value: 90 })),
      ).toBeVisible(),
    )
    await expect(args.onValueChange).toHaveBeenCalledWith(90)
  }}
/>

<Story
  name="Disabled"
  args={{ disabled: true, value: 40 }}
/>
