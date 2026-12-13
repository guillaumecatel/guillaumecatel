import type { ComponentProps } from 'svelte'

import type Item from './Item.svelte'
import type Link from './Link.svelte'
import type List from './List.svelte'
import type Page from './Page.svelte'
import type Root from './Root.svelte'
import type Separator from './Separator.svelte'

export { default as Item } from './Item.svelte'
export { default as Link } from './Link.svelte'
export { default as List } from './List.svelte'
export { default as Page } from './Page.svelte'
export { default as Root } from './Root.svelte'
export { default as Separator } from './Separator.svelte'

export type ItemProps = ComponentProps<typeof Item>
export type LinkProps = ComponentProps<typeof Link>
export type ListProps = ComponentProps<typeof List>
export type PageProps = ComponentProps<typeof Page>
export type RootProps = ComponentProps<typeof Root>
export type SeparatorProps = ComponentProps<typeof Separator>
