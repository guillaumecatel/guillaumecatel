<script
  lang="ts"
  module
>
  import CaptionsIcon from '@lucide/svelte/icons/captions'
  import CaptionsOffIcon from '@lucide/svelte/icons/captions-off'
  import MaximizeIcon from '@lucide/svelte/icons/maximize'
  import MinimizeIcon from '@lucide/svelte/icons/minimize'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PictureInPictureIcon from '@lucide/svelte/icons/picture-in-picture'
  import PlayIcon from '@lucide/svelte/icons/play'
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw'
  import RotateCwIcon from '@lucide/svelte/icons/rotate-cw'
  import Volume2Icon from '@lucide/svelte/icons/volume-2'
  import VolumeXIcon from '@lucide/svelte/icons/volume-x'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, userEvent, waitFor, within } from 'storybook/test'

  import * as MediaPlayer from '@guillaumecatel/svelte/components/media-player'

  import { m } from '../../translations/messages.js'

  const { Story } = defineMeta({
    title: 'Components/MediaPlayer',
    component: MediaPlayer.Root,
    parameters: {
      docs: {
        description: {
          component:
            'An audio or video player, built from parts. The `Root` (a region named by its `Title`) holds the media (`Viewport` > `Video` and its `Captions`, or `Audio`), a `Header` (`Artwork`, `Info` > `Title`, `Description`) and `Controls`: `PlayTrigger`, `SeekTrigger`, `MuteTrigger`, `CaptionsTrigger`, `RateTrigger`, `PipTrigger`, `FullscreenTrigger`, the `Seek` and `Volume` sliders, `Time` and `Spacer`. The triggers take their icon as children, given their state: the player imports no icon. Three variants (`contained`, `overlay` over the video, `minimal` on one row) and three sizes. The keyboard drives it while the focus is in it: Space or K plays, ←/→ and J/L seek, ↑/↓ change the volume, M mutes, C toggles the captions, F the full screen, Home, End and 0–9 jump. The player is a container: narrow, below `sm`, it drops the volume bar, the skip buttons, the speed and picture in picture.',
        },
      },
    },
    argTypes: {
      variant: {
        control: 'inline-radio',
        options: ['contained', 'overlay', 'minimal'],
      },
      size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    },
    tags: ['autodocs', 'visual'],
  })

  /** The labels of the controls, in the language of the toolbar. */
  const labels = (): MediaPlayer.MediaPlayerTranslations => ({
    play: m.media_player_play(),
    pause: m.media_player_pause(),
    seekBackward: (seconds) => m.media_player_seek_backward({ seconds }),
    seekForward: (seconds) => m.media_player_seek_forward({ seconds }),
    seek: m.media_player_seek(),
    timeText: (current, duration) =>
      m.media_player_time_text({ current, duration }),
    volume: m.media_player_volume(),
    mute: m.media_player_mute(),
    captions: m.media_player_captions(),
    playbackRate: m.media_player_playback_rate(),
    enterFullscreen: m.media_player_enter_fullscreen(),
    exitFullscreen: m.media_player_exit_fullscreen(),
    enterPip: m.media_player_enter_pip(),
    exitPip: m.media_player_exit_pip(),
  })

  /** Waits for the metadata: the duration shows, the controls are ready. */
  const loaded = async (canvas: HTMLElement) => {
    const seek = within(canvas).getByRole('slider', {
      name: m.media_player_seek(),
    })
    await waitFor(() => expect(seek).not.toHaveAttribute('aria-disabled'), {
      timeout: 5000,
    })
    return seek
  }
</script>

{#snippet play({ paused }: { paused: boolean })}
  {#if paused}
    <PlayIcon />
  {:else}
    <PauseIcon />
  {/if}
{/snippet}

{#snippet mute({ muted }: { muted: boolean })}
  {#if muted}
    <VolumeXIcon />
  {:else}
    <Volume2Icon />
  {/if}
{/snippet}

{#snippet video()}
  <MediaPlayer.Viewport>
    <MediaPlayer.Video
      src="/media/sample-video.webm"
      poster="/media/sample-poster.jpg"
    >
      <track
        kind="captions"
        src="/media/sample-captions.vtt"
        srclang="en"
        label={m.media_player_captions_language()}
      >
    </MediaPlayer.Video>
    <MediaPlayer.Captions />
  </MediaPlayer.Viewport>
{/snippet}

{#snippet info()}
  <MediaPlayer.Info>
    <MediaPlayer.Title>{m.media_player_video_title()}</MediaPlayer.Title>
    <MediaPlayer.Description
      >{m.media_player_video_description()}</MediaPlayer.Description
    >
  </MediaPlayer.Info>
{/snippet}

{#snippet videoControls()}
  <MediaPlayer.Controls>
    <MediaPlayer.Seek />
    <MediaPlayer.PlayTrigger children={play} />
    <MediaPlayer.SeekTrigger offset={-10}
      ><RotateCcwIcon /></MediaPlayer.SeekTrigger
    >
    <MediaPlayer.SeekTrigger offset={10}
      ><RotateCwIcon /></MediaPlayer.SeekTrigger
    >
    <MediaPlayer.MuteTrigger children={mute} />
    <MediaPlayer.Volume />
    <MediaPlayer.Time />
    <MediaPlayer.Time type="duration" />
    <MediaPlayer.Spacer />
    <MediaPlayer.CaptionsTrigger>
      {#snippet children({ captions })}
        {#if captions}
          <CaptionsIcon />
        {:else}
          <CaptionsOffIcon />
        {/if}
      {/snippet}
    </MediaPlayer.CaptionsTrigger>
    <MediaPlayer.RateTrigger />
    <MediaPlayer.PipTrigger><PictureInPictureIcon /></MediaPlayer.PipTrigger>
    <MediaPlayer.FullscreenTrigger>
      {#snippet children({ fullscreen })}
        {#if fullscreen}
          <MinimizeIcon />
        {:else}
          <MaximizeIcon />
        {/if}
      {/snippet}
    </MediaPlayer.FullscreenTrigger>
  </MediaPlayer.Controls>
{/snippet}

{#snippet audioPlayer(
  size: 'sm' | 'md' | 'lg',
  variant: 'contained' | 'minimal',
  title: string,
)}
  <MediaPlayer.Root
    {variant}
    {size}
    translations={labels()}
  >
    <MediaPlayer.Audio src="/media/sample-audio.webm" />
    <MediaPlayer.Header>
      <MediaPlayer.Artwork src="/images/slide-3.svg" />
      <MediaPlayer.Info>
        <MediaPlayer.Title>{title}</MediaPlayer.Title>
        <MediaPlayer.Description
          >{m.media_player_audio_description()}</MediaPlayer.Description
        >
      </MediaPlayer.Info>
    </MediaPlayer.Header>
    <MediaPlayer.Controls>
      <MediaPlayer.PlayTrigger children={play} />
      <MediaPlayer.Time />
      <MediaPlayer.Seek />
      <MediaPlayer.Time type="remaining" />
      <MediaPlayer.MuteTrigger children={mute} />
      <MediaPlayer.Volume />
      <MediaPlayer.RateTrigger />
    </MediaPlayer.Controls>
  </MediaPlayer.Root>
{/snippet}

<Story
  name="Contained"
  tags={['wide']}
  args={{ variant: 'contained', size: 'md', muted: true }}
  play={async ({ canvas, canvasElement }) => {
    const seek = await loaded(canvasElement)
    await expect(
      canvas.getByRole('region', { name: m.media_player_video_title() }),
    ).toBeVisible()

    // Play, then pause: the trigger tells which comes next.
    await userEvent.click(
      canvas.getByRole('button', { name: m.media_player_play() }),
    )
    const pause = await canvas.findByRole('button', {
      name: m.media_player_pause(),
    })
    await userEvent.click(pause)
    await expect(
      canvas.getByRole('button', { name: m.media_player_play() }),
    ).toBeVisible()

    // The seek bar: the arrows move by 5 s, Home goes back to the start.
    seek.focus()
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() =>
      expect(seek).toHaveAttribute(
        'aria-valuetext',
        m.media_player_time_text({ current: '0:05', duration: '0:12' }),
      ),
    )
    await userEvent.keyboard('{Home}')
    await waitFor(() => expect(seek).toHaveAttribute('aria-valuenow', '0'))

    // Muted (the test browser plays only muted media): M unmutes, then
    // mutes again; the trigger is pressed while muted.
    const muteTrigger = canvas.getByRole('button', {
      name: m.media_player_mute(),
    })
    const volume = canvas.getByRole('slider', {
      name: m.media_player_volume(),
    })
    await expect(muteTrigger).toHaveAttribute('aria-pressed', 'true')
    await expect(volume).toHaveAttribute('aria-valuetext', '0%')
    await userEvent.keyboard('m')
    await expect(muteTrigger).toHaveAttribute('aria-pressed', 'false')
    await expect(volume).toHaveAttribute('aria-valuetext', '100%')
    await userEvent.keyboard('m')
    await expect(muteTrigger).toHaveAttribute('aria-pressed', 'true')

    // The captions, drawn by the player.
    const captions = canvas.getByRole('button', {
      name: m.media_player_captions(),
    })
    await userEvent.click(captions)
    await expect(captions).toHaveAttribute('aria-pressed', 'true')
    await expect(
      await canvas.findByText('The tide comes in slowly.'),
    ).toBeVisible()

    const track = canvasElement.querySelector('video')?.textTracks[0]
    if (!track?.cues) throw new Error('Caption track did not load')
    const originalCues = Array.from(track.cues)
    const cue = new VTTCue(
      0,
      12,
      '<i>A &amp; B</i>\n&lt;script&gt;safe&lt;/script&gt;',
    )
    try {
      for (const original of originalCues) track.removeCue(original)
      track.addCue(cue)
      track.dispatchEvent(new Event('cuechange'))
      await expect(await canvas.findByText('A & B')).toBeVisible()
      await expect(
        await canvas.findByText('<script>safe<' + '/script>'),
      ).toBeVisible()
      await expect(
        canvasElement.querySelector('[data-part="cue"] script'),
      ).toBeNull()
    } finally {
      track.removeCue(cue)
      for (const original of originalCues) track.addCue(original)
      track.dispatchEvent(new Event('cuechange'))
    }

    // The speed cycles; its label repeats what it shows.
    await userEvent.click(
      canvas.getByRole('button', {
        name: `${m.media_player_playback_rate()} 1×`,
      }),
    )
    await expect(
      canvas.getByRole('button', {
        name: `${m.media_player_playback_rate()} 1.25×`,
      }),
    ).toBeVisible()
    seek.blur()
  }}
>
  {#snippet template(args)}
    <MediaPlayer.Root
      {...args}
      translations={labels()}
    >
      <MediaPlayer.Header> {@render info()} </MediaPlayer.Header>
      {@render video()}
      {@render videoControls()}
    </MediaPlayer.Root>
  {/snippet}
</Story>

<Story
  name="Overlay"
  args={{ variant: 'overlay', size: 'md', muted: true }}
  play={async ({ canvas, canvasElement }) => {
    await loaded(canvasElement)
    // K plays and pauses from any control.
    const play = canvas.getByRole('button', { name: m.media_player_play() })
    play.focus()
    await userEvent.keyboard('k')
    await canvas.findByRole('button', { name: m.media_player_pause() })
    await userEvent.keyboard('k')
    await canvas.findByRole('button', { name: m.media_player_play() })
    play.blur()
  }}
>
  {#snippet template(args)}
    <MediaPlayer.Root
      {...args}
      translations={labels()}
    >
      {@render video()}
      <MediaPlayer.Header> {@render info()} </MediaPlayer.Header>
      {@render videoControls()}
    </MediaPlayer.Root>
  {/snippet}
</Story>

<Story
  name="Minimal"
  args={{ variant: 'minimal', size: 'md' }}
  play={async ({ canvas, canvasElement }) => {
    await loaded(canvasElement)
    // The time remaining, before playing.
    await expect(canvas.getByText('-0:20')).toBeVisible()
  }}
>
  {#snippet template(args)}
    {@render audioPlayer(
      args.size ?? 'md',
      'minimal',
      m.media_player_audio_title(),
    )}
  {/snippet}
</Story>

<Story
  name="Sizes"
  play={async ({ canvasElement }) => {
    const players = within(canvasElement).getAllByRole('region')
    await expect(players).toHaveLength(3)
    for (const player of players) await loaded(player)
  }}
>
  {#snippet template()}
    <div class="flex flex-col gap-lg">
      {@render audioPlayer('sm', 'contained', m.media_player_audio_title())}
      {@render audioPlayer(
        'md',
        'contained',
        m.media_player_audio_title_drive(),
      )}
      {@render audioPlayer(
        'lg',
        'contained',
        m.media_player_audio_title_bells(),
      )}
    </div>
  {/snippet}
</Story>

<Story
  name="Narrow"
  args={{ variant: 'contained', size: 'sm', muted: true }}
  play={async ({ canvas, canvasElement }) => {
    await loaded(canvasElement)
    // Below `sm`, the volume bar, the skip buttons and the speed give way.
    await expect(
      canvas.queryByRole('slider', { name: m.media_player_volume() }),
    ).not.toBeInTheDocument()
    await expect(
      canvas.getByRole('button', { name: m.media_player_mute() }),
    ).toBeVisible()
  }}
>
  {#snippet template(args)}
    <div class="max-w-layout-xs">
      <MediaPlayer.Root
        {...args}
        translations={labels()}
      >
        <MediaPlayer.Header> {@render info()} </MediaPlayer.Header>
        {@render video()}
        {@render videoControls()}
      </MediaPlayer.Root>
    </div>
  {/snippet}
</Story>
