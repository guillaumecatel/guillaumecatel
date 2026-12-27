<script lang="ts">
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import type { Snippet } from 'svelte'

  import { themes } from '@guillaumecatel/design-tokens/sources'
  import {
    BORDER_WIDTHS,
    PACES,
    type Pace,
    presetsIn,
    RHYTHMS,
    type Rhythm,
    type ThemeFiles,
    type ThemeSettings,
    TITLE_WEIGHTS,
    type Typeface,
  } from '@guillaumecatel/design-tokens/theme'
  import { families } from '@guillaumecatel/fonts'
  import * as Accordion from '@guillaumecatel/svelte/components/accordion'

  import { m } from '../translations/messages.js'
  import Choice from './Choice.svelte'
  import MotionDemo from './MotionDemo.svelte'
  import RangeField from './RangeField.svelte'
  import SwitchField from './SwitchField.svelte'

  interface Props {
    settings: ThemeSettings
    /** Settings of the base theme. */
    initial: ThemeSettings
    /** CSS colors of the ramps, lightest first. */
    ramps: { accent: string[]; neutral: string[] }
    /** Open groups. */
    groups: string[]
    /** Name of the base theme. */
    base: string
    theme: ThemeFiles
    /** CSS variables that turn the base theme into the new one. */
    style: string
  }

  let {
    settings = $bindable(),
    groups = $bindable(),
    initial,
    ramps,
    base,
    theme,
    style,
  }: Props = $props()

  const WEIGHTS = { regular: 400, medium: 500, semibold: 600, bold: 700 }
  const LINES = { sm: '1px', md: '2px', lg: '3px' }
  /** The stop after the largest corner makes pills. */
  const PILL = 26

  const typefaces = families.filter(({ fallback }) => fallback !== 'monospace')
  const typefaceOptions = typefaces.map(({ name }) => ({
    value: name,
    label: name,
  }))
  const weights = $derived(
    TITLE_WEIGHTS.filter((weight) =>
      typefaces
        .find(({ name }) => name === settings.titles.name)
        ?.weights.includes(WEIGHTS[weight] as 400),
    ),
  )

  const typeface = (name: string): Typeface => ({
    name,
    fallback:
      typefaces.find((family) => family.name === name)?.fallback === 'serif'
        ? 'serif'
        : 'sans-serif',
  })
  // Replaced, not changed in place: the editor derives it from the base theme.
  const update = (changes: Partial<ThemeSettings>) => {
    settings = { ...settings, ...changes }
  }
  function setTitles(name: string) {
    update({ titles: typeface(name) })
    // Some typefaces have a single weight.
    if (!weights.includes(settings.titleWeight))
      update({ titleWeight: weights[0] ?? 'regular' })
  }
  function setText(name: string) {
    // Titles and labels in the typeface of the text keep following it.
    const { text, titles, labels } = settings
    if (titles.name === text.name) setTitles(name)
    if (labels.name === text.name) update({ labels: typeface(name) })
    update({ text: typeface(name) })
  }

  const weightLabels = {
    regular: m.theme_editor_form_weight_regular,
    medium: m.theme_editor_form_weight_medium,
    semibold: m.theme_editor_form_weight_semibold,
    bold: m.theme_editor_form_weight_bold,
  }
  const rhythms: { value: Rhythm; label: string }[] = [
    { value: 'tight', label: m.theme_editor_form_spacing_tight() },
    { value: 'normal', label: m.theme_editor_form_spacing_normal() },
    { value: 'airy', label: m.theme_editor_form_spacing_airy() },
  ]
  const paces: { value: Pace; label: string }[] = [
    { value: 'brisk', label: m.theme_editor_form_pace_brisk() },
    { value: 'normal', label: m.theme_editor_form_pace_normal() },
    { value: 'slow', label: m.theme_editor_form_pace_slow() },
  ]
  /** Presets of the themes of the project, after the base when it matches none. */
  const presets = <Value extends string>(
    options: { value: Value; label: string }[],
    available: Value[],
    current: Value | 'base',
  ) => [
    ...(current === 'base'
      ? [{ value: 'base' as const, label: m.theme_editor_form_as_base() }]
      : []),
    ...options.filter(({ value }) => available.includes(value)),
  ]

  const degrees = (value: number) => `${Math.round(value)}°`
  const percent = (max: number) => (value: number) =>
    `${Math.round((value / max) * 100)}%`
  const pixels = (value: number) => `${value}px`
</script>

{#snippet group(value: string, title: string, help: string, content: Snippet)}
  <Accordion.Item {value}>
    <Accordion.ItemTrigger>
      <span>{title}</span>
      <Accordion.ItemIndicator><ChevronDownIcon /></Accordion.ItemIndicator>
    </Accordion.ItemTrigger>
    <Accordion.ItemContent>
      <div class="flex flex-col gap-xl py-2xs text-fg">
        <p class="text-body-sm">{help}</p>
        {@render content()}
      </div>
    </Accordion.ItemContent>
  </Accordion.Item>
{/snippet}

{#snippet ramp(colors: string[])}
  <div
    class="flex shrink-0 overflow-hidden rounded-element-sm border border-border"
    aria-hidden="true"
  >
    {#each colors as color, index (index)}
      <span
        class="h-lg flex-1"
        style:background={color}
      ></span>
    {/each}
  </div>
{/snippet}

{#snippet colors()}
  {@render ramp(ramps.accent)}
  <RangeField
    label={m.theme_editor_form_accent_hue()}
    helper={m.theme_editor_form_accent_hue_help()}
    value={settings.accent.hue}
    max={359}
    format={degrees}
    onchange={(hue) => update({ accent: { ...settings.accent, hue } })}
  />
  <RangeField
    label={m.theme_editor_form_accent_chroma()}
    helper={m.theme_editor_form_accent_chroma_help()}
    value={settings.accent.chroma}
    max={0.3}
    step={0.005}
    format={percent(0.3)}
    onchange={(chroma) => update({ accent: { ...settings.accent, chroma } })}
  />
  {@render ramp(ramps.neutral)}
  <RangeField
    label={m.theme_editor_form_neutral_hue()}
    helper={m.theme_editor_form_neutral_hue_help()}
    value={settings.neutral.hue}
    max={359}
    format={degrees}
    onchange={(hue) => update({ neutral: { ...settings.neutral, hue } })}
  />
  <RangeField
    label={m.theme_editor_form_neutral_chroma()}
    helper={m.theme_editor_form_neutral_chroma_help()}
    value={settings.neutral.chroma}
    max={0.06}
    step={0.001}
    format={percent(0.06)}
    onchange={(chroma) => update({ neutral: { ...settings.neutral, chroma } })}
  />
  <Choice
    label={m.theme_editor_form_action()}
    helper={m.theme_editor_form_action_help()}
    value={settings.action}
    options={[
      { value: 'base', label: m.theme_editor_form_as_base() },
      { value: 'neutral', label: m.theme_editor_form_action_neutral() },
      { value: 'accent', label: m.theme_editor_form_action_accent() },
    ]}
    onchange={(action) => update({ action })}
  />
{/snippet}

{#snippet typography()}
  <Choice
    label={m.theme_editor_form_text()}
    helper={m.theme_editor_form_text_help()}
    value={settings.text.name}
    options={typefaceOptions}
    onchange={setText}
  />
  <Choice
    label={m.theme_editor_form_titles()}
    helper={m.theme_editor_form_titles_help()}
    value={settings.titles.name}
    options={typefaceOptions}
    onchange={setTitles}
  />
  <Choice
    label={m.theme_editor_form_weight()}
    helper={m.theme_editor_form_weight_help()}
    value={settings.titleWeight}
    options={weights.map((value) => ({ value, label: weightLabels[value]() }))}
    onchange={(titleWeight) => update({ titleWeight })}
  />
  <Choice
    label={m.theme_editor_form_scale()}
    helper={m.theme_editor_form_scale_help()}
    value={String(settings.titleScale)}
    options={[
      { value: '-1', label: m.theme_editor_form_smaller() },
      { value: '0', label: m.theme_editor_form_as_base() },
      { value: '1', label: m.theme_editor_form_larger() },
    ]}
    onchange={(scale) =>
      update({ titleScale: Number(scale) as ThemeSettings['titleScale'] })}
  />
  <Choice
    label={m.theme_editor_form_labels()}
    helper={m.theme_editor_form_labels_help()}
    value={settings.labels.name}
    options={typefaceOptions}
    onchange={(name) => update({ labels: typeface(name) })}
  />
  <RangeField
    label={m.theme_editor_form_label_spacing()}
    helper={m.theme_editor_form_label_spacing_help()}
    value={settings.labelSpacing}
    max={0.2}
    step={0.01}
    format={(value) => `${Math.round(value * 100)}%`}
    onchange={(labelSpacing) => update({ labelSpacing })}
  />
  <SwitchField
    label={m.theme_editor_form_uppercase()}
    helper={m.theme_editor_form_uppercase_help()}
    checked={settings.labelCase === 'uppercase'}
    onchange={(checked) =>
      update({ labelCase: checked ? 'uppercase' : 'none' })}
  />
{/snippet}

{#snippet shapes()}
  <RangeField
    label={m.theme_editor_form_control_radius()}
    helper={m.theme_editor_form_control_radius_help()}
    value={settings.controlRadius === 'full' ? PILL : settings.controlRadius}
    max={PILL}
    step={2}
    format={(value) =>
      value === PILL ? m.theme_editor_form_pill() : pixels(value)}
    onchange={(value) =>
      update({ controlRadius: value === PILL ? 'full' : value })}
  />
  <RangeField
    label={m.theme_editor_form_surface_radius()}
    helper={m.theme_editor_form_surface_radius_help()}
    value={settings.surfaceRadius}
    max={32}
    step={2}
    format={pixels}
    onchange={(surfaceRadius) => update({ surfaceRadius })}
  />
  <RangeField
    label={m.theme_editor_form_element_radius()}
    helper={m.theme_editor_form_element_radius_help()}
    value={settings.elementRadius}
    max={24}
    step={2}
    format={pixels}
    onchange={(elementRadius) => update({ elementRadius })}
  />
  <Choice
    label={m.theme_editor_form_lines()}
    helper={m.theme_editor_form_lines_help()}
    value={settings.borderWidth}
    options={BORDER_WIDTHS.map((value) => ({ value, label: LINES[value] }))}
    onchange={(borderWidth) => update({ borderWidth })}
  />
  <RangeField
    label={m.theme_editor_form_focus()}
    helper={m.theme_editor_form_focus_help()}
    value={settings.focusWidth}
    max={5}
    min={2}
    format={pixels}
    onchange={(focusWidth) => update({ focusWidth })}
  />
  <SwitchField
    label={m.theme_editor_form_shadow()}
    helper={m.theme_editor_form_shadow_help()}
    checked={settings.cardShadow}
    onchange={(cardShadow) => update({ cardShadow })}
  />
{/snippet}

{#snippet rhythm()}
  <Choice
    label={m.theme_editor_form_spacing()}
    helper={m.theme_editor_form_spacing_help()}
    value={settings.rhythm}
    options={presets(rhythms, presetsIn(RHYTHMS, themes), initial.rhythm)}
    onchange={(rhythm) => update({ rhythm })}
  />
  <Choice
    label={m.theme_editor_form_pace()}
    helper={m.theme_editor_form_pace_help()}
    value={settings.pace}
    options={presets(paces, presetsIn(PACES, themes), initial.pace)}
    onchange={(pace) => update({ pace })}
  />
  <MotionDemo
    {base}
    {theme}
    {style}
  />
{/snippet}

<Accordion.Root
  multiple
  bind:value={groups}
>
  {@render group(
    'colors',
    m.theme_editor_form_colors(),
    m.theme_editor_form_colors_help(),
    colors,
  )}
  {@render group(
    'typography',
    m.theme_editor_form_typography(),
    m.theme_editor_form_typography_help(),
    typography,
  )}
  {@render group(
    'shapes',
    m.theme_editor_form_shapes(),
    m.theme_editor_form_shapes_help(),
    shapes,
  )}
  {@render group(
    'rhythm',
    m.theme_editor_form_rhythm(),
    m.theme_editor_form_rhythm_help(),
    rhythm,
  )}
</Accordion.Root>
