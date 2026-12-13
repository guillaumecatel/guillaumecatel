import type { ComponentProps } from 'svelte'

import type Content from './Content.svelte'
import type Context from './Context.svelte'
import type Indicator from './Indicator.svelte'
import type Item from './Item.svelte'
import type Link from './Link.svelte'
import type List from './List.svelte'
import type Nav from './Nav.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type Title from './Title.svelte'

export { useToc } from '@ark-ui/svelte/toc'

export { default as Content } from './Content.svelte'
export { default as Context } from './Context.svelte'
export { default as Indicator } from './Indicator.svelte'
export { default as Item } from './Item.svelte'
export { default as Link } from './Link.svelte'
export { default as List } from './List.svelte'
export { default as Nav } from './Nav.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as Title } from './Title.svelte'

export type ContentProps = ComponentProps<typeof Content>
export type ContextProps = ComponentProps<typeof Context>
export type IndicatorProps = ComponentProps<typeof Indicator>
export type ItemProps = ComponentProps<typeof Item>
export type LinkProps = ComponentProps<typeof Link>
export type ListProps = ComponentProps<typeof List>
export type NavProps = ComponentProps<typeof Nav>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type TitleProps = ComponentProps<typeof Title>
