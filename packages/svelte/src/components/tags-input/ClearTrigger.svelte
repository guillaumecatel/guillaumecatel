<script lang="ts">
  import { TagsInput } from '@ark-ui/svelte/tags-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTagsInputVariants } from './context'

  interface Props extends TagsInput.ClearTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTagsInputVariants()
</script>

<TagsInput.ClearTrigger
  data-component="TagsInput.ClearTrigger"
  bind:ref
  class={cx(tw.slots.clearTrigger(), className)}
  {...props}
>
  {@render children?.()}
</TagsInput.ClearTrigger>
