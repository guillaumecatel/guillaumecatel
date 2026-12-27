import type { ComponentProps } from 'svelte'

import type Body from './Body.svelte'
import type Content from './Content.svelte'
import type Expanded from './Expanded.svelte'
import type Footer from './Footer.svelte'
import type Header from './Header.svelte'
import type Label from './Label.svelte'
import type Main from './Main.svelte'
import type Panel from './Panel.svelte'
import type Root from './Root.svelte'
import type Sidebar from './Sidebar.svelte'

export type { Breakpoint } from '@guillaumecatel/recipes/layout/shell'

export { default as Body } from './Body.svelte'
export { default as Content } from './Content.svelte'
export { default as Expanded } from './Expanded.svelte'
export { default as Footer } from './Footer.svelte'
export { default as Header } from './Header.svelte'
export { default as Label } from './Label.svelte'
export { default as Main } from './Main.svelte'
export { default as Panel } from './Panel.svelte'
export { default as Root } from './Root.svelte'
export { default as Sidebar } from './Sidebar.svelte'

export type BodyProps = ComponentProps<typeof Body>
export type ContentProps = ComponentProps<typeof Content>
export type ExpandedProps = ComponentProps<typeof Expanded>
export type FooterProps = ComponentProps<typeof Footer>
export type HeaderProps = ComponentProps<typeof Header>
export type LabelProps = ComponentProps<typeof Label>
export type MainProps = ComponentProps<typeof Main>
export type PanelProps = ComponentProps<typeof Panel>
export type RootProps = ComponentProps<typeof Root>
export type SidebarProps = ComponentProps<typeof Sidebar>
