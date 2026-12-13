<script lang="ts">
  import { RatingGroup } from '@ark-ui/svelte/rating-group'

  interface Props extends RatingGroup.ContextProps {}

  let props: Props = $props()
</script>

<RatingGroup.Context {...props} />
