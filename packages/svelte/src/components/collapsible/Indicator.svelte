<script lang="ts">
  import { Collapsible } from '@ark-ui/svelte/collapsible'
  import type { Snippet } from 'svelte'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useCollapsibleVariants } from './context'

  interface Props extends Collapsible.IndicatorProps {}

  type GetProps =
    NonNullable<Props['asChild']> extends Snippet<[infer P]> ? P : never

  let {
    ref = $bindable(null),
    asChild,
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCollapsibleVariants()

  // The indicator lives inside the trigger <button>, which only accepts
  // phrasing content: render a <span> instead of Ark UI's default <div>.
  // Unlike the accordion indicator, Ark UI does not hide this one from
  // assistive technologies: it is decorative, the trigger exposes the state.
</script>

{#snippet asSpan(getProps: GetProps)}
  <span {...getProps()}>{@render children?.()}</span>
{/snippet}

<Collapsible.Indicator
  data-component="Collapsible.Indicator"
  bind:ref
  class={cx(tw.slots.indicator(), className)}
  aria-hidden="true"
  {...props}
  asChild={asChild ?? asSpan}
/>
