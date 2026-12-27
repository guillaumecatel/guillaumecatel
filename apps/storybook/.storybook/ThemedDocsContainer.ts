import {
  DocsContainer,
  type DocsContainerProps,
} from '@storybook/addon-docs/blocks'
import {
  createElement,
  type PropsWithChildren,
  useEffect,
  useState,
} from 'react'

import { modifiers } from '@guillaumecatel/design-tokens/modifiers'

import { createDocsTheme } from './docsTheme'

/*
 * Storybook renders the docs with React, once per page: re-create the docs
 * theme whenever the toolbar changes a modifier attribute on <html>, so the
 * page, the story frames and the args table follow the theme switch.
 *
 * The Language toolbar sets `lang` and `dir` on <html> for the stories and
 * their portalled content (dialogs, popovers, toasts). The docs themselves
 * (titles, descriptions, args table) are written in English: keep them left
 * to right; each story sets its own direction inside (see ThemeRoot).
 */
export const ThemedDocsContainer = (
  props: PropsWithChildren<DocsContainerProps>,
) => {
  const [theme, setTheme] = useState(createDocsTheme)

  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(createDocsTheme()))
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: modifiers.map(({ attribute }) => attribute),
    })
    return () => observer.disconnect()
  }, [])

  return createElement(
    'div',
    { lang: 'en', dir: 'ltr' },
    createElement(DocsContainer, { ...props, theme }),
  )
}
