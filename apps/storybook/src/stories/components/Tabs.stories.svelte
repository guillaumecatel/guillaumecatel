<script
  lang="ts"
  module
>
  import CreditCardIcon from '@lucide/svelte/icons/credit-card'
  import KeyRoundIcon from '@lucide/svelte/icons/key-round'
  import UserIcon from '@lucide/svelte/icons/user'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Tabs from '@guillaumecatel/svelte/components/tabs'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Tabs.Root>

  const { Story } = defineMeta({
    title: 'Components/Tabs',
    component: Tabs.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Flexible navigation tool with various modes and features.',
        },
      },
    },
    args: {
      onValueChange: fn(),
      onFocusChange: fn(),
    },
    argTypes: {
      orientation: {
        control: { type: 'radio' },
        options: ['horizontal', 'vertical'],
      },
      activationMode: {
        control: { type: 'radio' },
        options: ['automatic', 'manual'],
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet tabs(args: Args)}
  <Tabs.Root {...args}>
    <Tabs.List aria-label={m.tabs_account_settings()}>
      <Tabs.Trigger value="account">{m.tabs_account()}</Tabs.Trigger>
      <Tabs.Trigger value="password">{m.common_password()}</Tabs.Trigger>
      <Tabs.Trigger
        value="billing"
        disabled
      >
        {m.tabs_billing()}
      </Tabs.Trigger>
      <Tabs.Indicator />
    </Tabs.List>
    <Tabs.Content value="account">{m.tabs_account_content()}</Tabs.Content>
    <Tabs.Content value="password">{m.tabs_password_content()}</Tabs.Content>
    <Tabs.Content value="billing">{m.tabs_billing_content()}</Tabs.Content>
  </Tabs.Root>
{/snippet}

{#snippet template(args: Args)}
  {@render tabs(args)}
{/snippet}

<Story
  name="Default"
  args={{ defaultValue: 'account' }}
  play={async ({ args, canvas, userEvent }) => {
    const password = canvas.getByRole('tab', { name: m.common_password() })

    await userEvent.click(password)

    await expect(password).toHaveAttribute('aria-selected', 'true')
    // Panels are labelled by their tab; the previous one may still be
    // exposed while its presence exits.
    await expect(
      canvas.getByRole('tabpanel', { name: m.common_password() }),
    ).toHaveTextContent(m.tabs_password_content())
    await expect(args.onValueChange).toHaveBeenCalledWith({ value: 'password' })
  }}
/>

<Story
  name="Vertical"
  args={{ defaultValue: 'account', orientation: 'vertical' }}
/>

<Story
  name="Manual activation"
  args={{ defaultValue: 'account', activationMode: 'manual' }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('tab', { name: m.common_password() }),
    )

    await expect(canvas.getByTestId('value')).toHaveTextContent('password')
  }}
>
  {#snippet template(args)}
    {let value = $state<string | null>('account')}

    <Tabs.Root
      {...args}
      bind:value
    >
      <Tabs.List aria-label={m.tabs_account_settings()}>
        <Tabs.Trigger value="account">{m.tabs_account()}</Tabs.Trigger>
        <Tabs.Trigger value="password">{m.common_password()}</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="account">{m.tabs_account_content()}</Tabs.Content>
      <Tabs.Content value="password">{m.tabs_password_content()}</Tabs.Content>
    </Tabs.Root>
    <output data-testid="value">{value}</output>
  {/snippet}
</Story>

<Story
  name="With icons"
  args={{ defaultValue: 'account' }}
  play={async ({ canvas, userEvent }) => {
    // Decorative icons leave the tab names unchanged.
    const password = canvas.getByRole('tab', { name: m.common_password() })
    await userEvent.click(password)
    await expect(password).toHaveAttribute('aria-selected', 'true')
  }}
>
  {#snippet template(args)}
    <Tabs.Root {...args}>
      <Tabs.List aria-label={m.tabs_account_settings()}>
        <Tabs.Trigger value="account"
          ><UserIcon />{m.tabs_account()}</Tabs.Trigger
        >
        <Tabs.Trigger value="password"
          ><KeyRoundIcon />{m.common_password()}</Tabs.Trigger
        >
        <Tabs.Trigger value="billing"
          ><CreditCardIcon />{m.tabs_billing()}</Tabs.Trigger
        >
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Content value="account">{m.tabs_account_content()}</Tabs.Content>
      <Tabs.Content value="password">{m.tabs_password_content()}</Tabs.Content>
      <Tabs.Content value="billing">{m.tabs_billing_content()}</Tabs.Content>
    </Tabs.Root>
  {/snippet}
</Story>

<Story
  name="Root provider"
  play={async ({ canvas, userEvent }) => {
    // State lives in the hook, read outside the component.
    await userEvent.click(
      canvas.getByRole('tab', { name: m.common_password() }),
    )
    await expect(canvas.getByTestId('state')).toHaveTextContent('password')
  }}
>
  {#snippet template()}
    {const api = Tabs.useTabs({ id: 'tabs-provider', defaultValue: 'account' })}

    <Tabs.RootProvider value={api}>
      <Tabs.List aria-label={m.tabs_account_settings()}>
        <Tabs.Trigger value="account">{m.tabs_account()}</Tabs.Trigger>
        <Tabs.Trigger value="password">{m.common_password()}</Tabs.Trigger>
        <Tabs.Indicator />
      </Tabs.List>
      <Tabs.Content value="account">{m.tabs_account_content()}</Tabs.Content>
      <Tabs.Content value="password">{m.tabs_password_content()}</Tabs.Content>
    </Tabs.RootProvider>
    <output data-testid="state">{api().value}</output>
  {/snippet}
</Story>
