<script
  lang="ts"
  module
>
  import MinusIcon from '@lucide/svelte/icons/minus'
  import PlusIcon from '@lucide/svelte/icons/plus'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as NumberField from '@guillaumecatel/svelte/components/number-field'

  import { m } from '../../translations/messages.js'

  type Args = Omit<
    ComponentProps<typeof NumberField.Root>,
    'label' | 'helper' | 'error'
  >

  const { Story } = defineMeta({
    title: 'Components/NumberField',
    component: NumberField.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A number with its label and its message, assembled from `NumberInput` and `Field`. `value` is a number, `undefined` while the field is empty, and `format` writes it (a price, a percentage) in the language of the page. Its icons come from `Icons.Provider`, or from its `increment` and `decrement` snippets; without them, the field has no buttons.',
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
  <NumberField.Root
    {...args}
    label={m.number_field_price()}
    helper={m.number_field_helper()}
  >
    {#snippet decrement()}
      <MinusIcon />
    {/snippet}
    {#snippet increment()}
      <PlusIcon />
    {/snippet}
  </NumberField.Root>
{/snippet}

<Story
  name="Default"
  args={{ value: 2, step: 0.5, min: 0 }}
  play={async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('spinbutton', {
      name: m.number_field_price(),
    })

    await expect(input).toHaveAccessibleDescription(m.number_field_helper())
    await userEvent.click(
      canvas.getByRole('button', { name: 'increment value' }),
    )
    await waitFor(() => expect(args.onValueChange).toHaveBeenCalledWith(2.5))
  }}
/>

<Story
  name="Currency"
  args={{ value: 1234.5, format: { style: 'currency', currency: 'EUR' } }}
/>

<Story
  name="Invalid"
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('spinbutton', { name: m.number_field_price() }),
    ).toHaveAccessibleDescription(m.number_field_error())
  }}
>
  {#snippet template(args)}
    <NumberField.Root
      {...args}
      label={m.number_field_price()}
      helper={m.number_field_helper()}
      error={m.number_field_error()}
    >
      {#snippet decrement()}
        <MinusIcon />
      {/snippet}
      {#snippet increment()}
        <PlusIcon />
      {/snippet}
    </NumberField.Root>
  {/snippet}
</Story>

<Story
  name="Disabled"
  args={{ disabled: true, value: 2 }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('spinbutton', {
      name: m.number_field_price(),
    })
    const value = canvas.getByTestId('value')

    // The field can be emptied, and keeps a number as it is being typed.
    await userEvent.clear(input)
    await waitFor(() => expect(value).toHaveTextContent('empty'))
    await expect(input).toHaveValue('')
    await userEvent.type(input, '10')
    await waitFor(() => expect(value).toHaveTextContent('10'))
    // A number set from outside is written again.
    await userEvent.click(canvas.getByRole('button', { name: 'Reset' }))
    await waitFor(() => expect(input).toHaveValue('3'))
  }}
>
  {#snippet template(args)}
    {let value = $state<number | undefined>(2)}

    <NumberField.Root
      {...args}
      label={m.number_field_price()}
      bind:value
    />
    <output data-testid="value">{value ?? 'empty'}</output>
    <button
      type="button"
      onclick={() => {
        value = 3
      }}
    >
      Reset
    </button>
  {/snippet}
</Story>
