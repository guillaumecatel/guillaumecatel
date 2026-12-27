<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'
  import type { ComponentProps } from 'svelte'

  import { tour } from '@guillaumecatel/recipes/components/tour'

  import { setTourVariants } from './context'

  interface Props extends ComponentProps<typeof Tour.Root> {}

  let { children, ...props }: Props = $props()

  const slots = tour()

  setTourVariants({ slots })
</script>

<Tour.Root {...props}> {@render children?.()} </Tour.Root>
