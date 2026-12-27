<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as TextareaField from '@guillaumecatel/svelte/components/textarea-field'

  import { m } from '../../translations/messages.js'

  type Args = Omit<
    ComponentProps<typeof TextareaField.Root>,
    'label' | 'helper' | 'error'
  >

  const { Story } = defineMeta({
    title: 'Components/TextareaField',
    component: TextareaField.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A multi-line text field with its label and its message, assembled from the parts of `Field`. `helper` explains the field; `error` takes its place and makes the field invalid, while `invalid` alone keeps the helper. It takes the attributes of a `<textarea>`.',
        },
      },
    },
    argTypes: {
      size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <TextareaField.Root
    {...args}
    label={m.field_message()}
    helper={m.field_message_helper()}
  />
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: m.field_message() })

    await expect(field).toHaveAccessibleDescription(m.field_message_helper())
    await userEvent.type(field, 'A{enter}B')
    await expect(field).toHaveValue('A\nB')
  }}
/>

<Story
  name="Invalid"
  play={async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: m.field_message() })

    await expect(field).toHaveAttribute('aria-invalid', 'true')
    await expect(field).toHaveAccessibleDescription(m.textarea_field_error())
    await expect(canvas.queryByText(m.field_message_helper())).toBeNull()
  }}
>
  {#snippet template(args)}
    <TextareaField.Root
      {...args}
      label={m.field_message()}
      helper={m.field_message_helper()}
      error={m.textarea_field_error()}
    />
  {/snippet}
</Story>

<Story
  name="Invalid with its helper"
  args={{ invalid: true }}
  play={async ({ canvas }) => {
    const field = canvas.getByRole('textbox', { name: m.field_message() })

    await expect(field).toHaveAttribute('aria-invalid', 'true')
    await expect(field).toHaveAccessibleDescription(m.field_message_helper())
  }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>
