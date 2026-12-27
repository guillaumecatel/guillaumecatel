<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useStepsVariants } from './context'

  interface Props extends Steps.ListProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useStepsVariants()
</script>

<Steps.List
  data-component="Steps.List"
  bind:ref
  class={cx(tw.slots.list(), className)}
  {...props}
>
  {@render children?.()}
</Steps.List>
