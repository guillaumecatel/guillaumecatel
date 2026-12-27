<script lang="ts">
  import { Avatar } from '@ark-ui/svelte/avatar'

  import { avatar } from '@guillaumecatel/recipes/components/avatar'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setAvatarVariants } from './context'

  interface Props extends Avatar.RootProps, VariantProps<typeof avatar> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    ...props
  }: Props = $props()

  const slots = $derived(avatar({ size }))

  setAvatarVariants({
    get slots() {
      return slots
    },
  })
</script>

<Avatar.Root
  data-component="Avatar.Root"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Avatar.Root>
