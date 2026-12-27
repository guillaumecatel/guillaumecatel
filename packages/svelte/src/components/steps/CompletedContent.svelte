<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useStepsVariants } from './context'

  interface Props extends Steps.CompletedContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useStepsVariants()
</script>

<Steps.CompletedContent
  data-component="Steps.CompletedContent"
  bind:ref
  class={cx(tw.slots.completedContent(), className)}
  {...props}
>
  {@render children?.()}
</Steps.CompletedContent>
