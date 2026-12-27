<script lang="ts">
  import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left'
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right'
  import MinusIcon from '@lucide/svelte/icons/minus'
  import PlusIcon from '@lucide/svelte/icons/plus'
  import XIcon from '@lucide/svelte/icons/x'

  import * as Badge from '@guillaumecatel/svelte/components/badge'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Card from '@guillaumecatel/svelte/components/card'
  import * as Dialog from '@guillaumecatel/svelte/components/dialog'
  import * as Field from '@guillaumecatel/svelte/components/field'
  import * as Input from '@guillaumecatel/svelte/components/input'
  import * as NumberInput from '@guillaumecatel/svelte/components/number-input'
  import * as Pagination from '@guillaumecatel/svelte/components/pagination'
  import * as Progress from '@guillaumecatel/svelte/components/progress'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../../../translations/messages.js'
  import {
    formatCurrency,
    formatShortDate,
    type Order,
    STATUS_TONE,
    STATUSES,
    WAREHOUSES,
  } from './data'
  import FilterSelect from './FilterSelect.svelte'

  interface Props {
    orders: Order[]
    onCreate: (order: Omit<Order, 'id' | 'date' | 'status'>) => void
  }

  let { orders, onCreate }: Props = $props()

  const PAGE_SIZE = 8

  // ---------------------------------------------------------------- filters

  let query = $state('')
  let status = $state<string[]>([])
  let warehouse = $state<string[]>([])
  let page = $state(1)

  const filtered = $derived(
    orders.filter(
      (order) =>
        (!status[0] || order.status === status[0]) &&
        (!warehouse[0] || order.warehouse === warehouse[0]) &&
        `${order.id} ${order.customer}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    ),
  )
  const visible = $derived(
    filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
  )

  // Back to the first page when the filters change.
  $effect(() => {
    void [query, status, warehouse]
    page = 1
  })

  // ---------------------------------------------------------------- figures

  const revenue = $derived(
    orders
      .filter((order) => order.status !== 'cancelled')
      .reduce((sum, order) => sum + order.total, 0),
  )
  const pending = $derived(
    orders.filter((order) => order.status === 'pending').length,
  )
  const delivered = $derived(
    orders.filter((order) => order.status === 'delivered').length,
  )

  const statusLabel = (value: string) =>
    STATUSES.find((s) => s.value === value)?.label() ?? value
  const warehouseLabel = (value: string) =>
    WAREHOUSES.find((w) => w.value === value)?.label() ?? value

  // ---------------------------------------------------------------- new order

  let dialogOpen = $state(false)
  let customer = $state('')
  let newWarehouse = $state<string[]>(['lyon'])
  let amount = $state('250')

  function submit(event: SubmitEvent) {
    event.preventDefault()
    if (!customer.trim()) return
    onCreate({
      customer: customer.trim(),
      warehouse: newWarehouse[0] ?? 'lyon',
      total: Number(amount) || 0,
    })
    customer = ''
    dialogOpen = false
  }
</script>

<div class="flex flex-col gap-xl p-md md:p-xl">
  <!-- Page header -->
  <div class="flex flex-wrap items-end justify-between gap-md">
    <div class="flex flex-col gap-3xs">
      <p class="text-label-sm text-fg-muted">{m.erp_sales()}</p>
      <h1 class="text-heading-lg text-fg-heading">{m.erp_nav_orders()}</h1>
    </div>

    <Button.Root onclick={() => (dialogOpen = true)}>
      <PlusIcon />
      {m.erp_new_order()}
    </Button.Root>
    <Dialog.Root bind:open={dialogOpen}>
      <Portal.Root>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Title>{m.erp_new_order_title()}</Dialog.Title>
            <Dialog.Description>
              {m.erp_new_order_description()}
            </Dialog.Description>
            <form
              class="flex flex-col gap-md"
              onsubmit={submit}
            >
              <Field.Root required>
                <Field.Label>
                  {m.erp_customer()}
                  <Field.RequiredIndicator />
                </Field.Label>
                <Field.Input
                  bind:value={customer}
                  autocomplete="organization"
                />
              </Field.Root>
              <div class="grid gap-md sm:grid-cols-2">
                <FilterSelect
                  label={m.erp_warehouse()}
                  items={WAREHOUSES}
                  bind:value={newWarehouse}
                  placeholder={m.erp_choose_warehouse()}
                  size="md"
                />
                <NumberInput.Root
                  bind:value={amount}
                  min={0}
                  step={10}
                >
                  <NumberInput.Label>{m.erp_amount()}</NumberInput.Label>
                  <NumberInput.Control>
                    <NumberInput.DecrementTrigger
                      aria-label={m.erp_decrease_amount()}
                      ><MinusIcon /></NumberInput.DecrementTrigger
                    >
                    <NumberInput.Input />
                    <NumberInput.IncrementTrigger
                      aria-label={m.erp_increase_amount()}
                      ><PlusIcon /></NumberInput.IncrementTrigger
                    >
                  </NumberInput.Control>
                </NumberInput.Root>
              </div>
              <div class="flex justify-end gap-sm">
                <Button.Root
                  variant="ghost"
                  tone="neutral"
                  onclick={() => (dialogOpen = false)}
                  >{m.common_cancel()}</Button.Root
                >
                <Button.Root type="submit">{m.erp_create_order()}</Button.Root>
              </div>
            </form>
            <Dialog.CloseTrigger aria-label={m.common_close()}
              ><XIcon /></Dialog.CloseTrigger
            >
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal.Root>
    </Dialog.Root>
  </div>

  <!-- Key figures -->
  <ul
    aria-label={m.erp_key_figures()}
    class="grid gap-md sm:grid-cols-2 xl:grid-cols-4"
  >
    <li>
      <Card.Root class="h-full">
        <Card.Description>{m.erp_revenue()}</Card.Description>
        <p class="text-heading-lg text-fg tabular-nums">
          {formatCurrency(revenue)}
        </p>
        <Badge.Root
          tone="success"
          size="sm"
          >{m.erp_revenue_trend()}</Badge.Root
        >
      </Card.Root>
    </li>
    <li>
      <Card.Root class="h-full">
        <Card.Description>{m.erp_orders()}</Card.Description>
        <p class="text-heading-lg text-fg tabular-nums">{orders.length}</p>
        <Badge.Root
          tone="info"
          size="sm"
          >{m.erp_pending_count({ count: pending })}</Badge.Root
        >
      </Card.Root>
    </li>
    <li>
      <Card.Root class="h-full">
        <Card.Description>{m.erp_average_basket()}</Card.Description>
        <p class="text-heading-lg text-fg tabular-nums">
          {formatCurrency(revenue / Math.max(1, orders.length))}
        </p>
        <Badge.Root
          tone="danger"
          size="sm"
          >{m.erp_basket_trend()}</Badge.Root
        >
      </Card.Root>
    </li>
    <li>
      <Card.Root class="h-full">
        <Progress.Root
          value={Math.round((delivered / Math.max(1, orders.length)) * 100)}
          tone="success"
        >
          <Progress.Label>{m.erp_status_delivered()}</Progress.Label>
          <Progress.ValueText />
          <Progress.Track>
            <Progress.Range />
          </Progress.Track>
        </Progress.Root>
        <p class="text-caption text-fg-muted">
          {m.erp_delivered_of({ delivered, total: orders.length })}
        </p>
      </Card.Root>
    </li>
  </ul>

  <!-- Orders -->
  <section
    aria-labelledby="orders-title"
    class="flex flex-col gap-md"
  >
    <div class="flex flex-wrap items-end gap-md">
      <h2
        id="orders-title"
        class="me-auto text-heading-sm text-fg-heading"
      >
        {m.erp_orders()}
      </h2>
      <div class="flex w-full flex-col gap-2xs sm:w-auto">
        <label
          for="orders-search"
          class="text-label-md text-fg"
          >{m.common_search()}</label
        >
        <Input.Root
          id="orders-search"
          type="search"
          size="sm"
          placeholder={m.erp_search_placeholder()}
          bind:value={query}
        />
      </div>
      <FilterSelect
        label={m.erp_status()}
        items={STATUSES}
        bind:value={status}
        placeholder={m.erp_all_statuses()}
        class="w-full sm:w-layout-xs"
      />
      <FilterSelect
        label={m.erp_warehouse()}
        items={WAREHOUSES}
        bind:value={warehouse}
        placeholder={m.erp_all_warehouses()}
        class="w-full sm:w-layout-xs"
      />
    </div>

    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <section
      class="overflow-x-auto rounded-surface border border-border bg-surface outline-none focus-visible:focus-ring"
      aria-label={m.erp_table_caption({ count: filtered.length })}
      tabindex={0}
    >
      <table class="w-full border-collapse text-body-sm">
        <caption class="sr-only">
          {m.erp_table_caption({ count: filtered.length })}
        </caption>
        <thead class="bg-bg-subtle text-label-sm text-fg-muted">
          <tr class="border-b border-border">
            <th
              scope="col"
              class="px-md py-sm text-start font-medium"
            >
              {m.erp_order()}
            </th>
            <th
              scope="col"
              class="px-md py-sm text-start font-medium"
            >
              {m.erp_customer()}
            </th>
            <th
              scope="col"
              class="hidden px-md py-sm text-start font-medium md:table-cell"
            >
              {m.common_date()}
            </th>
            <th
              scope="col"
              class="hidden px-md py-sm text-start font-medium lg:table-cell"
            >
              {m.erp_warehouse()}
            </th>
            <th
              scope="col"
              class="px-md py-sm text-start font-medium"
            >
              {m.erp_status()}
            </th>
            <th
              scope="col"
              class="px-md py-sm text-end font-medium"
            >
              {m.erp_total()}
            </th>
          </tr>
        </thead>
        <tbody>
          {#each visible as order (order.id)}
            <tr
              class="border-b border-border last:border-b-0 hover:bg-neutral-subtle"
            >
              <th
                scope="row"
                class="px-md py-sm text-start font-medium whitespace-nowrap text-fg"
              >
                {order.id}
              </th>
              <td class="px-md py-sm text-fg">{order.customer}</td>
              <td
                class="hidden px-md py-sm whitespace-nowrap text-fg-muted md:table-cell"
              >
                {formatShortDate(new Date(order.date))}
              </td>
              <td class="hidden px-md py-sm text-fg-muted lg:table-cell">
                {warehouseLabel(order.warehouse)}
              </td>
              <td class="px-md py-sm">
                <Badge.Root
                  size="sm"
                  tone={STATUS_TONE[order.status]}
                >
                  {statusLabel(order.status)}
                </Badge.Root>
              </td>
              <td
                class="px-md py-sm text-end whitespace-nowrap text-fg tabular-nums"
              >
                {formatCurrency(order.total)}
              </td>
            </tr>
          {:else}
            <tr>
              <td
                colspan="6"
                class="px-md py-xl text-center text-fg-muted"
              >
                {m.erp_no_results()}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </section>

    {#if filtered.length > PAGE_SIZE}
      <Pagination.Root
        count={filtered.length}
        pageSize={PAGE_SIZE}
        bind:page
        size="sm"
        class="justify-end"
        aria-label={m.erp_orders_pages()}
      >
        <Pagination.PrevTrigger aria-label={m.common_previous_page()}
          ><ChevronLeftIcon /></Pagination.PrevTrigger
        >
        <Pagination.Context>
          {#snippet render(pagination)}
            {#each pagination().pages as item, index (index)}
              {#if item.type === 'page'}
                <Pagination.Item {...item}>{item.value}</Pagination.Item>
              {:else}
                <Pagination.Ellipsis {index}>…</Pagination.Ellipsis>
              {/if}
            {/each}
          {/snippet}
        </Pagination.Context>
        <Pagination.NextTrigger aria-label={m.common_next_page()}
          ><ChevronRightIcon /></Pagination.NextTrigger
        >
      </Pagination.Root>
    {/if}
  </section>
</div>
