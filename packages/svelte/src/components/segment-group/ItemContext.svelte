<script lang="ts">
  import { SegmentGroup } from '@ark-ui/svelte/segment-group'

  interface Props extends SegmentGroup.ItemContextProps {}

  let props: Props = $props()
</script>

<SegmentGroup.ItemContext {...props} />
