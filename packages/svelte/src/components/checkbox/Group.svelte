<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends Checkbox.GroupProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  // The group wraps the checkbox roots, so it sits outside their styles
  // context and resolves its own slots.
  const slots = styles()
</script>

<Checkbox.Group
  data-component="Checkbox.Group"
  bind:ref
  bind:value
  class={cx(slots.group(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.Group>
