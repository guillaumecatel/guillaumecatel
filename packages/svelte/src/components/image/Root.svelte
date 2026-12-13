<script lang="ts">
  import type { HTMLImgAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends HTMLImgAttributes, VariantProps<typeof styles> {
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
  class={cx(styles({ ratio, size, shape, bordered }), className)}
  {...props}
>
