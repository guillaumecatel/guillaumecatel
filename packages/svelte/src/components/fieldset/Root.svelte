<script lang="ts">
  import { Fieldset } from '@ark-ui/svelte/fieldset'
  import { cx } from 'tailwind-variants/utils'

  import { setFieldsetVariants } from './context'
  import { styles } from './styles'

  interface Props extends Fieldset.RootProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setFieldsetVariants({ slots })
</script>

<Fieldset.Root
  data-component="Fieldset.Root"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Fieldset.Root>
