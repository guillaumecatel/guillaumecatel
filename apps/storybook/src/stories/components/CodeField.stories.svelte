<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as CodeField from '@guillaumecatel/svelte/components/code-field'

  import { m } from '../../translations/messages.js'

  type Args = Omit<
    ComponentProps<typeof CodeField.Root>,
    'label' | 'helper' | 'error'
  >

  const { Story } = defineMeta({
    title: 'Components/CodeField',
    component: CodeField.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A code received by text message or email, with its label and its message, assembled from `PinInput` and `Field`. `value` is the code as one string, `length` its number of digits, and `onComplete` follows the last one. The cells shrink to fit a narrow screen.',
        },
      },
    },
    args: { onComplete: fn(), onValueChange: fn() },
    argTypes: {
      size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <CodeField.Root
    {...args}
    label={m.pin_input_label()}
    helper={m.code_field_helper()}
  />
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    const [first] = canvas.getAllByRole('textbox')

    await userEvent.click(first as HTMLElement)
    await userEvent.keyboard('123456')
    await waitFor(() => expect(args.onComplete).toHaveBeenCalledWith('123456'))
    await expect(args.onValueChange).toHaveBeenLastCalledWith('123456')
  }}
/>

<Story
  name="Invalid"
  args={{ size: 'lg', value: '123456' }}
  play={async ({ canvas, canvasElement }) => {
    await expect(canvas.getByText(m.code_field_error())).toBeVisible()
    // Six large cells fit the width they are given.
    const cells = canvasElement.querySelector(
      '[data-component="PinInput.Control"]',
    ) as HTMLElement
    await expect(cells.scrollWidth).toBeLessThanOrEqual(cells.clientWidth)
  }}
>
  {#snippet template(args)}
    <div class="max-w-layout-xs">
      <CodeField.Root
        {...args}
        label={m.pin_input_label()}
        helper={m.code_field_helper()}
        error={m.code_field_error()}
      />
    </div>
  {/snippet}
</Story>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>
