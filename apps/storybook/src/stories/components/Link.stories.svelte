<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Link from '@guillaumecatel/svelte/components/link'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Inline from '@guillaumecatel/svelte/layout/inline'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Link.Root>

  const { Story } = defineMeta({
    title: 'Components/Link',
    component: Link.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Text link. It takes the text style of its parent. `current` marks the link to the open page (`aria-current="page"`); `overlay` stretches it over its closest positioned ancestor, so a whole card or row is clickable with a single link; `target="_blank"` adds `rel="noopener noreferrer"`.',
        },
      },
    },
    args: { href: '#notes', tone: 'default', underline: 'always' },
    argTypes: {
      tone: {
        control: 'inline-radio',
        options: ['default', 'muted', 'accent'],
      },
      underline: {
        control: 'inline-radio',
        options: ['always', 'hover', 'none'],
      },
      current: { control: 'boolean' },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Text.Root>
    <Link.Root {...args}>{m.link_release_notes()}</Link.Root>
  </Text.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: m.link_release_notes() })
    await expect(link).toHaveAttribute('href', '#notes')
    await userEvent.tab()
    await expect(link).toHaveFocus()
  }}
/>

<Story
  name="New tab"
  args={{ target: '_blank' }}
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('link')).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    )
  }}
/>

<Story
  name="Navigation"
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('link', { name: m.link_home() }),
    ).toHaveAttribute('aria-current', 'page')
  }}
>
  {#snippet template()}
    <nav aria-label={m.link_main_nav()}>
      <Inline.Root gap="lg">
        <Text.Root variant="action-md">
          <Link.Root
            href="#home"
            tone="muted"
            underline="hover"
            current
            >{m.link_home()}</Link.Root
          >
        </Text.Root>
        <Text.Root variant="action-md">
          <Link.Root
            href="#library"
            tone="muted"
            underline="hover"
            >{m.link_library()}</Link.Root
          >
        </Text.Root>
      </Inline.Root>
    </nav>
  {/snippet}
</Story>
