<script lang="ts">
  import type { HTMLImgAttributes } from 'svelte/elements'

  import { image } from '@guillaumecatel/recipes/components/image'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLImgAttributes, VariantProps<typeof image> {
    ref?: HTMLImageElement | null
    src: string
    /**
     * Text alternative: what the image conveys. An empty string marks it as
     * decorative.
     */
    alt: string
  }

  let {
    ref = $bindable(null),
    src,
    alt,
    ratio,
    size,
    shape,
    bordered,
    loading = 'lazy',
    decoding = 'async',
    class: className,
    ...props
  }: Props = $props()
</script>

<img
  data-component="Image.Root"
  bind:this={ref}
  {src}
  {alt}
  {loading}
  {decoding}
  class={cx(image({ ratio, size, shape, bordered }), className)}
  {...props}
>
