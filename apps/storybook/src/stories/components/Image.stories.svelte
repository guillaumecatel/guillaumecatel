<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Image from '@guillaumecatel/svelte/components/image'
  import * as Inline from '@guillaumecatel/svelte/layout/inline'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Image.Root>

  const { Story } = defineMeta({
    title: 'Components/Image',
    component: Image.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Image with a ratio, cropped to fill it. `full` fills its container; `sm`, `md` and `lg` are square thumbnails (`size.avatar.*`). `alt` is required: an empty string marks a decorative image. Images load lazily.',
        },
      },
    },
    args: {
      src: '/images/slide-1.svg',
      alt: m.image_shapes(),
      ratio: 'landscape',
      size: 'full',
      shape: 'square',
      bordered: false,
    },
    argTypes: {
      ratio: {
        control: 'inline-radio',
        options: ['auto', 'square', 'landscape', 'portrait', 'video'],
      },
      size: { control: 'inline-radio', options: ['full', 'sm', 'md', 'lg'] },
      shape: {
        control: 'inline-radio',
        options: ['square', 'rounded', 'circle'],
      },
      bordered: { control: 'boolean' },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Image.Root
    {...args}
    loading="eager"
    class="max-w-layout-sm"
  />
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas }) => {
    await expect(canvas.getByRole('img', { name: args.alt })).toBeVisible()
  }}
/>

<Story name="Thumbnails">
  {#snippet template(args)}
    <Inline.Root gap="md">
      {#each ['sm', 'md', 'lg'] as const as size (size)}
        <Image.Root
          {...args}
          {size}
          ratio="square"
          loading="eager"
          bordered
        />
      {/each}
    </Inline.Root>
  {/snippet}
</Story>
