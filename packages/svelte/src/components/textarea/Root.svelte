<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements'

  import { textarea } from '@guillaumecatel/recipes/components/textarea'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  interface Props
    extends HTMLTextareaAttributes,
      VariantProps<typeof textarea> {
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
  class={cx(textarea({ size }), className)}
  {...props}
></textarea>
