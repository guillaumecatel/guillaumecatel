<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'

  import * as SkipLink from '@guillaumecatel/svelte/components/skip-link'
  import * as Text from '@guillaumecatel/svelte/components/text'

  import { m } from '../../translations/messages.js'

  const { Story } = defineMeta({
    title: 'Components/SkipLink',
    component: SkipLink.Root,
    parameters: {
      docs: {
        description: {
          component:
            'The first link of a page: it takes the keyboard past the header, straight to the content, and shows only while it has the focus. Give the content `tabindex="-1"`, so it takes the focus in turn. Press Tab in the story to see it.',
        },
      },
    },
    tags: ['autodocs'],
  })
</script>

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: m.skip_link_label() })

    // Hidden, but there for the keyboard.
    await expect(link.offsetWidth).toBe(1)
    await userEvent.tab()
    await expect(link).toHaveFocus()
    await expect(link.offsetWidth).toBeGreaterThan(1)

    // It leads to an element that can take the focus. Not followed here: the
    // browser does it, and a link would unload the page of the tests.
    const main = canvas.getByRole('main')
    await expect(link).toHaveAttribute('href', `#${main.id}`)
    main.focus()
    await expect(main).toHaveFocus()
    await expect(link.offsetWidth).toBe(1)
  }}
>
  {#snippet template()}
    <SkipLink.Root href="#skip-link-main">{m.skip_link_label()}</SkipLink.Root>
    <main
      id="skip-link-main"
      tabindex="-1"
      class="outline-none"
    >
      <Text.Root>{m.skip_link_content()}</Text.Root>
    </main>
  {/snippet}
</Story>
