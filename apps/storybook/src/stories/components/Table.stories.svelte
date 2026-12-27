<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'

  import * as Link from '@guillaumecatel/svelte/components/link'
  import * as Table from '@guillaumecatel/svelte/components/table'
  import * as Grid from '@guillaumecatel/svelte/layout/grid'

  import { m } from '../../translations/messages.js'
  import { getLocale } from '../../translations/runtime.js'

  const TRACKS = [
    { title: 'Harbour Lights', plays: 1204331, length: '4:12' },
    { title: 'Ebb', plays: 884120, length: '3:47' },
    { title: 'Lantern', plays: 412009, length: '5:03' },
  ]

  const number = (value: number) =>
    new Intl.NumberFormat(getLocale()).format(value)

  const { Story } = defineMeta({
    title: 'Components/Table',
    component: Table.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Data table: `Caption` (hidden with `captionHidden`), `Header`, `Body`, `Row` (`interactive`, `current`), `HeaderCell` (`scope="col"`) and `Cell`. Cells align (`align`), line digits up (`numeric`), show from a breakpoint up (`hideBelow`) and truncate (`truncate`). An overlay `Link` in a cell makes the whole row clickable. The parts need no context, so they also work in an Astro page.',
        },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template()}
  <Table.Root>
    <Table.Caption captionHidden>{m.table_caption()}</Table.Caption>
    <Table.Header>
      <Table.Row>
        <Table.HeaderCell>#</Table.HeaderCell>
        <Table.HeaderCell>{m.table_col_title()}</Table.HeaderCell>
        <Table.HeaderCell
          align="end"
          hideBelow="md"
          >{m.table_col_plays()}</Table.HeaderCell
        >
        <Table.HeaderCell align="end"
          >{m.table_col_duration()}</Table.HeaderCell
        >
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {#each TRACKS as track, index (track.title)}
        <Table.Row
          interactive
          current={index === 0}
        >
          <Table.Cell numeric>{index + 1}</Table.Cell>
          <Table.Cell>
            <Link.Root
              href="#{track.title}"
              underline="hover"
              overlay
              >{track.title}</Link.Root
            >
          </Table.Cell>
          <Table.Cell
            align="end"
            numeric
            hideBelow="md"
            >{number(track.plays)}</Table.Cell
          >
          <Table.Cell
            align="end"
            numeric
            >{track.length}</Table.Cell
          >
        </Table.Row>
      {/each}
    </Table.Body>
  </Table.Root>
{/snippet}

<Story
  name="Default"
  tags={['wide']}
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('table', { name: m.table_caption() }),
    ).toBeVisible()
    await expect(canvas.getAllByRole('columnheader')).toHaveLength(4)
    // At 1024px, the plays column (from `md` up) shows.
    await expect(
      canvas.getByRole('columnheader', { name: m.table_col_plays() }),
    ).toBeVisible()
  }}
/>

<Story
  name="Truncate"
  parameters={{
    docs: {
      description: {
        story:
          'A `truncate` column shares the room the other columns leave, and its text truncates: without it, a cell grows to its whole text and the table past its container. Set it on every cell of the column, its header cell too.',
      },
    },
  }}
  play={async ({ canvas }) => {
    const table = canvas.getByRole('table', { name: m.table_caption() })
    const cell = canvas.getByText(m.table_long_title())
    // The long title is cut, and the table stays in its container.
    await expect(cell.scrollWidth).toBeGreaterThan(cell.clientWidth)
    await expect(table.offsetWidth).toBeLessThanOrEqual(
      (table.parentElement as HTMLElement).clientWidth,
    )
  }}
>
  {#snippet template()}
    <!-- A narrow column: a third of the canvas. -->
    <Grid.Root columns={3}>
      <Table.Root>
        <Table.Caption captionHidden>{m.table_caption()}</Table.Caption>
        <Table.Header>
          <Table.Row>
            <Table.HeaderCell truncate>{m.table_col_title()}</Table.HeaderCell>
            <Table.HeaderCell
              align="end"
              fit
              >{m.table_col_duration()}</Table.HeaderCell
            >
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {#each [
            m.table_long_title(),
            ...TRACKS.slice(1).map((track) => track.title),
          ] as title, index (title)}
            <Table.Row>
              <Table.Cell truncate>{title}</Table.Cell>
              <Table.Cell
                align="end"
                numeric
                fit
                >{TRACKS[index]?.length}</Table.Cell
              >
            </Table.Row>
          {/each}
        </Table.Body>
      </Table.Root>
    </Grid.Root>
  {/snippet}
</Story>
