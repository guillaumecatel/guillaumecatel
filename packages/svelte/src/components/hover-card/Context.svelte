<script lang="ts">
  import { HoverCard } from '@ark-ui/svelte/hover-card'

  interface Props extends HoverCard.ContextProps {}

  let props: Props = $props()
</script>

<HoverCard.Context {...props} />
