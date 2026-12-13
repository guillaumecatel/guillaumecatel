<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'
  import type { ComponentProps } from 'svelte'

  interface Props extends ComponentProps<typeof Tour.Actions> {}

  let props: Props = $props()
</script>

<Tour.Actions {...props} />
