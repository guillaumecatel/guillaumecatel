<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'
  import { cx } from 'tailwind-variants/utils'

  import { setStepsVariants } from './context'
  import { styles } from './styles'

  interface Props extends Steps.RootProps {}

  let {
    ref = $bindable(null),
    step = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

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
