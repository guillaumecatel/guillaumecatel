<script lang="ts">
  import { TagsInput } from '@ark-ui/svelte/tags-input'

  interface Props extends TagsInput.ContextProps {}

  let props: Props = $props()
</script>

<TagsInput.Context {...props} />
