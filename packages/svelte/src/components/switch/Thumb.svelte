<script lang="ts">
  import { Switch } from '@ark-ui/svelte/switch'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useSwitchVariants } from './context'

  interface Props extends Switch.ThumbProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useSwitchVariants()
</script>

<Switch.Thumb
  data-component="Switch.Thumb"
  bind:ref
  class={cx(tw.slots.thumb(), className)}
  {...props}
>
  {@render children?.()}
</Switch.Thumb>
