<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'

  interface Props extends Field.ItemProps {}

  let props: Props = $props()
</script>

<Field.Item {...props} />
