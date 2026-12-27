<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor, within } from 'storybook/test'

  import { m } from '../../translations/messages.js'
  import ShopPage from './shop/ShopPage.svelte'

  const { Story } = defineMeta({
    title: 'Examples/E-commerce',
    component: ShopPage,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Online shop of a fictional coffee roaster, Strand: uppercase labels, categories with their counts, a product grid of packshots and a bag in a `Drawer`, with a `NumberInput` per line and a live subtotal. The newsletter form validates the email on submit.',
        },
        story: { inline: false, iframeHeight: 900 },
      },
    },
    tags: ['autodocs'],
  })
</script>

<Story
  name="Default"
  play={async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    await expect(canvas.getAllByRole('heading', { level: 1 })).toHaveLength(1)

    // Categories filter the grid.
    const products = canvas.getByRole('list', {
      name: m.shop_results({ count: 11 }),
    })
    await expect(within(products).getAllByRole('listitem')).toHaveLength(11)
    const equipment = canvas.getByRole('button', {
      name: `${m.shop_category_equipment()} (3)`,
    })
    await userEvent.click(equipment)
    await expect(equipment).toHaveAttribute('aria-pressed', 'true')
    await expect(
      within(
        canvas.getByRole('list', { name: m.shop_results({ count: 3 }) }),
      ).getAllByRole('listitem'),
    ).toHaveLength(3)

    // Adding a product updates the bag.
    await userEvent.click(
      canvas.getByRole('button', {
        name: m.shop_add_named({ name: m.shop_grinder() }),
      }),
    )
    const bag = canvas.getByRole('button', { name: m.shop_bag({ count: 1 }) })
    await userEvent.click(bag)

    const drawer = within(
      await body.findByRole('dialog', { name: m.shop_bag({ count: 1 }) }),
    )
    await userEvent.click(
      drawer.getByRole('button', { name: 'increment value' }),
    )
    await waitFor(() =>
      expect(
        drawer.getByRole('spinbutton', {
          name: m.shop_quantity({ name: m.shop_grinder() }),
        }),
      ).toHaveValue('2'),
    )
    await expect(drawer.getByText(m.shop_shipping_free())).toBeVisible()

    await userEvent.click(
      drawer.getByRole('button', { name: m.common_close() }),
    )
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
    await expect(
      canvas.getByRole('button', { name: m.shop_bag({ count: 2 }) }),
    ).toBeVisible()
  }}
/>

<!-- The test runner has a fixed 1024px viewport: this story is for review in Storybook. -->
<Story
  name="Mobile"
  globals={{ viewport: { value: 'mobile1', isRotated: false } }}
/>
