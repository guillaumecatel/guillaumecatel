<script lang="ts">
  import { Toc } from '@ark-ui/svelte/toc'
  import type { Snippet } from 'svelte'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTocVariants } from './context'

  interface Props extends Toc.IndicatorProps {}

  type GetProps =
    NonNullable<Props['asChild']> extends Snippet<[infer P]> ? P : never

  let {
    ref = $bindable(null),
    asChild,
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTocVariants()

  // The indicator lives inside the list <ul>, which only accepts <li>
  // children: render a decorative <li> instead of Ark UI's default <div>.
</script>

{#snippet asListItem(getProps: GetProps)}
  <li
    aria-hidden="true"
    {...getProps()}
  >
    {@render children?.()}
  </li>
{/snippet}

<Toc.Indicator
  data-component="Toc.Indicator"
  bind:ref
  class={cx(tw.slots.indicator(), className)}
  {...props}
  asChild={asChild ?? asListItem}
/>
