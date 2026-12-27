<script lang="ts">
  import CircleCheckIcon from '@lucide/svelte/icons/circle-check'
  import TriangleAlertIcon from '@lucide/svelte/icons/triangle-alert'

  import type { ContrastFailure } from '@guillaumecatel/design-tokens/theme'
  import * as Alert from '@guillaumecatel/svelte/components/alert'
  import * as Table from '@guillaumecatel/svelte/components/table'

  import { m } from '../translations/messages.js'

  interface Props {
    failures: ContrastFailure[]
  }

  let { failures }: Props = $props()

  const short = (id: string) => id.replace(/^color\./, '')
  // Rounded down: 4.499 must not read as 4.50.
  const ratio = (value: number) => (Math.floor(value * 100) / 100).toFixed(2)
</script>

<div class="flex flex-col gap-md">
  <div aria-live="polite">
    {#if failures.length === 0}
      <Alert.Root tone="success">
        <Alert.Indicator><CircleCheckIcon /></Alert.Indicator>
        <Alert.Content>
          <Alert.Title>{m.theme_editor_form_contrasts_pass()}</Alert.Title>
          <Alert.Description
            >{m.theme_editor_form_contrasts_pass_help()}</Alert.Description
          >
        </Alert.Content>
      </Alert.Root>
    {:else}
      <Alert.Root tone="warning">
        <Alert.Indicator><TriangleAlertIcon /></Alert.Indicator>
        <Alert.Content>
          <Alert.Title
            >{m.theme_editor_form_contrasts_fail({
              count: failures.length,
            })}</Alert.Title
          >
          <Alert.Description
            >{m.theme_editor_form_contrasts_fail_help()}</Alert.Description
          >
        </Alert.Content>
      </Alert.Root>
    {/if}
  </div>

  {#if failures.length}
    <Table.Root>
      <Table.Caption captionHidden
        >{m.theme_editor_form_contrasts_table()}</Table.Caption
      >
      <Table.Header>
        <Table.Row>
          <Table.HeaderCell>{m.theme_editor_form_col_text()}</Table.HeaderCell>
          <Table.HeaderCell
            >{m.theme_editor_form_col_background()}</Table.HeaderCell
          >
          <Table.HeaderCell
            >{m.theme_editor_form_col_scheme()}</Table.HeaderCell
          >
          <Table.HeaderCell align="end"
            >{m.theme_editor_form_col_ratio()}</Table.HeaderCell
          >
          <Table.HeaderCell align="end"
            >{m.theme_editor_form_col_minimum()}</Table.HeaderCell
          >
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {#each failures as failure (`${failure.scheme} ${failure.foreground} ${failure.background} ${failure.expected}`)}
          <Table.Row>
            <Table.Cell>{short(failure.foreground)}</Table.Cell>
            <Table.Cell>{short(failure.background)}</Table.Cell>
            <Table.Cell>{failure.scheme}</Table.Cell>
            <Table.Cell
              align="end"
              numeric
              >{ratio(failure.ratio)}</Table.Cell
            >
            <Table.Cell
              align="end"
              numeric
              >{failure.expected}</Table.Cell
            >
          </Table.Row>
        {/each}
      </Table.Body>
    </Table.Root>
  {/if}
</div>
