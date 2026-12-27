<script
  lang="ts"
  module
>
  import TextAlignCenterIcon from '@lucide/svelte/icons/text-align-center'
  import TextAlignEndIcon from '@lucide/svelte/icons/text-align-end'
  import TextAlignStartIcon from '@lucide/svelte/icons/text-align-start'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as ToggleGroup from '@guillaumecatel/svelte/components/toggle-group'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof ToggleGroup.Root>

  const { Story } = defineMeta({
    title: 'Components/ToggleGroup',
    component: ToggleGroup.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A set of two-state buttons that can be toggled on or off.',
        },
      },
    },
    args: {
      onValueChange: fn(),
    },
    argTypes: {
      orientation: {
        control: { type: 'radio' },
        options: ['horizontal', 'vertical'],
      },
      multiple: {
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
  <ToggleGroup.Root
    aria-label={m.toggle_group_alignment()}
    {...args}
  >
    <ToggleGroup.Item
      value="left"
      aria-label={m.toggle_group_left()}
      ><TextAlignStartIcon /></ToggleGroup.Item
    >
    <ToggleGroup.Item
      value="center"
      aria-label={m.toggle_group_center()}
      ><TextAlignCenterIcon /></ToggleGroup.Item
    >
    <ToggleGroup.Item
      value="right"
      aria-label={m.toggle_group_right()}
      ><TextAlignEndIcon /></ToggleGroup.Item
    >
  </ToggleGroup.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    // In single selection mode, items are exposed as radios.
    const center = canvas.getByRole('radio', { name: m.toggle_group_center() })

    await userEvent.click(center)

    await expect(center).toHaveAttribute('aria-checked', 'true')
    await expect(args.onValueChange).toHaveBeenCalledWith({ value: ['center'] })
  }}
/>

<Story
  name="Multiple"
  args={{ multiple: true }}
/>

<Story
  name="Vertical"
  args={{ orientation: 'vertical' }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Controlled"
  args={{ multiple: true }}
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: m.toggle_group_right() }),
    )

    await expect(canvas.getByTestId('value')).toHaveTextContent('left, right')
  }}
>
  {#snippet template(args)}
    {let value = $state(['left'])}

    <ToggleGroup.Root
      aria-label={m.toggle_group_alignment()}
      {...args}
      bind:value
    >
      <ToggleGroup.Item
        value="left"
        aria-label={m.toggle_group_left()}
        ><TextAlignStartIcon /></ToggleGroup.Item
      >
      <ToggleGroup.Item
        value="center"
        aria-label={m.toggle_group_center()}
        ><TextAlignCenterIcon /></ToggleGroup.Item
      >
      <ToggleGroup.Item
        value="right"
        aria-label={m.toggle_group_right()}
        ><TextAlignEndIcon /></ToggleGroup.Item
      >
    </ToggleGroup.Root>
    <output data-testid="value">{value.join(', ')}</output>
  {/snippet}
</Story>

<Story
  name="Root provider"
  play={async ({ canvas, userEvent }) => {
    // State lives in the hook, read outside the component.
    await userEvent.click(
      canvas.getByRole('radio', { name: m.toggle_group_center() }),
    )
    await expect(canvas.getByTestId('state')).toHaveTextContent('center')
  }}
>
  {#snippet template()}
    {const api = ToggleGroup.useToggleGroup({ id: 'toggle-group-provider' })}

    <ToggleGroup.RootProvider
      value={api}
      aria-label={m.toggle_group_alignment()}
    >
      <ToggleGroup.Item
        value="left"
        aria-label={m.toggle_group_left()}
        ><TextAlignStartIcon /></ToggleGroup.Item
      >
      <ToggleGroup.Item
        value="center"
        aria-label={m.toggle_group_center()}
        ><TextAlignCenterIcon /></ToggleGroup.Item
      >
      <ToggleGroup.Item
        value="right"
        aria-label={m.toggle_group_right()}
        ><TextAlignEndIcon /></ToggleGroup.Item
      >
    </ToggleGroup.RootProvider>
    <output data-testid="state">{api().value.join(', ')}</output>
  {/snippet}
</Story>
