<script lang="ts">
  import { Accordion } from '@ark-ui/svelte/accordion'
  import type { Snippet } from 'svelte'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useAccordionVariants } from './context'

  interface Props extends Accordion.ItemIndicatorProps {}

  type GetProps =
    NonNullable<Props['asChild']> extends Snippet<[infer P]> ? P : never

  let {
    ref = $bindable(null),
    asChild,
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useAccordionVariants()

  // The indicator lives inside the trigger <button>, which only accepts
  // phrasing content: render a <span> instead of Ark UI's default <div>.
</script>

{#snippet asSpan(getProps: GetProps)}
  <span {...getProps()}>{@render children?.()}</span>
{/snippet}

<Accordion.ItemIndicator
  data-component="Accordion.ItemIndicator"
  bind:ref
  class={cx(tw.slots.itemIndicator(), className)}
  {...props}
  asChild={asChild ?? asSpan}
/>
