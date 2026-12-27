<script
  lang="ts"
  module
>
  import XIcon from '@lucide/svelte/icons/x'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as TagsInput from '@guillaumecatel/svelte/components/tags-input'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof TagsInput.Root>

  const { Story } = defineMeta({
    title: 'Components/TagsInput',
    component: TagsInput.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A component that allows users to add tags to an input field.',
        },
      },
    },
    args: {
      onValueChange: fn(),
      onInputValueChange: fn(),
    },
    argTypes: {
      editable: {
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
  <TagsInput.Root
    {...args}
    translations={{ clearTriggerLabel: m.common_clear() }}
  >
    <TagsInput.Context>
      {#snippet render(tagsInput)}
        <TagsInput.Label>{m.combobox_frameworks()}</TagsInput.Label>
        <TagsInput.Control>
          {#each tagsInput().value as value, index (value)}
            <TagsInput.Item
              {index}
              {value}
            >
              <TagsInput.ItemPreview>
                <TagsInput.ItemText>{value}</TagsInput.ItemText>
                <TagsInput.ItemDeleteTrigger
                  ><XIcon /></TagsInput.ItemDeleteTrigger
                >
              </TagsInput.ItemPreview>
              <TagsInput.ItemInput />
            </TagsInput.Item>
          {/each}
          <TagsInput.Input placeholder={m.tags_input_add()} />
          <TagsInput.ClearTrigger>{m.common_clear()}</TagsInput.ClearTrigger>
        </TagsInput.Control>
        <TagsInput.HiddenInput />
      {/snippet}
    </TagsInput.Context>
  </TagsInput.Root>
{/snippet}

<Story
  name="Default"
  args={{ defaultValue: ['Svelte'] }}
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByPlaceholderText(m.tags_input_add()),
      'Vue{Enter}',
    )

    await expect(canvas.getByText('Vue')).toBeVisible()
    await expect(args.onValueChange).toHaveBeenCalledWith({
      value: ['Svelte', 'Vue'],
    })
  }}
/>

<Story
  name="Max tags"
  args={{ defaultValue: ['Svelte', 'Vue'], max: 3 }}
/>

<Story
  name="Editable tags"
  args={{ defaultValue: ['Svelte'], editable: true }}
/>

<Story
  name="Disabled"
  args={{ defaultValue: ['Svelte'], disabled: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByPlaceholderText(m.tags_input_add()),
      'Solid{Enter}',
    )

    await expect(canvas.getByTestId('value')).toHaveTextContent('React, Solid')
  }}
>
  {#snippet template(args)}
    {let value = $state(['React'])}

    <TagsInput.Root
      {...args}
      translations={{ clearTriggerLabel: m.common_clear() }}
      bind:value
    >
      <TagsInput.Label>{m.combobox_frameworks()}</TagsInput.Label>
      <TagsInput.Control>
        {#each value as tag, index (tag)}
          <TagsInput.Item
            {index}
            value={tag}
          >
            <TagsInput.ItemPreview>
              <TagsInput.ItemText>{tag}</TagsInput.ItemText>
            </TagsInput.ItemPreview>
          </TagsInput.Item>
        {/each}
        <TagsInput.Input placeholder={m.tags_input_add()} />
      </TagsInput.Control>
    </TagsInput.Root>
    <output data-testid="value">{value.join(', ')}</output>
  {/snippet}
</Story>
