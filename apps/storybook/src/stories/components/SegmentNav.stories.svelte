<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'

  import * as SegmentNav from '@guillaumecatel/svelte/components/segment-nav'

  import { m } from '../../translations/messages.js'

  const { Story } = defineMeta({
    title: 'Components/SegmentNav',
    component: SegmentNav.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Two or three places as one control, the current one raised: pages, or parts of a page (`#pricing`). They are links; to choose a value, use `SegmentField`, and for panels of one page, `Tabs`.',
        },
      },
    },
    args: { label: '', links: [], current: '#billing' },
    argTypes: {
      label: { control: false },
      links: { control: false },
      current: {
        control: 'inline-radio',
        options: ['#profile', '#billing', '#team'],
      },
    },
    tags: ['autodocs'],
  })
</script>

<Story
  name="Default"
  play={async ({ args, canvas }) => {
    await expect(
      canvas.getByRole('navigation', { name: m.segment_nav_label() }),
    ).toBeVisible()
    await expect(
      canvas.getByRole('link', { name: m.segment_nav_billing() }),
    ).toHaveAttribute('aria-current', 'location')
    await expect(
      canvas.getByRole('link', { name: m.segment_nav_profile() }),
    ).not.toHaveAttribute('aria-current')
    await expect(args.current).toBe('#billing')
  }}
>
  {#snippet template({ current })}
    <SegmentNav.Root
      {current}
      label={m.segment_nav_label()}
      links={[
        { href: '#profile', label: m.segment_nav_profile() },
        { href: '#billing', label: m.segment_nav_billing() },
        { href: '#team', label: m.segment_nav_team() },
      ]}
    />
  {/snippet}
</Story>
