import type { ComponentProps } from 'svelte'

import type ClearTrigger from './ClearTrigger.svelte'
import type Content from './Content.svelte'
import type Context from './Context.svelte'
import type Control from './Control.svelte'
import type Empty from './Empty.svelte'
import type Input from './Input.svelte'
import type Item from './Item.svelte'
import type ItemContext from './ItemContext.svelte'
import type ItemGroup from './ItemGroup.svelte'
import type ItemGroupLabel from './ItemGroupLabel.svelte'
import type ItemIndicator from './ItemIndicator.svelte'
import type ItemText from './ItemText.svelte'
import type Label from './Label.svelte'
import type List from './List.svelte'
import type Positioner from './Positioner.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Trigger from './Trigger.svelte'

export {
  createListCollection,
  useCombobox,
  useListCollection,
} from '@ark-ui/svelte/combobox'

export { default as ClearTrigger } from './ClearTrigger.svelte'
export { default as Content } from './Content.svelte'
export { default as Context } from './Context.svelte'
export { default as Control } from './Control.svelte'
export { default as Empty } from './Empty.svelte'
export { default as Input } from './Input.svelte'
export { default as Item } from './Item.svelte'
export { default as ItemContext } from './ItemContext.svelte'
export { default as ItemGroup } from './ItemGroup.svelte'
export { default as ItemGroupLabel } from './ItemGroupLabel.svelte'
export { default as ItemIndicator } from './ItemIndicator.svelte'
export { default as ItemText } from './ItemText.svelte'
export { default as Label } from './Label.svelte'
export { default as List } from './List.svelte'
export { default as Positioner } from './Positioner.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Trigger } from './Trigger.svelte'

export type ClearTriggerProps = ComponentProps<typeof ClearTrigger>
export type ContentProps = ComponentProps<typeof Content>
export type ContextProps = ComponentProps<typeof Context>
export type ControlProps = ComponentProps<typeof Control>
export type EmptyProps = ComponentProps<typeof Empty>
export type InputProps = ComponentProps<typeof Input>
export type ItemProps = ComponentProps<typeof Item>
export type ItemContextProps = ComponentProps<typeof ItemContext>
export type ItemGroupProps = ComponentProps<typeof ItemGroup>
export type ItemGroupLabelProps = ComponentProps<typeof ItemGroupLabel>
export type ItemIndicatorProps = ComponentProps<typeof ItemIndicator>
export type ItemTextProps = ComponentProps<typeof ItemText>
export type LabelProps = ComponentProps<typeof Label>
export type ListProps = ComponentProps<typeof List>
export type PositionerProps = ComponentProps<typeof Positioner>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type TriggerProps = ComponentProps<typeof Trigger>
