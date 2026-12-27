<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor, within } from 'storybook/test'

  import { m } from '../../translations/messages.js'
  import VideoPlatform from './video/VideoPlatform.svelte'

  const { Story } = defineMeta({
    title: 'Examples/Video platform',
    component: VideoPlatform,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Video platform of a fictional service, Frame: a search field, a player with its controls (`Button`, `Slider`, `Toggle`), the channel with a subscribe button, an up-next list and a catalogue filtered by category with `ToggleGroup`. Views are compact numbers and dates relative times, in the toolbar locale.',
        },
        story: { inline: false, iframeHeight: 900 },
      },
    },
    tags: ['autodocs'],
  })
</script>

<Story
  name="Default"
  tags={['wide']}
  play={async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    await expect(
      canvas.getByRole('searchbox', { name: m.common_search() }),
    ).toBeInTheDocument()

    // Player controls.
    const controls = within(
      canvas.getByRole('group', { name: m.video_controls() }),
    )
    await userEvent.click(
      controls.getByRole('button', { name: m.common_play() }),
    )
    await expect(
      controls.getByRole('button', { name: m.common_pause() }),
    ).toBeVisible()
    const mute = controls.getByRole('button', { name: m.video_mute() })
    await userEvent.click(mute)
    await expect(mute).toHaveAttribute('aria-pressed', 'true')

    // Subscribing toggles the button.
    const subscribe = canvas.getByRole('button', { name: m.video_subscribe() })
    await userEvent.click(subscribe)
    await expect(subscribe).toHaveAttribute('aria-pressed', 'true')
    await expect(subscribe).toHaveTextContent(m.video_subscribed())

    // Categories filter the catalogue.
    await userEvent.click(
      canvas.getByRole('radio', { name: m.video_category_music() }),
    )
    await waitFor(() =>
      expect(
        within(
          canvas.getByRole('list', { name: m.video_results({ count: 2 }) }),
        ).getAllByRole('listitem'),
      ).toHaveLength(2),
    )
  }}
/>

<!-- The test runner has a fixed 1024px viewport: this story is for review in Storybook. -->
<Story
  name="Mobile"
  globals={{ viewport: { value: 'mobile1', isRotated: false } }}
/>
