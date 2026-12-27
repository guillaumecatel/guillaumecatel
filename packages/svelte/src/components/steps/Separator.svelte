<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useStepsVariants } from './context'

  interface Props extends Steps.SeparatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useStepsVariants()
</script>

<Steps.Separator
  data-component="Steps.Separator"
  bind:ref
  class={cx(tw.slots.separator(), className)}
  {...props}
>
  {@render children?.()}
</Steps.Separator>
