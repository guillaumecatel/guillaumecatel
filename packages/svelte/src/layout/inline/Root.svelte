<script lang="ts">
  import type { ComponentProps } from 'svelte'

  import Stack from '../stack/Root.svelte'

  /** A stack laid out in a row, wrapping to new lines, items centered. */
  type Props = ComponentProps<typeof Stack>

  let {
    ref = $bindable(null),
    direction = 'row',
    gap = 'sm',
    align = 'center',
    wrap = true,
    children,
    ...props
  }: Props = $props()
</script>

<Stack
  data-component="Inline.Root"
  bind:ref
  {direction}
  {gap}
  {align}
  {wrap}
  {...props}
>
  {@render children?.()}
</Stack>
