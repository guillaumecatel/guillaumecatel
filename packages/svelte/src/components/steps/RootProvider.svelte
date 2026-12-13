<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'
  import { cx } from 'tailwind-variants/utils'

  import { setStepsVariants } from './context'
  import { styles } from './styles'

  interface Props extends Steps.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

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
