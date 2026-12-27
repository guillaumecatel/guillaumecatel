<script
  lang="ts"
  module
>
  import UserIcon from '@lucide/svelte/icons/user'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Avatar from '@guillaumecatel/svelte/components/avatar'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Avatar.Root>

  /** An empty image: it fails at once, without waiting for a server. */
  const BROKEN_IMAGE = 'data:image/png;base64,'

  const { Story } = defineMeta({
    title: 'Components/Avatar',
    component: Avatar.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A graphical representation of the user, often used in profile sections.',
        },
      },
    },
    args: {
      onStatusChange: fn(),
    },
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet avatar(args: Args, src: string)}
  <Avatar.Root {...args}>
    <Avatar.Image
      {src}
      alt={m.common_user_name()}
    />
    <Avatar.Fallback>{m.common_user_initials()}</Avatar.Fallback>
  </Avatar.Root>
{/snippet}

{#snippet template(args: Args)}
  {@render avatar(args, '/images/avatar.svg')}
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas }) => {
    await waitFor(() =>
      expect(args.onStatusChange).toHaveBeenCalledWith({ status: 'loaded' }),
    )
    await expect(
      canvas.getByRole('img', { name: m.common_user_name() }),
    ).toBeVisible()
  }}
/>

<Story
  name="Fallback"
  play={async ({ args, canvas }) => {
    await waitFor(() =>
      expect(args.onStatusChange).toHaveBeenCalledWith({ status: 'error' }),
    )
    await expect(canvas.getByText(m.common_user_initials())).toBeVisible()
  }}
>
  {#snippet template(args)}
    {@render avatar(args, BROKEN_IMAGE)}
  {/snippet}
</Story>

<Story
  name="Icon fallback"
  play={async ({ args, canvas }) => {
    await waitFor(() =>
      expect(args.onStatusChange).toHaveBeenCalledWith({ status: 'error' }),
    )
    // The icon is decorative: the fallback is named for assistive tech.
    await expect(
      canvas.getByRole('img', { name: m.common_user_name() }),
    ).toBeVisible()
  }}
>
  {#snippet template(args)}
    <Avatar.Root {...args}>
      <Avatar.Image
        src={BROKEN_IMAGE}
        alt={m.common_user_name()}
      />
      <Avatar.Fallback
        role="img"
        aria-label={m.common_user_name()}
        ><UserIcon /></Avatar.Fallback
      >
    </Avatar.Root>
  {/snippet}
</Story>

<Story
  name="Root provider"
  play={async ({ canvas }) => {
    // State lives in the hook, read outside the component.
    await waitFor(() =>
      expect(canvas.getByTestId('state')).toHaveTextContent('true'),
    )
  }}
>
  {#snippet template()}
    {const api = Avatar.useAvatar({ id: 'avatar-provider' })}

    <Avatar.RootProvider value={api}>
      <Avatar.Image
        src="/images/avatar.svg"
        alt={m.common_user_name()}
      />
      <Avatar.Fallback>{m.common_user_initials()}</Avatar.Fallback>
    </Avatar.RootProvider>
    <output data-testid="state">{api().loaded}</output>
  {/snippet}
</Story>
