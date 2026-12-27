<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right'
  import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left'
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right'
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis'

  import { focusRing } from '@guillaumecatel/recipes/shared'
  import * as Pagination from '@guillaumecatel/svelte/components/pagination'

  import { m } from '../../../translations/messages.js'
  import Artwork from '../shared/Artwork.svelte'
  import { at, date, pad } from '../shared/format'
  import ModeToggle from '../shared/ModeToggle.svelte'
  import NewsletterForm from '../shared/NewsletterForm.svelte'
  import {
    BLOG,
    CATEGORIES,
    type Category,
    categoryLabel,
    FEATURED,
    MOST_READ,
    POSTS,
    type Post,
  } from './data'

  const PAGE_SIZE = 4

  let category = $state<Category | 'all'>('all')
  let page = $state(1)

  const filters = [
    { id: 'all' as const, label: m.blog_category_all, count: POSTS.length },
    ...CATEGORIES.map((item) => ({
      ...item,
      count: POSTS.filter((post) => post.category === item.id).length,
    })),
  ]
  const mostRead = MOST_READ.map((id) =>
    at(
      POSTS.filter((post) => post.id === id),
      0,
    ),
  )

  const filtered = $derived(
    category === 'all'
      ? POSTS
      : POSTS.filter((post) => post.category === category),
  )
  const visible = $derived(
    filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
  )

  const filter = (id: Category | 'all') => {
    category = id
    page = 1
  }

  const published = (post: Post) =>
    date(post.date, { day: 'numeric', month: 'long', year: 'numeric' })

  const gutter = 'px-lg md:px-xl'
  const overline = 'text-overline text-fg-muted'
  const link = `rounded-element-sm text-label-sm transition-control hover:text-fg-muted ${focusRing}`
</script>

<div class="flex min-h-dvh flex-col bg-bg-canvas text-fg">
  <header
    class="{gutter} flex items-center justify-between gap-md border-b border-border py-md"
  >
    <a
      href="/"
      class="text-label-lg {focusRing}"
      >{BLOG.name}</a
    >
    <div class="flex items-center gap-lg">
      <nav aria-label={m.blog_nav()}>
        <ul class="hidden gap-lg sm:flex">
          <li>
            <a
              href="#articles"
              class={link}
              >{m.blog_articles()}</a
            >
          </li>
          <li>
            <a
              href="#about"
              class={link}
              >{m.blog_about()}</a
            >
          </li>
          <li>
            <a
              href="#newsletter"
              class={link}
              >{m.blog_subscribe()}</a
            >
          </li>
        </ul>
      </nav>
      <ModeToggle />
    </div>
  </header>

  <main class="flex-1">
    <!-- Masthead -->
    <div
      class="{gutter} flex flex-col gap-md border-b border-border py-xl md:flex-row md:items-end md:justify-between"
    >
      <h1 class="text-display sm:text-display-lg md:text-display-xl">
        {BLOG.name}
      </h1>
      <p class="max-w-layout-xs text-body-md text-fg-muted md:text-end">
        {m.blog_tagline()}
      </p>
    </div>

    <!-- Featured -->
    <article
      aria-labelledby="featured-title"
      class="{gutter} grid gap-xl border-b border-border py-xl lg:grid-cols-[3fr_2fr]"
    >
      <Artwork
        seed={FEATURED.seed}
        kind={FEATURED.kind}
        ratio={16 / 9}
        class="aspect-video w-full"
      />
      <div class="flex flex-col gap-md">
        <p class={overline}>
          {m.blog_featured()} — {categoryLabel(FEATURED.category)}
        </p>
        <h2
          id="featured-title"
          class="text-heading-2xl text-balance md:text-display"
        >
          <a
            href="#{FEATURED.id}"
            class="underline-offset-8 hover:underline {focusRing}"
            >{FEATURED.title}</a
          >
        </h2>
        <p class="text-body-lg text-fg-muted">{FEATURED.excerpt}</p>
        <p class="mt-auto {overline}">
          {m.blog_byline({ author: FEATURED.author })} · {published(FEATURED)}
          · {m.blog_minutes({ minutes: FEATURED.minutes })}
        </p>
      </div>
    </article>

    <div
      class="{gutter} grid gap-2xl py-xl lg:grid-cols-[1fr_var(--ds-layout-width-xs)]"
    >
      <!-- Articles -->
      <section
        id="articles"
        aria-labelledby="articles-title"
        class="flex min-w-0 flex-col gap-lg"
      >
        <div class="flex flex-wrap items-baseline justify-between gap-md">
          <h2
            id="articles-title"
            class="text-label-md"
          >
            {m.blog_latest()}
          </h2>
          <ul
            class="flex flex-wrap gap-md"
            aria-label={m.blog_categories()}
          >
            {#each filters as item (item.id)}
              <li>
                <button
                  type="button"
                  aria-pressed={category === item.id}
                  class="rounded-element-sm text-action-sm transition-control hover:text-fg {category ===
                  item.id
                    ? 'text-fg'
                    : 'text-fg-muted'} {focusRing}"
                  onclick={() => filter(item.id)}
                >
                  {item.label()}
                  <span class="tabular-nums">({item.count})</span>
                </button>
              </li>
            {/each}
          </ul>
        </div>

        <ol
          class="flex flex-col border-t border-border"
          aria-label={m.blog_results({ count: filtered.length })}
        >
          {#each visible as post (post.id)}
            <li class="border-b border-border">
              <article
                aria-labelledby="post-{post.id}"
                class="group relative grid gap-md py-lg sm:grid-cols-[1fr_2fr] md:grid-cols-[1fr_3fr]"
              >
                <Artwork
                  seed={post.seed}
                  kind={post.kind}
                  ratio={4 / 3}
                  class="aspect-4/3 w-full"
                />
                <div class="flex flex-col gap-xs">
                  <p class={overline}>
                    {categoryLabel(post.category)} · {published(post)}
                  </p>
                  <h3
                    id="post-{post.id}"
                    class="text-heading-lg text-balance"
                  >
                    <a
                      href="#{post.id}"
                      class="underline-offset-4 group-hover:underline after:absolute after:inset-0 {focusRing}"
                      >{post.title}</a
                    >
                  </h3>
                  <p class="text-body-md text-fg-muted">{post.excerpt}</p>
                  <p class="mt-auto text-body-sm text-fg-muted">
                    {post.author} · {m.blog_minutes({ minutes: post.minutes })}
                  </p>
                </div>
              </article>
            </li>
          {/each}
        </ol>

        {#if filtered.length > PAGE_SIZE}
          <Pagination.Root
            count={filtered.length}
            pageSize={PAGE_SIZE}
            bind:page
            class="justify-center"
            translations={{
              rootLabel: m.blog_pagination(),
              prevTriggerLabel: m.blog_previous_page(),
              nextTriggerLabel: m.blog_next_page(),
              itemLabel: (details) =>
                m.blog_page({ page: details.page, total: details.totalPages }),
            }}
          >
            <Pagination.PrevTrigger><ChevronLeftIcon /></Pagination.PrevTrigger>
            <Pagination.Context>
              {#snippet render(pagination)}
                {#each pagination().pages as item, index (index)}
                  {#if item.type === 'page'}
                    <Pagination.Item {...item}>{item.value}</Pagination.Item>
                  {:else}
                    <Pagination.Ellipsis {index}
                      ><EllipsisIcon /></Pagination.Ellipsis
                    >
                  {/if}
                {/each}
              {/snippet}
            </Pagination.Context>
            <Pagination.NextTrigger
              ><ChevronRightIcon /></Pagination.NextTrigger
            >
          </Pagination.Root>
        {/if}
      </section>

      <!-- Sidebar -->
      <aside
        aria-labelledby="most-read-title"
        class="flex flex-col gap-xl"
      >
        <div class="flex flex-col gap-md">
          <h2
            id="most-read-title"
            class="text-label-md"
          >
            {m.blog_most_read()}
          </h2>
          <ol class="flex flex-col border-t border-border">
            {#each mostRead as post, index (post.id)}
              <li class="border-b border-border">
                <a
                  href="#{post.id}"
                  class="group flex gap-md py-sm {focusRing}"
                >
                  <span class="text-caption text-fg-subtle tabular-nums"
                    >{pad(index + 1, 2)}</span
                  >
                  <span
                    class="text-body-md underline-offset-4 group-hover:underline"
                    >{post.title}</span
                  >
                </a>
              </li>
            {/each}
          </ol>
        </div>
        <div
          id="about"
          class="flex flex-col gap-sm"
        >
          <h2 class="text-label-md">{m.blog_about()}</h2>
          <p class="text-body-sm text-fg-muted">{m.blog_about_text()}</p>
          <a
            href="#contributors"
            class="inline-flex items-center gap-3xs self-start text-label-sm underline-offset-4 hover:underline {focusRing}"
          >
            {m.blog_contributors()}
            <ArrowUpRightIcon class="size-icon-sm" />
          </a>
        </div>
      </aside>
    </div>
  </main>

  <footer
    id="newsletter"
    class="border-t border-border"
  >
    <div class="{gutter} grid gap-xl py-2xl md:grid-cols-2">
      <h2
        id="blog-newsletter"
        class="text-heading-xl text-balance md:text-heading-2xl"
      >
        {m.blog_newsletter()}
      </h2>
      <NewsletterForm labelledby="blog-newsletter" />
    </div>
    <p class="{gutter} border-t border-border py-sm text-caption text-fg-muted">
      {m.blog_copyright()}
    </p>
  </footer>
</div>
