<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends Checkbox.GroupProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  // The group wraps the checkbox roots, so it sits outside their styles
  // context and resolves its own slots.
  const slots = styles()
</script>

<Checkbox.GroupProvider
  data-component="Checkbox.GroupProvider"
  bind:ref
  class={cx(slots.group(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.GroupProvider>
