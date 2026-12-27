<script
  lang="ts"
  module
>
  import EyeIcon from '@lucide/svelte/icons/eye'
  import EyeOffIcon from '@lucide/svelte/icons/eye-off'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as PasswordInput from '@guillaumecatel/svelte/components/password-input'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof PasswordInput.Root>

  const { Story } = defineMeta({
    title: 'Components/PasswordInput',
    component: PasswordInput.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A component that allows users to enter secure text like (passwords and api keys).',
        },
      },
    },
    args: {
      onVisibilityChange: fn(),
    },
    argTypes: {
      disabled: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <PasswordInput.Root {...args}>
    <PasswordInput.Label>{m.common_password()}</PasswordInput.Label>
    <PasswordInput.Control>
      <PasswordInput.Input />
      <PasswordInput.VisibilityTrigger>
        <PasswordInput.Indicator>
          <EyeOffIcon />
          {#snippet fallback()}
            <EyeIcon />
          {/snippet}
        </PasswordInput.Indicator>
      </PasswordInput.VisibilityTrigger>
    </PasswordInput.Control>
  </PasswordInput.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(m.common_password())

    await expect(input).toHaveAttribute('type', 'password')
    await userEvent.click(canvas.getByRole('button'))

    await expect(input).toHaveAttribute('type', 'text')
    await expect(args.onVisibilityChange).toHaveBeenCalledWith({
      visible: true,
    })
  }}
/>

<Story
  name="Visible"
  args={{ defaultVisible: true }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText(m.common_password()), 'secret')

    await expect(canvas.getByTestId('length')).toHaveTextContent('6')
  }}
>
  {#snippet template(args)}
    {let value = $state('')}

    <PasswordInput.Root {...args}>
      <PasswordInput.Label>{m.common_password()}</PasswordInput.Label>
      <PasswordInput.Control>
        <PasswordInput.Input bind:value />
        <PasswordInput.VisibilityTrigger>
          <PasswordInput.Indicator>
            <EyeOffIcon />
            {#snippet fallback()}
              <EyeIcon />
            {/snippet}
          </PasswordInput.Indicator>
        </PasswordInput.VisibilityTrigger>
      </PasswordInput.Control>
    </PasswordInput.Root>
    <output data-testid="length">{value.length}</output>
  {/snippet}
</Story>

<Story
  name="Root provider"
  play={async ({ canvas, userEvent }) => {
    // State lives in the hook, read outside the component.
    await userEvent.click(canvas.getByRole('button'))
    await expect(canvas.getByTestId('state')).toHaveTextContent('true')
  }}
>
  {#snippet template()}
    {const api = PasswordInput.usePasswordInput({
      id: 'password-input-provider',
    })}

    <PasswordInput.RootProvider value={api}>
      <PasswordInput.Label>{m.common_password()}</PasswordInput.Label>
      <PasswordInput.Control>
        <PasswordInput.Input />
        <PasswordInput.VisibilityTrigger>
          <PasswordInput.Indicator>
            <EyeOffIcon />
            {#snippet fallback()}
              <EyeIcon />
            {/snippet}
          </PasswordInput.Indicator>
        </PasswordInput.VisibilityTrigger>
      </PasswordInput.Control>
    </PasswordInput.RootProvider>
    <output data-testid="state">{api().visible}</output>
  {/snippet}
</Story>
