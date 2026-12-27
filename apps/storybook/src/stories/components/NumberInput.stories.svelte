<script
  lang="ts"
  module
>
  import MinusIcon from '@lucide/svelte/icons/minus'
  import PlusIcon from '@lucide/svelte/icons/plus'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as NumberInput from '@guillaumecatel/svelte/components/number-input'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof NumberInput.Root>

  const { Story } = defineMeta({
    title: 'Components/NumberInput',
    component: NumberInput.Root,
    parameters: {
      docs: {
        description: {
          component: 'A field that allows user input of numeric values.',
        },
      },
    },
    args: {
      onValueChange: fn(),
    },
    argTypes: {
      disabled: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <NumberInput.Root {...args}>
    <NumberInput.Label>{m.number_input_quantity()}</NumberInput.Label>
    <NumberInput.Control>
      <NumberInput.DecrementTrigger><MinusIcon /></NumberInput.DecrementTrigger>
      <NumberInput.Input />
      <NumberInput.IncrementTrigger><PlusIcon /></NumberInput.IncrementTrigger>
    </NumberInput.Control>
  </NumberInput.Root>
{/snippet}

<Story
  name="Default"
  args={{ defaultValue: '1' }}
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'increment value' }),
    )

    await expect(
      canvas.getByRole('spinbutton', { name: m.number_input_quantity() }),
    ).toHaveValue('2')
    await expect(args.onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: '2' }),
    )
  }}
/>

<Story
  name="Min and max"
  args={{ defaultValue: '5', min: 0, max: 10 }}
/>

<Story
  name="Step"
  args={{
    defaultValue: '0',
    step: 0.5,
    formatOptions: { minimumFractionDigits: 1 },
  }}
/>

<Story
  name="Currency"
  args={{
    defaultValue: '1000',
    formatOptions: { style: 'currency', currency: 'EUR' },
  }}
/>

<Story
  name="Disabled"
  args={{ defaultValue: '1', disabled: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'decrease value' }),
    )

    await expect(canvas.getByTestId('value')).toHaveTextContent('9')
  }}
>
  {#snippet template(args)}
    {let value = $state('10')}

    <NumberInput.Root
      {...args}
      bind:value
    >
      <NumberInput.Label>{m.number_input_quantity()}</NumberInput.Label>
      <NumberInput.Control>
        <NumberInput.DecrementTrigger
          ><MinusIcon /></NumberInput.DecrementTrigger
        >
        <NumberInput.Input />
        <NumberInput.IncrementTrigger
          ><PlusIcon /></NumberInput.IncrementTrigger
        >
      </NumberInput.Control>
    </NumberInput.Root>
    <output data-testid="value">{value}</output>
  {/snippet}
</Story>

<Story
  name="Root provider"
  play={async ({ canvas, userEvent }) => {
    // State lives in the hook, read outside the component.
    await userEvent.click(
      canvas.getByRole('button', { name: 'increment value' }),
    )
    await expect(canvas.getByTestId('state')).toHaveTextContent('2')
  }}
>
  {#snippet template()}
    {const api = NumberInput.useNumberInput({
      id: 'number-input-provider',
      defaultValue: '1',
    })}

    <NumberInput.RootProvider value={api}>
      <NumberInput.Label>{m.number_input_quantity()}</NumberInput.Label>
      <NumberInput.Control>
        <NumberInput.DecrementTrigger
          ><MinusIcon /></NumberInput.DecrementTrigger
        >
        <NumberInput.Input />
        <NumberInput.IncrementTrigger
          ><PlusIcon /></NumberInput.IncrementTrigger
        >
      </NumberInput.Control>
    </NumberInput.RootProvider>
    <output data-testid="state">{api().valueAsNumber}</output>
  {/snippet}
</Story>
