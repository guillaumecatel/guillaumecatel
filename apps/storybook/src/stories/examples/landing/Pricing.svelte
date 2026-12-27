<script lang="ts">
  import CheckIcon from '@lucide/svelte/icons/check'

  import * as Badge from '@guillaumecatel/svelte/components/badge'
  import * as Card from '@guillaumecatel/svelte/components/card'
  import * as Icon from '@guillaumecatel/svelte/components/icon'
  import * as SegmentGroup from '@guillaumecatel/svelte/components/segment-group'
  import { button } from '@guillaumecatel/svelte/recipes'

  import { m } from '../../../translations/messages.js'
  import { getLocale } from '../../../translations/runtime.js'
  import { type Billing, PLANS } from './data'

  let billing = $state<Billing>('yearly')

  const format = new Intl.NumberFormat(getLocale(), {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  })
</script>

<div class="flex flex-col items-center gap-xl">
  <SegmentGroup.Root
    orientation="horizontal"
    value={billing}
    onValueChange={(details) => (billing = details.value as Billing)}
  >
    <SegmentGroup.Label class="sr-only">Billing period</SegmentGroup.Label>
    <SegmentGroup.Indicator />
    <SegmentGroup.Item value="monthly">
      <SegmentGroup.ItemText>{m.pricing_monthly()}</SegmentGroup.ItemText>
      <SegmentGroup.ItemControl />
      <SegmentGroup.ItemHiddenInput />
    </SegmentGroup.Item>
    <SegmentGroup.Item value="yearly">
      <SegmentGroup.ItemText>{m.pricing_yearly()}</SegmentGroup.ItemText>
      <SegmentGroup.ItemControl />
      <SegmentGroup.ItemHiddenInput />
    </SegmentGroup.Item>
  </SegmentGroup.Root>

  <ul class="grid w-full items-stretch gap-md lg:grid-cols-3">
    {#each PLANS as plan (plan.id)}
      <li class="flex">
        <Card.Root
          variant={plan.featured ? 'elevated' : 'outline'}
          size="lg"
          class="w-full {plan.featured
            ? 'outline-(length:--ds-border-width-md) outline-action-solid'
            : ''}"
        >
          <Card.Header>
            <div class="flex items-center gap-xs">
              <Card.Title>{plan.name()}</Card.Title>
              {#if plan.featured}
                <Badge.Root
                  tone="accent"
                  size="sm"
                  >{m.pricing_popular()}</Badge.Root
                >
              {/if}
            </div>
            <Card.Description>{plan.description()}</Card.Description>
          </Card.Header>

          <Card.Body class="flex-1">
            <p class="flex items-baseline gap-2xs">
              {#if plan.price}
                <span class="text-heading-xl text-fg"
                  >{format.format(plan.price[billing])}</span
                >
                <span class="text-body-sm text-fg-muted">
                  {billing === 'yearly'
                    ? m.pricing_per_month_yearly()
                    : m.pricing_per_month()}
                </span>
              {:else}
                <span class="text-heading-xl text-fg"
                  >{m.pricing_custom()}</span
                >
                <span class="text-body-sm text-fg-muted"
                  >{m.pricing_quote()}</span
                >
              {/if}
            </p>
            <ul class="flex flex-col gap-xs">
              {#each plan.features as feature (feature)}
                <li class="flex items-start gap-xs text-body-sm text-fg">
                  <span class="text-action-fg"
                    ><Icon.Root size="sm"><CheckIcon /></Icon.Root></span
                  >
                  {feature()}
                </li>
              {/each}
            </ul>
          </Card.Body>

          <a
            href={plan.price ? '#get-started' : '#contact-sales'}
            class={button({
              variant: plan.featured ? 'solid' : 'outline',
              tone: plan.featured ? 'action' : 'neutral',
            })}
            aria-label={m.pricing_cta_label({
              cta: plan.cta(),
              plan: plan.name(),
            })}
            >{plan.cta()}</a
          >
        </Card.Root>
      </li>
    {/each}
  </ul>
</div>
