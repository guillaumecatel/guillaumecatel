<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Field from '@guillaumecatel/svelte/components/field'
  import * as Fieldset from '@guillaumecatel/svelte/components/fieldset'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Fieldset.Root>

  const { Story } = defineMeta({
    title: 'Components/Fieldset',
    component: Fieldset.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A set of form controls optionally grouped under a common name.',
        },
      },
    },
    argTypes: {
      invalid: {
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
  <Fieldset.Root {...args}>
    <Fieldset.Legend>{m.fieldset_legend()}</Fieldset.Legend>
    <Fieldset.HelperText>{m.fieldset_helper()}</Fieldset.HelperText>
    <Field.Root>
      <Field.Label>{m.common_phone()}</Field.Label>
      <Field.Input type="tel" />
    </Field.Root>
    <Field.Root>
      <Field.Label>{m.common_email()}</Field.Label>
      <Field.Input type="email" />
    </Field.Root>
    <Fieldset.ErrorText>{m.fieldset_error()}</Fieldset.ErrorText>
  </Fieldset.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('group', { name: m.fieldset_legend() }),
    ).toHaveAccessibleDescription(m.fieldset_helper())
  }}
/>

<Story
  name="Invalid"
  args={{ invalid: true }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('textbox', { name: m.common_email() }),
    ).toBeDisabled()
  }}
/>
