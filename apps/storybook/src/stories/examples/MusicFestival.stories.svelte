<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor } from 'storybook/test'

  import { m } from '../../translations/messages.js'
  import FestivalSite from './festival/FestivalSite.svelte'
  import { price } from './shared/format'

  const { Story } = defineMeta({
    title: 'Examples/Music festival',
    component: FestivalSite,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Website of a fictional music festival, Dérive: a poster headline in `display-xl`, a `Marquee` of every artist, the line-up by day in `Tabs`, passes ordered with `NumberInput` and a live total, and the practical information with an `Accordion` FAQ.',
        },
        story: { inline: false, iframeHeight: 900 },
      },
    },
    tags: ['autodocs'],
  })
</script>

<Story
  name="Default"
  tags={['english']}
  play={async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1)

    // The line-up changes with the day.
    const saturday = canvas.getByRole('tab', { name: /^Saturday/ })
    await userEvent.click(saturday)
    await expect(saturday).toHaveAttribute('aria-selected', 'true')
    await waitFor(() =>
      expect(
        canvas.getByRole('tabpanel', { name: /^Saturday/ }),
      ).toHaveTextContent('Basalt'),
    )

    // Passes add up in the order summary.
    await userEvent.click(
      canvas.getAllByRole('button', { name: 'increment value' })[1] as Element,
    )
    await expect(
      canvas.getByRole('spinbutton', {
        name: m.festival_quantity({ pass: m.festival_pass_weekend() }),
      }),
    ).toHaveValue('1')
    await waitFor(() =>
      expect(canvas.getByText(price(189), { selector: 'dd' })).toBeVisible(),
    )

    // FAQ answers expand.
    const question = canvas.getByRole('button', {
      name: m.festival_faq_refund(),
    })
    await userEvent.click(question)
    await expect(question).toHaveAttribute('aria-expanded', 'true')
  }}
/>

<!-- The test runner has a fixed 1024px viewport: this story is for review in Storybook. -->
<Story
  name="Mobile"
  globals={{ viewport: { value: 'mobile1', isRotated: false } }}
/>
