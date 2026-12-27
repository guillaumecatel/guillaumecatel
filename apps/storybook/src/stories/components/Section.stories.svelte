<script
  lang="ts"
  module
>
  import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left'
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right'
  import PlayIcon from '@lucide/svelte/icons/play'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Carousel from '@guillaumecatel/svelte/components/carousel'
  import * as Image from '@guillaumecatel/svelte/components/image'
  import * as Link from '@guillaumecatel/svelte/components/link'
  import * as MediaCard from '@guillaumecatel/svelte/components/media-card'
  import * as Section from '@guillaumecatel/svelte/components/section'
  import * as Container from '@guillaumecatel/svelte/layout/container'
  import * as Grid from '@guillaumecatel/svelte/layout/grid'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Section.Root>

  const { Story } = defineMeta({
    title: 'Components/Section',
    component: Section.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A section of a page: a `Header` with a `Title` (`as` for its level, `size` for its look), an optional `Description` and `Actions` at the end of the title, above the `Content`. Name the section after its title (`aria-labelledby`). The parts need no context, so they also work in an Astro page; in a carousel, the carousel is the region: render the root as a `div` and put the header inside `Carousel.Root`, so its buttons reach the carousel. `Content` can `bleed` into the gutters of its `Container` (a row that scrolls runs to its edges, still aligned with the title) and `fade` its edges out.',
        },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })

  const IMAGES = [1, 2, 3, 4, 5]
</script>

{#snippet card(number: number)}
  <MediaCard.Root interactive>
    <MediaCard.Media>
      <Image.Root
        src="/images/slide-{number}.svg"
        alt=""
        ratio="square"
        loading="eager"
        bordered
      />
      <MediaCard.Action>
        <Button.Root
          iconOnly
          aria-label={m.section_card_play({ number })}
        >
          <PlayIcon fill="currentColor" />
        </Button.Root>
      </MediaCard.Action>
    </MediaCard.Media>
    <MediaCard.Content>
      <MediaCard.Title>
        <Link.Root
          href="#album-{number}"
          underline="hover"
          overlay
          >{m.section_card_title({ number })}</Link.Root
        >
      </MediaCard.Title>
      <MediaCard.Description
        >{m.section_card_description()}</MediaCard.Description
      >
    </MediaCard.Content>
  </MediaCard.Root>
{/snippet}

{#snippet template(args: Args)}
  <Section.Root
    aria-labelledby="section-recent"
    {...args}
  >
    <Section.Header>
      <Section.Title id="section-recent">{m.section_title()}</Section.Title>
      <Section.Description>{m.section_description()}</Section.Description>
      <Section.Actions>
        <Link.Root
          href="#recent"
          underline="hover"
          >{m.section_see_all()}</Link.Root
        >
      </Section.Actions>
    </Section.Header>
    <Section.Content>
      <Grid.Root
        as="ul"
        minItemWidth="6xl"
        gap="lg"
      >
        {#each IMAGES.slice(0, 4) as number (number)}
          <li>{@render card(number)}</li>
        {/each}
      </Grid.Root>
    </Section.Content>
  </Section.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    const section = canvas.getByRole('region', { name: m.section_title() })
    await expect(section).toBeVisible()
    await expect(
      canvas.getByRole('heading', { level: 2, name: m.section_title() }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('link', { name: m.section_see_all() }),
    ).toBeVisible()
  }}
/>

<Story
  name="Carousel"
  parameters={{ layout: 'fullscreen' }}
>
  {#snippet template(args)}
    <Container.Root class="py-lg">
      <!-- The carousel is the region named by the title: the section is a
         plain element, and its header sits inside the carousel, so its
         buttons reach it. -->
      <Section.Root
        {...args}
        as="div"
      >
        <Carousel.Root
          layout="cards"
          autoSize
          slideCount={IMAGES.length}
          slidesPerPage={2}
          spacing="var(--ds-space-lg)"
          aria-labelledby="section-carousel"
        >
          <Section.Header>
            <Section.Title id="section-carousel"
              >{m.section_title()}</Section.Title
            >
            <Section.Actions>
              <Carousel.PrevTrigger><ChevronLeftIcon /></Carousel.PrevTrigger>
              <Carousel.NextTrigger><ChevronRightIcon /></Carousel.NextTrigger>
            </Section.Actions>
          </Section.Header>
          <!-- The row bleeds into the gutters of the container and fades out
             over them. -->
          <Section.Content
            bleed
            fade
          >
            <Carousel.ItemGroup>
              {#each IMAGES as number, index (number)}
                <Carousel.Item {index}>{@render card(number)}</Carousel.Item>
              {/each}
            </Carousel.ItemGroup>
          </Section.Content>
        </Carousel.Root>
      </Section.Root>
    </Container.Root>
  {/snippet}
</Story>

<Story
  name="Sizes"
  tags={['!autodocs']}
>
  {#snippet template(args)}
    <div class="flex flex-col gap-2xl">
      {#each ['xs', 'sm', 'md', 'lg'] as const as size (size)}
        <Section.Root
          {...args}
          as="div"
        >
          <Section.Header>
            <Section.Title {size}>{m.section_title()}</Section.Title>
            <Section.Actions>
              <Link.Root
                href="#recent"
                underline="hover"
                >{m.section_see_all()}</Link.Root
              >
            </Section.Actions>
          </Section.Header>
        </Section.Root>
      {/each}
    </div>
  {/snippet}
</Story>
