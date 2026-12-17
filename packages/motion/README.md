# @guillaumecatel/motion

Animations and timelines for any framework, built on
[anime.js](https://animejs.com) (MIT) and paced by the design tokens.

An animation is a function that takes an element and returns its controls. It
only knows the DOM: no framework is imported.

| Import                            | What it is                                                         | Size, gzipped |
| --------------------------------- | ------------------------------------------------------------------ | ------------- |
| `@guillaumecatel/motion/reveal`   | One entrance, for an element or a list, off the main thread        | 6 KB          |
| `@guillaumecatel/motion/sequence` | Several entrances on a timeline: pause, reverse, position          | 19 KB         |
| `@guillaumecatel/motion/text`     | A title or a short text, word by word or line by line              | 6.5 KB        |
| `@guillaumecatel/motion/count`    | A number that counts up to its value                               | 15 KB         |
| `@guillaumecatel/motion/page.css` | The pace and the effects of the page transitions                   | under 1 KB    |
| `@guillaumecatel/motion/page`     | An element shared by two pages, `changePage` without a router      | under 1 KB    |
| `@guillaumecatel/motion/attach`   | Ties an animation to the life of an element                        | under 1 KB    |
| `@guillaumecatel/motion/tokens`   | Reads the durations, easings and spaces, for an animation of yours | under 1 KB    |

## Usage

```ts
import { reveal } from '@guillaumecatel/motion/reveal'

const motion = reveal(list, { targets: 'li', from: 'start', stagger: 'fast' })
await motion.finished
```

```ts
import { sequence } from '@guillaumecatel/motion/sequence'

const intro = sequence(hero, [
  { targets: 'h1', distance: 'xl' },
  { targets: 'p', overlap: 'fast' }, // starts before the end of the title
  { targets: 'a', overlap: 'fast', stagger: 'fast' },
])
intro.pause()
intro.seek(0.5) // from 0, the start, to 1, the end
intro.reverse()
```

```ts
import { count } from '@guillaumecatel/motion/count'
import { revealText } from '@guillaumecatel/motion/text'

revealText(title) // or { by: 'lines' }
count(total, { to: 1284300, autoplay: 'visible' })
```

Every option is the name of a token. They are listed in
[`src/entrance.ts`](./src/entrance.ts), and can be tried in Storybook
(`Motion`).

They all return `play`, `pause`, `finished` and `revert`, which stops the animation
and gives the elements back as they were. With `autoplay: false`, the content is
hidden until `play()`.

In a long list, `reveal` takes `autoplay: 'each'`: each element comes as it scrolls
into view, those that show together one after the other.

With `autoplay: 'visible'`, it plays once the content scrolls into view, or
appears at once when the page is printed. Keep it for what is below the first
screen: the top of the page would show, hide, then come back.

`revealText` works on a copy of the words, then puts the nodes of the page back, so
a framework can still update them. A text mixing both directions (Latin and Arabic)
comes in one piece. `count` leaves the number in the page until it plays: write the
final one in the HTML, as `format` does (by default, in the language of the page).

## In a framework

`attach` creates the animation with the element and reverts it when it goes.

```svelte
<!-- Svelte, on an element or a component of the design system -->
<ul {@attach attach(reveal, { targets: 'li', stagger: 'fast' })}>
```

```tsx
// React 19. Declared outside the component, so that it does not play again
// at each render.
const revealItems = attach(reveal, { targets: 'li', stagger: 'fast' })

<ul ref={revealItems}>
```

```astro
<!-- Astro, or a page without a framework -->
<script>
  import { reveal } from '@guillaumecatel/motion/reveal'

  const list = document.querySelector('ul')
  if (list) reveal(list, { targets: 'li', stagger: 'fast' })
</script>
```

In Vue, call it in `onMounted` and `revert()` in `onUnmounted`.

## Page transitions

They are the [view transitions](https://developer.mozilla.org/docs/Web/API/View_Transition_API)
of the browser, which keeps the old page on screen while the new one arrives.
anime.js is not loaded. Import the stylesheet once, with the design tokens:

```css
@import "@guillaumecatel/motion/page.css";
```

**With a router that uses view transitions** (Astro's `ClientRouter`, SvelteKit's
`onNavigate`), the pages fade at the pace of the theme. To make an element go
from one page to the other, name it around the navigation:

```ts
import { shareElement } from '@guillaumecatel/motion/page'

const shared = shareElement(cardCover) // before the router captures the page
shared.enter(headerCover) // once the new page is in place
shared.follow(viewTransition) // the one the router started
```

`follow` replaces the animation of the size, which would jerk while the scripts of
the new page run, by a scale the browser runs apart from them.

Until the picture of the new page loads, it shows the one of the old page.
Example with Astro: `examples/music-streaming-service/src/lib/page-transitions.ts`. <!-- template:only part:tonal -->

**Without one**, `changePage` does it all:

```ts
import { changePage } from '@guillaumecatel/motion/page'

await changePage(() => render(album), {
  effect: 'slide', // or 'fade'
  direction: 'forward', // or 'back'
  from: cardCover,
  to: () => document.querySelector('header img'),
})
```

In a browser without view transitions, the page changes at once.

## What it guarantees

- **The pace of the theme**: the tokens are read from the CSS variables of the
  element when the animation is created. The page needs the stylesheet of
  `@guillaumecatel/design-tokens`; without it, nothing moves.
- **Reduced motion**: the durations are then 0 and the content is there from the
  start, even with `autoplay: false`.
- **Content first**: only the script hides the content. If it does not load, the
  page is complete.
- **Nothing left behind**: no inline style stays at the end.

It animates `opacity` and `translate`: put it on an element which does not set
its own.

The states of the components (hover, opening) stay in CSS, with the motion
utilities of the design tokens.

## Scripts

| Script              | Description                                |
| ------------------- | ------------------------------------------ |
| `bun run test`      | Unit tests of the tokens and the entrances |
| `bun run typecheck` | Type-checks the package                    |

The animations themselves are tested in a browser, by the play functions of
their stories (`apps/storybook/src/stories/motion`).

## License

[MIT](./LICENSE) © [Guillaume Catel](https://guillaumecatel.com)
