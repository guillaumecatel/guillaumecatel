<script lang="ts">
  import { TagsInput } from '@ark-ui/svelte/tags-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTagsInputVariants } from './context'

  interface Props extends TagsInput.ControlProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTagsInputVariants()
</script>

<TagsInput.Control
  data-component="TagsInput.Control"
  bind:ref
  class={cx(tw.slots.control(), className)}
  {...props}
>
  {@render children?.()}
</TagsInput.Control>
