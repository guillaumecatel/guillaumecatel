<script
  lang="ts"
  module
>
  import ArrowUpIcon from '@lucide/svelte/icons/arrow-up'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'

  import * as Card from '@guillaumecatel/svelte/components/card'
  import * as Stat from '@guillaumecatel/svelte/components/stat'
  import * as Grid from '@guillaumecatel/svelte/layout/grid'
  import * as Inline from '@guillaumecatel/svelte/layout/inline'

  import { m } from '../../translations/messages.js'
  import { getLocale } from '../../translations/runtime.js'

  const number = (value: number) =>
    new Intl.NumberFormat(getLocale()).format(value)
  const percent = (
    value: number,
    signDisplay: 'auto' | 'exceptZero' = 'exceptZero',
  ) =>
    new Intl.NumberFormat(getLocale(), {
      style: 'percent',
      signDisplay,
    }).format(value)

  const { Story } = defineMeta({
    title: 'Components/Stat',
    component: Stat.Root,
    parameters: {
      docs: {
        description: {
          component:
            'One figure, what it measures and how it changed. It draws no surface: put it in a `Card` or on the page. The `tone` of the change says whether it is good news, which its direction does not. The app writes the numbers, in its language; to count up to one, attach `count` of `@guillaumecatel/motion` to it (`Motion/Count`). The parts need no context, so they also work in an Astro page.',
        },
      },
    },
    tags: ['autodocs'],
  })
</script>

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByText(m.stat_visits())).toBeVisible()
    await expect(canvas.getByText(m.stat_per_day())).toBeVisible()
  }}
>
  {#snippet template()}
    <Stat.Root>
      <Stat.Label>{m.stat_visits()}</Stat.Label>
      <Stat.Value
        >{number(1280)} <Stat.Unit>{m.stat_per_day()}</Stat.Unit></Stat.Value
      >
      <Stat.Change tone="success">
        <ArrowUpIcon aria-hidden="true" />
        {m.stat_change({ value: percent(0.12) })}
      </Stat.Change>
    </Stat.Root>
  {/snippet}
</Story>

<Story
  name="In cards"
  play={async ({ canvas }) => {
    await expect(canvas.getAllByRole('heading', { level: 3 })).toHaveLength(3)
  }}
>
  {#snippet template()}
    <Grid.Root minItemWidth="7xl">
      <Card.Root>
        <Card.Body>
          <Stat.Root>
            <Stat.Label as="h3">{m.stat_visits()}</Stat.Label>
            <Stat.Value>{number(1280)}</Stat.Value>
            <Stat.Change tone="success">
              <ArrowUpIcon aria-hidden="true" />
              {m.stat_change({ value: percent(0.12) })}
            </Stat.Change>
          </Stat.Root>
        </Card.Body>
      </Card.Root>
      <Card.Root>
        <Card.Body>
          <Stat.Root>
            <Stat.Label as="h3">{m.stat_errors()}</Stat.Label>
            <Stat.Value>{number(34)}</Stat.Value>
            <Stat.Change tone="danger">
              <ArrowUpIcon aria-hidden="true" />
              {m.stat_change({ value: percent(0.08) })}
            </Stat.Change>
          </Stat.Root>
        </Card.Body>
      </Card.Root>
      <Card.Root>
        <Card.Body>
          <Stat.Root>
            <Stat.Label as="h3">{m.stat_storage()}</Stat.Label>
            <Stat.Value>{percent(0.8, 'auto')}</Stat.Value>
            <Stat.Change>
              {m.stat_change({ value: percent(0) })}
            </Stat.Change>
          </Stat.Root>
        </Card.Body>
      </Card.Root>
    </Grid.Root>
  {/snippet}
</Story>

<Story name="Sizes">
  {#snippet template()}
    <Inline.Root gap="2xl">
      {#each ['sm', 'md', 'lg'] as const as size (size)}
        <Stat.Root>
          <Stat.Label>{m.stat_visits()}</Stat.Label>
          <Stat.Value {size}>{number(1280)}</Stat.Value>
        </Stat.Root>
      {/each}
    </Inline.Root>
  {/snippet}
</Story>
