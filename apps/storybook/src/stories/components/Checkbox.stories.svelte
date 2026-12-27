<script
  lang="ts"
  module
>
  import CheckIcon from '@lucide/svelte/icons/check'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Checkbox from '@guillaumecatel/svelte/components/checkbox'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Checkbox.Root>

  const { Story } = defineMeta({
    title: 'Components/Checkbox',
    component: Checkbox.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A control element that allows for multiple selections within a set.',
        },
      },
    },
    args: {
      onCheckedChange: fn(),
    },
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet checkbox(args: Args, label: string)}
  <Checkbox.Root {...args}>
    <Checkbox.Control>
      <Checkbox.Indicator aria-hidden="true"><CheckIcon /></Checkbox.Indicator>
      <Checkbox.Indicator
        indeterminate
        aria-hidden="true"
      >
        –
      </Checkbox.Indicator>
    </Checkbox.Control>
    <Checkbox.Label>{label}</Checkbox.Label>
    <Checkbox.HiddenInput />
  </Checkbox.Root>
{/snippet}

{#snippet template(args: Args)}
  {@render checkbox(args, m.checkbox_label())}
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole('checkbox', { name: m.checkbox_label() })

    await userEvent.click(canvas.getByText(m.checkbox_label()))

    await expect(input).toBeChecked()
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: true })
  }}
/>

<Story
  name="Checked"
  args={{ defaultChecked: true }}
/>

<Story
  name="Indeterminate"
  args={{ defaultChecked: 'indeterminate' }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Checked and Disabled"
  args={{ defaultChecked: true, disabled: true }}
/>

<Story
  name="Invalid"
  args={{ invalid: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(m.checkbox_label()))

    await expect(canvas.getByTestId('checked')).toHaveTextContent('false')
  }}
>
  {#snippet template(args)}
    {let checked = $state<Checkbox.RootProps['checked']>(true)}

    <Checkbox.Root
      {...args}
      bind:checked
    >
      <Checkbox.Control>
        <Checkbox.Indicator aria-hidden="true"
          ><CheckIcon /></Checkbox.Indicator
        >
      </Checkbox.Control>
      <Checkbox.Label>{m.checkbox_label()}</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
    <output data-testid="checked">{String(checked)}</output>
  {/snippet}
</Story>

<Story
  name="Group"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Svelte'))

    await expect(canvas.getByTestId('value')).toHaveTextContent('react, svelte')
  }}
>
  {#snippet template(args)}
    {let value = $state(['react'])}

    <Checkbox.Group
      bind:value
      name="framework"
    >
      {#each ['react', 'svelte', 'vue'] as framework (framework)}
        {@render checkbox(
          { ...args, value: framework },
          framework.charAt(0).toUpperCase() + framework.slice(1),
        )}
      {/each}
    </Checkbox.Group>
    <output data-testid="value">{value.join(', ')}</output>
  {/snippet}
</Story>

<Story
  name="Root provider"
  play={async ({ canvas, userEvent }) => {
    // State lives in the hook, read outside the component.
    await userEvent.click(
      canvas.getByRole('checkbox', { name: m.checkbox_accept_terms() }),
    )
    await expect(canvas.getByTestId('state')).toHaveTextContent('true')
  }}
>
  {#snippet template()}
    {const api = Checkbox.useCheckbox({ id: 'checkbox-provider' })}

    <Checkbox.RootProvider value={api}>
      <Checkbox.Control>
        <Checkbox.Indicator aria-hidden="true"
          ><CheckIcon /></Checkbox.Indicator
        >
      </Checkbox.Control>
      <Checkbox.Label>{m.checkbox_accept_terms()}</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.RootProvider>
    <output data-testid="state">{api().checked}</output>
  {/snippet}
</Story>
