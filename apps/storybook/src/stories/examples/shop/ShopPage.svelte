<script lang="ts">
  import MinusIcon from '@lucide/svelte/icons/minus'
  import PlusIcon from '@lucide/svelte/icons/plus'
  import SearchIcon from '@lucide/svelte/icons/search'
  import XIcon from '@lucide/svelte/icons/x'

  import { button, focusRing } from '@guillaumecatel/recipes/shared'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Drawer from '@guillaumecatel/svelte/components/drawer'
  import * as NumberInput from '@guillaumecatel/svelte/components/number-input'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../../../translations/messages.js'
  import Artwork from '../shared/Artwork.svelte'
  import { price } from '../shared/format'
  import ModeToggle from '../shared/ModeToggle.svelte'
  import NewsletterForm from '../shared/NewsletterForm.svelte'
  import {
    CATEGORIES,
    type Category,
    NAVIGATION,
    PRODUCTS,
    PROMISES,
    type Product,
    SHOP,
  } from './data'

  let category = $state<Category | 'all'>('all')
  let bag = $state<{ product: Product; quantity: number }[]>([])
  let bagOpen = $state(false)

  const visible = $derived(
    category === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === category),
  )
  const count = $derived(bag.reduce((sum, line) => sum + line.quantity, 0))
  const subtotal = $derived(
    bag.reduce((sum, line) => sum + line.quantity * line.product.price, 0),
  )

  const filters = [
    ...CATEGORIES.map((item) => ({
      id: item.id,
      label: item.label,
      count: PRODUCTS.filter((product) => product.category === item.id).length,
    })),
    { id: 'all' as const, label: m.shop_view_all, count: PRODUCTS.length },
  ]

  function add(product: Product) {
    const line = bag.find((item) => item.product.id === product.id)
    if (line) line.quantity += 1
    else bag.push({ product, quantity: 1 })
  }

  function setQuantity(id: string, quantity: number) {
    if (Number.isNaN(quantity)) return
    bag =
      quantity <= 0
        ? bag.filter((line) => line.product.id !== id)
        : bag.map((line) =>
            line.product.id === id ? { ...line, quantity } : line,
          )
  }

  const gutter = 'px-lg md:px-xl'
  const link = `rounded-element-sm text-label-sm transition-control hover:text-fg-muted ${focusRing}`
</script>

<div class="flex min-h-dvh flex-col bg-bg-canvas text-fg">
  <p
    class="border-b border-border py-xs text-center text-overline text-fg-muted"
  >
    {m.shop_announcement({ amount: price(SHOP.freeShipping) })}
  </p>

  <header
    class="{gutter} sticky top-0 z-(--ds-z-sticky) grid grid-cols-[1fr_auto_1fr] items-center gap-md border-b border-border bg-bg-canvas py-sm"
  >
    <nav aria-label={m.shop_nav()}>
      <ul class="hidden gap-lg md:flex">
        {#each NAVIGATION as item (item.id)}
          <li>
            <a
              href="#{item.id}"
              class={link}
              >{item.label()}</a
            >
          </li>
        {/each}
      </ul>
    </nav>
    <a
      href="/"
      class="text-heading-md tracking-tightest uppercase {focusRing}"
      >{SHOP.name}</a
    >
    <div class="flex items-center justify-end gap-sm">
      <Button.Root
        variant="ghost"
        tone="neutral"
        size="sm"
        iconOnly
        aria-label={m.common_search()}
        ><SearchIcon /></Button.Root
      >
      <ModeToggle />
      <a
        href="#sign-in"
        class="hidden md:inline {link}"
        >{m.shop_sign_in()}</a
      >
      <Button.Root
        variant="outline"
        tone="neutral"
        size="sm"
        onclick={() => (bagOpen = true)}
      >
        {m.shop_bag({ count })}
      </Button.Root>
    </div>
  </header>

  <main
    id="shop"
    class="flex-1"
  >
    <section aria-labelledby="hero-title">
      <Artwork
        seed={7}
        kind="waves"
        ratio={3}
        class="aspect-3/1 w-full"
      />
      <div
        class="{gutter} grid gap-md border-b border-border py-xl md:grid-cols-2"
      >
        <h1
          id="hero-title"
          class="text-heading-2xl text-balance md:text-display"
        >
          {m.shop_hero_title()}
        </h1>
        <p class="max-w-layout-md self-end text-body-md text-fg-muted">
          {m.shop_hero_text()}
        </p>
      </div>
    </section>

    <section
      aria-labelledby="products-title"
      class="{gutter} grid gap-xl py-xl lg:grid-cols-[var(--ds-layout-width-xs)_1fr]"
    >
      <div class="flex flex-col gap-md lg:sticky lg:top-5xl lg:self-start">
        <h2
          id="products-title"
          class="text-overline text-fg-muted"
        >
          {m.shop_products()}
        </h2>
        <ul
          class="flex flex-wrap gap-x-lg gap-y-xs lg:flex-col"
          aria-label={m.shop_categories()}
        >
          {#each filters as filter (filter.id)}
            <li>
              <button
                type="button"
                aria-pressed={category === filter.id}
                class="text-action-md transition-control hover:text-fg {category ===
                filter.id
                  ? ''
                  : 'text-fg-muted'} {focusRing}"
                onclick={() => (category = filter.id)}
              >
                {filter.label()}
                <span class="tabular-nums">({filter.count})</span>
              </button>
            </li>
          {/each}
        </ul>
      </div>

      <ul
        class="grid grid-cols-1 gap-x-md gap-y-2xl sm:grid-cols-2 xl:grid-cols-3"
        aria-label={m.shop_results({ count: visible.length })}
      >
        {#each visible as product (product.id)}
          <li class="flex flex-col gap-sm">
            <Artwork
              seed={product.seed}
              kind={product.kind}
              ratio={1}
              class="aspect-square w-full"
            />
            <div class="flex items-start justify-between gap-sm">
              <div class="flex flex-col">
                <h3 class="text-label-md">{product.name()}</h3>
                <p class="text-body-sm text-fg-muted">{product.detail()}</p>
              </div>
              <p class="text-label-md tabular-nums">{price(product.price)}</p>
            </div>
            <Button.Root
              variant="outline"
              tone="neutral"
              size="sm"
              aria-label={m.shop_add_named({ name: product.name() })}
              onclick={() => add(product)}
            >
              {m.shop_add()}
            </Button.Root>
          </li>
        {/each}
      </ul>
    </section>

    <section
      aria-label={m.shop_promises()}
      class="{gutter} grid gap-lg border-t border-border py-2xl md:grid-cols-3"
    >
      {#each PROMISES as promise, index (promise.title)}
        <div class="flex flex-col gap-xs">
          <p class="text-overline text-fg-muted">
            ({String(index + 1).padStart(2, '0')})
          </p>
          <h2 class="text-heading-xs">{promise.title()}</h2>
          <p class="text-body-sm text-fg-muted">
            {promise.text()}
          </p>
        </div>
      {/each}
    </section>
  </main>

  <footer class="border-t border-border">
    <div class="{gutter} grid gap-2xl py-2xl md:grid-cols-3">
      <div class="flex flex-col gap-sm md:col-span-2">
        <h2
          id="newsletter-title"
          class="text-heading-md"
        >
          {m.shop_newsletter()}
        </h2>
        <NewsletterForm
          labelledby="newsletter-title"
          class="max-w-layout-lg"
        />
      </div>
      <div class="flex flex-col gap-xs text-body-sm">
        <h2 class="text-overline text-fg-muted">
          {m.shop_store()}
        </h2>
        <p>{m.shop_store_address()}</p>
        <p class="text-fg-muted">{m.shop_store_hours()}</p>
      </div>
    </div>
    <p class="{gutter} border-t border-border py-sm text-caption text-fg-muted">
      {m.shop_copyright()}
    </p>
  </footer>
</div>

<Drawer.Root
  bind:open={bagOpen}
  swipeDirection="end"
>
  <Portal.Root>
    <Drawer.Backdrop />
    <Drawer.Positioner>
      <Drawer.Content>
        <Drawer.Title>{m.shop_bag({ count })}</Drawer.Title>
        {#if bag.length === 0}
          <Drawer.Description>{m.shop_bag_empty()}</Drawer.Description>
        {:else}
          <ul class="flex flex-col">
            {#each bag as line (line.product.id)}
              <li
                class="grid grid-cols-[auto_1fr] gap-md border-b border-border py-md"
              >
                <Artwork
                  seed={line.product.seed}
                  kind={line.product.kind}
                  class="size-avatar-xl"
                />
                <div class="flex flex-col gap-sm">
                  <div class="flex items-start justify-between gap-sm">
                    <p class="text-label-md">{line.product.name()}</p>
                    <p class="text-label-md tabular-nums">
                      {price(line.product.price * line.quantity)}
                    </p>
                  </div>
                  <div class="flex items-center justify-between gap-sm">
                    <NumberInput.Root
                      size="sm"
                      min={0}
                      max={20}
                      value={String(line.quantity)}
                      onValueChange={(details) =>
                        setQuantity(line.product.id, details.valueAsNumber)}
                    >
                      <NumberInput.Label class="sr-only"
                        >{m.shop_quantity({
                          name: line.product.name(),
                        })}</NumberInput.Label
                      >
                      <NumberInput.Control>
                        <NumberInput.DecrementTrigger
                          ><MinusIcon /></NumberInput.DecrementTrigger
                        >
                        <NumberInput.Input />
                        <NumberInput.IncrementTrigger
                          ><PlusIcon /></NumberInput.IncrementTrigger
                        >
                      </NumberInput.Control>
                    </NumberInput.Root>
                    <Button.Root
                      variant="ghost"
                      tone="neutral"
                      size="sm"
                      onclick={() => setQuantity(line.product.id, 0)}
                      >{m.shop_remove()}</Button.Root
                    >
                  </div>
                </div>
              </li>
            {/each}
          </ul>
          <dl class="flex flex-col gap-xs text-body-sm">
            <div class="flex justify-between">
              <dt>{m.shop_subtotal()}</dt>
              <dd class="tabular-nums">{price(subtotal)}</dd>
            </div>
            <div class="flex justify-between text-fg-muted">
              <dt>{m.shop_shipping()}</dt>
              <dd>
                {subtotal >= SHOP.freeShipping
                  ? m.shop_shipping_free()
                  : m.shop_shipping_calculated()}
              </dd>
            </div>
          </dl>
          <a
            href="#checkout"
            class="mt-auto {button({ size: 'lg' })}"
            >{m.shop_checkout()}</a
          >
        {/if}
        <Drawer.CloseTrigger aria-label={m.common_close()}
          ><XIcon /></Drawer.CloseTrigger
        >
      </Drawer.Content>
    </Drawer.Positioner>
  </Portal.Root>
</Drawer.Root>
