<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Switch from '@guillaumecatel/svelte/components/switch'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Switch.Root>

  const { Story } = defineMeta({
    title: 'Components/Switch',
    component: Switch.Root,
    parameters: {
      docs: {
        description: {
          component: 'A control element that allows for a binary selection.',
        },
      },
    },
    args: {
      onCheckedChange: fn(),
    },
    argTypes: {
      disabled: {
        control: { type: 'boolean' },
      },
      invalid: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Switch.Root {...args}>
    <Switch.Control>
      <Switch.Thumb />
    </Switch.Control>
    <Switch.Label>{m.switch_notifications()}</Switch.Label>
    <Switch.HiddenInput />
  </Switch.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(m.switch_notifications()))

    await expect(
      canvas.getByRole('checkbox', { name: m.switch_notifications() }),
    ).toBeChecked()
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: true })
  }}
/>

<Story
  name="Checked"
  args={{ defaultChecked: true }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Invalid"
  args={{ invalid: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(m.switch_notifications()))

    await expect(canvas.getByTestId('checked')).toHaveTextContent('true')
  }}
>
  {#snippet template(args)}
    {let checked = $state(false)}

    <Switch.Root
      {...args}
      bind:checked
    >
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Label>{m.switch_notifications()}</Switch.Label>
      <Switch.HiddenInput />
    </Switch.Root>
    <output data-testid="checked">{String(checked)}</output>
  {/snippet}
</Story>

<Story
  name="Root provider"
  play={async ({ canvas, userEvent }) => {
    // State lives in the hook, read outside the component.
    await userEvent.click(
      canvas.getByRole('checkbox', { name: m.switch_notifications() }),
    )
    await expect(canvas.getByTestId('state')).toHaveTextContent('true')
  }}
>
  {#snippet template()}
    {const api = Switch.useSwitch({ id: 'switch-provider' })}

    <Switch.RootProvider value={api}>
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Label>{m.switch_notifications()}</Switch.Label>
      <Switch.HiddenInput />
    </Switch.RootProvider>
    <output data-testid="state">{api().checked}</output>
  {/snippet}
</Story>
