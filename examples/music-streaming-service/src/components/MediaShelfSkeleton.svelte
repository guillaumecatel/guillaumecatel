<script lang="ts">
  import * as Carousel from '@guillaumecatel/svelte/components/carousel'
  import * as Section from '@guillaumecatel/svelte/components/section'
  import * as Skeleton from '@guillaumecatel/svelte/components/skeleton'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  interface Props {
    /** Announced to assistive technologies while the shelf loads. */
    label: string
    /** Number of placeholder cards. */
    count?: number
  }

  const { label, count = 8 }: Props = $props()

  const cards = $derived(Array.from({ length: count }, (_, index) => index))
</script>

<!-- Same layout as `MediaShelf`, so the row does not move once it loads. -->
<Skeleton.Root {label}>
  <Section.Root>
    <Carousel.Root
      layout="cards"
      autoSize
      slideCount={count}
      spacing="var(--ds-space-lg)"
    >
      <Section.Header>
        <Section.Title as="div">
          <Skeleton.Text
            variant="heading-lg"
            width="md"
          />
        </Section.Title>
        <!-- The previous and next arrows. -->
        <Section.Actions>
          <Skeleton.Block
            size="control-sm"
            shape="rounded"
          />
          <Skeleton.Block
            size="control-sm"
            shape="rounded"
          />
        </Section.Actions>
      </Section.Header>

      <Section.Content
        bleed
        fade
      >
        <Carousel.ItemGroup>
          {#each cards as index (index)}
            <Carousel.Item {index}>
              <!-- The measures of `MediaCard`: its title and description styles. -->
              <Stack.Root gap="xs">
                <Skeleton.Block ratio="square" />
                <Stack.Root gap="none">
                  <Skeleton.Text
                    variant="body-sm"
                    width="lg"
                  />
                  <Skeleton.Text
                    variant="caption"
                    width="md"
                  />
                </Stack.Root>
              </Stack.Root>
            </Carousel.Item>
          {/each}
        </Carousel.ItemGroup>
      </Section.Content>
    </Carousel.Root>
  </Section.Root>
</Skeleton.Root>
