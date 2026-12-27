<script
  lang="ts"
  module
>
  import XIcon from '@lucide/svelte/icons/x'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Toast from '@guillaumecatel/svelte/components/toast'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Toast.Root>

  const toaster = Toast.createToaster({
    placement: 'bottom-end',
    overlap: true,
    gap: 16,
  })

  const { Story } = defineMeta({
    title: 'Components/Toast',
    component: Toast.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A message that appears on the screen to provide feedback on an action.',
        },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(_args: Args)}
  <Button.Root
    type="button"
    onclick={() =>
      toaster.create({
        title: m.toast_saved(),
        description: m.toast_saved_description(),
        type: 'success',
      })}
  >
    {m.toast_show()}
  </Button.Root>
  <Toast.Toaster {toaster}>
    {#snippet children(toast)}
      <Toast.Root>
        <Toast.Title>{toast().title}</Toast.Title>
        <Toast.Description>{toast().description}</Toast.Description>
        <Toast.CloseTrigger><XIcon /></Toast.CloseTrigger>
      </Toast.Root>
    {/snippet}
  </Toast.Toaster>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: m.toast_show() }))

    await waitFor(() => expect(canvas.getByText(m.toast_saved())).toBeVisible())
  }}
/>

<Story name="With action">
  {#snippet template()}
    <Button.Root
      type="button"
      onclick={() =>
        toaster.create({
          title: m.toast_file_deleted(),
          type: 'info',
          action: { label: m.common_undo(), onClick: () => {} },
        })}
    >
      {m.toast_delete_file()}
    </Button.Root>
    <Toast.Toaster {toaster}>
      {#snippet children(toast)}
        <Toast.Root>
          <Toast.Title>{toast().title}</Toast.Title>
          {#if toast().action}
            <Toast.ActionTrigger>{toast().action?.label}</Toast.ActionTrigger>
          {/if}
          <Toast.CloseTrigger><XIcon /></Toast.CloseTrigger>
        </Toast.Root>
      {/snippet}
    </Toast.Toaster>
  {/snippet}
</Story>
