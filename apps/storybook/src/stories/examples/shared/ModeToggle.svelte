<script lang="ts">
  import MoonIcon from '@lucide/svelte/icons/moon'
  import SunIcon from '@lucide/svelte/icons/sun'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Swap from '@guillaumecatel/svelte/components/swap'

  import { m } from '../../../translations/messages.js'

  /**
   * Switches the page between the light and dark modes. The mode is set on
   * `<html>` like the Storybook toolbar does, so portalled content follows.
   * The button reflects the mode actually applied (the toolbar can change
   * it too), and the mode it replaced is restored on unmount.
   */
  let mode = $state<string>()
  // Mode replaced by the first switch, restored by switching back.
  let replaced: string | undefined
  let switched = false
  const dark = $derived(mode === 'dark')

  function apply(next: string) {
    document.documentElement.dataset.mode = next
    mode = next
  }

  function toggle() {
    if (!switched) {
      replaced = mode
      switched = true
    }
    apply(
      dark ? (replaced && replaced !== 'dark' ? replaced : 'light') : 'dark',
    )
  }

  $effect(() => {
    const root = document.documentElement
    mode = root.dataset.mode
    const observer = new MutationObserver(() => {
      mode = root.dataset.mode
    })
    observer.observe(root, {
      attributes: true,
      attributeFilter: ['data-mode'],
    })
    return () => {
      observer.disconnect()
      if (!switched) return
      if (replaced === undefined) delete root.dataset.mode
      else root.dataset.mode = replaced
    }
  })
</script>

<Button.Root
  variant="ghost"
  tone="neutral"
  iconOnly
  aria-label={m.mode_toggle_label()}
  aria-pressed={dark}
  onclick={toggle}
>
  <Swap.Root
    effect="rotate"
    swap={dark}
  >
    <Swap.Indicator type="on"><MoonIcon /></Swap.Indicator>
    <Swap.Indicator type="off"><SunIcon /></Swap.Indicator>
  </Swap.Root>
</Button.Root>
