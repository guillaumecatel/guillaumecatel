<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as DataList from '@guillaumecatel/svelte/components/data-list'

  import { m } from '../../translations/messages.js'
  import { getLocale } from '../../translations/runtime.js'

  type Args = ComponentProps<typeof DataList.Root>

  const seats = () => new Intl.NumberFormat(getLocale()).format(12)
  const renewal = () =>
    new Intl.DateTimeFormat(getLocale(), {
      dateStyle: 'long',
      timeZone: 'UTC',
    }).format(new Date('2027-03-01'))

  const { Story } = defineMeta({
    title: 'Components/DataList',
    component: DataList.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Facts about one thing, a name and its value (`<dl>`): `rows`, one per line with the value at the end, or `columns`, side by side with the value under its name. For things of one kind, use `List`; to compare several, `Table`. The parts need no context, so they also work in an Astro page.',
        },
      },
    },
    args: { layout: 'rows' },
    argTypes: {
      layout: { control: 'inline-radio', options: ['rows', 'columns'] },
    },
    render: facts,
    tags: ['autodocs'],
  })
</script>

{#snippet facts(args: Args)}
  <DataList.Root {...args}>
    <DataList.Item label={m.data_list_plan()}
      >{m.data_list_plan_value()}</DataList.Item
    >
    <DataList.Item label={m.data_list_seats()}>{seats()}</DataList.Item>
    <DataList.Item label={m.data_list_renewal()}>{renewal()}</DataList.Item>
    <DataList.Item label={m.data_list_owner()}
      >{m.common_user_name()}</DataList.Item
    >
  </DataList.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getAllByRole('term')).toHaveLength(4)
    await expect(canvas.getByText(m.data_list_plan_value()).tagName).toBe('DD')
  }}
/>

<Story
  name="Columns"
  args={{ layout: 'columns' }}
  play={async ({ canvas }) => {
    // The value is under its name.
    const name = canvas.getByText(m.data_list_plan()).getBoundingClientRect()
    const value = canvas
      .getByText(m.data_list_plan_value())
      .getBoundingClientRect()
    await expect(value.top).toBeGreaterThanOrEqual(name.bottom)
  }}
/>
