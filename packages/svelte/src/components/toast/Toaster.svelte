<script lang="ts">
  import { Toaster as ArkToaster } from '@ark-ui/svelte/toast'
  import type { ComponentProps } from 'svelte'

  import { toast } from '@guillaumecatel/recipes/components/toast'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends ComponentProps<typeof ArkToaster> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  // Toaster is rendered outside of Toast.Root, so it sits outside
  // the styles context and resolves its own slots.
  const slots = toast()
</script>

<ArkToaster
  data-component="Toast.Toaster"
  bind:ref
  class={cx(slots.toaster(), className)}
  {...props}
/>
