<script lang="ts">
  import { Progress } from '@ark-ui/svelte/progress'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useProgressVariants } from './context'

  interface Props extends Progress.ValueTextProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useProgressVariants()
</script>

<Progress.ValueText
  data-component="Progress.ValueText"
  bind:ref
  class={cx(tw.slots.valueText(), className)}
  {...props}
/>
