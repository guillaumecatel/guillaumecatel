<script lang="ts">
  import DownloadIcon from '@lucide/svelte/icons/download'
  import XIcon from '@lucide/svelte/icons/x'

  import type {
    ThemeFiles,
    ThemeSettings,
  } from '@guillaumecatel/design-tokens/theme'
  import { families } from '@guillaumecatel/fonts'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Dialog from '@guillaumecatel/svelte/components/dialog'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../translations/messages.js'
  import { download, resolverSnippet, themeArchive } from './archive'

  interface Props {
    open: boolean
    name: string
    theme: ThemeFiles
    settings: ThemeSettings
    failures: number
    locale: string
    dir: 'ltr' | 'rtl'
  }

  let {
    open = $bindable(),
    name,
    theme,
    settings,
    failures,
    locale,
    dir,
  }: Props = $props()

  const fonts = $derived(
    [
      ...new Set([
        settings.text.name,
        settings.titles.name,
        settings.labels.name,
      ]),
    ]
      .map((typeface) => {
        const family = families.find((f) => f.name === typeface)
        if (!family) return `/* ${typeface} */`
        const stylesheet = family.variable
          ? family.slug
          : `${family.slug}-static`
        return `@import "@guillaumecatel/fonts/css/${stylesheet}";`
      })
      .join('\n'),
  )
</script>

{#snippet path(text: string)}
  <code
    dir="ltr"
    class="text-code-sm wrap-anywhere"
    >{text}</code
  >
{/snippet}

{#snippet code(label: string, text: string)}
  <section
    aria-label={label}
    class="flex flex-col items-start gap-sm rounded-element bg-surface-sunken p-md"
  >
    <pre
      dir="ltr"
      class="w-full whitespace-pre-wrap wrap-anywhere text-code-sm"
    >{text}</pre>
    <Button.Root
      size="sm"
      variant="outline"
      tone="neutral"
      onclick={() => navigator.clipboard.writeText(text)}
      >{m.common_copy()}</Button.Root
    >
  </section>
{/snippet}

<Dialog.Root
  bind:open
  size="lg"
>
  <Portal.Root>
    <Dialog.Backdrop />
    <Dialog.Positioner>
      <Dialog.Content
        lang={locale}
        {dir}
      >
        <Dialog.Title
          >{m.theme_editor_form_export_title({ name })}</Dialog.Title
        >
        <Dialog.Description>
          {failures
            ? m.theme_editor_form_export_refused({ count: failures })
            : m.theme_editor_form_export_ready()}
        </Dialog.Description>
        <ol
          class="flex min-w-0 list-decimal flex-col gap-lg ps-lg text-body-sm"
        >
          <li>
            <div class="flex flex-col items-start gap-sm">
              <p>{m.theme_editor_form_export_extract()}</p>
              {@render path('packages/design-tokens/src/themes')}
              <Button.Root
                onclick={() =>
                  download(themeArchive(name, theme), `${name}.zip`)}
              >
                <DownloadIcon />
                {m.theme_editor_form_export_download({ file: `${name}.zip` })}
              </Button.Root>
            </div>
          </li>
          <li>
            <div class="flex flex-col gap-sm">
              <p>{m.theme_editor_form_export_context()}</p>
              {@render path('packages/design-tokens/src/tokens.resolver.json')}
              {@render code(
                m.theme_editor_form_export_context_code(),
                resolverSnippet(name, theme),
              )}
            </div>
          </li>
          <li>
            <div class="flex flex-col gap-sm">
              <p>{m.theme_editor_form_export_fonts()}</p>
              {@render code(m.theme_editor_form_export_fonts_code(), fonts)}
            </div>
          </li>
          <li>
            <div class="flex flex-col gap-sm">
              <p>{m.theme_editor_form_export_build()}</p>
              {@render path('bun run build')}
            </div>
          </li>
        </ol>
        <Dialog.CloseTrigger aria-label={m.common_close()}
          ><XIcon /></Dialog.CloseTrigger
        >
      </Dialog.Content>
    </Dialog.Positioner>
  </Portal.Root>
</Dialog.Root>
