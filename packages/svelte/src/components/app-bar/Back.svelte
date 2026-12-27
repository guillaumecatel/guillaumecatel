<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements'

  import { appBar } from '@guillaumecatel/recipes/components/app-bar'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useIcons } from '../../utilities/icons'
  import * as Button from '../button'

  interface Props extends HTMLAnchorAttributes {
    ref?: HTMLButtonElement | HTMLAnchorElement | null
    href: string
    /** Where it leads ("My albums"): read, not shown. */
    label: string
  }

  // The arrow is the content, or `back` of `Icons.Provider`; it is mirrored
  // from right to left.
  let {
    ref = $bindable(null),
    label,
    children,
    class: className,
    ...props
  }: Props = $props()

  const icons = useIcons()
  const arrow = $derived(children ?? icons.back)
</script>

<Button.Root
  data-component="AppBar.Back"
  bind:ref
  variant="ghost"
  tone="neutral"
  iconOnly
  aria-label={label}
  class={cx(appBar().back(), className)}
  {...props}
>
  {@render arrow?.()}
</Button.Root>
