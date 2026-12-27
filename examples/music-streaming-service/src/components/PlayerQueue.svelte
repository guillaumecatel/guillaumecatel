<script lang="ts">
  import AudioLinesIcon from '@lucide/svelte/icons/audio-lines'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'
  import XIcon from '@lucide/svelte/icons/x'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Drawer from '@guillaumecatel/svelte/components/drawer'
  import * as Item from '@guillaumecatel/svelte/components/item'
  import * as Swap from '@guillaumecatel/svelte/components/swap'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import {
    player,
    skipTo,
    type Track,
    togglePlaying,
  } from '#/lib/stores/player'
  import { m } from '#/messages/messages'

  import Hint from './Hint.svelte'
  import Picture from './Picture.svelte'

  /**
   * The queue, in a drawer at the end of the screen: the track playing, then
   * what plays next. Playing a track of the queue skips those before it.
   * Its trigger sits in the player bar, which renders it for two layouts:
   * so it opens it through `open`.
   */
  interface Props {
    /** Opened (bindable). */
    open?: boolean
  }

  let { open = $bindable(false) }: Props = $props()

  /** Its messages, each named in full so the bundle keeps only these. */
  const MESSAGES = {
    queue: m['examples.music-streaming-app.player.queue'],
    now_playing: m['examples.music-streaming-app.player.now_playing'],
    up_next: m['examples.music-streaming-app.player.up_next'],
    nothing_next: m['examples.music-streaming-app.player.nothing_next'],
    close_queue: m['examples.music-streaming-app.player.close_queue'],
  }
  const t = (key: keyof typeof MESSAGES) => MESSAGES[key]()

  const uid = $props.id()

  /** The row under the pointer, or holding the focus. */
  let hovered = $state<string | null>(null)
</script>

{#snippet heading(id: string, text: string)}
  <!-- Discreet, like the groups of the library in the sidebar. -->
  <h3 {id}>
    <Text.Root
      as="span"
      variant="label-md"
      tone="muted"
    >
      {text}
    </Text.Root>
  </h3>
{/snippet}

{#snippet row(item: Track, current: boolean, onplay: () => void)}
  <!-- The rows of the library: play over the cover, audio lines while it plays. -->
  <Item.Root
    as="li"
    interactive
    padding="sm"
    {current}
    onpointerenter={() => (hovered = item.id)}
    onpointerleave={() => (hovered = null)}
    onfocusin={() => (hovered = item.id)}
    onfocusout={() => (hovered = null)}
  >
    <Item.Media>
      <Picture
        src={item.cover}
        alt=""
        size="md"
        ratio="square"
        shape="rounded"
        bordered
      />
      <Item.MediaOverlay
        as="button"
        visible={hovered === item.id || current}
        aria-label={current && $player.playing
          ? m['examples.music-streaming-app.home.pause']({ title: item.title })
          : m['examples.music-streaming-app.home.play']({ title: item.title })}
        onclick={onplay}
      >
        <Swap.Root swap={current && $player.playing}>
          <Swap.Indicator type="on">
            <Swap.Root swap={hovered === item.id}>
              <Swap.Indicator type="on">
                <PauseIcon fill="currentColor" />
              </Swap.Indicator>
              <Swap.Indicator type="off">
                <AudioLinesIcon />
              </Swap.Indicator>
            </Swap.Root>
          </Swap.Indicator>
          <Swap.Indicator type="off">
            <PlayIcon fill="currentColor" />
          </Swap.Indicator>
        </Swap.Root>
      </Item.MediaOverlay>
    </Item.Media>
    <Item.Content>
      <Item.Title>{item.title}</Item.Title>
      <Item.Description>{item.description}</Item.Description>
    </Item.Content>
  </Item.Root>
{/snippet}

<!-- No portal: the player bar is kept from page to page, while the client
     router swaps the body a portal would render into. -->
<Drawer.Root
  bind:open
  swipeDirection="end"
>
  <Drawer.Backdrop />
  <Drawer.Positioner>
    <Drawer.Content>
      <Stack.Root
        direction="row"
        align="center"
        justify="between"
      >
        <Drawer.Title>{t('queue')}</Drawer.Title>
        <Hint label={t('close_queue')}>
          {#snippet children(hint)}
            <Drawer.CloseTrigger>
              {#snippet asChild(props)}
                <!-- In the header, not in the corner: without the trigger's own place. -->
                <Button.Root
                  {...props(hint({ 'aria-label': t('close_queue') }))}
                  class={undefined}
                  variant="ghost"
                  tone="neutral"
                  iconOnly
                >
                  <XIcon />
                </Button.Root>
              {/snippet}
            </Drawer.CloseTrigger>
          {/snippet}
        </Hint>
      </Stack.Root>

      {#if $player.current}
        <Stack.Root
          as="section"
          gap="xs"
          aria-labelledby="{uid}-now"
        >
          {@render heading(`${uid}-now`, t('now_playing'))}
          <Stack.Root
            as="ul"
            gap="none"
          >
            {@render row($player.current, true, togglePlaying)}
          </Stack.Root>
        </Stack.Root>
      {/if}

      <Stack.Root
        as="section"
        gap="xs"
        aria-labelledby="{uid}-next"
      >
        {@render heading(`${uid}-next`, t('up_next'))}
        {#if $player.queue.length > 0}
          <Stack.Root
            as="ol"
            gap="none"
          >
            {#each $player.queue as item, index (item.id)}
              {@render row(item, false, () => skipTo(index))}
            {/each}
          </Stack.Root>
        {:else}
          <Text.Root
            variant="body-sm"
            tone="muted"
          >
            {t('nothing_next')}
          </Text.Root>
        {/if}
      </Stack.Root>
    </Drawer.Content>
  </Drawer.Positioner>
</Drawer.Root>
