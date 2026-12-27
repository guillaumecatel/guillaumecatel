<script lang="ts">
  import type { Snippet } from 'svelte'

  import { modifiers, schemes } from '@guillaumecatel/design-tokens/modifiers'
  import * as Locale from '@guillaumecatel/svelte/utilities/locale'

  import { getTextDirection } from '../src/translations/runtime.js'

  interface Props {
    /** Selected context of every modifier, from the toolbar globals. */
    contexts: Record<string, string>
    /** `single` renders the story once; `schemes` once per mode and contrast,
     *  side by side. */
    layout: 'single' | 'schemes'
    /** Locale of the toolbar, already applied to Paraglide and <html>. */
    locale: string
    children: Snippet
  }

  let { contexts, layout, locale, children }: Props = $props()

  // Applied on <html>, so portalled content (dialogs, popovers, toasts) is
  // themed too.
  $effect(() => {
    const root = document.documentElement
    for (const { name, attribute } of modifiers) {
      const context = contexts[name]
      if (context) root.setAttribute(attribute, context)
      else root.removeAttribute(attribute)
    }
  })
</script>

<!-- Messages are read when the story renders: a new locale renders it again.
     The provider gives the components their locale and text direction; the
     wrapper sets `lang` and `dir` on the story itself, because the docs pages
     keep their own (English, left to right) around it. -->
{#key locale}
  <Locale.Provider {locale}>
    <div
      class="contents"
      lang={locale}
      dir={getTextDirection(locale)}
    >
      {@render story()}
    </div>
  </Locale.Provider>
{/key}

{#snippet story()}
  {#if layout === 'schemes'}
    <div class="grid gap-lg md:grid-cols-3">
      {#each schemes as { name, mode, contrast } (name)}
        <section
          data-mode={mode}
          data-contrast={contrast}
          aria-label={`${mode}, ${contrast} contrast`}
          class="flex flex-col gap-md rounded-surface border border-border bg-bg-canvas p-lg text-fg"
        >
          <p class="text-caption text-fg-muted">{mode}, {contrast} contrast</p>
          {@render children()}
        </section>
      {/each}
    </div>
  {:else}
    {@render children()}
  {/if}
{/snippet}
