<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'

  import { steps } from '@guillaumecatel/recipes/components/steps'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setStepsVariants } from './context'

  interface Props extends Steps.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = steps()

  setStepsVariants({ slots })
</script>

<Steps.RootProvider
  data-component="Steps.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Steps.RootProvider>
