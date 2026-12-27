<script lang="ts">
  import { actions } from 'astro:actions'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Separator from '@guillaumecatel/svelte/components/separator'
  import * as Spinner from '@guillaumecatel/svelte/components/spinner'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import { PROVIDER_NAMES, PROVIDERS, type Provider } from '#/lib/auth'
  import { completeSignIn, errorMessage } from '#/lib/sign-in'
  import { toaster } from '#/lib/toaster'
  import { m } from '#/messages/messages'

  import ProviderIcon from './ProviderIcon.svelte'

  /**
   * Signs in with a service (simulated: the demo server answers for it), then
   * leaves for `redirect`. Followed by the "or" that leads to the form.
   */

  interface Props {
    /** The page to go back to, localized. */
    redirect: string
    /** The service being reached, if any: the form waits meanwhile. */
    pending?: Provider | null
    /** While the form is sent. */
    disabled?: boolean
  }

  let {
    redirect,
    pending = $bindable(null),
    disabled = false,
  }: Props = $props()

  const signInWith = async (provider: Provider) => {
    pending = provider
    const { data, error } = await actions.signInWith({ provider })
    if (error) {
      pending = null
      toaster.create({ title: errorMessage('unexpected'), type: 'error' })
      return
    }
    // Stays busy until the next page shows.
    await completeSignIn(data.name, redirect, provider)
  }
</script>

<Stack.Root gap="lg">
  <Stack.Root gap="sm">
    {#each PROVIDERS as provider (provider)}
      {@const name = PROVIDER_NAMES[provider]}
      <Button.Root
        variant="subtle"
        tone="neutral"
        disabled={disabled || pending !== null}
        aria-busy={pending === provider}
        onclick={() => signInWith(provider)}
      >
        {#if pending === provider}
          <Spinner.Root
            size="sm"
            tone="current"
            label={m['examples.music-streaming-app.auth.connecting']({
              provider: name,
            })}
          />
        {:else}
          <ProviderIcon {provider} />
        {/if}
        {m['examples.music-streaming-app.auth.continue_with']({
          provider: name,
        })}
      </Button.Root>
    {/each}
    <Text.Root
      variant="caption"
      tone="muted"
    >
      {m['examples.music-streaming-app.auth.providers_hint']()}
    </Text.Root>
  </Stack.Root>

  <Stack.Root
    direction="row"
    align="center"
    gap="md"
  >
    <Box.Root grow>
      <Separator.Root decorative />
    </Box.Root>
    <Text.Root
      variant="caption"
      tone="muted"
    >
      {m['examples.music-streaming-app.auth.or']()}
    </Text.Root>
    <Box.Root grow>
      <Separator.Root decorative />
    </Box.Root>
  </Stack.Root>
</Stack.Root>
