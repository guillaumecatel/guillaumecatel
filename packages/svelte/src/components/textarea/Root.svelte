<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends HTMLTextareaAttributes, VariantProps<typeof styles> {
    ref?: HTMLTextAreaElement | null
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    size,
    class: className,
    ...props
  }: Props = $props()
</script>

<textarea
  data-component="Textarea.Root"
  bind:this={ref}
  bind:value
  class={cx(styles({ size }), className)}
  {...props}
></textarea>
