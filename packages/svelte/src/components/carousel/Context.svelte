<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'

  interface Props extends Carousel.ContextProps {}

  let props: Props = $props()
</script>

<Carousel.Context {...props} />
