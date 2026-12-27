<script lang="ts">
  import XIcon from '@lucide/svelte/icons/x'

  import * as Toast from '@guillaumecatel/svelte/components/toast'

  import AppLocale from '#/components/AppLocale.svelte'
  import { toaster } from '#/lib/toaster'
  import { m } from '#/messages/messages'

  import Hint from './Hint.svelte'

  /** The toasts of the app (`#/lib/toaster`), with their action. */

  /**
   * Keeps `--app-footer-height` to the height of the layout's footer, which
   * the toasts stand above. This component outlives the pages
   * (`transition:persist`), the footer does not: it follows each new one.
   */
  $effect(() => {
    const root = document.documentElement
    const observer = new ResizeObserver(([entry]) => {
      const height = entry?.borderBoxSize[0]?.blockSize ?? 0
      root.style.setProperty('--app-footer-height', `${height}px`)
    })
    const observe = () => {
      observer.disconnect()
      const footer = document.querySelector('[data-component="Shell.Footer"]')
      if (footer) observer.observe(footer)
    }
    observe()
    document.addEventListener('astro:after-swap', observe)
    return () => {
      observer.disconnect()
      document.removeEventListener('astro:after-swap', observe)
      root.style.removeProperty('--app-footer-height')
    }
  })
</script>

<AppLocale>
  <Toast.Toaster {toaster}>
    {#snippet children(toast)}
      <Toast.Root>
        <Toast.Title>{toast().title}</Toast.Title>
        {#if toast().description}
          <Toast.Description>{toast().description}</Toast.Description>
        {/if}
        {#if toast().action}
          <Toast.ActionTrigger>{toast().action?.label}</Toast.ActionTrigger>
        {/if}
        <Hint label={m['examples.music-streaming-app.library.close_toast']()}>
          {#snippet children(props)}
            <Toast.CloseTrigger
              {...props({
                'aria-label':
                  m['examples.music-streaming-app.library.close_toast'](),
              })}
            >
              <XIcon />
            </Toast.CloseTrigger>
          {/snippet}
        </Hint>
      </Toast.Root>
    {/snippet}
  </Toast.Toaster>
</AppLocale>
