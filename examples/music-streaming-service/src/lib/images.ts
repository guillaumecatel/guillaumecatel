/**
 * Images of the Deezer CDN, at the size they show. Its addresses carry
 * their size and format (`…/250x250-000000-80-0-0.jpg`): it serves any
 * square up to 1500 pixels, in JPEG or WebP (no AVIF), so the browser picks
 * from a `srcset` and the server resizes nothing.
 */

const DEEZER_IMAGE =
  /^(https:\/\/[a-z0-9-]+\.dzcdn\.net\/images\/[a-z]+\/)([0-9a-f]*)\/\d+x\d+(-[0-9a-f]+-\d+-\d+-\d+)\.(?:jpg|webp|png)$/

/**
 * The hash of Deezer's default picture (the MD5 of an empty string). Its API
 * gives an address without a hash to an item without a picture: the CDN
 * serves that one at a single size, behind a redirect in a browser.
 */
const NO_PICTURE = 'd41d8cd98f00b204e9800998ecf8427e'

/** The largest square the CDN serves. */
export const MAX_SIZE = 1500

/**
 * Widths of a fluid image's candidates: a fixed ladder, so that the CDN and
 * the browser cache the same few files.
 */
export const WIDTHS = [160, 240, 320, 480, 640, 800, 960, 1280] as const

/** The fallback of a fluid image, for a browser without `srcset`. */
const FALLBACK_WIDTH = 320

export type ImageFormat = 'webp' | 'jpg'

export const isDeezerImage = (src: string) => DEEZER_IMAGE.test(src)

/**
 * A Deezer image at this size (pixels, capped to what the CDN serves) and
 * format; any other image as it is.
 */
export const resized = (
  src: string,
  size: number,
  format: ImageFormat = 'webp',
) => {
  const match = DEEZER_IMAGE.exec(src)
  if (!match) return src
  const [, base, hash, suffix] = match
  const side = Math.min(Math.round(size), MAX_SIZE)
  return `${base}${hash || NO_PICTURE}/${side}x${side}${suffix}.${format}`
}

/**
 * How an image shows: at a fixed width (a thumbnail, in CSS pixels), or
 * fluid, at the width its `sizes` says.
 */
export type ImageLayout = { width: number } | { sizes: string }

export interface ImageSources {
  src: string
  srcset?: string
  sizes?: string
}

/**
 * The attributes of an `<img>` for a Deezer image: WebP candidates for
 * screens of 1 to 3 device pixels per CSS pixel, a JPEG fallback. Any
 * other image keeps its address alone.
 */
export const imageSources = (
  src: string,
  layout: ImageLayout,
): ImageSources => {
  if (!isDeezerImage(src)) return { src }
  if ('width' in layout) {
    const srcset = [1, 2, 3]
      .map((density) => `${resized(src, layout.width * density)} ${density}x`)
      .join(', ')
    return { src: resized(src, layout.width, 'jpg'), srcset }
  }
  const srcset = WIDTHS.map((width) => `${resized(src, width)} ${width}w`).join(
    ', ',
  )
  return {
    src: resized(src, FALLBACK_WIDTH, 'jpg'),
    srcset,
    sizes: layout.sizes,
  }
}

/**
 * The widths of the cards (`<img sizes>`): in a shelf, the
 * `carousel.card-width` token; in a grid of `minItemWidth` `6xl` (8rem),
 * less than twice that, two columns on a phone.
 */
export const CARD_SIZES = {
  shelf: '10rem',
  grid: '(min-width: 40rem) 16rem, 50vw',
} as const

/**
 * The width of a page's cover (`PageHeader.Media`): the `space.7xl` token
 * (12rem), as tall as the header beside it on a wide screen.
 */
export const COVER_SIZES = '14rem'
