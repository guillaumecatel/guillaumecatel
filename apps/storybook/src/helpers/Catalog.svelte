<script lang="ts">
  import * as Badge from '@guillaumecatel/svelte/components/badge'
  import * as Input from '@guillaumecatel/svelte/components/input'

  import { canPreview, type Entry, previewUrl } from './catalog'

  /** Cards of story files, with live previews and a filter. */
  interface Props {
    title: string
    entries: Entry[]
    /** Modules of the library in this catalog. */
    modules: number
    /** Toolbar globals of the story, forwarded to the previews. */
    globals: Record<string, unknown>
    placeholder?: string
  }

  let { title, entries, modules, globals, placeholder = '' }: Props = $props()

  let query = $state('')
  const filtered = $derived(
    entries.filter((entry) =>
      `${entry.name} ${entry.description}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    ),
  )
  const previews = canPreview()
</script>

<div class="flex flex-col gap-2xl p-xl">
  <header class="flex flex-col gap-md">
    <div class="flex flex-wrap items-baseline justify-between gap-sm">
      <h1 class="text-heading-xl text-fg">{title}</h1>
      <p class="text-body-sm text-fg-muted">
        {entries.length} story files · {modules} modules
      </p>
    </div>
    <div class="flex max-w-layout-sm flex-col gap-2xs">
      <label
        for="catalog-search"
        class="text-label-md text-fg"
        >Filter</label
      >
      <Input.Root
        id="catalog-search"
        type="search"
        {placeholder}
        bind:value={query}
      />
    </div>
  </header>

  <div class="grid gap-md sm:grid-cols-2 xl:grid-cols-3">
    {#each filtered as entry (entry.docsId)}
      <article
        aria-labelledby={`catalog-${entry.docsId}`}
        class="flex flex-col overflow-hidden rounded-surface border border-border bg-surface"
      >
        {#if previews}
          <iframe
            title={`${entry.name} preview`}
            src={previewUrl(entry.storyId, globals)}
            loading="lazy"
            tabindex="-1"
            class="h-[50vh] flex items-center justify-center w-full border-b border-border bg-bg-canvas"
          ></iframe>
        {/if}
        <div class="flex flex-1 flex-col gap-xs p-md">
          <div class="flex items-center justify-between gap-sm">
            <h2
              id={`catalog-${entry.docsId}`}
              class="text-heading-xs text-fg"
            >
              <a
                href={`./?path=/docs/${entry.docsId}`}
                target="_top"
                class="rounded-element-sm underline-offset-2 outline-none hover:underline focus-visible:focus-ring"
              >
                {entry.name}
              </a>
            </h2>
            <Badge.Root size="sm">
              {entry.stories}
              {entry.stories > 1 ? 'stories' : 'story'}
            </Badge.Root>
          </div>
          {#if entry.description}
            <p class="text-body-sm text-fg-muted">{entry.description}</p>
          {/if}
          {#if entry.modules.length}
            <p class="mt-auto flex flex-wrap gap-xs">
              {#each entry.modules as name (name)}
                <code class="text-code-sm text-fg-subtle">{name}</code>
              {/each}
            </p>
          {/if}
        </div>
      </article>
    {/each}
  </div>

  {#if filtered.length === 0}
    <p class="text-body-md text-fg-muted">Nothing matches “{query}”.</p>
  {/if}
</div>
