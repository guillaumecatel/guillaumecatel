<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'

  import * as StepBar from '@guillaumecatel/svelte/components/step-bar'

  import { m } from '../../translations/messages.js'

  const { Story } = defineMeta({
    title: 'Components/StepBar',
    component: StepBar.Root,
    parameters: {
      docs: {
        description: {
          component:
            'How far along a short journey is (a form in a few screens): one mark per step, filled up to the current one. Its `label` says it in words. For steps with a name, or to go back to, use `Steps`; for an amount, `Progress`.',
        },
      },
    },
    args: { label: '', value: 2, count: 5 },
    argTypes: { label: { control: false } },
    tags: ['autodocs'],
  })
</script>

<Story
  name="Default"
  play={async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole('img', {
        name: m.step_bar_label({ value: 2, count: 5 }),
      }),
    ).toBeVisible()
    await expect(
      canvasElement.querySelectorAll('[data-state="complete"]'),
    ).toHaveLength(2)
    await expect(
      canvasElement.querySelectorAll('[data-state="incomplete"]'),
    ).toHaveLength(3)
  }}
>
  {#snippet template({ value, count })}
    <StepBar.Root
      {value}
      {count}
      label={m.step_bar_label({ value, count })}
    />
  {/snippet}
</Story>
