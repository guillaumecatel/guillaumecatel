<script lang="ts">
  import { Fieldset } from '@ark-ui/svelte/fieldset'

  interface Props extends Fieldset.ContextProps {}

  let props: Props = $props()
</script>

<Fieldset.Context {...props} />
