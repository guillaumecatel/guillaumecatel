<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as SegmentGroup from '@guillaumecatel/svelte/components/segment-group'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof SegmentGroup.Root>

  const { Story } = defineMeta({
    title: 'Components/SegmentGroup',
    component: SegmentGroup.Root,
    parameters: {
      docs: {
        description: {
          component: 'Organizes and navigates between sections in a view.',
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
      disabled: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet group(args: Args)}
  <SegmentGroup.Root {...args}>
    <SegmentGroup.Label>{m.combobox_framework()}</SegmentGroup.Label>
    <SegmentGroup.Indicator />
    {#each ['React', 'Svelte', 'Vue'] as framework (framework)}
      <SegmentGroup.Item value={framework.toLowerCase()}>
        <SegmentGroup.ItemText>{framework}</SegmentGroup.ItemText>
        <SegmentGroup.ItemControl />
        <SegmentGroup.ItemHiddenInput />
      </SegmentGroup.Item>
    {/each}
  </SegmentGroup.Root>
{/snippet}

{#snippet template(args: Args)}
  {@render group(args)}
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Svelte'))

    await expect(canvas.getByRole('radio', { name: 'Svelte' })).toBeChecked()
    await expect(args.onValueChange).toHaveBeenCalledWith({ value: 'svelte' })
  }}
/>

<Story
  name="Default value"
  args={{ defaultValue: 'vue' }}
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
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Vue'))

    await expect(canvas.getByTestId('value')).toHaveTextContent('vue')
  }}
>
  {#snippet template(args)}
    {let value = $state<string | null>('react')}

    <SegmentGroup.Root
      {...args}
      bind:value
    >
      <SegmentGroup.Label>{m.combobox_framework()}</SegmentGroup.Label>
      {#each ['React', 'Svelte', 'Vue'] as framework (framework)}
        <SegmentGroup.Item value={framework.toLowerCase()}>
          <SegmentGroup.ItemText>{framework}</SegmentGroup.ItemText>
          <SegmentGroup.ItemControl />
          <SegmentGroup.ItemHiddenInput />
        </SegmentGroup.Item>
      {/each}
    </SegmentGroup.Root>
    <output data-testid="value">{value}</output>
  {/snippet}
</Story>

<Story
  name="Root provider"
  play={async ({ canvas, userEvent }) => {
    // State lives in the hook, read outside the component.
    await userEvent.click(canvas.getByRole('radio', { name: 'Svelte' }))
    await expect(canvas.getByTestId('state')).toHaveTextContent('svelte')
  }}
>
  {#snippet template()}
    {const api = SegmentGroup.useSegmentGroup({ id: 'segment-group-provider' })}

    <SegmentGroup.RootProvider value={api}>
      <SegmentGroup.Label>{m.combobox_framework()}</SegmentGroup.Label>
      <SegmentGroup.Indicator />
      {#each ['React', 'Svelte', 'Vue'] as framework (framework)}
        <SegmentGroup.Item value={framework.toLowerCase()}>
          <SegmentGroup.ItemText>{framework}</SegmentGroup.ItemText>
          <SegmentGroup.ItemControl />
          <SegmentGroup.ItemHiddenInput />
        </SegmentGroup.Item>
      {/each}
    </SegmentGroup.RootProvider>
    <output data-testid="state">{api().value}</output>
  {/snippet}
</Story>
