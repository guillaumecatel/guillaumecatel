<script lang="ts">
  /**
   * The settings: the design system's choices (theme, mode, contrast,
   * density, motion) and the language. A change shows at once (the attributes of
   * `<html>`) and is kept in the `preferences` cookie, which the server
   * reads to render the next page in it (see `#/lib/preferences`). The
   * language is the URL's: choosing one loads the page at its address.
   */
  import * as Item from '@guillaumecatel/svelte/components/item'
  import * as Section from '@guillaumecatel/svelte/components/section'
  import * as SegmentGroup from '@guillaumecatel/svelte/components/segment-group'
  import * as Separator from '@guillaumecatel/svelte/components/separator'
  import * as Switch from '@guillaumecatel/svelte/components/switch'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'
  import AppLocale from '#/components/AppLocale.svelte'

  import { setCookie } from '#/lib/cookies'
  import {
    CONTRASTS,
    DENSITIES,
    MAX_AGE,
    MODES,
    PREFERENCES_COOKIE,
    type Preferences,
    preferenceAttributes,
    serializePreferences,
    THEMES,
  } from '#/lib/preferences'
  import { m } from '#/messages/messages'
  import {
    getLocale,
    type Locale,
    locales,
    localizeHref,
  } from '#/messages/runtime'

  interface Props {
    /** The preferences the server read from the cookie. */
    initial: Preferences
  }

  const { initial }: Props = $props()

  // The page owns them from here: the cookie only seeds the first render.
  // svelte-ignore state_referenced_locally
  let preferences = $state({ ...initial })

  const id = $props.id()

  /** A choice: its label beside its control, or above it on a phone. */
  const ROW = {
    direction: { base: 'column', sm: 'row' },
    align: { base: 'stretch', sm: 'center' },
    gap: 'sm',
  } as const

  const labels = {
    theme: {
      // template:if theme:bauhaus
      bauhaus: m['examples.music-streaming-app.settings.theme_bauhaus'],
      // template:end
      // template:if theme:cherry-blossom
      'cherry-blossom':
        m['examples.music-streaming-app.settings.theme_cherry_blossom'],
      // template:end
      // template:if theme:mondrian
      mondrian: m['examples.music-streaming-app.settings.theme_mondrian'],
      // template:end
    },
    mode: {
      system: m['examples.music-streaming-app.settings.mode_system'],
      light: m['examples.music-streaming-app.settings.mode_light'],
      dark: m['examples.music-streaming-app.settings.mode_dark'],
    },
    contrast: {
      system: m['examples.music-streaming-app.settings.contrast_system'],
      high: m['examples.music-streaming-app.settings.contrast_high'],
      low: m['examples.music-streaming-app.settings.contrast_low'],
    },
    density: {
      comfortable:
        m['examples.music-streaming-app.settings.density_comfortable'],
      compact: m['examples.music-streaming-app.settings.density_compact'],
    },
  } as const

  /** Each language in its own words: whoever reads it, finds theirs. */
  const LANGUAGES: Record<Locale, string> = {
    fr: 'Français', // template:only locale:fr
    en: 'English', // template:only locale:en
    ar: 'العربية', // template:only locale:ar
  }

  const apply = (next: Preferences) => {
    preferences = next
    const root = document.documentElement
    for (const [name, value] of Object.entries(preferenceAttributes(next))) {
      if (value === undefined) root.removeAttribute(name)
      else root.setAttribute(name, value)
    }
    void setCookie(PREFERENCES_COOKIE, serializePreferences(next), MAX_AGE)
  }

  const choose = <K extends keyof Preferences>(
    name: K,
    value: Preferences[K],
  ) => {
    apply({ ...preferences, [name]: value })
  }

  const changeLanguage = (locale: Locale) => {
    if (locale === getLocale()) return
    // A full load: every message of the page changes, and its direction.
    location.assign(localizeHref('/settings', { locale }))
  }
</script>

{#snippet content(name: string, title: string, hint: string)}
  <Item.Content>
    <Item.Title
      as="h3"
      id="{id}-{name}"
    >
      <Text.Root
        as="span"
        variant="action-md"
      >
        {title}
      </Text.Root>
    </Item.Title>
    <Item.Description id="{id}-{name}-hint">{hint}</Item.Description>
  </Item.Content>
{/snippet}

{#snippet segments(
  name: keyof typeof labels,
  values: readonly string[],
  labelledby: string,
  describedby: string,
  onchange: (value: string) => void,
  value: string,
)}
  <SegmentGroup.Root
    orientation="horizontal"
    {value}
    onValueChange={(details) => {
      if (details.value) onchange(details.value)
    }}
    aria-labelledby={labelledby}
    aria-describedby={describedby}
  >
    <SegmentGroup.Indicator />
    {#each values as option (option)}
      <SegmentGroup.Item value={option}>
        <SegmentGroup.ItemText>
          {(labels[name] as Record<string, () => string>)[option]?.() ?? option}
        </SegmentGroup.ItemText>
        <SegmentGroup.ItemControl />
        <SegmentGroup.ItemHiddenInput />
      </SegmentGroup.Item>
    {/each}
  </SegmentGroup.Root>
{/snippet}

<AppLocale>
  <Stack.Root gap="2xl">
    <Section.Root>
      <Section.Header>
        <Section.Title as="h2"
          >{m[
            'examples.music-streaming-app.settings.appearance'
          ]()}</Section.Title
        >
      </Section.Header>
      <Stack.Root gap="sm">
        <Stack.Root {...ROW}>
          {@render content(
            'theme',
            m['examples.music-streaming-app.settings.theme'](),
            m['examples.music-streaming-app.settings.theme_hint'](),
          )}
          <Item.Actions>
            {@render segments(
              'theme',
              THEMES,
              `${id}-theme`,
              `${id}-theme-hint`,
              (value) => choose('theme', value as Preferences['theme']),
              preferences.theme,
            )}
          </Item.Actions>
        </Stack.Root>
        <Separator.Root />
        <Stack.Root {...ROW}>
          {@render content(
            'mode',
            m['examples.music-streaming-app.settings.mode'](),
            m['examples.music-streaming-app.settings.mode_hint'](),
          )}
          <Item.Actions>
            {@render segments(
              'mode',
              MODES,
              `${id}-mode`,
              `${id}-mode-hint`,
              (value) => choose('mode', value as Preferences['mode']),
              preferences.mode,
            )}
          </Item.Actions>
        </Stack.Root>
        <Separator.Root />
        <Stack.Root {...ROW}>
          {@render content(
            'contrast',
            m['examples.music-streaming-app.settings.contrast'](),
            m['examples.music-streaming-app.settings.contrast_hint'](),
          )}
          <Item.Actions>
            {@render segments(
              'contrast',
              CONTRASTS,
              `${id}-contrast`,
              `${id}-contrast-hint`,
              (value) => choose('contrast', value as Preferences['contrast']),
              preferences.contrast,
            )}
          </Item.Actions>
        </Stack.Root>
        <Separator.Root />
        <Stack.Root {...ROW}>
          {@render content(
            'density',
            m['examples.music-streaming-app.settings.density'](),
            m['examples.music-streaming-app.settings.density_hint'](),
          )}
          <Item.Actions>
            {@render segments(
              'density',
              DENSITIES,
              `${id}-density`,
              `${id}-density-hint`,
              (value) => choose('density', value as Preferences['density']),
              preferences.density,
            )}
          </Item.Actions>
        </Stack.Root>
        <Separator.Root />
        <Item.Root>
          {@render content(
            'motion',
            m['examples.music-streaming-app.settings.motion'](),
            m['examples.music-streaming-app.settings.motion_hint'](),
          )}
          <Item.Actions>
            <Switch.Root
              checked={preferences.motion === 'reduced'}
              onCheckedChange={(details) => {
                choose('motion', details.checked ? 'reduced' : 'system')
              }}
            >
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
              <Switch.HiddenInput
                aria-labelledby="{id}-motion"
                aria-describedby="{id}-motion-hint"
              />
            </Switch.Root>
          </Item.Actions>
        </Item.Root>
      </Stack.Root>
    </Section.Root>

    <Section.Root>
      <Section.Header>
        <Section.Title as="h2"
          >{m[
            'examples.music-streaming-app.settings.language'
          ]()}</Section.Title
        >
      </Section.Header>
      <Stack.Root {...ROW}>
        {@render content(
          'language',
          m['examples.music-streaming-app.settings.language'](),
          m['examples.music-streaming-app.settings.language_hint'](),
        )}
        <Item.Actions>
          <SegmentGroup.Root
            orientation="horizontal"
            value={getLocale()}
            onValueChange={(details) => {
              if (details.value) changeLanguage(details.value as Locale)
            }}
            aria-labelledby="{id}-language"
            aria-describedby="{id}-language-hint"
          >
            <SegmentGroup.Indicator />
            {#each locales as locale (locale)}
              <SegmentGroup.Item value={locale}>
                <SegmentGroup.ItemText lang={locale}>
                  {LANGUAGES[locale]}
                </SegmentGroup.ItemText>
                <SegmentGroup.ItemControl />
                <SegmentGroup.ItemHiddenInput />
              </SegmentGroup.Item>
            {/each}
          </SegmentGroup.Root>
        </Item.Actions>
      </Stack.Root>
    </Section.Root>
  </Stack.Root>
</AppLocale>
