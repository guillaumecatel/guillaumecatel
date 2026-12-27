<script
  lang="ts"
  module
>
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right'
  import DownloadIcon from '@lucide/svelte/icons/download'
  import PlusIcon from '@lucide/svelte/icons/plus'
  import Trash2Icon from '@lucide/svelte/icons/trash-2'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Button.Root>

  const VARIANTS = ['solid', 'outline', 'subtle', 'ghost'] as const
  const TONES = ['action', 'neutral', 'danger'] as const

  const { Story } = defineMeta({
    title: 'Components/Button',
    component: Button.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Native `<button>` styled with the `button` recipe, shared by every action trigger of the components. With an `href`, it renders a link (`<a>`) that looks like a button: use it to navigate. Sizes follow the density; colors follow the tone.',
        },
      },
    },
    args: {
      onclick: fn(),
      variant: 'solid',
      tone: 'action',
      size: 'md',
      disabled: false,
    },
    argTypes: {
      variant: { control: 'inline-radio', options: VARIANTS },
      tone: { control: 'inline-radio', options: TONES },
      size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
      href: { control: 'text' },
      // Native attributes of <button>, not documented by the docgen.
      disabled: {
        control: 'boolean',
        description: 'Prevents the user from interacting with the button.',
        table: {
          category: 'HTML attributes',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        },
      },
      type: {
        control: false,
        description: 'What the button does in a form. Ignored on a link.',
        table: {
          category: 'HTML attributes',
          type: { summary: '"button" | "submit" | "reset"' },
          defaultValue: { summary: '"button"' },
        },
      },
      onclick: {
        description: 'Called when the button is clicked.',
        table: {
          category: 'Events',
          type: { summary: 'MouseEventHandler<HTMLButtonElement>' },
        },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Button.Root {...args}>{m.button_save_changes()}</Button.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: m.button_save_changes() }),
    )
    await expect(args.onclick).toHaveBeenCalledOnce()
  }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled()
  }}
/>

<Story
  name="Keyboard focus"
  play={async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button')).toHaveFocus()
  }}
/>

<Story name="Variants and tones">
  {#snippet template(args)}
    <div class="flex flex-col gap-md">
      {#each TONES as tone (tone)}
        <div class="flex flex-wrap items-center gap-sm">
          {#each VARIANTS as variant (variant)}
            <Button.Root
              {...args}
              {variant}
              {tone}
            >
              {variant} {tone}
            </Button.Root>
          {/each}
        </div>
      {/each}
    </div>
  {/snippet}
</Story>

<Story name="Sizes">
  {#snippet template(args)}
    <div class="flex flex-wrap items-center gap-sm">
      {#each ['sm', 'md', 'lg'] as const as size (size)}
        <Button.Root
          {...args}
          {size}
          >{m.common_size({ size })}</Button.Root
        >
      {/each}
      <Button.Root
        {...args}
        iconOnly
        aria-label={m.button_add_item()}
      >
        <PlusIcon aria-hidden="true" />
      </Button.Root>
    </div>
  {/snippet}
</Story>

<Story
  name="With icons"
  play={async ({ canvas }) => {
    // Icons are decorative: icon-only buttons are named by aria-label.
    for (const size of ['sm', 'md', 'lg']) {
      await expect(
        canvas.getByRole('button', { name: m.button_add_item_size({ size }) }),
      ).toBeVisible()
    }
    await expect(
      canvas.getByRole('button', { name: m.common_download() }),
    ).toBeVisible()
  }}
>
  {#snippet template(args)}
    <div class="flex flex-col gap-md">
      <div class="flex flex-wrap items-center gap-sm">
        <Button.Root {...args}
          ><DownloadIcon />{m.common_download()}</Button.Root
        >
        <Button.Root
          {...args}
          variant="outline"
          >{m.common_continue()}<ArrowRightIcon /></Button.Root
        >
        <Button.Root
          {...args}
          variant="subtle"
          tone="danger"
          ><Trash2Icon />{m.common_delete()}</Button.Root
        >
      </div>
      <div class="flex flex-wrap items-center gap-sm">
        {#each ['sm', 'md', 'lg'] as const as size (size)}
          <Button.Root
            {...args}
            {size}
            iconOnly
            aria-label={m.button_add_item_size({ size })}
          >
            <PlusIcon />
          </Button.Root>
        {/each}
      </div>
    </div>
  {/snippet}
</Story>

<Story
  name="Link"
  play={async ({ canvas }) => {
    const links = canvas.getAllByRole('link', { name: m.button_read_docs() })
    await expect(links[0]).toHaveAttribute('href', '#docs')
    // A disabled link loses its href: it cannot be focused nor followed.
    await expect(links[1]).toHaveAttribute('aria-disabled', 'true')
    await expect(links[1]).not.toHaveAttribute('href')
  }}
>
  {#snippet template(args)}
    <div class="flex flex-wrap items-center gap-sm">
      <Button.Root
        size={args.size}
        href="#docs"
        variant="outline"
        tone="neutral"
        >{m.button_read_docs()}<ArrowRightIcon
          class="rtl:-scale-x-100"
        /></Button.Root
      >
      <Button.Root
        size={args.size}
        href="#docs"
        variant="outline"
        tone="neutral"
        disabled
        >{m.button_read_docs()}</Button.Root
      >
    </div>
  {/snippet}
</Story>
