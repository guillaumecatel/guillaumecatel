<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, screen, waitFor, within } from 'storybook/test'

  import { m } from '../../translations/messages.js'
  import MuseumApp from './museum/MuseumApp.svelte'
  import { price } from './shared/format'

  const { Story } = defineMeta({
    title: 'Examples/Art museum',
    component: MuseumApp,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'App of a fictional museum, Musée Contour, organised in `Tabs`: the current exhibition, the collection filtered by medium with a multiple `Select` and opened in a `Dialog`, and the visit with opening hours and tickets counted with `NumberInput`. Dates and prices follow the toolbar locale.',
        },
        story: { inline: false, iframeHeight: 900 },
      },
    },
    tags: ['autodocs'],
  })
</script>

<Story
  name="Default"
  tags={['english']}
  play={async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1)

    // The collection opens a work in a dialog.
    await userEvent.click(
      canvas.getByRole('tab', { name: new RegExp(m.museum_tab_collection()) }),
    )
    const works = canvas.getByRole('list', {
      name: m.museum_results({ count: 8 }),
    })
    await userEvent.click(
      within(works).getByRole('button', { name: /Standing Form/ }),
    )
    const dialog = await screen.findByRole('dialog', { name: 'Standing Form' })
    await expect(
      within(dialog).getByText(m.museum_medium_sculpture()),
    ).toBeVisible()
    await userEvent.click(
      within(dialog).getByRole('button', { name: m.common_close() }),
    )
    await waitFor(() => expect(dialog).not.toBeVisible())

    // Filtering by medium narrows the collection.
    await userEvent.click(
      canvas.getByRole('combobox', { name: m.museum_filter_medium() }),
    )
    await userEvent.click(
      await screen.findByRole('option', {
        name: m.museum_medium_photography(),
      }),
    )
    await userEvent.keyboard('{Escape}')
    await expect(
      canvas.getByRole('list', { name: m.museum_results({ count: 2 }) }),
    ).toBeInTheDocument()

    // Tickets add up.
    await userEvent.click(
      canvas.getByRole('tab', { name: m.museum_tab_visit() }),
    )
    await userEvent.click(
      canvas.getAllByRole('button', { name: 'increment value' })[1] as Element,
    )
    await expect(
      canvas.getByRole('spinbutton', {
        name: m.museum_quantity({ ticket: m.museum_ticket_reduced() }),
      }),
    ).toHaveValue('1')
    await waitFor(() =>
      expect(canvas.getByText(price(25), { selector: 'dd' })).toBeVisible(),
    )
  }}
/>

<!-- The test runner has a fixed 1024px viewport: this story is for review in Storybook. -->
<Story
  name="Mobile"
  globals={{ viewport: { value: 'mobile1', isRotated: false } }}
/>
