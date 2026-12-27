<script lang="ts">
  import { Avatar } from '@ark-ui/svelte/avatar'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useAvatarVariants } from './context'

  interface Props extends Avatar.ImageProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useAvatarVariants()
</script>

<Avatar.Image
  data-component="Avatar.Image"
  bind:ref
  class={cx(tw.slots.image(), className)}
  {...props}
>
  {@render children?.()}
</Avatar.Image>
