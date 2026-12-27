<script lang="ts">
  import type { Snippet } from 'svelte'

  import * as Locale from '@guillaumecatel/svelte/utilities/locale'

  import { getLocale } from '#/messages/runtime'

  /**
   * The page's language and text direction, for the components of an island:
   * each Astro island renders on its own, so each one starts with it. Without
   * it, they lay themselves out from left to right in Arabic.
   */
  interface Props {
    children: Snippet
  }

  const { children }: Props = $props()
</script>

<Locale.Provider locale={getLocale()}> {@render children()} </Locale.Provider>
