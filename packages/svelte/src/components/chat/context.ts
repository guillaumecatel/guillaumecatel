import { createContext } from 'svelte'

import type { Side } from '@guillaumecatel/recipes/components/chat'

interface GroupContext {
  readonly side: Side
}

const [getGroupContext, setGroupContext, hasGroupContext] =
  createContext<GroupContext>()

export { setGroupContext }

/**
 * Side of the group of the part: a part rendered without its group (an Astro
 * page renders each component on its own) is incoming.
 */
export const useSide = (): Side =>
  hasGroupContext() ? getGroupContext().side : 'incoming'
