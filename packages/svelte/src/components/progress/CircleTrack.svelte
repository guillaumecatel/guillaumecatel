<script lang="ts">
  import { Progress } from '@ark-ui/svelte/progress'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useProgressVariants } from './context'

  interface Props extends Progress.CircleTrackProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useProgressVariants()
</script>

<Progress.CircleTrack
  data-component="Progress.CircleTrack"
  bind:ref
  class={cx(tw.slots.circleTrack(), className)}
  {...props}
>
  {@render children?.()}
</Progress.CircleTrack>
