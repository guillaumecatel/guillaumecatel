<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, waitFor } from 'storybook/test'

  import { modifiers, schemes } from '@guillaumecatel/design-tokens/modifiers'
  import * as Badge from '@guillaumecatel/svelte/components/badge'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Card from '@guillaumecatel/svelte/components/card'
  import * as Field from '@guillaumecatel/svelte/components/field'

  // One mode root per theme, in another mode and density each time.
  const themes = modifiers.find(({ name }) => name === 'theme')?.contexts ?? []
  const roots = themes.map((theme, index) => ({
    theme,
    mode: index % 2 ? 'dark' : 'light',
    density: index % 2 ? 'compact' : 'comfortable',
  }))

  const { Story } = defineMeta({
    title: 'Foundations/Themes',
    parameters: {
      docs: {
        description: {
          component:
            'A theme is an identity (`data-theme`); each one has a light and a dark mode (`data-mode`), in standard, high or low contrast (`data-contrast`). Density and motion combine with all of them. Any element with `data-mode` is a mode root: put the other attributes on it or on an ancestor.',
        },
      },
    },
    tags: ['visual'],
  })
</script>

{#snippet sample()}
  <Card.Root class="max-w-layout-sm">
    <Card.Header>
      <Card.Title>Invite your team</Card.Title>
      <Card.Description>They will get an email with a link.</Card.Description>
    </Card.Header>
    <Card.Body>
      <Field.Root>
        <Field.Label>Email</Field.Label>
        <Field.Input placeholder="name@company.com" />
      </Field.Root>
      <div class="flex gap-2xs">
        <Badge.Root tone="success">Active</Badge.Root>
        <Badge.Root tone="warning">Pending</Badge.Root>
        <Badge.Root tone="danger">Expired</Badge.Root>
      </div>
    </Card.Body>
    <Card.Footer>
      <Button.Root
        variant="ghost"
        tone="neutral"
        >Cancel</Button.Root
      >
      <Button.Root>Send invite</Button.Root>
    </Card.Footer>
  </Card.Root>
{/snippet}

<Story
  name="Current theme"
  play={async ({ globals }) => {
    // The toolbar globals are applied as data attributes on <html>.
    const root = document.documentElement
    await waitFor(() => {
      for (const { name, attribute } of modifiers) {
        expect(root.getAttribute(attribute)).toBe(globals[name])
      }
    })
  }}
>
  {#snippet template()}
    {@render sample()}
  {/snippet}
</Story>

<Story name="Modes and contrasts">
  {#snippet template()}
    <div class="grid gap-lg md:grid-cols-3">
      {#each schemes as { name, mode, contrast } (name)}
        <section
          data-mode={mode}
          data-contrast={contrast}
          aria-label={`${mode}, ${contrast} contrast`}
          class="flex flex-col gap-sm rounded-surface bg-bg-canvas p-lg text-fg"
        >
          <p class="text-caption text-fg-muted">
            data-mode="{mode}" data-contrast="{contrast}"
          </p>
          {@render sample()}
        </section>
      {/each}
    </div>
  {/snippet}
</Story>

<Story name="Nested mode roots">
  {#snippet template()}
    <div class="grid gap-lg md:grid-cols-3">
      {#each roots as root (root.theme)}
        <section
          data-theme={root.theme}
          data-mode={root.mode}
          data-density={root.density}
          aria-label={`${root.theme} theme, ${root.mode}, ${root.density}`}
          class="flex flex-col gap-sm rounded-surface bg-bg-canvas p-lg text-fg"
        >
          <p class="text-caption text-fg-muted">
            data-theme="{root.theme}" data-mode="{root.mode}" data-density="{root.density}"
          </p>
          {@render sample()}
        </section>
      {/each}
    </div>
  {/snippet}
</Story>
