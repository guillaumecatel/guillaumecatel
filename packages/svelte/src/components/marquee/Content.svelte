<script lang="ts">
  import { Marquee } from '@ark-ui/svelte/marquee'
  import { cx } from 'tailwind-variants/utils'

  import { useMarqueeVariants } from './context'

  interface Props extends Marquee.ContentProps {}

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useMarqueeVariants()
</script>

<Marquee.Content
  data-component="Marquee.Content"
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
/>
