<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'
  import { cx } from 'tailwind-variants/utils'

  import { useFieldVariants } from './context'

  interface Props extends Field.RequiredIndicatorProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useFieldVariants()
</script>

<Field.RequiredIndicator
  data-component="Field.RequiredIndicator"
  bind:ref
  class={cx(tw.slots.requiredIndicator(), className)}
  {...props}
/>
