<script lang="ts">
  import { SegmentGroup } from '@ark-ui/svelte/segment-group'

  interface Props extends SegmentGroup.ContextProps {}

  let props: Props = $props()
</script>

<SegmentGroup.Context {...props} />
