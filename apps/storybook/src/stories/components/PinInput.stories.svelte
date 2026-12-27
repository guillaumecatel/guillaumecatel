<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as PinInput from '@guillaumecatel/svelte/components/pin-input'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof PinInput.Root>

  const { Story } = defineMeta({
    title: 'Components/PinInput',
    component: PinInput.Root,
    parameters: {
      docs: {
        description: {
          component:
            'For pin or verification codes with auto-focus transfer and masking options.',
        },
      },
    },
    args: {
      onValueChange: fn(),
      onValueComplete: fn(),
    },
    argTypes: {
      type: {
        control: { type: 'radio' },
        options: ['numeric', 'alphanumeric', 'alphabetic'],
      },
      mask: {
        control: { type: 'boolean' },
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
  <PinInput.Root {...args}>
    <PinInput.Label>{m.pin_input_label()}</PinInput.Label>
    <PinInput.Control>
      {#each [0, 1, 2, 3] as index (index)}
        <PinInput.Input {index} />
      {/each}
    </PinInput.Control>
    <PinInput.HiddenInput />
  </PinInput.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getAllByRole('textbox')[0] as HTMLElement)
    await userEvent.keyboard('1234')

    await expect(args.onValueComplete).toHaveBeenCalledWith(
      expect.objectContaining({ valueAsString: '1234' }),
    )
  }}
/>

<Story
  name="Masked"
  args={{ mask: true }}
/>

<Story
  name="Alphanumeric"
  args={{ type: 'alphanumeric' }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Root provider"
  play={async ({ canvas, userEvent }) => {
    // State lives in the hook, read outside the component.
    await userEvent.click(canvas.getAllByRole('textbox')[0] as HTMLElement)
    await userEvent.keyboard('1234')
    await expect(canvas.getByTestId('state')).toHaveTextContent('1234')
  }}
>
  {#snippet template()}
    {const api = PinInput.usePinInput({
      id: 'pin-input-provider',
      placeholder: '●',
    })}

    <PinInput.RootProvider value={api}>
      <PinInput.Label>{m.pin_input_label()}</PinInput.Label>
      <PinInput.Control>
        {#each [0, 1, 2, 3] as index (index)}
          <PinInput.Input {index} />
        {/each}
      </PinInput.Control>
      <PinInput.HiddenInput />
    </PinInput.RootProvider>
    <output data-testid="state">{api().valueAsString}</output>
  {/snippet}
</Story>
