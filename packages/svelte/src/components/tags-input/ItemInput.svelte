<script lang="ts">
  import { TagsInput } from '@ark-ui/svelte/tags-input'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useTagsInputVariants } from './context'

  interface Props extends Omit<TagsInput.ItemInputProps, 'children'> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useTagsInputVariants()
</script>

<TagsInput.ItemInput
  data-component="TagsInput.ItemInput"
  bind:ref
  class={cx(tw.slots.itemInput(), className)}
  {...props}
/>
