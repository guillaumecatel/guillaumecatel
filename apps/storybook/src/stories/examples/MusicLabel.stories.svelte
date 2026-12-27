<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor, within } from 'storybook/test'

  import { m } from '../../translations/messages.js'
  import LabelSite from './label/LabelSite.svelte'

  const { Story } = defineMeta({
    title: 'Examples/Music label',
    component: LabelSite,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Website of a fictional techno label, Strata, rendered as a nested dark mode root: the latest release with a playable tracklist (`Toggle`), a manifesto in `display`, the catalogue filtered by format with `SegmentGroup`, the artist roster and an events `table`.',
        },
        story: { inline: false, iframeHeight: 900 },
      },
    },
    tags: ['autodocs'],
  })
</script>

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole('heading', { level: 1, name: 'Sediment' }),
    ).toBeVisible()

    // Tracks play one at a time.
    const first = canvas.getByRole('button', {
      name: m.audio_play_track({ title: 'Mineral' }),
    })
    await userEvent.click(first)
    await expect(first).toHaveAttribute('aria-pressed', 'true')
    const second = canvas.getByRole('button', {
      name: m.audio_play_track({ title: 'Deep Time' }),
    })
    await userEvent.click(second)
    await expect(first).toHaveAttribute('aria-pressed', 'false')

    // The catalogue is filtered by format.
    const releases = within(
      canvas.getByRole('list', { name: m.label_releases() }),
    )
    await expect(releases.getAllByRole('listitem')).toHaveLength(8)
    await userEvent.click(canvas.getByText(m.label_format_vinyl()))
    await waitFor(() =>
      expect(releases.getAllByRole('listitem')).toHaveLength(5),
    )
  }}
/>

<!-- The test runner has a fixed 1024px viewport: this story is for review in Storybook. -->
<Story
  name="Mobile"
  globals={{ viewport: { value: 'mobile1', isRotated: false } }}
/>
