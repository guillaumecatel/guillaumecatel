<script lang="ts">
  import { resized } from '#/lib/images'

  /**
   * A record: a black disc with its grooves, the cover as its label, the
   * spindle hole in the middle. It turns while the track plays and stops
   * where it is on a pause; it stays still for those who reduce motion
   * (in the settings or the system). A light sheen lies over it, still,
   * so the turn shows.
   *
   * An SVG (an illustration, not a layout), turned by SMIL: pausing its
   * timeline keeps the angle, which a CSS animation restarted would lose.
   * Decorative: the title and the artist are written next to it.
   */
  interface Props {
    cover: string
    playing: boolean
  }

  const { cover, playing }: Props = $props()

  const id = $props.id()

  /** One turn: 33⅓ rpm is 1.8 s; slower reads calmer. */
  const TURN = '6s'
  /** The grooves, as radii out of 50. */
  const GROOVES = [22, 25, 28, 31, 34, 37, 40, 43, 46]

  let svg = $state<SVGSVGElement | null>(null)

  $effect(() => {
    if (!svg) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    // The member's own setting (`data-motion`, see `#/lib/preferences`)
    // or, without one, the system's.
    const reduced = () =>
      document.documentElement.dataset.motion === 'reduced' || reduce.matches
    const sync = () => {
      if (playing && !reduced()) svg?.unpauseAnimations()
      else svg?.pauseAnimations()
    }
    sync()
    reduce.addEventListener('change', sync)
    return () => reduce.removeEventListener('change', sync)
  })
</script>

<svg
  bind:this={svg}
  viewBox="0 0 100 100"
  aria-hidden="true"
  style="display: block; width: 100%; height: auto;"
>
  <defs>
    <clipPath id="{id}-label">
      <circle
        cx="50"
        cy="50"
        r="18"
      />
    </clipPath>
    <linearGradient
      id="{id}-sheen"
      x1="0"
      y1="0"
      x2="1"
      y2="1"
    >
      <stop
        offset="0.3"
        style="stop-color: var(--ds-color-media-fg); stop-opacity: 0;"
      />
      <stop
        offset="0.5"
        style="stop-color: var(--ds-color-media-fg); stop-opacity: 0.12;"
      />
      <stop
        offset="0.7"
        style="stop-color: var(--ds-color-media-fg); stop-opacity: 0;"
      />
    </linearGradient>
  </defs>

  <g>
    <animateTransform
      attributeName="transform"
      type="rotate"
      from="0 50 50"
      to="360 50 50"
      dur={TURN}
      repeatCount="indefinite"
    />
    <circle
      cx="50"
      cy="50"
      r="50"
      style="fill: var(--ds-color-media-bg);"
    />
    {#each GROOVES as r (r)}
      <circle
        cx="50"
        cy="50"
        {r}
        fill="none"
        stroke-width="0.25"
        style="stroke: var(--ds-color-media-fg); stroke-opacity: 0.08;"
      />
    {/each}
    <image
      href={resized(cover, 480)}
      x="32"
      y="32"
      width="36"
      height="36"
      preserveAspectRatio="xMidYMid slice"
      clip-path="url(#{id}-label)"
    />
  </g>

  <circle
    cx="50"
    cy="50"
    r="50"
    style="fill: url(#{id}-sheen)"
  />
  <circle
    cx="50"
    cy="50"
    r="1.5"
    style="fill: var(--ds-color-bg-canvas);"
  />
</svg>
