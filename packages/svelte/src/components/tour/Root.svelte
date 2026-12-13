<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'
  import type { ComponentProps } from 'svelte'

  import { setTourVariants } from './context'
  import { styles } from './styles'

  interface Props extends ComponentProps<typeof Tour.Root> {}

  let { children, ...props }: Props = $props()

  const slots = styles()

  setTourVariants({ slots })
</script>

<Tour.Root {...props}> {@render children?.()} </Tour.Root>
