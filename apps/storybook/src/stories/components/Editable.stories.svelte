<script
  lang="ts"
  module
>
  import CheckIcon from '@lucide/svelte/icons/check'
  import PencilIcon from '@lucide/svelte/icons/pencil'
  import XIcon from '@lucide/svelte/icons/x'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Editable from '@guillaumecatel/svelte/components/editable'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Editable.Root>

  /** Names of the triggers: by default, Ark UI gives them in English. */
  const translations = () => ({
    edit: m.common_edit(),
    submit: m.common_submit(),
    cancel: m.common_cancel(),
  })

  const { Story } = defineMeta({
    title: 'Components/Editable',
    component: Editable.Root,
    parameters: {
      docs: {
        description: {
          component: 'A component that allows users to edit text in place.',
        },
      },
      // zag sets aria-label (and aria-readonly, aria-disabled) on the preview
      // <span>, which has no role: an upstream Ark UI / zag issue, not ours.
      a11y: {
        config: { rules: [{ id: 'aria-prohibited-attr', enabled: false }] },
      },
    },
    args: {
      onValueChange: fn(),
      onValueCommit: fn(),
      onValueRevert: fn(),
    },
    argTypes: {
      activationMode: {
        control: { type: 'radio' },
        options: ['focus', 'dblclick', 'click', 'none'],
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
  <Editable.Root
    translations={translations()}
    {...args}
  >
    <Editable.Label>{m.editable_title()}</Editable.Label>
    <Editable.Area>
      <Editable.Input />
      <Editable.Preview />
    </Editable.Area>
    <Editable.Context>
      {#snippet render(editable)}
        <Editable.Control>
          {#if editable().editing}
            <Editable.SubmitTrigger
              ><CheckIcon />{m.common_submit()}</Editable.SubmitTrigger
            >
            <Editable.CancelTrigger
              ><XIcon />{m.common_cancel()}</Editable.CancelTrigger
            >
          {:else}
            <Editable.EditTrigger
              ><PencilIcon />{m.common_edit()}</Editable.EditTrigger
            >
          {/if}
        </Editable.Control>
      {/snippet}
    </Editable.Context>
  </Editable.Root>
{/snippet}

<Story
  name="Default"
  args={{ defaultValue: 'Untitled', placeholder: 'Enter a title' }}
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: m.common_edit() }))

    const input = canvas.getByRole('textbox', { name: m.editable_title() })
    // zag focuses and selects the input once editing starts.
    await waitFor(() => expect(input).toHaveFocus())
    await userEvent.clear(input)
    await userEvent.type(input, 'Roadmap')
    await userEvent.click(
      canvas.getByRole('button', { name: m.common_submit() }),
    )

    await expect(args.onValueCommit).toHaveBeenCalledWith({ value: 'Roadmap' })
  }}
/>

<Story
  name="Double click activation"
  args={{ defaultValue: 'Untitled', activationMode: 'dblclick' }}
/>

<Story
  name="Disabled"
  args={{ defaultValue: 'Untitled', disabled: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: m.common_edit() }))
    const input = canvas.getByRole('textbox', { name: m.editable_title() })
    await waitFor(() => expect(input).toHaveFocus())
    await userEvent.type(input, '!')

    await expect(canvas.getByTestId('value')).toHaveTextContent('Draft!')
  }}
>
  {#snippet template(args)}
    {let value = $state('Draft')}

    <Editable.Root
      translations={translations()}
      {...args}
      bind:value
    >
      <Editable.Label>{m.editable_title()}</Editable.Label>
      <Editable.Area>
        <Editable.Input />
        <Editable.Preview />
      </Editable.Area>
      <Editable.Control>
        <Editable.EditTrigger
          ><PencilIcon />{m.common_edit()}</Editable.EditTrigger
        >
      </Editable.Control>
    </Editable.Root>
    <output data-testid="value">{value}</output>
  {/snippet}
</Story>
