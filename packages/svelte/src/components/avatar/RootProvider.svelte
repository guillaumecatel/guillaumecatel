<script lang="ts">
  import { Avatar } from '@ark-ui/svelte/avatar'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { setAvatarVariants } from './context'
  import { styles } from './styles'

  interface Props
    extends Avatar.RootProviderProps,
      VariantProps<typeof styles> {}

  let {
    ref = $bindable(null),
    value,
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(styles({ size }))

  setAvatarVariants({
    get slots() {
      return slots
    },
  })
</script>

<Avatar.RootProvider
  data-component="Avatar.RootProvider"
  bind:ref
  {value}
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Avatar.RootProvider>
