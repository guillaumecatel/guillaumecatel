<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { segmentNav } from '@guillaumecatel/recipes/components/segment-nav'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    ref?: HTMLElement | null
    /** Names the navigation, for assistive technologies. */
    label: string
    links: { href: string; label: string }[]
    /** `href` of the current link: a page, or a place of the page (`#pricing`). */
    current?: string
  }

  let {
    ref = $bindable(null),
    label,
    links,
    current,
    class: className,
    ...props
  }: Props = $props()

  const slots = segmentNav()
</script>

<nav
  data-component="SegmentNav.Root"
  bind:this={ref}
  aria-label={label}
  class={cx(slots.root(), className)}
  {...props}
>
  {#each links as link (link.href)}
    {@const kind = link.href.startsWith('#') ? 'location' : 'page'}
    <a
      href={link.href}
      aria-current={link.href === current ? kind : undefined}
      class={slots.link()}
      >{link.label}</a
    >
  {/each}
</nav>
