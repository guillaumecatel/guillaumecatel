<script lang="ts">
  import { Pagination } from '@ark-ui/svelte/pagination'

  interface Props extends Pagination.ContextProps {}

  let props: Props = $props()
</script>

<Pagination.Context {...props} />
