<script
  lang="ts"
  module
>
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps, Snippet } from 'svelte'

  import * as Breadcrumb from '@guillaumecatel/svelte/components/breadcrumb'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Breadcrumb.Root>

  const { Story } = defineMeta({
    title: 'Components/Breadcrumb',
    component: Breadcrumb.Root,
    parameters: {
      docs: {
        description: {
          component:
            'The path to the page: a `Root` (a navigation, named by `aria-label`), a `List` of `Item`s, each with a `Link`, then the `Page` itself, which is no link. A `Separator` goes between the items: a slash, or the icon given as children, mirrored in right-to-left text. Hidden from screen readers. The path wraps when it runs out of room.',
        },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet path(separator?: Snippet)}
  <Breadcrumb.List>
    <Breadcrumb.Item>
      <Breadcrumb.Link href="#home">{m.breadcrumb_home()}</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Separator children={separator} />
    <Breadcrumb.Item>
      <Breadcrumb.Link href="#projects"
        >{m.breadcrumb_projects()}</Breadcrumb.Link
      >
    </Breadcrumb.Item>
    <Breadcrumb.Separator children={separator} />
    <Breadcrumb.Item>
      <Breadcrumb.Page>{m.breadcrumb_page()}</Breadcrumb.Page>
    </Breadcrumb.Item>
  </Breadcrumb.List>
{/snippet}

{#snippet chevron()}
  <ChevronRightIcon />
{/snippet}

{#snippet template(args: Partial<Args>)}
  <Breadcrumb.Root
    aria-label={m.breadcrumb_label()}
    {...args}
  >
    {@render path()}
  </Breadcrumb.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('navigation', { name: m.breadcrumb_label() }),
    ).toBeVisible()
    await expect(canvas.getAllByRole('link')).toHaveLength(2)
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3)
    await expect(canvas.getByText(m.breadcrumb_page())).toHaveAttribute(
      'aria-current',
      'page',
    )
  }}
/>

<Story name="Icon separator">
  {#snippet template()}
    <Breadcrumb.Root aria-label={m.breadcrumb_label()}>
      {@render path(chevron)}
    </Breadcrumb.Root>
  {/snippet}
</Story>
