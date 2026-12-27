<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useStepsVariants } from './context'

  interface Props extends Steps.ProgressProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useStepsVariants()
</script>

<Steps.Progress
  data-component="Steps.Progress"
  bind:ref
  class={cx(tw.slots.progress(), className)}
  {...props}
>
  {@render children?.()}
</Steps.Progress>
