import { describe, expect, test } from 'bun:test'

import { dropOrphanPreloads } from './server-islands'

const preload = (href: string) =>
  `<link rel="preload" as="fetch" href="${href}" crossorigin="anonymous">`
const island = (url: string) =>
  `<script type="module">let response = await fetch("${url}", { headers });</script>`

describe('dropOrphanPreloads', () => {
  test('keeps the preloads of the islands the page fetches', () => {
    const html = `<head>${preload('/_server-islands/Shelf?e=A&amp;p=B')}</head><body>${island('/_server-islands/Shelf?e=A&p=B')}</body>`
    expect(dropOrphanPreloads(html)).toBe(html)
  })

  test('drops the preloads no island fetches', () => {
    const kept = preload('/_server-islands/Account?e=A&amp;p=')
    const html = `<head>${kept}${preload('/_server-islands/Account?e=Z&amp;p=')}</head><body>${island('/_server-islands/Account?e=A&p=')}</body>`
    expect(dropOrphanPreloads(html)).toBe(
      `<head>${kept}</head><body>${island('/_server-islands/Account?e=A&p=')}</body>`,
    )
  })

  test('drops the preloads of the islands fetched later', () => {
    const account = preload('/_server-islands/Account?e=A&amp;p=')
    const html = `<head>${account}${preload('/_server-islands/Shelf?e=B&amp;p=')}</head><body>${island('/_server-islands/Account?e=A&p=')}${island('/_server-islands/Shelf?e=B&p=')}</body>`
    expect(dropOrphanPreloads(html, ['Shelf'])).toBe(
      `<head>${account}</head><body>${island('/_server-islands/Account?e=A&p=')}${island('/_server-islands/Shelf?e=B&p=')}</body>`,
    )
  })

  test('leaves the other preloads and pages alone', () => {
    const font = '<link rel="preload" as="font" href="/font.woff2">'
    expect(dropOrphanPreloads(`<head>${font}</head>`)).toBe(
      `<head>${font}</head>`,
    )
    const fetch = preload('/api/queue')
    const html = `<head>${fetch}${preload('/_server-islands/X?e=1')}</head>`
    expect(dropOrphanPreloads(html)).toBe(`<head>${fetch}</head>`)
  })
})
