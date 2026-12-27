<script lang="ts">
  import type { ComponentProps } from 'svelte'

  import * as Image from '@guillaumecatel/svelte/components/image'

  import { imageSources } from '#/lib/images'

  type ImageProps = ComponentProps<typeof Image.Root>

  /**
   * The design system's `Image`, at the size it shows: a Deezer image comes
   * from the CDN in WebP, among candidates the browser picks from (see
   * `#/lib/images`). Renders in an Astro page as in an island.
   *
   * A thumbnail (`size` `sm`, `md`, `lg`) knows its width; a fluid image
   * (`full`) says it with `sizes`. The image of a page's largest paint
   * (its cover) takes `priority`: loaded at once, before the others.
   */
  interface Props
    extends Omit<ImageProps, 'srcset' | 'sizes' | 'loading' | 'fetchpriority'> {
    /** The width of a fluid image (`<img sizes>`), as wide as the screen by default. */
    sizes?: string
    /** Loaded at once and first: the image of the largest paint. */
    priority?: boolean
  }

  const {
    src,
    size = 'full',
    sizes = '100vw',
    priority = false,
    ...props
  }: Props = $props()

  /** The widths of the thumbnails (the `size.avatar.*` tokens, in pixels). */
  const THUMBNAILS = { sm: 40, md: 48, lg: 64 } as const

  const sources = $derived(
    imageSources(
      src,
      size === 'full' ? { sizes } : { width: THUMBNAILS[size] },
    ),
  )
</script>

<Image.Root
  {...props}
  {size}
  src={sources.src}
  srcset={sources.srcset}
  sizes={sources.sizes}
  loading={priority ? 'eager' : 'lazy'}
  fetchpriority={priority ? 'high' : undefined}
/>
