<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Spinner from '@guillaumecatel/svelte/components/spinner'

  type Args = ComponentProps<typeof Spinner.Root>

  const SIZES = ['sm', 'md', 'lg'] as const
  const TONES = ['accent', 'muted', 'current'] as const

  const { Story } = defineMeta({
    title: 'Components/Spinner',
    component: Spinner.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Loading indicator, announced to assistive technologies as a status with its `label`.',
        },
      },
    },
    args: { size: 'md', tone: 'accent', label: 'Loading' },
    argTypes: {
      size: { control: 'inline-radio', options: SIZES },
      tone: { control: 'inline-radio', options: TONES },
      label: { control: 'text' },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Spinner.Root {...args} />
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('status')).toHaveTextContent('Loading')
  }}
/>

<Story name="Sizes">
  {#snippet template(args)}
    <div class="flex items-center gap-md">
      {#each SIZES as size (size)}
        <Spinner.Root
          {...args}
          {size}
        />
      {/each}
    </div>
  {/snippet}
</Story>

<Story name="Tones">
  {#snippet template(args)}
    <div class="flex items-center gap-md">
      {#each TONES as tone (tone)}
        <Spinner.Root
          {...args}
          {tone}
        />
      {/each}
    </div>
  {/snippet}
</Story>
