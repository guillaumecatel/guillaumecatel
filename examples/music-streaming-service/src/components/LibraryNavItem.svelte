<script lang="ts">
  import AudioLinesIcon from '@lucide/svelte/icons/audio-lines'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import * as Item from '@guillaumecatel/svelte/components/item'
  import * as Link from '@guillaumecatel/svelte/components/link'
  import * as Swap from '@guillaumecatel/svelte/components/swap'
  import * as Shell from '@guillaumecatel/svelte/layout/shell'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'
  import * as VisuallyHidden from '@guillaumecatel/svelte/utilities/visually-hidden'

  import type { MediaType } from '#/lib/catalog/types'
  import { playCollection } from '#/lib/player/collection'
  import { player, togglePlaying } from '#/lib/stores/player'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  import Hint from './Hint.svelte'
  import Picture from './Picture.svelte'

  /**
   * A row of the library in the sidebar: its cover, its title, what it is.
   * Over the cover, like the cards: audio lines while it plays (pause under
   * the pointer), play under the pointer otherwise.
   */
  interface Props {
    /** Path of its page, without the locale. */
    href: string
    title: string
    description: string
    cover: string
    /** Its page is open. */
    current: boolean
    /** What the player calls it once loaded (`{type}/{id}`, `liked`). */
    source: string
    /**
     * What it plays from here. Without it (the liked tracks, played from
     * their page), its cover only shows that it plays.
     */
    collection?: { type: MediaType; id: string }
    /** The sidebar narrowed to icons: the cover alone, centered. */
    collapsed?: boolean
  }

  const {
    href,
    title,
    description,
    cover,
    current,
    source,
    collection,
    collapsed = false,
  }: Props = $props()

  const round = $derived(collection?.type === 'artist')
  const loaded = $derived($player.source === source)
  const playing = $derived(loaded && $player.playing)

  let media = $state<HTMLElement | null>(null)

  /** Under the pointer, or holding the focus. */
  let active = $state(false)
  let loading = $state(false)

  const toggle = async () => {
    if (loaded) return togglePlaying()
    if (!collection || loading) return
    loading = true
    try {
      await playCollection(collection.type, collection.id)
    } catch (error) {
      console.error(error)
    } finally {
      loading = false
    }
  }
</script>

{#snippet row()}
  <Item.Root
    as={collapsed ? 'div' : 'li'}
    interactive
    padding="sm"
    {current}
    onpointerenter={() => (active = true)}
    onpointerleave={() => (active = false)}
    onfocusin={() => (active = true)}
    onfocusout={() => (active = false)}
  >
    <Item.Media bind:ref={media}>
      <Picture
        src={cover}
        alt=""
        size="md"
        ratio="square"
        shape={round ? 'circle' : 'rounded'}
        bordered
      />
      {#if collapsed}
        <!--
          The cover alone, centered (no content beside it, nor its gap): it
          leads to the page; over it, only what plays.
        -->
        <Hint
          label={title}
          placement="end"
          anchor={media}
        >
          {#snippet children(props)}
            <Link.Root
              {...props()}
              href={localizeHref(href)}
              underline="none"
              overlay
              {current}
            >
              <VisuallyHidden.Root>{title}</VisuallyHidden.Root>
            </Link.Root>
          {/snippet}
        </Hint>
      {/if}
      {#if collapsed ? loaded : collection || loaded}
        <Item.MediaOverlay
          as="button"
          shape={round ? 'circle' : undefined}
          visible={active || loaded}
          aria-label={playing
            ? m['examples.music-streaming-app.home.pause']({ title })
            : m['examples.music-streaming-app.home.play']({ title })}
          aria-pressed={playing}
          aria-busy={loading}
          onclick={toggle}
        >
          <!-- Play; once it plays, audio lines (pause under the pointer). -->
          <Swap.Root swap={playing}>
            <Swap.Indicator type="on">
              <Swap.Root swap={active}>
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
      {/if}
    </Item.Media>
    {#if !collapsed}
      <Item.Content>
        <Item.Title dir="auto">
          <Link.Root
            href={localizeHref(href)}
            underline="none"
            overlay
            {current}
          >
            <Shell.Label>{title}</Shell.Label>
          </Link.Root>
        </Item.Title>
        <Shell.Expanded>
          <Item.Description>{description}</Item.Description>
        </Shell.Expanded>
      </Item.Content>
    {/if}
  </Item.Root>
{/snippet}

{#if collapsed}
  <!-- The row as wide as its cover, in the middle of the narrowed sidebar. -->
  <Stack.Root
    as="li"
    align="center"
  >
    {@render row()}
  </Stack.Root>
{:else}
  {@render row()}
{/if}
