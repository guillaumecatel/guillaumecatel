<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Text from '@guillaumecatel/svelte/components/text'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Text.Root>

  const VARIANTS = [
    'body-lg',
    'body-md',
    'body-sm',
    'action-lg',
    'action-md',
    'action-sm',
    'label-lg',
    'label-md',
    'label-sm',
    'caption',
    'overline',
    'code-xl',
    'code-md',
    'code-sm',
  ] as const
  const TONES = [
    'default',
    'muted',
    'subtle',
    'accent',
    'danger',
    'warning',
    'success',
    'info',
  ] as const
  const LENGTHS = [71, 608, 1311, 2948] as const

  /** Seconds as `m:ss`. */
  const duration = (seconds: number) =>
    `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

  const { Story } = defineMeta({
    title: 'Components/Text',
    component: Text.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Applies a text style and a tone. Every tone meets 4.5:1 on every surface.',
        },
      },
    },
    args: {
      as: 'p',
      variant: 'body-md',
      tone: 'default',
      truncate: false,
      numeric: false,
    },
    argTypes: {
      as: {
        control: 'select',
        options: ['p', 'span', 'div', 'label', 'strong', 'em', 'small', 'code'],
      },
      variant: { control: 'select', options: VARIANTS },
      tone: { control: 'select', options: TONES },
      truncate: { control: 'boolean' },
      numeric: { control: 'boolean' },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Text.Root {...args}>{m.text_pangram()}</Text.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByText(m.text_pangram())).toBeVisible()
  }}
/>

<Story name="Variants">
  {#snippet template(args)}
    <div class="flex max-w-layout-xl flex-col gap-sm">
      {#each VARIANTS as variant (variant)}
        <Text.Root
          {...args}
          {variant}
          >{variant}: The quick brown fox jumps over the lazy dog.</Text.Root
        >
      {/each}
    </div>
  {/snippet}
</Story>

<Story name="Tones">
  {#snippet template(args)}
    <div class="flex max-w-layout-xl flex-col gap-sm">
      {#each TONES as tone (tone)}
        <Text.Root
          {...args}
          {tone}
          >{m.text_tone({ tone })}</Text.Root
        >
      {/each}
    </div>
  {/snippet}
</Story>

<Story
  name="Truncate"
  args={{ truncate: true }}
  play={async ({ canvas }) => {
    const text = canvas.getByText(m.text_pangram())
    // The full text stays available; only its rendering is cut.
    await expect(text.scrollWidth).toBeGreaterThan(text.clientWidth)
  }}
>
  {#snippet template(args)}
    <div class="flex w-(--ds-space-7xl) flex-col">
      <Text.Root {...args}>{m.text_pangram()}</Text.Root>
    </div>
  {/snippet}
</Story>

<Story
  name="Numeric"
  args={{ numeric: true, variant: 'caption', tone: 'muted' }}
>
  {#snippet template(args)}
    <div class="flex flex-col items-end gap-3xs">
      <Text.Root variant="overline">{m.text_numeric()}</Text.Root>
      {#each LENGTHS as length (length)}
        <Text.Root {...args}>{duration(length)}</Text.Root>
      {/each}
    </div>
  {/snippet}
</Story>
