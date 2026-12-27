<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, screen, waitFor, within } from 'storybook/test'

  import { m } from '../../translations/messages.js'
  import AudioPlayer from './audio-player/AudioPlayer.svelte'

  const { Story } = defineMeta({
    title: 'Examples/Audio player',
    component: AudioPlayer,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Music streaming app of a fictional service, Tonal. Home, search, library and album or playlist pages are switched without a router, with a back button. The library sits in a resizable `Splitter` panel that shrinks to icons; on small screens it gives way to a bottom tab bar. Playback is simulated: the progress advances, then the queue and the collection follow the shuffle order and the repeat mode (off, collection, track). Icons change with `Swap`, the save button has a `Tooltip`, the more button opens a `Menu` and the queue opens in a `Drawer`.',
        },
        story: { inline: false, iframeHeight: 800 },
      },
    },
    tags: ['autodocs'],
  })
</script>

<Story
  name="Default"
  tags={['wide']}
  play={async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole('heading', { level: 1, name: 'Low Tides' }),
    ).toBeVisible()

    const nowPlaying = within(
      canvas.getByRole('region', { name: m.audio_now_playing() }),
    )

    // Playing a track loads it in the now-playing bar.
    const track = canvas.getByRole('button', {
      name: m.audio_play_track({ title: 'Harbour Lights' }),
    })
    await userEvent.click(track)
    await expect(track).toHaveAttribute('aria-pressed', 'true')
    await expect(nowPlaying.getByText('Harbour Lights')).toBeVisible()

    // The play button of the bar pauses it.
    await userEvent.click(
      nowPlaying.getByRole('button', { name: m.common_pause() }),
    )
    await expect(track).toHaveAttribute('aria-pressed', 'false')

    // Next skips to the following track.
    await userEvent.click(
      nowPlaying.getByRole('button', { name: m.audio_next() }),
    )
    await expect(nowPlaying.getByText('Ebb')).toBeVisible()

    // Toggles keep their pressed state.
    const shuffle = nowPlaying.getByRole('button', { name: m.audio_shuffle() })
    await userEvent.click(shuffle)
    await expect(shuffle).toHaveAttribute('aria-pressed', 'true')
    const mute = nowPlaying.getByRole('button', { name: m.audio_mute() })
    await userEvent.click(mute)
    await expect(mute).toHaveAttribute('aria-pressed', 'true')

    // Repeat cycles through three modes.
    await userEvent.click(
      nowPlaying.getByRole('button', { name: m.audio_repeat_off() }),
    )
    await userEvent.click(
      nowPlaying.getByRole('button', { name: m.audio_repeat_all() }),
    )
    await expect(
      nowPlaying.getByRole('button', { name: m.audio_repeat_one() }),
    ).toBeVisible()

    // Tracks are saved from the list.
    const save = canvas.getByRole('button', {
      name: m.audio_like_track({ title: 'Lantern' }),
    })
    await userEvent.click(save)
    await expect(save).toHaveAttribute('aria-pressed', 'true')

    // The more menu adds the album to the queue.
    await userEvent.click(canvas.getByRole('button', { name: m.audio_more() }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: m.audio_menu_add_queue() }),
    )
    await expect(
      canvas.getByText(m.audio_queue_added({ count: 9 })),
    ).toBeInTheDocument()

    // The queue lists the added tracks, then the album in shuffle order.
    await userEvent.click(
      nowPlaying.getByRole('button', { name: m.audio_queue() }),
    )
    const queue = await screen.findByRole('dialog', { name: m.audio_queue() })
    await expect(
      within(queue).getByText(m.audio_queue_shuffled()),
    ).toBeVisible()
    await expect(
      within(queue).getByRole('heading', { name: m.audio_next_in_queue() }),
    ).toBeVisible()
    await userEvent.click(
      within(queue).getByRole('button', { name: m.common_close() }),
    )
    await waitFor(() => expect(queue).not.toBeVisible())

    // Search finds tracks across the catalogue, without a router.
    await userEvent.click(
      canvas.getByRole('button', { name: m.audio_nav_search() }),
    )
    await userEvent.type(
      canvas.getByRole('searchbox', { name: m.audio_nav_search() }),
      'overpass',
    )
    await expect(
      canvas.getByRole('button', {
        name: m.audio_play_track({ title: 'Overpass' }),
      }),
    ).toBeVisible()

    // A saved collection opens its page; back returns to the search.
    await userEvent.click(canvas.getByRole('button', { name: /^Field Notes/ }))
    await expect(
      canvas.getByRole('heading', { level: 1, name: 'Field Notes' }),
    ).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: m.audio_back() }))
    await expect(
      canvas.getByRole('heading', { level: 1, name: m.audio_nav_search() }),
    ).toBeVisible()
  }}
/>

<!-- The test runner has a fixed 1024px viewport: this story is for review in Storybook. -->
<Story
  name="Mobile"
  globals={{ viewport: { value: 'mobile1', isRotated: false } }}
/>
