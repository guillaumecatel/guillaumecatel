<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Textarea from '@guillaumecatel/svelte/components/textarea'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Textarea.Root>

  const { Story } = defineMeta({
    title: 'Components/Textarea',
    component: Textarea.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Native `<textarea>` styled with the `textarea` recipe, the multiline counterpart of `Input`. Use `Field` for a label, helper and error text.',
        },
      },
    },
    args: { size: 'md', placeholder: 'Write a message', disabled: false },
    argTypes: {
      size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
      // Native attributes of <textarea>, not documented by the docgen.
      placeholder: {
        control: 'text',
        description:
          'Hint shown while the textarea is empty. Not a replacement for a label.',
        table: { category: 'HTML attributes', type: { summary: 'string' } },
      },
      disabled: {
        control: 'boolean',
        description: 'Prevents the user from interacting with the textarea.',
        table: {
          category: 'HTML attributes',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <div class="flex max-w-layout-sm flex-col gap-2xs">
    <label
      for="textarea-message"
      class="text-action-md text-fg"
      >{m.field_message()}</label
    >
    <Textarea.Root
      id="textarea-message"
      {...args}
    />
  </div>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const textarea = canvas.getByRole('textbox', { name: m.field_message() })
    await userEvent.type(textarea, 'Hello{Enter}World')
    // Enter inserts a line break instead of submitting.
    await expect(textarea).toHaveValue('Hello\nWorld')
  }}
/>

<Story
  name="Invalid"
  args={{ 'aria-invalid': true }}
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toBeInvalid()
  }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toBeDisabled()
  }}
/>

<Story name="Sizes">
  {#snippet template(args)}
    <div class="flex max-w-layout-sm flex-col gap-sm">
      {#each ['sm', 'md', 'lg'] as const as size (size)}
        <Textarea.Root
          {...args}
          {size}
          aria-label={m.common_size({ size })}
          placeholder={m.common_size({ size })}
        />
      {/each}
    </div>
  {/snippet}
</Story>
