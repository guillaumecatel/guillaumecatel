<script lang="ts">
  import type { Snippet } from 'svelte'

  import { type Icons, setIcons, useIcons } from './context'

  interface Props extends Icons {
    children: Snippet
  }

  const { children, back, expand, check, increment, decrement }: Props =
    $props()

  // A provider inside another one changes only the icons it is given.
  const parent = useIcons()

  setIcons({
    get back() {
      return back ?? parent.back
    },
    get expand() {
      return expand ?? parent.expand
    },
    get check() {
      return check ?? parent.check
    },
    get increment() {
      return increment ?? parent.increment
    },
    get decrement() {
      return decrement ?? parent.decrement
    },
  })
</script>

{@render children()}
