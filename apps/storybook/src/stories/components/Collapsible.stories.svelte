<script
  lang="ts"
  module
>
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Collapsible from '@guillaumecatel/svelte/components/collapsible'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Collapsible.Root>

  const { Story } = defineMeta({
    title: 'Components/Collapsible',
    component: Collapsible.Root,
    parameters: {
      docs: {
        description: {
          component:
            'An interactive component that can be expanded or collapsed.',
        },
      },
    },
    args: {
      onOpenChange: fn(),
      onExitComplete: fn(),
    },
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet content()}
  <Collapsible.Trigger>
    <span>{m.collapsible_toggle_details()}</span>
    <Collapsible.Indicator><ChevronDownIcon /></Collapsible.Indicator>
  </Collapsible.Trigger>
  <Collapsible.Content>
    <div class="flex w-layout-sm max-w-full flex-col gap-xs">
      <p>{m.collapsible_details_bank()}</p>
      <p>{m.collapsible_details_approvals()}</p>
      <p>{m.collapsible_details_exports()}</p>
    </div>
  </Collapsible.Content>
{/snippet}

{#snippet template(args: Args)}
  <Collapsible.Root {...args}>{@render content()}</Collapsible.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    // The indicator is hidden from assistive technologies, so the trigger
    // name is its label alone.
    const trigger = canvas.getByRole('button', {
      name: m.collapsible_toggle_details(),
    })

    await userEvent.click(trigger)

    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(args.onOpenChange).toHaveBeenCalledWith({ open: true })
    // The indicator must be phrasing content inside the trigger <button>.
    await expect(
      trigger.querySelector('[data-part="indicator"]')?.tagName,
    ).toBe('SPAN')
  }}
/>

<Story
  name="Default open"
  args={{ defaultOpen: true }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Collapsed height"
  args={{ collapsedHeight: '64px' }}
  play={async ({ canvas, canvasElement, userEvent }) => {
    const content = canvasElement.querySelector<HTMLElement>(
      '[data-part="content"]',
    )

    // Closed, the content stays visible but is cut to the collapsed height.
    await expect(content).toBeVisible()
    await expect(content?.getBoundingClientRect().height).toBe(64)

    await userEvent.click(
      canvas.getByRole('button', { name: m.collapsible_toggle_details() }),
    )

    await waitFor(() =>
      expect(content?.getBoundingClientRect().height).toBeGreaterThan(64),
    )
  }}
/>

<Story
  name="Collapsed width"
  args={{ collapsedWidth: '120px' }}
>
  {#snippet template(args)}
    <Collapsible.Root {...args}>
      <Collapsible.Trigger>{m.collapsible_toggle_tags()}</Collapsible.Trigger>
      <Collapsible.Content>
        <ul class="flex w-max gap-xs">
          {#each [
            m.collapsible_tag_finance(),
            m.collapsible_tag_approvals(),
            m.collapsible_tag_bank_feeds(),
            m.collapsible_tag_reports(),
            m.collapsible_tag_audit(),
          ] as tag (tag)}
            <li
              class="rounded-full border border-border px-sm py-3xs text-label-sm text-fg"
            >
              {tag}
            </li>
          {/each}
        </ul>
      </Collapsible.Content>
    </Collapsible.Root>
  {/snippet}
</Story>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: m.collapsible_toggle_details() }),
    )

    await expect(canvas.getByTestId('open')).toHaveTextContent('true')
  }}
>
  {#snippet template(args)}
    {let open = $state(false)}

    <Collapsible.Root
      {...args}
      bind:open
    >
      {@render content()}
    </Collapsible.Root>
    <output data-testid="open">{String(open)}</output>
  {/snippet}
</Story>
