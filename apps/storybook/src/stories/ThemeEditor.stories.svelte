<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { strFromU8, unzipSync } from 'fflate'
  import { expect, fireEvent, spyOn, waitFor, within } from 'storybook/test'

  import { modifiers } from '@guillaumecatel/design-tokens/modifiers'

  import { arrowsOf } from '../helpers/play'
  import ThemeEditor from '../theme-editor/ThemeEditor.svelte'
  import { m } from '../translations/messages.js'
  import { getLocale, locales } from '../translations/runtime.js'

  /** Themes of the project, the default one first. */
  const themes: string[] =
    modifiers.find(({ name }) => name === 'theme')?.contexts ?? []
  const last = themes.at(-1) ?? ''
  /** A language in its own name: Français. */
  const nameOf = (locale: string) =>
    new Intl.DisplayNames([locale], { type: 'language' }).of(locale)

  const { Story } = defineMeta({
    title: 'Theme editor',
    component: ThemeEditor,
    parameters: { layout: 'fullscreen', controls: { disable: true } },
  })
</script>

<Story name="Theme editor" />

<!-- The stories below are tests, hidden from the sidebar: their play functions
     would open the editor on changed settings. -->
<Story
  name="Settings and export"
  tags={['!dev']}
  play={async ({ canvas, canvasElement, step, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    const light = canvas.getByRole('region', {
      name: m.theme_editor_form_preview_light(),
    })
    const button = within(light).getByRole('button', {
      name: m.theme_editor_create(),
    })
    const background = () => getComputedStyle(button).backgroundColor
    const select = (name: string) => canvas.getByRole('combobox', { name })
    const choose = async (name: string, option: string) => {
      await userEvent.click(select(name))
      await userEvent.click(await body.findByRole('option', { name: option }))
      // Closing the list gives the focus back to its trigger.
      await waitFor(() => expect(select(name)).toHaveFocus())
    }

    await step('The settings change the preview, not the editor', async () => {
      await expect(
        canvas.getByText(m.theme_editor_form_contrasts_pass()),
      ).toBeVisible()
      const exportButton = canvas.getByRole('button', {
        name: m.theme_editor_form_export(),
      })
      const editor = getComputedStyle(exportButton).backgroundColor
      const before = background()

      await choose(
        m.theme_editor_form_action(),
        m.theme_editor_form_action_accent(),
      )
      await waitFor(() => expect(background()).not.toBe(before))
      await expect(getComputedStyle(exportButton).backgroundColor).toBe(editor)

      const accent = background()
      const hue = canvas.getByRole('slider', {
        name: m.theme_editor_form_accent_hue(),
      })
      hue.focus()
      await userEvent.keyboard('{End}')
      await waitFor(() => expect(background()).not.toBe(accent))
    })

    await step('The animations play when they change', async () => {
      // The slow pace is the one of this theme.
      if (!themes.slice(1).includes('cherry-blossom')) return
      await userEvent.click(
        canvas.getByRole('button', { name: m.theme_editor_form_rhythm() }),
      )
      const demo = await canvas.findByRole('region', {
        name: m.theme_editor_form_demo(),
      })
      const slow = m.theme_editor_form_milliseconds({ value: 450 })
      await expect(within(demo).queryByText(slow)).toBeNull()
      await choose(m.theme_editor_form_pace(), m.theme_editor_form_pace_slow())
      await expect(within(demo).getAllByText(slow)).toHaveLength(2)
      await expect(demo).toHaveAttribute('data-moved', 'true')
      await userEvent.click(
        within(demo).getByRole('button', {
          name: m.theme_editor_form_demo_play(),
        }),
      )
      await expect(demo).toHaveAttribute('data-moved', 'false')
    })

    await step('Another base resets the settings', async () => {
      if (themes.length < 2) return
      await choose(m.theme_editor_form_base(), last)
      await expect(select(m.theme_editor_form_action())).toHaveTextContent(
        m.theme_editor_form_as_base(),
      )
      await expect(light).toHaveAttribute('data-theme', last)
    })

    await step('The name must be new', async () => {
      const name = canvas.getByRole('textbox', {
        name: m.theme_editor_form_name(),
      })
      await fireEvent.input(name, { target: { value: last } })
      await expect(
        await canvas.findByText(m.theme_editor_form_name_taken({ name: last })),
      ).toBeVisible()
      await userEvent.click(
        canvas.getByRole('button', { name: m.theme_editor_form_export() }),
      )
      await expect(name).toHaveFocus()
      await fireEvent.input(name, { target: { value: 'de-stijl' } })
    })

    await step('The export holds the files of the theme', async () => {
      await choose(
        m.theme_editor_form_action(),
        m.theme_editor_form_action_neutral(),
      )
      await userEvent.click(
        canvas.getByRole('button', { name: m.theme_editor_form_export() }),
      )
      const dialog = within(
        await body.findByRole('dialog', {
          name: m.theme_editor_form_export_title({ name: 'de-stijl' }),
        }),
      )
      await expect(
        dialog.getByRole('region', {
          name: m.theme_editor_form_export_context_code(),
        }),
      ).toHaveTextContent('themes/de-stijl/identity.tokens.json')

      const createUrl = spyOn(URL, 'createObjectURL')
      await userEvent.click(
        dialog.getByRole('button', {
          name: m.theme_editor_form_export_download({ file: 'de-stijl.zip' }),
        }),
      )
      const blob = createUrl.mock.calls[0]?.[0] as Blob
      createUrl.mockRestore()
      const files = unzipSync(new Uint8Array(await blob.arrayBuffer()))
      await expect(Object.keys(files)).toHaveLength(9)
      const scheme = files['de-stijl/light/standard.tokens.json']
      await expect(
        JSON.parse(strFromU8(scheme ?? new Uint8Array())).palette.action.light
          .solid.$value,
      ).toBe('{palette.neutral.950}')

      await userEvent.click(
        dialog.getByRole('button', { name: m.common_close() }),
      )
      await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
    })
  }}
/>

<Story
  name="Language"
  tags={['!dev']}
  play={async ({ canvas, canvasElement, userEvent }) => {
    const before = getLocale()
    const next = locales.find((locale) => locale !== before)
    // A project in one language has no switch.
    if (!next) return
    const hue = () =>
      canvas
        .getByRole('slider', { name: m.theme_editor_form_accent_hue() })
        .getAttribute('aria-valuenow')
    canvas
      .getByRole('slider', { name: m.theme_editor_form_accent_hue() })
      .focus()
    await userEvent.keyboard('{Home}')
    await waitFor(() => expect(hue()).toBe('0'))

    await userEvent.click(
      canvas.getByText(new RegExp(`^${nameOf(next)}$`, 'i')),
    )
    // The messages are now read in the other language.
    await expect(
      await canvas.findByRole('heading', {
        name: m.theme_editor_form_heading({}, { locale: next }),
      }),
    ).toBeVisible()
    await expect(
      canvas.getAllByText(m.theme_editor_title({}, { locale: next })),
    ).toHaveLength(2)
    await expect(canvasElement.ownerDocument.documentElement.lang).toBe(next)
    // The settings are kept.
    await expect(hue()).toBe('0')
  }}
/>

<!-- template:if theme:cherry-blossom -->
<Story
  name="Low contrasts"
  tags={['!dev']}
  play={async ({ canvas, canvasElement, userEvent }) => {
    const body = within(canvasElement.ownerDocument.body)
    await userEvent.click(
      canvas.getByRole('combobox', { name: m.theme_editor_form_base() }),
    )
    await userEvent.click(
      await body.findByRole('option', { name: 'cherry-blossom' }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole('combobox', { name: m.theme_editor_form_base() }),
      ).toHaveFocus(),
    )
    // White text on the accent: a green one is too bright at this lightness.
    const hue = canvas.getByRole('slider', {
      name: m.theme_editor_form_accent_hue(),
    })
    hue.focus()
    await userEvent.keyboard('{Home}')
    await userEvent.keyboard(
      `{Shift>}${arrowsOf(hue).toEnd.repeat(14)}{/Shift}`,
    )

    await expect(
      await canvas.findByRole('table', {
        name: m.theme_editor_form_contrasts_table(),
      }),
    ).toBeVisible()
  }}
/>
<!-- template:end -->
