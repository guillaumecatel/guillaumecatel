<script
  lang="ts"
  module
>
  import SearchIcon from '@lucide/svelte/icons/search'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Input from '@guillaumecatel/svelte/components/input'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Input.Root>

  const { Story } = defineMeta({
    title: 'Components/Input',
    component: Input.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Native `<input>` styled with the `input` recipe, shared by every field of the components (select, combobox, number, password, date, tags inputs…). Use `Field` for a label, helper and error text. For an icon or a button in the field, a `Group` draws the box around a bare `Control` and its `Addon`s; a click in the box focuses the input.',
        },
      },
    },
    args: {
      size: 'md',
      variant: 'outline',
      placeholder: 'name@company.com',
      disabled: false,
    },
    argTypes: {
      size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
      variant: { control: 'inline-radio', options: ['outline', 'subtle'] },
      // Native attributes of <input>, not documented by the docgen.
      placeholder: {
        control: 'text',
        description:
          'Hint shown while the input is empty. Not a replacement for a label.',
        table: { category: 'HTML attributes', type: { summary: 'string' } },
      },
      disabled: {
        control: 'boolean',
        description: 'Prevents the user from interacting with the input.',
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
      for="input-email"
      class="text-action-md text-fg"
      >{m.common_email()}</label
    >
    <Input.Root
      id="input-email"
      type="email"
      {...args}
    />
  </div>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: m.common_email() })
    await userEvent.type(input, 'ada@example.com')
    await expect(input).toHaveValue('ada@example.com')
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
/>

<Story name="Sizes">
  {#snippet template(args)}
    <div class="flex max-w-layout-sm flex-col gap-sm">
      {#each ['sm', 'md', 'lg'] as const as size (size)}
        <Input.Root
          {...args}
          {size}
          aria-label={m.common_size({ size })}
          placeholder={m.common_size({ size })}
        />
      {/each}
    </div>
  {/snippet}
</Story>

<Story
  name="With icon"
  play={async ({ canvas, canvasElement, userEvent }) => {
    const input = canvas.getByRole('searchbox', { name: m.input_search() })
    // A click on the icon, in the box, focuses the input.
    const addon = canvasElement.querySelector(
      '[data-component="Input.Addon"]',
    ) as HTMLElement
    await userEvent.click(addon)
    await expect(input).toHaveFocus()
    await userEvent.type(input, 'jazz')
    await expect(input).toHaveValue('jazz')
  }}
>
  {#snippet template(args)}
    <div class="max-w-layout-sm">
      <Input.Group size={args.size}>
        <Input.Addon><SearchIcon /></Input.Addon>
        <Input.Control
          type="search"
          aria-label={m.input_search()}
          placeholder={m.input_search_placeholder()}
          disabled={args.disabled}
        />
      </Input.Group>
    </div>
  {/snippet}
</Story>

<Story
  name="Subtle"
  args={{ variant: 'subtle' }}
  play={async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('searchbox', { name: m.input_search() })
    await userEvent.type(input, 'jazz')
    await expect(input).toHaveValue('jazz')
  }}
>
  {#snippet template(args)}
    <div class="max-w-layout-sm">
      <Input.Group
        size={args.size}
        variant={args.variant}
      >
        <Input.Addon><SearchIcon /></Input.Addon>
        <Input.Control
          type="search"
          aria-label={m.input_search()}
          placeholder={m.input_search_placeholder()}
          disabled={args.disabled}
        />
      </Input.Group>
    </div>
  {/snippet}
</Story>
