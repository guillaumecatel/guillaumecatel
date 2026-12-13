<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  /** The buttons of the composer, at its end: cancel, send. */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    /** Rendered element. */
    as?: 'div'
  }

  let {
    ref = $bindable(null),
    as = 'div',
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<svelte:element
  data-component="Comment.ComposerActions"
  this={as}
  bind:this={ref}
  class={cx(styles().composerActions(), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
