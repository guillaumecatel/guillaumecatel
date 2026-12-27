<script
  lang="ts"
  module
>
  import CheckIcon from '@lucide/svelte/icons/check'
  import StarIcon from '@lucide/svelte/icons/star'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'

  import * as FeatureList from '@guillaumecatel/svelte/components/feature-list'
  import * as Icons from '@guillaumecatel/svelte/utilities/icons'

  import { m } from '../../translations/messages.js'

  const features = () => [
    m.feature_list_projects(),
    m.feature_list_support(),
    m.feature_list_export(),
  ]

  const { Story } = defineMeta({
    title: 'Components/FeatureList',
    component: FeatureList.Root,
    parameters: {
      docs: {
        description: {
          component:
            'What something includes (a plan, a role), one checked line each. Its mark is the `check` of `Icons.Provider`, or its `indicator` snippet.',
        },
      },
    },
    tags: ['autodocs'],
  })
</script>

<Story
  name="Default"
  play={async ({ canvas }) => {
    const lines = canvas.getAllByRole('listitem')

    await expect(lines).toHaveLength(3)
    for (const line of lines)
      await expect(line.querySelector('svg')).toBeVisible()
  }}
>
  {#snippet template()}
    <Icons.Provider>
      {#snippet check()}
        <CheckIcon />
      {/snippet}
      <FeatureList.Root items={features()} />
    </Icons.Provider>
  {/snippet}
</Story>

<Story
  name="Own mark"
  play={async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.lucide-star')).toHaveLength(3)
  }}
>
  {#snippet template()}
    <div class="max-w-layout-2xs">
      <FeatureList.Root items={features()}>
        {#snippet indicator()}
          <StarIcon />
        {/snippet}
      </FeatureList.Root>
    </div>
  {/snippet}
</Story>
