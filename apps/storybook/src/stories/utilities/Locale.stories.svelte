<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Locale from '@guillaumecatel/svelte/utilities/locale'

  import { m } from '../../translations/messages.js'
  import {
    baseLocale,
    getTextDirection,
    locales,
  } from '../../translations/runtime.js'

  // Another language than the one of the tests, from right to left if any.
  const translated =
    locales.find((locale) => getTextDirection(locale) === 'rtl') ??
    locales.find((locale) => locale !== baseLocale) ??
    baseLocale

  type Args = Omit<ComponentProps<typeof Locale.Provider>, 'children'>

  const { Story } = defineMeta({
    title: 'Utilities/Locale',
    component: Locale.Provider,
    parameters: {
      docs: {
        description: {
          component:
            'Sets the locale and the text direction of the components below it: date and number formatting, keyboard navigation and positioning follow it (`rtl` for Arabic). Storybook wraps every story in it, with the locale of the **Language** toolbar menu, which also translates the Paraglide messages.',
        },
      },
    },
    args: { locale: 'ar' },
    argTypes: {
      locale: { control: 'inline-radio', options: ['en', 'fr', 'ar'] },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet template(args: Args)}
  <Locale.Provider {...args}>
    {const context = Locale.useLocaleContext()}
    <dl class="grid grid-cols-2 gap-xs text-body-md text-fg">
      <dt>Locale</dt>
      <dd data-testid="locale">{context().locale}</dd>
      <dt>Direction</dt>
      <dd data-testid="dir">{context().dir}</dd>
    </dl>
  </Locale.Provider>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByTestId('locale')).toHaveTextContent('ar')
    await expect(canvas.getByTestId('dir')).toHaveTextContent('rtl')
  }}
/>

<Story
  name="Left to right"
  args={{ locale: 'fr' }}
  play={async ({ canvas }) => {
    await expect(canvas.getByTestId('dir')).toHaveTextContent('ltr')
  }}
/>

<Story
  name="Toolbar language"
  globals={{ locale: translated }}
  play={async ({ canvas, canvasElement }) => {
    const html = canvasElement.ownerDocument.documentElement
    // The Language menu translates the messages and sets lang and dir.
    await expect(html).toHaveAttribute('lang', translated)
    await expect(html).toHaveAttribute('dir', getTextDirection(translated))
    await expect(
      canvas.getByText(
        m.example_message({ username: 'Ada' }, { locale: translated }),
      ),
    ).toBeVisible()
  }}
>
  {#snippet template()}
    <p class="text-body-md text-fg">
      {m.example_message({ username: 'Ada' })}
    </p>
  {/snippet}
</Story>
