import type { ComponentProps } from 'svelte'

import type Body from './Body.svelte'
import type Caption from './Caption.svelte'
import type Cell from './Cell.svelte'
import type Header from './Header.svelte'
import type HeaderCell from './HeaderCell.svelte'
import type Root from './Root.svelte'
import type Row from './Row.svelte'

export { default as Body } from './Body.svelte'
export { default as Caption } from './Caption.svelte'
export { default as Cell } from './Cell.svelte'
export { default as Header } from './Header.svelte'
export { default as HeaderCell } from './HeaderCell.svelte'
export { default as Root } from './Root.svelte'
export { default as Row } from './Row.svelte'

export type BodyProps = ComponentProps<typeof Body>
export type CaptionProps = ComponentProps<typeof Caption>
export type CellProps = ComponentProps<typeof Cell>
export type HeaderProps = ComponentProps<typeof Header>
export type HeaderCellProps = ComponentProps<typeof HeaderCell>
export type RootProps = ComponentProps<typeof Root>
export type RowProps = ComponentProps<typeof Row>
