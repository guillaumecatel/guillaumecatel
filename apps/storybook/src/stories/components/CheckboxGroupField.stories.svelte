<script
  lang="ts"
  module
>
  import CheckIcon from '@lucide/svelte/icons/check'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as CheckboxGroupField from '@guillaumecatel/svelte/components/checkbox-group-field'

  import { m } from '../../translations/messages.js'

  type Args = Omit<
    ComponentProps<typeof CheckboxGroupField.Root>,
    'legend' | 'options' | 'helper' | 'error'
  >

  const days = () => [
    { value: 'monday', label: m.checkbox_group_field_monday() },
    { value: 'tuesday', label: m.checkbox_group_field_tuesday() },
    { value: 'sunday', label: m.checkbox_group_field_sunday() },
  ]

  const { Story } = defineMeta({
    title: 'Components/CheckboxGroupField',
    component: CheckboxGroupField.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Several choices of a list, one checkbox each, assembled from `Checkbox` and `Fieldset`. `legend` says what is chosen, `value` holds the values checked, `helper` explains the choice and `error` takes its place.',
        },
      },
    },
    args: { onValueChange: fn() },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <CheckboxGroupField.Root
    {...args}
    legend={m.checkbox_group_field_days()}
    options={days()}
    helper={m.checkbox_group_field_helper()}
  >
    {#snippet indicator()}
      <CheckIcon />
    {/snippet}
  </CheckboxGroupField.Root>
{/snippet}

<Story
  name="Default"
  args={{ value: ['monday'] }}
  play={async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole('group', { name: m.checkbox_group_field_days() }),
    ).toBeVisible()
    await userEvent.click(
      canvas.getByRole('checkbox', {
        name: m.checkbox_group_field_tuesday(),
      }),
    )
    await expect(args.onValueChange).toHaveBeenCalledWith(['monday', 'tuesday'])
  }}
/>

<Story
  name="Invalid"
  play={async ({ canvas }) => {
    await expect(canvas.getByText(m.checkbox_group_field_error())).toBeVisible()
    await expect(canvas.queryByText(m.checkbox_group_field_helper())).toBeNull()
  }}
>
  {#snippet template(args)}
    <CheckboxGroupField.Root
      {...args}
      legend={m.checkbox_group_field_days()}
      options={days()}
      helper={m.checkbox_group_field_helper()}
      error={m.checkbox_group_field_error()}
    >
      {#snippet indicator()}
        <CheckIcon />
      {/snippet}
    </CheckboxGroupField.Root>
  {/snippet}
</Story>

<Story
  name="Disabled"
  args={{ disabled: true, value: ['monday'] }}
  play={async ({ canvas }) => {
    for (const checkbox of canvas.getAllByRole('checkbox')) {
      await expect(checkbox).toBeDisabled()
    }
  }}
/>
