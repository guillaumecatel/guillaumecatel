<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'

  interface Props extends Field.ContextProps {}

  let props: Props = $props()
</script>

<Field.Context {...props} />
