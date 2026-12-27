<script
  lang="ts"
  module
>
  import StarIcon from '@lucide/svelte/icons/star'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as RatingGroup from '@guillaumecatel/svelte/components/rating-group'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof RatingGroup.Root>

  const { Story } = defineMeta({
    title: 'Components/RatingGroup',
    component: RatingGroup.Root,
    parameters: {
      docs: {
        description: {
          component: 'Allows users to rate items using a set of icons.',
        },
      },
    },
    args: {
      onValueChange: fn(),
      onHoverChange: fn(),
    },
    argTypes: {
      allowHalf: {
        control: { type: 'boolean' },
      },
      readOnly: {
        control: { type: 'boolean' },
      },
      disabled: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <RatingGroup.Root {...args}>
    <RatingGroup.Label>{m.rating_group_label()}</RatingGroup.Label>
    <RatingGroup.Control>
      <RatingGroup.Context>
        {#snippet render(ratingGroup)}
          {#each ratingGroup().items as index (index)}
            <RatingGroup.Item {index}>
              <RatingGroup.ItemContext>
                {#snippet render(item)}
                  <span aria-hidden="true"
                    ><StarIcon
                      fill={item().highlighted ? 'currentColor' : 'none'}
                    /></span
                  >
                {/snippet}
              </RatingGroup.ItemContext>
            </RatingGroup.Item>
          {/each}
        {/snippet}
      </RatingGroup.Context>
    </RatingGroup.Control>
    <RatingGroup.HiddenInput />
  </RatingGroup.Root>
{/snippet}

<Story
  name="Default"
  args={{ count: 5 }}
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getAllByRole('radio')[3] as HTMLElement)

    await expect(args.onValueChange).toHaveBeenCalledWith({ value: 4 })
  }}
/>

<Story
  name="Half stars"
  args={{ count: 5, allowHalf: true, defaultValue: 2.5 }}
/>

<Story
  name="Read only"
  args={{ count: 5, defaultValue: 3, readOnly: true }}
/>

<Story
  name="Disabled"
  args={{ count: 5, defaultValue: 3, disabled: true }}
/>
