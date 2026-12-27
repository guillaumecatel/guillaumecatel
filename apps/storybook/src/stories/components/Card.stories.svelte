<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Card from '@guillaumecatel/svelte/components/card'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Card.Root>

  const { Story } = defineMeta({
    title: 'Components/Card',
    component: Card.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Contained surface. Its padding follows the density (`inset.*` tokens). `Card.Title` is an `h3` by default: set its `level` to fit the outline. Parts rendered without their root (an Astro page renders each component on its own) keep their default styles.',
        },
      },
    },
    args: { variant: 'outline', size: 'md' },
    argTypes: {
      variant: {
        control: 'inline-radio',
        options: ['outline', 'elevated', 'filled'],
      },
      size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Card.Root
    {...args}
    class="max-w-layout-sm"
  >
    <Card.Header>
      <Card.Title>{m.card_storage_title()}</Card.Title>
      <Card.Description>{m.card_storage_description()}</Card.Description>
    </Card.Header>
    <Card.Body>{m.card_storage_body()}</Card.Body>
    <Card.Footer>
      <Button.Root
        variant="ghost"
        tone="neutral"
        >{m.common_later()}</Button.Root
      >
      <Button.Root>{m.card_upgrade()}</Button.Root>
    </Card.Footer>
  </Card.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: m.card_storage_title() }),
    ).toBeVisible()
  }}
/>

<Story
  name="Elevated"
  args={{ variant: 'elevated' }}
/>

<Story
  name="Filled"
  args={{ variant: 'filled' }}
/>

<Story
  name="Parts without root"
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { level: 2, name: m.card_storage_title() }),
    ).toHaveClass('text-heading-sm')
  }}
>
  {#snippet template()}
    <div class="flex max-w-layout-sm flex-col gap-(--ds-card-gap)">
      <Card.Header>
        <Card.Title level={2}>{m.card_storage_title()}</Card.Title>
        <Card.Description>{m.card_storage_description()}</Card.Description>
      </Card.Header>
      <Card.Body>{m.card_storage_body()}</Card.Body>
    </div>
  {/snippet}
</Story>
