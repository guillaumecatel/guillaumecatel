<script lang="ts">
  import { Avatar } from '@ark-ui/svelte/avatar'
  import { cx } from 'tailwind-variants/utils'

  import { useAvatarVariants } from './context'

  interface Props extends Avatar.FallbackProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useAvatarVariants()
</script>

<Avatar.Fallback
  data-component="Avatar.Fallback"
  bind:ref
  class={cx(tw.slots.fallback(), className)}
  {...props}
>
  {@render children?.()}
</Avatar.Fallback>
