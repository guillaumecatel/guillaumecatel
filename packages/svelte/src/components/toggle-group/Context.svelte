<script lang="ts">
  import { ToggleGroup } from '@ark-ui/svelte/toggle-group'

  interface Props extends ToggleGroup.ContextProps {}

  let props: Props = $props()
</script>

<ToggleGroup.Context {...props} />
