import { describe, expect, test } from 'bun:test'

import { imageSources, isDeezerImage, resized, WIDTHS } from './images'

const COVER =
  'https://cdn-images.dzcdn.net/images/cover/2e018122cb56986277102d2041a592c8/250x250-000000-80-0-0.jpg'
const at = (size: string, format = 'webp') =>
  `https://cdn-images.dzcdn.net/images/cover/2e018122cb56986277102d2041a592c8/${size}-000000-80-0-0.${format}`

describe('resized', () => {
  test('asks the CDN for the size and the format', () => {
    expect(resized(COVER, 96)).toBe(at('96x96'))
    expect(resized(COVER, 47.6, 'jpg')).toBe(at('48x48', 'jpg'))
  })

  test('stops at the largest size the CDN serves', () => {
    expect(resized(COVER, 3000)).toBe(at('1500x1500'))
  })

  test('leaves the other images as they are', () => {
    expect(isDeezerImage('/images/liked.svg')).toBe(false)
    expect(resized('/images/liked.svg', 96)).toBe('/images/liked.svg')
  })

  test("no picture: Deezer's default one, at the size", () => {
    const none =
      'https://cdn-images.dzcdn.net/images/misc//250x250-000000-80-0-0.jpg'
    expect(isDeezerImage(none)).toBe(true)
    expect(resized(none, 96)).toBe(
      'https://cdn-images.dzcdn.net/images/misc/d41d8cd98f00b204e9800998ecf8427e/96x96-000000-80-0-0.webp',
    )
  })
})

describe('imageSources', () => {
  test('a thumbnail: one candidate per screen density', () => {
    expect(imageSources(COVER, { width: 48 })).toEqual({
      src: at('48x48', 'jpg'),
      srcset: `${at('48x48')} 1x, ${at('96x96')} 2x, ${at('144x144')} 3x`,
    })
  })

  test('a fluid image: the widths of the ladder, and its sizes', () => {
    const sources = imageSources(COVER, { sizes: '10rem' })
    expect(sources.src).toBe(at('320x320', 'jpg'))
    expect(sources.sizes).toBe('10rem')
    expect(sources.srcset?.split(', ')).toHaveLength(WIDTHS.length)
    expect(sources.srcset).toStartWith(`${at('160x160')} 160w`)
  })

  test('another image: its address alone', () => {
    expect(imageSources('/images/liked.svg', { sizes: '10rem' })).toEqual({
      src: '/images/liked.svg',
    })
  })
})
