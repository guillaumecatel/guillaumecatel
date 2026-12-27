<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'

  import * as Collapsible from '@guillaumecatel/svelte/components/collapsible'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Grid from '@guillaumecatel/svelte/layout/grid'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import AppLocale from '#/components/AppLocale.svelte'
  import { type Collection, minutes } from '#/lib/catalog/types'
  import { m } from '#/messages/messages'
  import { getLocale } from '#/messages/runtime'

  /**
   * About an album or a playlist: its description, then its details
   * (release, label, length). Cut to a few lines, faded, until opened.
   */
  interface Props {
    collection: Collection
  }

  const { collection }: Props = $props()

  const COLLAPSED_LINES = 2

  let open = $state(false)

  const date = $derived(
    new Intl.DateTimeFormat(getLocale(), { dateStyle: 'long' }).format(
      new Date(collection.date),
    ),
  )

  const details = $derived(
    [
      {
        term:
          collection.type === 'album'
            ? m['examples.music-streaming-app.collection.released']()
            : m['examples.music-streaming-app.collection.updated'](),
        value: date,
      },
      collection.label && {
        term: m['examples.music-streaming-app.collection.label'](),
        value: m['examples.music-streaming-app.collection.copyright']({
          year: collection.year,
          label: collection.label,
        }),
      },
      {
        term: m['examples.music-streaming-app.collection.length'](),
        value: m['examples.music-streaming-app.collection.length_value']({
          count: collection.trackCount,
          minutes: minutes(collection.duration),
        }),
      },
    ].filter((detail) => !!detail),
  )
</script>

{#snippet detailsGrid()}
  <Grid.Root
    columns={{ base: 4 }}
    gap="md"
  >
    {#each details as detail (detail.term)}
      <Stack.Root gap="none">
        <Text.Root
          variant="label-sm"
          tone="muted"
          >{detail.term}</Text.Root
        >
        <Text.Root
          variant="body-sm"
          dir="auto"
          style="text-align: -webkit-match-parent; text-align: match-parent"
          >{detail.value}</Text.Root
        >
      </Stack.Root>
    {/each}
  </Grid.Root>
{/snippet}

<AppLocale>
  <!-- An album has no description: its details only, nothing to open. -->
  {#if collection.description.length === 0}
    {@render detailsGrid()}
  {:else}
    <Collapsible.Root
      bind:open
      collapsedHeight="{COLLAPSED_LINES}lh"
    >
      <Collapsible.Content>
        <Stack.Root gap="xl">
          <Stack.Root gap="none">
            {#each collection.description as paragraph (paragraph)}
              <Text.Root
                variant="body-sm"
                tone="subtle"
                >{paragraph}</Text.Root
              >
            {/each}
          </Stack.Root>
          <Box.Root paddingY="xl"> {@render detailsGrid()} </Box.Root>
        </Stack.Root>
      </Collapsible.Content>
      <Collapsible.Trigger>
        {open
          ? m['examples.music-streaming-app.collection.show_less']()
          : m['examples.music-streaming-app.collection.show_more']()}
        <Collapsible.Indicator>
          <ChevronDownIcon />
        </Collapsible.Indicator>
      </Collapsible.Trigger>
    </Collapsible.Root>
  {/if}
</AppLocale>
