<script lang="ts">
  import { RadioGroup } from '@ark-ui/svelte/radio-group'

  interface Props extends RadioGroup.ContextProps {}

  let props: Props = $props()
</script>

<RadioGroup.Context {...props} />
