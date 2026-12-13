<script lang="ts">
  import { RadioGroup } from '@ark-ui/svelte/radio-group'

  interface Props extends RadioGroup.ItemContextProps {}

  let props: Props = $props()
</script>

<RadioGroup.ItemContext {...props} />
