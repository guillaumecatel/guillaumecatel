/**
 * The library in the browser, shared by every island: the sidebar, the
 * library page, the save and follow buttons. The server renders it from
 * its cookie (`#/lib/library`); the first island hydrated hands it over
 * (`initLibrary`), and every change writes the cookie back, so the next
 * page renders it as it is.
 *
 * Change it only through the actions below, and only in the browser.
 */
import { atom } from 'nanostores'

import type { LibraryItem } from '#/lib/catalog/types'
import { setCookie } from '#/lib/cookies'
import {
  LIBRARY_COOKIE,
  type LibraryRef,
  MAX_AGE,
  sameRef,
  serializeLibrary,
} from '#/lib/library'

/** `null` until an island hands over what the server rendered. */
export const library = atom<LibraryItem[] | null>(null)

/** What the server rendered, unless the store already holds it. */
export const initLibrary = (items: LibraryItem[]) => {
  if (library.get() === null) library.set(items)
}

const write = (items: LibraryItem[]) => {
  library.set(items)
  void setCookie(LIBRARY_COOKIE, serializeLibrary(items), MAX_AGE)
}

export const isSaved = (items: readonly LibraryItem[], ref: LibraryRef) =>
  items.some((item) => sameRef(item, ref))

/** Saves an item, the most recent first. */
export const save = (item: LibraryItem) => {
  const items = library.get() ?? []
  write([item, ...items.filter((other) => !sameRef(other, item))])
}

/** Puts back a library as it was (an undo). */
export const restore = (items: LibraryItem[]) => {
  write(items)
}

export const remove = (ref: LibraryRef) => {
  write((library.get() ?? []).filter((item) => !sameRef(item, ref)))
}
