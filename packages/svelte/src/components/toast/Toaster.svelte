<script lang="ts">
  import { Toaster as ArkToaster } from '@ark-ui/svelte/toast'
  import type { ComponentProps } from 'svelte'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends ComponentProps<typeof ArkToaster> {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  // Toaster is rendered outside of Toast.Root, so it sits outside
  // the styles context and resolves its own slots.
  const slots = styles()
</script>

<ArkToaster
  data-component="Toast.Toaster"
  bind:ref
  class={cx(slots.toaster(), className)}
  {...props}
/>
