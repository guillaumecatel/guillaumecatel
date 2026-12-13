<script lang="ts">
  import { Portal, type PortalProps } from '@ark-ui/svelte/portal'

  interface Props extends PortalProps {}

  let { children, ...props }: Props = $props()
</script>

<Portal {...props}>{@render children()}</Portal>
