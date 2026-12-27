<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Progress from '@guillaumecatel/svelte/components/progress'

  import { m } from '../../translations/messages.js'
  import { getLocale } from '../../translations/runtime.js'

  type Args = ComponentProps<typeof Progress.Root>

  const { Story } = defineMeta({
    title: 'Components/Progress',
    component: Progress.Root,
    parameters: {
      docs: {
        description: {
          component:
            'An element that shows either determinate or indeterminate progress.',
        },
      },
    },
    args: {
      min: 0,
      max: 100,
    },
    argTypes: {
      orientation: {
        control: { type: 'radio' },
        options: ['horizontal', 'vertical'],
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Progress.Root {...args}>
    <Progress.Label>{m.progress_upload()}</Progress.Label>
    <Progress.ValueText />
    <Progress.Track>
      <Progress.Range />
    </Progress.Track>
  </Progress.Root>
{/snippet}

<Story
  name="Default"
  args={{ defaultValue: 40 }}
  play={async ({ canvas }) => {
    // Ark UI names the progressbar with its value text, not with the label.
    const value = new Intl.NumberFormat(getLocale(), {
      style: 'percent',
    }).format(0.4)
    const progressbar = canvas.getByRole('progressbar', { name: value })

    await expect(progressbar).toHaveAttribute('aria-valuenow', '40')
    // Without children, the value text renders the formatted value.
    // (Testing Library reads the non-breaking space of French as a space).
    await expect(canvas.getByText(value.replace(/\s/g, ' '))).toBeVisible()
  }}
/>

<Story
  name="Indeterminate"
  args={{ defaultValue: null }}
/>

<Story
  name="Circular"
  args={{ defaultValue: 75 }}
>
  {#snippet template(args)}
    <Progress.Root {...args}>
      <Progress.Label>{m.progress_upload()}</Progress.Label>
      <Progress.Circle>
        <Progress.CircleTrack />
        <Progress.CircleRange />
      </Progress.Circle>
      <Progress.ValueText />
    </Progress.Root>
  {/snippet}
</Story>

<Story
  name="Status views"
  args={{ defaultValue: 100 }}
>
  {#snippet template(args)}
    <Progress.Root {...args}>
      <Progress.Label>{m.progress_upload()}</Progress.Label>
      <Progress.Track>
        <Progress.Range />
      </Progress.Track>
      <Progress.View state="loading">{m.progress_uploading()}</Progress.View>
      <Progress.View state="complete">{m.progress_complete()}</Progress.View>
    </Progress.Root>
  {/snippet}
</Story>

<Story
  name="Root provider"
  play={async ({ canvas }) => {
    // State lives in the hook, read outside the component.
    await expect(canvas.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '40',
    )
    await expect(canvas.getByTestId('state')).toHaveTextContent('40')
  }}
>
  {#snippet template()}
    {const api = Progress.useProgress({
      id: 'progress-provider',
      defaultValue: 40,
    })}

    <Progress.RootProvider value={api}>
      <Progress.Label>{m.progress_upload()}</Progress.Label>
      <Progress.ValueText />
      <Progress.Track>
        <Progress.Range />
      </Progress.Track>
    </Progress.RootProvider>
    <output data-testid="state">{api().percent}</output>
  {/snippet}
</Story>
