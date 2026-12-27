<script lang="ts">
  import { Fieldset } from '@ark-ui/svelte/fieldset'

  import { fieldset } from '@guillaumecatel/recipes/components/fieldset'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { setFieldsetVariants } from './context'

  interface Props extends Fieldset.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = fieldset()

  setFieldsetVariants({ slots })
</script>

<Fieldset.RootProvider
  data-component="Fieldset.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Fieldset.RootProvider>
