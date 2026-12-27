<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor, within } from 'storybook/test'

  import { m } from '../../translations/messages.js'
  import BlogSite from './blog/BlogSite.svelte'

  const { Story } = defineMeta({
    title: 'Examples/Blog',
    component: BlogSite,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Editorial blog of a fictional journal, Marginalia: a masthead, the featured article, a list of articles filtered by category and split into pages with `Pagination`, a most-read sidebar and a newsletter form. Dates follow the toolbar locale.',
        },
        story: { inline: false, iframeHeight: 900 },
      },
    },
    tags: ['autodocs'],
  })
</script>

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1)

    const articles = () =>
      within(
        canvas.getByRole('list', { name: m.blog_results({ count: 10 }) }),
      ).getAllByRole('article')

    // Four articles per page.
    await expect(articles()).toHaveLength(4)
    await userEvent.click(
      canvas.getByRole('button', { name: m.blog_next_page() }),
    )
    await expect(
      canvas.getByRole('button', { name: m.blog_page({ page: 2, total: 3 }) }),
    ).toHaveAttribute('aria-current', 'page')

    // A category resets the page and narrows the list.
    const notes = canvas.getByRole('button', {
      name: new RegExp(`^${m.blog_category_notes()}`),
    })
    await userEvent.click(notes)
    await expect(notes).toHaveAttribute('aria-pressed', 'true')
    await waitFor(() =>
      expect(
        within(
          canvas.getByRole('list', { name: m.blog_results({ count: 3 }) }),
        ).getAllByRole('article'),
      ).toHaveLength(3),
    )
    await expect(
      canvas.queryByRole('navigation', { name: m.blog_pagination() }),
    ).not.toBeInTheDocument()
  }}
/>

<!-- The test runner has a fixed 1024px viewport: this story is for review in Storybook. -->
<Story
  name="Mobile"
  globals={{ viewport: { value: 'mobile1', isRotated: false } }}
/>
