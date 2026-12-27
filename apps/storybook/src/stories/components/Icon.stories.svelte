<script
  lang="ts"
  module
>
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right'
  import StarIcon from '@lucide/svelte/icons/star'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Icon from '@guillaumecatel/svelte/components/icon'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Icon.Root>

  const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const

  const { Story } = defineMeta({
    title: 'Components/Icon',
    component: Icon.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Sizes an SVG with the `size.icon.*` tokens. The icon is decorative unless it has a `label`. Directional icons (arrows, chevrons) take `mirror` to point the other way in right-to-left text.',
        },
      },
    },
    args: { size: 'md', mirror: false },
    argTypes: {
      size: { control: 'inline-radio', options: SIZES },
      label: { control: 'text' },
      mirror: { control: 'boolean' },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet star()}
  <StarIcon fill="currentColor" />
{/snippet}

{#snippet template(args: Args)}
  <Icon.Root {...args}> {@render star()} </Icon.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[aria-hidden="true"]'),
    ).toBeTruthy()
  }}
/>

<Story
  name="Labelled"
  args={{ size: 'xl' }}
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('img', { name: m.icon_favorite() }),
    ).toBeVisible()
  }}
>
  {#snippet template(args)}
    <Icon.Root
      {...args}
      label={m.icon_favorite()}
    >
      {@render star()}
    </Icon.Root>
  {/snippet}
</Story>

<Story name="Sizes">
  {#snippet template(args)}
    <div class="flex items-end gap-md text-accent-fg">
      {#each SIZES as size (size)}
        <Icon.Root
          {...args}
          {size}
        >
          {@render star()}
        </Icon.Root>
      {/each}
    </div>
  {/snippet}
</Story>

<Story
  name="Mirrored"
  args={{ mirror: true }}
  play={async ({ canvas }) => {
    const [ltr, rtl] = canvas.getAllByRole('img', { name: m.icon_next() })
    if (!ltr || !rtl) throw new Error('Missing icons')
    await expect(getComputedStyle(ltr).scale).toBe('none')
    await expect(getComputedStyle(rtl).scale).not.toBe('none')
  }}
>
  {#snippet template(args)}
    <div class="flex flex-col gap-sm">
      {#each [
        { dir: 'ltr', label: m.icon_left_to_right() },
        { dir: 'rtl', label: m.icon_right_to_left() },
      ] as const as direction (direction.dir)}
        <p
          dir={direction.dir}
          class="flex items-center gap-sm text-body-md text-fg"
        >
          {direction.label}
          <Icon.Root
            {...args}
            label={m.icon_next()}
          >
            <ArrowRightIcon />
          </Icon.Root>
        </p>
      {/each}
    </div>
  {/snippet}
</Story>
