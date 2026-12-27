<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as TextField from '@guillaumecatel/svelte/components/text-field'

  import { m } from '../../translations/messages.js'

  type Args = Omit<
    ComponentProps<typeof TextField.Root>,
    'label' | 'helper' | 'error'
  >

  const { Story } = defineMeta({
    title: 'Components/TextField',
    component: TextField.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A text field with its label and its message, assembled from the parts of `Field`. `helper` explains the field; `error` takes its place and makes the field invalid. It takes the attributes of an `<input>` (`type`, `autocomplete`, `inputmode`…). Use `Field` for anything else in it.',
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
  <TextField.Root
    type="email"
    {...args}
    label={m.common_email()}
    helper={m.field_email_helper()}
  />
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: m.common_email() })

    await expect(input).toHaveAccessibleDescription(m.field_email_helper())
    await expect(input).toBeValid()
  }}
/>

<Story
  name="Required"
  args={{ required: true }}
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('textbox', { name: new RegExp(m.common_email()) }),
    ).toBeRequired()
  }}
/>

<Story
  name="Invalid"
  play={async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: m.common_email() })

    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(input).toHaveAccessibleDescription(m.field_email_error())
    await expect(canvas.queryByText(m.field_email_helper())).toBeNull()
  }}
>
  {#snippet template(args)}
    <TextField.Root
      type="email"
      {...args}
      label={m.common_email()}
      helper={m.field_email_helper()}
      error={m.field_email_error()}
    />
  {/snippet}
</Story>

<Story
  name="Disabled"
  args={{ disabled: true }}
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('textbox', { name: m.common_email() }),
    ).toBeDisabled()
  }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole('textbox', { name: m.common_email() }),
      'a@b.c',
    )

    await expect(canvas.getByTestId('value')).toHaveTextContent('a@b.c')
  }}
>
  {#snippet template(args)}
    {let value = $state('')}

    <TextField.Root
      type="email"
      {...args}
      label={m.common_email()}
      bind:value
    />
    <output data-testid="value">{value}</output>
  {/snippet}
</Story>
