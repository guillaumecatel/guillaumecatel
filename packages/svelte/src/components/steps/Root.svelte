<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'

  import { steps } from '@guillaumecatel/recipes/components/steps'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setStepsVariants } from './context'

  interface Props extends Steps.RootProps {}

  let {
    ref = $bindable(null),
    step = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = steps()

  setStepsVariants({ slots })
</script>

<Steps.Root
  data-component="Steps.Root"
  bind:ref
  bind:step
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Steps.Root>
