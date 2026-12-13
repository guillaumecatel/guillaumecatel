<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props
    extends HTMLAttributes<HTMLSpanElement>,
      VariantProps<typeof styles> {
    ref?: HTMLSpanElement | null
    /** Announced to assistive technologies. */
    label?: string
  }

  let {
    ref = $bindable(null),
    size,
    tone,
    label = 'Loading',
    class: className,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size, tone }))
</script>

<span
  data-component="Spinner.Root"
  bind:this={ref}
  role="status"
  class={cx(slots.root(), className)}
  {...props}
>
  <span
    class={slots.circle()}
    aria-hidden="true"
  ></span>
  <span class={slots.label()}>{label}</span>
</span>
