<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor, within } from 'storybook/test'

  import { m } from '../../translations/messages.js'
  import AgencySite from './agency/AgencySite.svelte'

  const { Story } = defineMeta({
    title: 'Examples/Design agency',
    component: AgencySite,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Website of a fictional design studio, Forme, in the editorial style of independent studios: a header in columns, a statement set in `display-lg`, a selected work grid filtered with `ToggleGroup`, a project index (a semantic `table`), numbered services and a contact footer closed by the wordmark. Monochrome, on a 12-column grid with hairline rules.',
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
    await expect(canvas.getByRole('banner')).toBeInTheDocument()
    await expect(canvas.getByRole('contentinfo')).toBeInTheDocument()

    const work = within(canvas.getByRole('region', { name: /^Selected work/ }))
    await expect(work.getAllByRole('listitem')).toHaveLength(6)

    // In single selection mode, filters are exposed as radios.
    const digital = work.getByRole('radio', {
      name: m.agency_discipline_digital(),
    })
    await userEvent.click(digital)
    await expect(digital).toHaveAttribute('aria-checked', 'true')
    await waitFor(() => expect(work.getAllByRole('listitem')).toHaveLength(2))

    // The index lists every project.
    const index = within(canvas.getByRole('table'))
    await expect(index.getAllByRole('row')).toHaveLength(11)
  }}
/>

<!-- The test runner has a fixed 1024px viewport: this story is for review in Storybook. -->
<Story
  name="Mobile"
  globals={{ viewport: { value: 'mobile1', isRotated: false } }}
/>
