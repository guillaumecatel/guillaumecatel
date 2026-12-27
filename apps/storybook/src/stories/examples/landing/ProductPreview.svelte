<script lang="ts">
  import type { LucideIcon } from '@lucide/svelte'
  import CheckIcon from '@lucide/svelte/icons/check'
  import FileTextIcon from '@lucide/svelte/icons/file-text'
  import FlagIcon from '@lucide/svelte/icons/flag'
  import HouseIcon from '@lucide/svelte/icons/house'
  import RefreshCwIcon from '@lucide/svelte/icons/refresh-cw'
  import UsersIcon from '@lucide/svelte/icons/users'

  import * as Badge from '@guillaumecatel/svelte/components/badge'
  import * as Icon from '@guillaumecatel/svelte/components/icon'

  import { m } from '../../../translations/messages.js'

  // Illustration only: one image for assistive technologies.
  const NAVIGATION: { icon: LucideIcon; label: string; active?: boolean }[] = [
    { icon: HouseIcon, label: m.preview_overview(), active: true },
    { icon: RefreshCwIcon, label: m.preview_reconciliation() },
    { icon: CheckIcon, label: m.collapsible_tag_approvals() },
    { icon: FileTextIcon, label: m.collapsible_tag_reports() },
    { icon: UsersIcon, label: m.preview_vendors() },
  ]
  const KPIS = [
    { label: m.preview_cash(), value: '€2.48M', trend: '+4.2%' },
    { label: m.preview_burn(), value: '€182k', trend: '−6.1%' },
    {
      label: m.preview_runway(),
      value: m.preview_months(),
      trend: m.preview_months_trend(),
    },
  ]
  const TRANSACTIONS = [
    { vendor: m.preview_cloud_hosting(), amount: '€4,210', matched: true },
    { vendor: m.preview_office_lease(), amount: '€12,800', matched: true },
    { vendor: m.preview_design_agency(), amount: '€6,450', matched: false },
  ]

  // Revenue over twelve months, drawn in a 300×100 box.
  const POINTS = [62, 58, 64, 55, 60, 48, 52, 40, 44, 32, 26, 18]
  const step = 300 / (POINTS.length - 1)
  const line = POINTS.map(
    (y, index) => `${index ? 'L' : 'M'}${(index * step).toFixed(1)} ${y}`,
  ).join(' ')
  const area = `${line} L300 100 L0 100 Z`
</script>

<div
  role="img"
  aria-label={m.preview_label()}
  class="relative"
>
  <div
    class="overflow-hidden rounded-surface border border-border bg-surface shadow-xl"
  >
    <!-- Window bar -->
    <div
      class="flex items-center gap-2xs border-b border-border bg-surface-sunken px-md py-xs"
    >
      {#each [0, 1, 2] as dot (dot)}
        <span class="size-icon-xs rounded-full bg-neutral-subtle-hover"></span>
      {/each}
      <span
        class="mx-auto rounded-full bg-surface px-md py-3xs text-caption text-fg-muted"
        >app.orbitale.example</span
      >
    </div>

    <div class="flex">
      <!-- Sidebar -->
      <div
        class="hidden w-1/4 shrink-0 flex-col gap-3xs border-e border-border p-sm md:flex"
      >
        {#each NAVIGATION as item (item.label)}
          <span
            class="flex items-center gap-xs rounded-control px-xs py-2xs text-body-sm {item.active
              ? 'bg-neutral-subtle text-fg'
              : 'text-fg-muted'}"
          >
            <Icon.Root size="sm"><item.icon /></Icon.Root>
            {item.label}
          </span>
        {/each}
      </div>

      <!-- Content -->
      <div class="flex min-w-0 flex-1 flex-col gap-md p-md md:p-lg">
        <div class="flex items-center justify-between gap-sm">
          <span class="text-heading-xs text-fg">{m.preview_overview()}</span>
          <span
            class="rounded-full border border-border px-sm py-3xs text-caption text-fg-muted"
            >{m.preview_last_12_months()}</span
          >
        </div>

        <div class="grid grid-cols-3 gap-sm">
          {#each KPIS as kpi (kpi.label)}
            <div
              class="flex flex-col gap-3xs rounded-element border border-border p-sm"
            >
              <span class="truncate text-caption text-fg-muted"
                >{kpi.label}</span
              >
              <span class="text-heading-sm text-fg">{kpi.value}</span>
              <span class="text-caption text-success-fg">{kpi.trend}</span>
            </div>
          {/each}
        </div>

        <div class="rounded-element border border-border p-sm">
          <svg
            viewBox="0 0 300 100"
            preserveAspectRatio="none"
            class="h-5xl w-full text-accent-fg"
          >
            <path
              d={area}
              class="fill-accent-subtle"
            />
            <path
              d={line}
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              vector-effect="non-scaling-stroke"
            />
          </svg>
        </div>

        <ul class="flex flex-col divide-y divide-border">
          {#each TRANSACTIONS as transaction (transaction.vendor)}
            <li class="flex items-center gap-sm py-xs text-body-sm">
              <span class="me-auto truncate text-fg">{transaction.vendor}</span>
              <span class="text-fg-muted">{transaction.amount}</span>
              <Badge.Root
                size="sm"
                tone={transaction.matched ? 'success' : 'warning'}
                >{transaction.matched
                  ? m.preview_matched()
                  : m.preview_review()}</Badge.Root
              >
            </li>
          {/each}
        </ul>
      </div>
    </div>
  </div>

  <!-- Floating notifications, for depth on wide screens -->
  <div
    class="absolute -start-xl bottom-2xl hidden items-center gap-sm rounded-surface border border-border bg-surface-raised p-sm shadow-lg lg:flex"
  >
    <span
      class="inline-flex size-avatar-sm items-center justify-center rounded-full bg-success-subtle text-success-fg"
      ><Icon.Root size="sm"><CheckIcon /></Icon.Root></span
    >
    <span class="flex flex-col">
      <span class="text-action-sm text-fg">{m.preview_matched_count()}</span>
      <span class="text-caption text-fg-muted">{m.preview_just_now()}</span>
    </span>
  </div>

  <div
    class="absolute -end-2xl top-1/2 hidden w-layout-xs flex-col gap-xs rounded-surface border border-border bg-surface-raised p-sm shadow-lg lg:flex"
  >
    <span class="flex items-center gap-xs text-action-sm text-fg">
      <span class="text-warning-fg"
        ><Icon.Root size="sm"><FlagIcon /></Icon.Root></span
      >
      {m.preview_approval_needed()}
    </span>
    <span class="text-body-sm text-fg-muted">{m.preview_design_invoice()}</span>
    <span class="flex gap-xs">
      <span
        class="rounded-control bg-action-solid px-sm py-3xs text-action-sm text-action-on-solid"
        >{m.preview_approve()}</span
      >
      <span
        class="rounded-control border border-border px-sm py-3xs text-action-sm text-fg"
        >{m.preview_review()}</span
      >
    </span>
  </div>
</div>
