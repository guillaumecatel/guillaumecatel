import type { ComponentProps } from 'svelte'

import type Branch from './Branch.svelte'
import type BranchContent from './BranchContent.svelte'
import type BranchControl from './BranchControl.svelte'
import type BranchIndentGuide from './BranchIndentGuide.svelte'
import type BranchIndicator from './BranchIndicator.svelte'
import type BranchText from './BranchText.svelte'
import type BranchTrigger from './BranchTrigger.svelte'
import type Context from './Context.svelte'
import type Item from './Item.svelte'
import type ItemIndicator from './ItemIndicator.svelte'
import type ItemText from './ItemText.svelte'
import type Label from './Label.svelte'
import type NodeCheckbox from './NodeCheckbox.svelte'
import type NodeCheckboxIndicator from './NodeCheckboxIndicator.svelte'
import type NodeContext from './NodeContext.svelte'
import type NodeProvider from './NodeProvider.svelte'
import type NodeRenameInput from './NodeRenameInput.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Tree from './Tree.svelte'

export {
  createFileTreeCollection,
  createTreeCollection,
  useTreeView,
} from '@ark-ui/svelte/tree-view'

export { default as Branch } from './Branch.svelte'
export { default as BranchContent } from './BranchContent.svelte'
export { default as BranchControl } from './BranchControl.svelte'
export { default as BranchIndentGuide } from './BranchIndentGuide.svelte'
export { default as BranchIndicator } from './BranchIndicator.svelte'
export { default as BranchText } from './BranchText.svelte'
export { default as BranchTrigger } from './BranchTrigger.svelte'
export { default as Context } from './Context.svelte'
export { default as Item } from './Item.svelte'
export { default as ItemIndicator } from './ItemIndicator.svelte'
export { default as ItemText } from './ItemText.svelte'
export { default as Label } from './Label.svelte'
export { default as NodeCheckbox } from './NodeCheckbox.svelte'
export { default as NodeCheckboxIndicator } from './NodeCheckboxIndicator.svelte'
export { default as NodeContext } from './NodeContext.svelte'
export { default as NodeProvider } from './NodeProvider.svelte'
export { default as NodeRenameInput } from './NodeRenameInput.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Tree } from './Tree.svelte'

export type BranchProps = ComponentProps<typeof Branch>
export type BranchContentProps = ComponentProps<typeof BranchContent>
export type BranchControlProps = ComponentProps<typeof BranchControl>
export type BranchIndentGuideProps = ComponentProps<typeof BranchIndentGuide>
export type BranchIndicatorProps = ComponentProps<typeof BranchIndicator>
export type BranchTextProps = ComponentProps<typeof BranchText>
export type BranchTriggerProps = ComponentProps<typeof BranchTrigger>
export type ContextProps = ComponentProps<typeof Context>
export type ItemProps = ComponentProps<typeof Item>
export type ItemIndicatorProps = ComponentProps<typeof ItemIndicator>
export type ItemTextProps = ComponentProps<typeof ItemText>
export type LabelProps = ComponentProps<typeof Label>
export type NodeCheckboxProps = ComponentProps<typeof NodeCheckbox>
export type NodeCheckboxIndicatorProps = ComponentProps<
  typeof NodeCheckboxIndicator
>
export type NodeContextProps = ComponentProps<typeof NodeContext>
export type NodeProviderProps = ComponentProps<typeof NodeProvider>
export type NodeRenameInputProps = ComponentProps<typeof NodeRenameInput>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type TreeProps = ComponentProps<typeof Tree>
