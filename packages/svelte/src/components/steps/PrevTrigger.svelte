<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useStepsVariants } from './context'

  interface Props extends Steps.PrevTriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useStepsVariants()
</script>

<Steps.PrevTrigger
  data-component="Steps.PrevTrigger"
  bind:ref
  class={cx(tw.slots.prevTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Steps.PrevTrigger>
