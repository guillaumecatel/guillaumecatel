<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Toc from '@guillaumecatel/svelte/components/toc'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Toc.Root>

  const sections = [
    { value: 'introduction', title: m.toc_introduction, depth: 2 },
    { value: 'installation', title: m.toc_installation, depth: 2 },
    { value: 'configuration', title: m.toc_configuration, depth: 3 },
    { value: 'usage', title: m.toc_usage, depth: 2 },
    { value: 'theming', title: m.toc_theming, depth: 3 },
    { value: 'conclusion', title: m.toc_conclusion, depth: 2 },
  ]

  const { Story } = defineMeta({
    title: 'Components/Toc',
    component: Toc.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A navigation component that tracks and highlights the active section as users scroll through document content.',
        },
      },
    },
    args: {
      items: sections.map(({ value, depth }) => ({ value, depth })),
      onActiveChange: fn(),
    },
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet template(args: Args)}
  {let contentEl = $state<HTMLElement | null>(null)}

  <!-- `scrollEl` is the element that scrolls: the TOC tracks its headings. -->
  <Toc.Root
    {...args}
    scrollEl={() => contentEl}
    class="h-[24rem]"
  >
    <Toc.Content
      bind:ref={contentEl}
      class="gap-lg pe-md"
    >
      {#each sections as section (section.value)}
        <section class="flex flex-col gap-xs">
          <svelte:element
            this={section.depth === 2 ? 'h2' : 'h3'}
            id={section.value}
            class={section.depth === 2
              ? 'text-heading-sm text-fg'
              : 'text-heading-xs text-fg'}
          >
            {section.title()}
          </svelte:element>
          {#each [0, 1, 2] as paragraph (paragraph)}
            <p class="text-body-md text-fg-muted">
              {m.toc_paragraph({ section: section.title().toLowerCase() })}
            </p>
          {/each}
        </section>
      {/each}
    </Toc.Content>

    <!-- The title names the navigation landmark. -->
    <Toc.Nav>
      <Toc.Title>{m.toc_title()}</Toc.Title>
      <Toc.List>
        <Toc.Indicator />
        {#each sections as section (section.value)}
          <Toc.Item item={{ value: section.value, depth: section.depth }}>
            <Toc.Link href="#{section.value}">{section.title()}</Toc.Link>
          </Toc.Item>
        {/each}
      </Toc.List>
    </Toc.Nav>
  </Toc.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const nav = canvas.getByRole('navigation', { name: m.toc_title() })
    await expect(nav).toBeVisible()

    const link = canvas.getByRole('link', { name: m.toc_conclusion() })
    await expect(link).toHaveAttribute('href', '#conclusion')

    // The link scrolls the content in place, without navigating.
    await userEvent.click(link)

    await waitFor(() =>
      expect(link).toHaveAttribute('aria-current', 'location'),
    )
  }}
/>
