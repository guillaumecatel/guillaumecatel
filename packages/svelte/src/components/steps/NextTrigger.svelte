<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useStepsVariants } from './context'

  interface Props extends Steps.NextTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useStepsVariants()
</script>

<Steps.NextTrigger
  data-component="Steps.NextTrigger"
  bind:ref
  class={cx(tw.slots.nextTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Steps.NextTrigger>
