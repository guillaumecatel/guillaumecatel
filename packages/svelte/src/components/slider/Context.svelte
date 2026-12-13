<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'

  interface Props extends Slider.ContextProps {}

  let props: Props = $props()
</script>

<Slider.Context {...props} />
