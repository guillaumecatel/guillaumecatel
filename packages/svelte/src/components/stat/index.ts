/**
 * One figure, what it measures and how it changed.
 *
 *   <Stat.Root>
 *     <Stat.Label>Visits</Stat.Label>
 *     <Stat.Value>1,280 <Stat.Unit>a day</Stat.Unit></Stat.Value>
 *     <Stat.Change tone="success">+12%</Stat.Change>
 *   </Stat.Root>
 *
 * To make the figure count up, attach `count` of `@guillaumecatel/motion` to an
 * element of the value.
 */
import type { ComponentProps } from 'svelte'

import type Change from './Change.svelte'
import type Label from './Label.svelte'
import type Root from './Root.svelte'
import type Unit from './Unit.svelte'
import type Value from './Value.svelte'

export { default as Change } from './Change.svelte'
export { default as Label } from './Label.svelte'
export { default as Root } from './Root.svelte'
export { default as Unit } from './Unit.svelte'
export { default as Value } from './Value.svelte'

export type ChangeProps = ComponentProps<typeof Change>
export type LabelProps = ComponentProps<typeof Label>
export type RootProps = ComponentProps<typeof Root>
export type UnitProps = ComponentProps<typeof Unit>
export type ValueProps = ComponentProps<typeof Value>
