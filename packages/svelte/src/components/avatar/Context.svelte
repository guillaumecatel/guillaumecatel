<script lang="ts">
  import { Avatar } from '@ark-ui/svelte/avatar'

  interface Props extends Avatar.ContextProps {}

  let props: Props = $props()
</script>

<Avatar.Context {...props} />
