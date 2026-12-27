<script lang="ts">
  import { Select } from '@ark-ui/svelte/select'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSelectVariants } from './context'

  interface Props extends Select.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSelectVariants()
</script>

<Select.Content
  data-component="Select.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</Select.Content>
