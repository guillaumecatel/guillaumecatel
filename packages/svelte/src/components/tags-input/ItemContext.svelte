<script lang="ts">
  import { TagsInput } from '@ark-ui/svelte/tags-input'

  interface Props extends TagsInput.ItemContextProps {}

  let props: Props = $props()
</script>

<TagsInput.ItemContext {...props} />
