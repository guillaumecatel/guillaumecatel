<script lang="ts">
  import { RatingGroup } from '@ark-ui/svelte/rating-group'

  interface Props extends RatingGroup.ItemContextProps {}

  let props: Props = $props()
</script>

<RatingGroup.ItemContext {...props} />
