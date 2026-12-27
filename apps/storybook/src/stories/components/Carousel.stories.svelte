<script
  lang="ts"
  module
>
  import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left'
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Carousel from '@guillaumecatel/svelte/components/carousel'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Carousel.Root>

  const images = [
    { src: '/images/slide-1.svg', alt: m.carousel_slide_nature },
    { src: '/images/slide-2.svg', alt: m.carousel_slide_city },
    { src: '/images/slide-3.svg', alt: m.carousel_slide_mountain },
    { src: '/images/slide-4.svg', alt: m.carousel_slide_ocean },
    { src: '/images/slide-5.svg', alt: m.carousel_slide_forest },
  ]

  const { Story } = defineMeta({
    title: 'Components/Carousel',
    component: Carousel.Root,
    parameters: {
      docs: {
        description: {
          component:
            'An interactive slideshow component for cycling through elements.',
        },
      },
    },
    args: {
      slideCount: images.length,
      allowMouseDrag: false,
      autoSize: false,
      loop: false,
      inViewThreshold: 0.6,
      onAutoplayStatusChange: fn(),
      onDragStatusChange: fn(),
      onPageChange: fn(),
    },
    argTypes: {
      slideCount: {
        control: false,
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet slides()}
  <Carousel.ItemGroup>
    {#each images as image, index (image.src)}
      <Carousel.Item {index}>
        <img
          src={image.src}
          alt={image.alt()}
          width="500"
          height="300"
        >
      </Carousel.Item>
    {/each}
  </Carousel.ItemGroup>
{/snippet}

{#snippet indicators()}
  <Carousel.IndicatorGroup>
    {#each images as image, index (image.src)}
      <Carousel.Indicator {index} />
    {/each}
  </Carousel.IndicatorGroup>
{/snippet}

{#snippet template(args: Args)}
  <Carousel.Root {...args}>
    <Carousel.Control>
      <Carousel.PrevTrigger><ChevronLeftIcon /></Carousel.PrevTrigger>
      {@render slides()}
      <Carousel.NextTrigger><ChevronRightIcon /></Carousel.NextTrigger>
    </Carousel.Control>
    {@render indicators()}
  </Carousel.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole('button', { name: 'Previous slide' }),
    ).toBeDisabled()

    await userEvent.click(canvas.getByRole('button', { name: 'Next slide' }))

    await expect(args.onPageChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 1 }),
    )
  }}
/>

<Story
  name="Loop"
  args={{ loop: true }}
/>

<Story
  name="Autoplay"
  args={{ autoplay: { delay: 2000 }, loop: true }}
>
  {#snippet template(args)}
    <Carousel.Root {...args}>
      <Carousel.Control>
        <Carousel.AutoplayTrigger>
          <Carousel.AutoplayIndicator>
            <PauseIcon />
            {#snippet fallback()}
              <PlayIcon />
            {/snippet}
          </Carousel.AutoplayIndicator>
        </Carousel.AutoplayTrigger>
        {@render slides()}
      </Carousel.Control>
      <Carousel.ProgressText />
      {@render indicators()}
    </Carousel.Root>
  {/snippet}
</Story>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Next slide' }))

    await expect(canvas.getByTestId('page')).toHaveTextContent(
      m.carousel_page({ page: 2 }),
    )
  }}
>
  {#snippet template(args)}
    {let page = $state(0)}

    <Carousel.Root
      {...args}
      bind:page
    >
      <Carousel.Control>
        <Carousel.PrevTrigger><ChevronLeftIcon /></Carousel.PrevTrigger>
        {@render slides()}
        <Carousel.NextTrigger><ChevronRightIcon /></Carousel.NextTrigger>
      </Carousel.Control>
      {@render indicators()}
    </Carousel.Root>
    <output data-testid="page">{m.carousel_page({ page: page + 1 })}</output>
  {/snippet}
</Story>
