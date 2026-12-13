import type { ComponentProps } from 'svelte'

import type Body from './Body.svelte'
import type Description from './Description.svelte'
import type Footer from './Footer.svelte'
import type Header from './Header.svelte'
import type Root from './Root.svelte'
import type Title from './Title.svelte'

export { default as Body } from './Body.svelte'
export { default as Description } from './Description.svelte'
export { default as Footer } from './Footer.svelte'
export { default as Header } from './Header.svelte'
export { default as Root } from './Root.svelte'
export { default as Title } from './Title.svelte'

export type BodyProps = ComponentProps<typeof Body>
export type DescriptionProps = ComponentProps<typeof Description>
export type FooterProps = ComponentProps<typeof Footer>
export type HeaderProps = ComponentProps<typeof Header>
export type RootProps = ComponentProps<typeof Root>
export type TitleProps = ComponentProps<typeof Title>
