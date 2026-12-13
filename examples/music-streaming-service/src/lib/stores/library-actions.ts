/**
 * Saves or removes an album, a playlist or an artist, and says so in a
 * toast, which can undo it. In the browser only.
 */
import type { LibraryItem } from '#/lib/catalog/types'
import { toaster } from '#/lib/toaster'
import { m } from '#/messages/messages'

import { isSaved, library, remove, restore, save } from './library'

/** Returns whether it is saved now. */
export const toggleInLibrary = (item: LibraryItem): boolean => {
  const before = library.get() ?? []
  const saved = !isSaved(before, item)
  if (saved) save(item)
  else remove(item)

  const artist = item.type === 'artist'
  const name = item.title
  toaster.create({
    title: artist
      ? saved
        ? m['examples.music-streaming-app.library.followed']({ name })
        : m['examples.music-streaming-app.library.unfollowed']({ name })
      : saved
        ? m['examples.music-streaming-app.library.added']()
        : m['examples.music-streaming-app.library.removed'](),
    description: artist ? undefined : name,
    type: 'info',
    action: {
      label: m['examples.music-streaming-app.library.undo'](),
      onClick: () => restore(before),
    },
  })
  return saved
}

/** Copies the address of the page, and says so. */
export const copyLink = async () => {
  try {
    if (!navigator.clipboard) throw new Error('Clipboard unavailable')
    await navigator.clipboard.writeText(location.href)
  } catch (error) {
    console.error('Could not copy the link:', error)
    toaster.create({
      title: m['examples.music-streaming-app.library.link_copy_failed'](),
      type: 'error',
    })
    return
  }
  toaster.create({
    title: m['examples.music-streaming-app.library.link_copied'](),
    type: 'info',
  })
}
