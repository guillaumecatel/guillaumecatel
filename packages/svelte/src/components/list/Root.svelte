<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { list } from '@guillaumecatel/recipes/components/list'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** `ol` when the order matters. */
    as?: 'ul' | 'ol'
    /** `lines`: a line between the items; `tiles`: each one on its own ground. */
    variant?: 'lines' | 'tiles'
  }

  let {
    ref = $bindable(null),
    as = 'ul',
    variant = 'lines',
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<!-- biome-ignore lint/a11y/noInteractiveElementToNoninteractiveRole lint/a11y/useSemanticElements: a `ul` or an `ol`; Safari drops the role of a list without markers. -->
<svelte:element
  this={as}
  data-component="List.Root"
  bind:this={ref}
  role="list"
  class={cx(list({ variant }).root(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
