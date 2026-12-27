<script
  lang="ts"
  module
>
  import CheckIcon from '@lucide/svelte/icons/check'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, screen, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as SelectField from '@guillaumecatel/svelte/components/select-field'

  import { m } from '../../translations/messages.js'

  type Args = Omit<
    ComponentProps<typeof SelectField.Root>,
    'label' | 'options' | 'helper' | 'error'
  >

  const countries = () => [
    { value: 'fr', label: m.country_france() },
    { value: 'de', label: m.country_germany() },
  ]

  const { Story } = defineMeta({
    title: 'Components/SelectField',
    component: SelectField.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A select with its label and its message, for a plain list of options. `value` is a string, empty when nothing is chosen; `emptyLabel` adds a first choice with no value. Its icons come from `Icons.Provider`, or from its `indicator` and `itemIndicator` snippets. Use `Select` for groups, a search or several values.',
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
  <SelectField.Root
    {...args}
    label={m.field_country()}
    placeholder={m.select_field_placeholder()}
    options={countries()}
  >
    {#snippet indicator()}
      <ChevronDownIcon />
    {/snippet}
    {#snippet itemIndicator()}
      <CheckIcon />
    {/snippet}
  </SelectField.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('combobox', { name: m.field_country() })

    await expect(trigger).toHaveTextContent(m.select_field_placeholder())
    await userEvent.click(trigger)
    await userEvent.click(
      await screen.findByRole('option', { name: m.country_germany() }),
    )
    await waitFor(() => expect(trigger).toHaveTextContent(m.country_germany()))
    await expect(args.onValueChange).toHaveBeenCalledWith('de')
  }}
/>

<Story
  name="Invalid"
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('combobox', { name: m.field_country() }),
    ).toHaveAccessibleDescription(m.select_field_error())
  }}
>
  {#snippet template(args)}
    <SelectField.Root
      {...args}
      label={m.field_country()}
      placeholder={m.select_field_placeholder()}
      options={countries()}
      error={m.select_field_error()}
    >
      {#snippet indicator()}
        <ChevronDownIcon />
      {/snippet}
      {#snippet itemIndicator()}
        <CheckIcon />
      {/snippet}
    </SelectField.Root>
  {/snippet}
</Story>

<Story
  name="Disabled"
  args={{ disabled: true, value: 'fr' }}
/>

<Story
  name="Filter"
  args={{ size: 'sm', fit: true, labelHidden: true }}
  play={async ({ canvas, canvasElement }) => {
    // The empty choice is one of the options: it shows with no value.
    const trigger = canvas.getByRole('combobox', { name: m.field_country() })

    await expect(trigger).toHaveTextContent(m.select_field_all())
    await expect(trigger.offsetWidth).toBeLessThan(
      canvasElement.offsetWidth / 2,
    )
  }}
>
  {#snippet template(args)}
    <SelectField.Root
      {...args}
      label={m.field_country()}
      emptyLabel={m.select_field_all()}
      options={countries()}
    >
      {#snippet indicator()}
        <ChevronDownIcon />
      {/snippet}
      {#snippet itemIndicator()}
        <CheckIcon />
      {/snippet}
    </SelectField.Root>
  {/snippet}
</Story>
