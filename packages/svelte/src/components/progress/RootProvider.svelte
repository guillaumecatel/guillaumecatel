<script lang="ts">
  import { Progress } from '@ark-ui/svelte/progress'

  import { progress } from '@guillaumecatel/recipes/components/progress'
  import { cx, type VariantProps } from '@guillaumecatel/recipes/lib/variants'

  import { setProgressVariants } from './context'

  interface Props
    extends Progress.RootProviderProps,
      VariantProps<typeof progress> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    size,
    tone,
    ...props
  }: Props = $props()

  const slots = $derived(progress({ size, tone }))

  setProgressVariants({
    get slots() {
      return slots
    },
  })
</script>

<Progress.RootProvider
  data-component="Progress.RootProvider"
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Progress.RootProvider>
