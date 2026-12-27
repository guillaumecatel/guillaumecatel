<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import { m } from '../../translations/messages.js'
  import ErpApp from './erp/ErpApp.svelte'

  type Args = ComponentProps<typeof ErpApp>

  const { Story } = defineMeta({
    title: 'Examples/ERP administration',
    component: ErpApp,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Responsive back-office screen composed from the components only: a resizable `Splitter` holds the navigation on wide screens (a `Drawer` on compact ones), with `Card`, `Progress`, `Select`, `Input`, `Badge`, `Pagination`, `Dialog`, `Field`, `NumberInput`, `Menu`, `Avatar`, `Toast` and a `Swap` theme toggle. Switch the theme, brand and density in the toolbar.',
        },
        story: { inline: false, iframeHeight: 720 },
      },
    },
    args: { layout: 'auto' },
    argTypes: {
      layout: {
        control: 'inline-radio',
        options: ['auto', 'split', 'stacked'],
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet template(args: Args)}
  <ErpApp {...args} />
{/snippet}

<Story name="Responsive" />

<Story
  name="Split pane"
  tags={['english']}
  args={{ layout: 'split' }}
  play={async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    // The navigation pane can be resized with the keyboard.
    const handle = canvas.getByRole('separator', {
      name: m.erp_resize_navigation(),
    })
    const before = handle.getAttribute('aria-valuenow')
    handle.focus()
    await userEvent.keyboard('{ArrowRight}')
    await waitFor(() =>
      expect(handle.getAttribute('aria-valuenow')).not.toBe(before),
    )

    // Search filters the orders.
    await userEvent.type(
      canvas.getByRole('searchbox', { name: m.common_search() }),
      'Bellevue',
    )
    const table = canvas.getByRole('table')
    const rows = within(table).getAllByRole('row').slice(1)
    await expect(rows.length).toBeGreaterThan(0)
    for (const row of rows) {
      await expect(row).toHaveTextContent('Hôtel Bellevue')
    }

    // A new order is added at the top of the list.
    await userEvent.clear(
      canvas.getByRole('searchbox', { name: m.common_search() }),
    )
    await userEvent.click(
      canvas.getByRole('button', { name: m.erp_new_order() }),
    )
    const dialog = await body.findByRole('dialog', {
      name: m.erp_new_order_title(),
    })
    await userEvent.type(
      within(dialog).getByRole('textbox', {
        name: new RegExp(m.erp_customer()),
      }),
      'Fromagerie Laurent',
    )
    await userEvent.click(
      within(dialog).getByRole('button', { name: m.erp_create_order() }),
    )
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
    await expect(
      within(canvas.getByRole('table')).getAllByRole('row')[1],
    ).toHaveTextContent('Fromagerie Laurent')
    // Ark UI fades the toast in once mounted.
    await waitFor(() =>
      expect(body.getByText(/Order SO-\d+ created/)).toBeVisible(),
    )

    // Navigation changes the page.
    await userEvent.click(
      canvas.getByRole('button', { name: m.erp_nav_inventory() }),
    )
    await expect(
      canvas.getByRole('button', { name: m.erp_nav_inventory() }),
    ).toHaveAttribute('aria-current', 'page')
    await expect(
      canvas.getByRole('main', { name: m.erp_nav_inventory() }),
    ).toBeVisible()
  }}
/>

<Story
  name="Compact screen"
  args={{ layout: 'stacked' }}
  play={async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)

    // The navigation lives in a drawer.
    await expect(
      canvas.queryByRole('navigation', { name: m.erp_main() }),
    ).toBeNull()
    await userEvent.click(
      canvas.getByRole('button', { name: m.erp_open_navigation() }),
    )
    const drawer = await body.findByRole('dialog', { name: m.erp_navigation() })
    await userEvent.click(
      within(drawer).getByRole('button', { name: m.erp_nav_customers() }),
    )
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
    await expect(
      canvas.getByRole('main', { name: m.erp_nav_customers() }),
    ).toBeVisible()
  }}
/>

<Story
  name="Mode toggle"
  args={{ layout: 'split' }}
  play={async ({ canvas, canvasElement, userEvent }) => {
    const html = canvasElement.ownerDocument.documentElement
    const initial = html.dataset.mode
    const toggle = canvas.getByRole('button', {
      name: m.mode_toggle_label(),
    })
    const dark = toggle.getAttribute('aria-pressed') === 'true'

    // The Swap turns the sun into a moon and the page follows.
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute('aria-pressed', String(!dark))
    await expect(html.dataset.mode).toBe(dark ? 'light' : 'dark')

    // Toggling back restores the toolbar mode.
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute('aria-pressed', String(dark))
    await expect(html.dataset.mode).toBe(initial ?? 'light')
  }}
/>
