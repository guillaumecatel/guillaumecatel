<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as RadioGroup from '@guillaumecatel/svelte/components/radio-group'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof RadioGroup.Root>

  const { Story } = defineMeta({
    title: 'Components/RadioGroup',
    component: RadioGroup.Root,
    parameters: {
      docs: {
        description: {
          component: 'Allows single selection from multiple options.',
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
  <RadioGroup.Root {...args}>
    <RadioGroup.Label>{m.combobox_framework()}</RadioGroup.Label>
    <RadioGroup.Indicator />
    {#each ['React', 'Svelte', 'Vue'] as framework (framework)}
      <RadioGroup.Item value={framework.toLowerCase()}>
        <RadioGroup.ItemText>{framework}</RadioGroup.ItemText>
        <RadioGroup.ItemControl />
        <RadioGroup.ItemHiddenInput />
      </RadioGroup.Item>
    {/each}
  </RadioGroup.Root>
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

    <RadioGroup.Root
      {...args}
      bind:value
    >
      <RadioGroup.Label>{m.combobox_framework()}</RadioGroup.Label>
      {#each ['React', 'Svelte', 'Vue'] as framework (framework)}
        <RadioGroup.Item value={framework.toLowerCase()}>
          <RadioGroup.ItemText>{framework}</RadioGroup.ItemText>
          <RadioGroup.ItemControl />
          <RadioGroup.ItemHiddenInput />
        </RadioGroup.Item>
      {/each}
    </RadioGroup.Root>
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
    {const api = RadioGroup.useRadioGroup({ id: 'radio-group-provider' })}

    <RadioGroup.RootProvider value={api}>
      <RadioGroup.Label>{m.combobox_framework()}</RadioGroup.Label>
      <RadioGroup.Indicator />
      {#each ['React', 'Svelte', 'Vue'] as framework (framework)}
        <RadioGroup.Item value={framework.toLowerCase()}>
          <RadioGroup.ItemText>{framework}</RadioGroup.ItemText>
          <RadioGroup.ItemControl />
          <RadioGroup.ItemHiddenInput />
        </RadioGroup.Item>
      {/each}
    </RadioGroup.RootProvider>
    <output data-testid="state">{api().value}</output>
  {/snippet}
</Story>
