import { createContext } from 'svelte'

import type { treeView } from '@guillaumecatel/recipes/components/tree-view'

type Slots = ReturnType<typeof treeView>

export const [getTreeViewVariants, setTreeViewVariants] = createContext<{
  readonly slots: Slots
}>()

export const useTreeViewVariants = getTreeViewVariants
