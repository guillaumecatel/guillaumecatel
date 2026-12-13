<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { type Responsive, responsive } from '../../utils/responsive'
  import type { Size } from './size'
  import { sizes, styles } from './styles'

  interface Props extends HTMLAttributes<HTMLHeadingElement> {
    ref?: HTMLHeadingElement | null
    /** Heading level, for the document outline. */
    level?: 1 | 2 | 3 | 4 | 5 | 6
    /**
     * Visual size, independent from the level. Defaults to the level's size.
     * Takes one size per breakpoint: `{ base: 'display', md: 'display-lg' }`.
     */
    size?: Responsive<Size>
  }

  const SIZE_BY_LEVEL: Record<number, Size> = {
    1: 'xl',
    2: 'lg',
    3: 'md',
    4: 'sm',
    5: 'xs',
    6: 'xs',
  }

  let {
    ref = $bindable(null),
    level = 2,
    size,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<svelte:element
  data-component="Heading.Root"
  this={`h${level}`}
  bind:this={ref}
  class={cx(styles(), responsive(size, sizes, SIZE_BY_LEVEL[level]), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
