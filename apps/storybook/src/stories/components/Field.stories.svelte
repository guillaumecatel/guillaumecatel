<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Field from '@guillaumecatel/svelte/components/field'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Field.Root>

  const { Story } = defineMeta({
    title: 'Components/Field',
    component: Field.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Provides a flexible container for form inputs, labels, and helper text.',
        },
      },
    },
    argTypes: {
      required: {
        control: { type: 'boolean' },
      },
      invalid: {
        control: { type: 'boolean' },
      },
      disabled: {
        control: { type: 'boolean' },
      },
      readOnly: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Field.Root {...args}>
    <Field.Label>
      {m.common_email()}
      <Field.RequiredIndicator />
    </Field.Label>
    <Field.Input type="email" />
    <Field.HelperText>{m.field_email_helper()}</Field.HelperText>
    <Field.ErrorText>{m.field_email_error()}</Field.ErrorText>
  </Field.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: m.common_email() })

    await expect(input).toHaveAccessibleDescription(m.field_email_helper())
  }}
/>

<Story
  name="Required"
  args={{ required: true }}
/>

<Story
  name="Invalid"
  args={{ invalid: true }}
  play={async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: m.common_email() })

    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText(m.field_email_error())).toBeVisible()
  }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story name="Textarea">
  {#snippet template(args)}
    <Field.Root {...args}>
      <Field.Label>{m.field_message()}</Field.Label>
      <Field.Textarea />
      <Field.HelperText>{m.field_message_helper()}</Field.HelperText>
    </Field.Root>
  {/snippet}
</Story>

<Story name="Select">
  {#snippet template(args)}
    <Field.Root {...args}>
      <Field.Label>{m.field_country()}</Field.Label>
      <Field.Select>
        <option value="fr">{m.country_france()}</option>
        <option value="de">{m.country_germany()}</option>
      </Field.Select>
    </Field.Root>
  {/snippet}
</Story>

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

    <Field.Root {...args}>
      <Field.Label>{m.common_email()}</Field.Label>
      <Field.Input
        type="email"
        bind:value
      />
    </Field.Root>
    <output data-testid="value">{value}</output>
  {/snippet}
</Story>
