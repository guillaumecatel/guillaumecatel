<script lang="ts">
  import { ArrowLeftIcon } from '@lucide/svelte'
  import CastIcon from '@lucide/svelte/icons/cast'
  import type { Snippet } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Icon from '@guillaumecatel/svelte/components/icon'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Container from '@guillaumecatel/svelte/layout/container'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'
  import * as Headroom from '@guillaumecatel/svelte/utilities/headroom'
  import * as VisuallyHidden from '@guillaumecatel/svelte/utilities/visually-hidden'

  import AppLocale from '#/components/AppLocale.svelte'
  import { cast } from '#/lib/player/cast'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  import AppHeaderSearchField from './AppHeaderSearchField.svelte'
  import Hint from './Hint.svelte'
  import Logo from './Logo.svelte'

  interface Props {
    account: Snippet<[]>
    isHome?: boolean
  }

  const { account, isHome }: Props = $props()
</script>

<AppLocale>
  <!-- Slides away while the page scrolls down, back as soon as it scrolls up. -->
  <Headroom.Root>
    <Box.Root
      surface="canvas"
      border="bottom"
      paddingY="md"
    >
      <Container.Root as="header">
        <Stack.Root
          direction="row"
          gap="xl"
          align="center"
          justify="between"
        >
          {#if isHome}
            <Hint label={m['examples.music-streaming-app.nav.home']()}>
              {#snippet children(props)}
                <a
                  {...props()}
                  href={localizeHref('/')}
                  class="size-(--ds-control-height-md) rounded-full flex items-center justify-center"
                >
                  <Logo />
                  <VisuallyHidden.Root>
                    {m['examples.music-streaming-app.nav.home']()}
                  </VisuallyHidden.Root>
                </a>
              {/snippet}
            </Hint>
          {:else}
            <Hint label={m['examples.music-streaming-app.header.back']()}>
              {#snippet children(props)}
                <Button.Root
                  {...props({
                    'aria-label':
                      m['examples.music-streaming-app.header.back'](),
                  })}
                  onclick={() => history.back()}
                  variant="ghost"
                  tone="neutral"
                  iconOnly
                >
                  <!-- Points the other way in right-to-left languages. -->
                  <Icon.Root mirror>
                    <ArrowLeftIcon />
                  </Icon.Root>
                </Button.Root>
              {/snippet}
            </Hint>
          {/if}

          <Box.Root grow>
            <AppHeaderSearchField />
          </Box.Root>

          <Stack.Root
            direction="row"
            gap="md"
          >
            <Hint label={m['examples.music-streaming-app.header.cast']()}>
              {#snippet children(props)}
                <Button.Root
                  {...props({
                    'aria-label':
                      m['examples.music-streaming-app.header.cast'](),
                  })}
                  variant="ghost"
                  tone="neutral"
                  iconOnly
                  onclick={cast}
                >
                  <CastIcon />
                </Button.Root>
              {/snippet}
            </Hint>

            {@render account()}
          </Stack.Root>
        </Stack.Root>
      </Container.Root>
    </Box.Root>
  </Headroom.Root>
</AppLocale>
