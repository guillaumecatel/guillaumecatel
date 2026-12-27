<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as SegmentField from '@guillaumecatel/svelte/components/segment-field'

  import { m } from '../../translations/messages.js'

  type Args = Omit<
    ComponentProps<typeof SegmentField.Root>,
    'label' | 'options'
  >

  const { Story } = defineMeta({
    title: 'Components/SegmentField',
    component: SegmentField.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A choice between a few options side by side, assembled from the parts of `SegmentGroup`. `label` names the choice: it is read, not shown. The first option is chosen by default.',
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
  <SegmentField.Root
    {...args}
    label={m.segment_field_period()}
    options={[
      { value: 'week', label: m.segment_field_week() },
      { value: 'month', label: m.segment_field_month() },
      { value: 'year', label: m.segment_field_year() },
    ]}
  />
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole('radiogroup', { name: m.segment_field_period() }),
    ).toHaveAttribute('aria-orientation', 'horizontal')
    await expect(
      canvas.getByRole('radio', { name: m.segment_field_week() }),
    ).toBeChecked()
    await userEvent.click(canvas.getByText(m.segment_field_month()))
    await waitFor(() =>
      expect(args.onValueChange).toHaveBeenCalledWith('month'),
    )
    await expect(
      canvas.getByRole('radio', { name: m.segment_field_month() }),
    ).toBeChecked()
  }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>
