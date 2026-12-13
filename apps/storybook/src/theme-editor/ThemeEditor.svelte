<script lang="ts">
  import {
    foundation,
    schemes,
    themes,
  } from '@guillaumecatel/design-tokens/sources'
  import {
    contrastFailures,
    createTheme,
    rampColors,
    settingsOf,
    type ThemeSettings,
    themeNameError,
    themeVariables,
  } from '@guillaumecatel/design-tokens/theme'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Field from '@guillaumecatel/svelte/components/field'
  import * as SegmentGroup from '@guillaumecatel/svelte/components/segment-group'
  import * as Locale from '@guillaumecatel/svelte/utilities/locale'

  import { m } from '../translations/messages.js'
  import {
    getLocale,
    getTextDirection,
    type Locale as LocaleName,
    locales,
    setLocale,
  } from '../translations/runtime.js'
  import Choice from './Choice.svelte'
  import ContrastReport from './ContrastReport.svelte'
  import ExportDialog from './ExportDialog.svelte'
  import Preview from './Preview.svelte'
  import Settings from './Settings.svelte'

  const sources = { themes, foundation }
  const names = Object.keys(themes)
  const filesOf = (name: string) => themes[name] ?? {}

  const NAME_ERRORS = {
    empty: m.theme_editor_form_name_empty,
    format: m.theme_editor_form_name_format,
    taken: m.theme_editor_form_name_taken,
  }
  const MODES = {
    light: m.theme_editor_form_preview_light,
    dark: m.theme_editor_form_preview_dark,
  }
  const CONTRASTS = {
    standard: m.theme_editor_form_contrast_standard,
    high: m.theme_editor_form_contrast_high,
    low: m.theme_editor_form_contrast_low,
  }

  let base = $state(names[0] ?? '')
  let name = $state('my-theme')
  let contrast = $state<string | null>('standard')
  let exporting = $state(false)
  let nameInput = $state<HTMLInputElement | null>(null)

  const initial = $derived(settingsOf(filesOf(base), sources))
  // Back to the settings of the base when it changes.
  let settings = $derived<ThemeSettings>(initial)

  const theme = $derived(createTheme(filesOf(base), settings, sources))
  const variables = $derived(themeVariables(filesOf(base), theme, foundation))
  const failures = $derived(contrastFailures(theme, foundation, schemes))
  const nameError = $derived(themeNameError(name, names))

  const style = $derived(
    Object.entries(variables)
      .map(([variable, value]) => `${variable}: ${value}`)
      .join('; '),
  )

  let groups = $state(['colors'])

  // Starts in the language of the toolbar, then has its own: changing the
  // toolbar renders the story again and would lose the settings.
  let locale = $state<LocaleName>(getLocale())
  const dir = $derived(getTextDirection(locale))
  function changeLocale(value: string | null) {
    const next = locales.find((name) => name === value)
    if (!next || next === locale) return
    setLocale(next, { reload: false })
    // Also for what is rendered in a portal, outside the editor.
    document.documentElement.lang = next
    document.documentElement.dir = getTextDirection(next)
    locale = next
  }
  const languageName = (name: string) => {
    const label = new Intl.DisplayNames([name], { type: 'language' }).of(name)
    return label
      ? label.charAt(0).toLocaleUpperCase(name) + label.slice(1)
      : name
  }
</script>

<Locale.Provider {locale}>
  <div
    lang={locale}
    {dir}
    class="flex min-h-dvh flex-col bg-bg-canvas text-body-md text-fg lg:h-dvh lg:flex-row"
  >
    <div
      class="flex w-full shrink-0 flex-col gap-xl border-border p-lg max-lg:border-b lg:w-auto lg:max-w-layout-sm lg:basis-1/3 lg:overflow-y-auto lg:border-e"
    >
      {#if locales.length > 1}
        <!-- Outside of the blocks below, rendered again in each language: the
             focus stays on the switch. -->
        <SegmentGroup.Root
          size="sm"
          orientation="horizontal"
          value={locale}
          onValueChange={({ value }) => changeLocale(value)}
        >
          <SegmentGroup.Label
            >{m.theme_editor_form_language({}, { locale })}</SegmentGroup.Label
          >
          <SegmentGroup.Indicator />
          {#each locales as name (name)}
            <SegmentGroup.Item
              value={name}
              lang={name}
            >
              <SegmentGroup.ItemText
                >{languageName(name)}</SegmentGroup.ItemText
              >
              <SegmentGroup.ItemControl />
              <SegmentGroup.ItemHiddenInput />
            </SegmentGroup.Item>
          {/each}
        </SegmentGroup.Root>
      {/if}

      {#key locale}
        <div class="flex flex-col gap-sm">
          <h1 class="text-heading-lg text-fg-heading">
            {m.theme_editor_form_heading()}
          </h1>
          <p class="text-body-sm text-fg-muted">
            {m.theme_editor_form_intro()}
          </p>
        </div>
        <Field.Root invalid={nameError !== undefined}>
          <Field.Label>{m.theme_editor_form_name()}</Field.Label>
          <Field.Input
            bind:ref={nameInput}
            bind:value={name}
            dir="ltr"
            autocomplete="off"
            spellcheck={false}
          />
          <Field.HelperText>{m.theme_editor_form_name_help()}</Field.HelperText>
          <Field.ErrorText
            >{nameError && NAME_ERRORS[nameError]({ name })}</Field.ErrorText
          >
        </Field.Root>
        <Choice
          label={m.theme_editor_form_base()}
          helper={m.theme_editor_form_base_help()}
          value={base}
          options={names.map((value) => ({ value, label: value }))}
          onchange={(value) => (base = value)}
        />
        <Settings
          bind:settings
          bind:groups
          {initial}
          {base}
          {theme}
          {style}
          ramps={{
            accent: rampColors(theme, 'brand'),
            neutral: rampColors(theme, 'neutral'),
          }}
        />
        <div class="flex flex-wrap gap-sm">
          <Button.Root
            onclick={() => {
              if (nameError) nameInput?.focus()
              else exporting = true
            }}
            >{m.theme_editor_form_export()}</Button.Root
          >
          <Button.Root
            variant="ghost"
            tone="neutral"
            onclick={() => (settings = initial)}
            >{m.theme_editor_form_reset()}</Button.Root
          >
        </div>
      {/key}
    </div>

    {#key locale}
      <div class="flex min-w-0 flex-1 flex-col gap-lg p-lg lg:overflow-y-auto">
        <div class="flex flex-wrap items-center justify-between gap-md">
          <div class="flex flex-col gap-2xs">
            <h2 class="text-heading-sm text-fg-heading">
              {m.theme_editor_form_preview()}
            </h2>
            <p class="text-body-sm text-fg-muted">
              {m.theme_editor_form_preview_help()}
            </p>
          </div>
          <SegmentGroup.Root
            size="sm"
            orientation="horizontal"
            bind:value={contrast}
          >
            <SegmentGroup.Label
              >{m.theme_editor_form_contrast()}</SegmentGroup.Label
            >
            <SegmentGroup.Indicator />
            {#each Object.entries(CONTRASTS) as [value, label] (value)}
              <SegmentGroup.Item {value}>
                <SegmentGroup.ItemText>{label()}</SegmentGroup.ItemText>
                <SegmentGroup.ItemControl />
                <SegmentGroup.ItemHiddenInput />
              </SegmentGroup.Item>
            {/each}
          </SegmentGroup.Root>
        </div>

        <div
          class="grid shrink-0 overflow-hidden rounded-surface border border-border md:grid-cols-2"
        >
          {#each Object.entries(MODES) as [mode, label] (mode)}
            <Preview
              label={label()}
              theme={base}
              {mode}
              contrast={contrast ?? 'standard'}
              {style}
            />
          {/each}
        </div>

        <h2 class="text-heading-sm text-fg-heading">
          {m.theme_editor_form_contrasts()}
        </h2>
        <ContrastReport {failures} />
      </div>

      <ExportDialog
        bind:open={exporting}
        {name}
        {theme}
        {settings}
        failures={failures.length}
        {locale}
        {dir}
      />
    {/key}
  </div>
</Locale.Provider>
