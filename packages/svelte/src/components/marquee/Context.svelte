<script lang="ts">
  import { Marquee } from '@ark-ui/svelte/marquee'

  interface Props extends Marquee.ContextProps {}

  let props: Props = $props()
</script>

<Marquee.Context {...props} />
