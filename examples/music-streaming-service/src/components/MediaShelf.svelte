<script lang="ts">
  import { ChevronLeftIcon, ChevronRightIcon } from '@lucide/svelte'

  import * as Carousel from '@guillaumecatel/svelte/components/carousel'
  import * as Heading from '@guillaumecatel/svelte/components/heading'
  import * as Icon from '@guillaumecatel/svelte/components/icon'
  import * as Section from '@guillaumecatel/svelte/components/section'

  import AppLocale from '#/components/AppLocale.svelte'
  import type { CollectionSummary } from '#/lib/catalog/types'
  import { uniqueId } from '#/lib/unique-id'
  import { m } from '#/messages/messages'

  import Hint from './Hint.svelte'
  import MediaCard from './MediaCard.svelte'

  interface Props {
    title: string
    items: CollectionSummary[]
    /**
     * How many of its first covers load at once and first: the page's
     * largest paint (the first shelf of a page, on a phone).
     */
    priority?: number
  }

  const { title, items, priority = 0 }: Props = $props()

  // Page-unique: the home's shelves are server islands (see `uniqueId`).
  const headingId = uniqueId('shelf')
  const carouselId = uniqueId('carousel')

  /** Its messages, each named in full so the bundle keeps only these. */
  const MESSAGES = {
    previous: m['examples.music-streaming-app.shelf.previous'],
    next: m['examples.music-streaming-app.shelf.next'],
  }
  const t = (key: keyof typeof MESSAGES) => MESSAGES[key]()
</script>

<AppLocale>
  <Section.Root>
    <Carousel.Root
      layout="cards"
      autoSize
      id={carouselId}
      slideCount={items.length}
      spacing="var(--ds-space-lg)"
      aria-labelledby={headingId}
    >
      <Section.Header>
        <Section.Title as="div">
          <Heading.Root
            id={headingId}
            size="lg"
          >
            {title}
          </Heading.Root>
        </Section.Title>
        <Section.Actions>
          <Hint label={t('previous')}>
            {#snippet children(props)}
              <Carousel.PrevTrigger {...props({ 'aria-label': t('previous') })}>
                <Icon.Root mirror><ChevronLeftIcon /></Icon.Root>
              </Carousel.PrevTrigger>
            {/snippet}
          </Hint>
          <Hint label={t('next')}>
            {#snippet children(props)}
              <Carousel.NextTrigger {...props({ 'aria-label': t('next') })}>
                <Icon.Root mirror><ChevronRightIcon /></Icon.Root>
              </Carousel.NextTrigger>
            {/snippet}
          </Hint>
        </Section.Actions>
      </Section.Header>

      <Section.Content
        bleed
        fade
      >
        <Carousel.ItemGroup>
          {#each items as item, index (`${item.type}-${item.id}`)}
            <Carousel.Item {index}>
              <MediaCard
                {...item}
                priority={index < priority}
              />
            </Carousel.Item>
          {/each}
        </Carousel.ItemGroup>
      </Section.Content>
    </Carousel.Root>
  </Section.Root>
</AppLocale>
