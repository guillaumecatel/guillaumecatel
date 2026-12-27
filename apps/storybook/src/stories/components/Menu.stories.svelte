<script
  lang="ts"
  module
>
  import CheckIcon from '@lucide/svelte/icons/check'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import CircleSmallIcon from '@lucide/svelte/icons/circle-small'
  import FilePlusIcon from '@lucide/svelte/icons/file-plus'
  import FolderOpenIcon from '@lucide/svelte/icons/folder-open'
  import Trash2Icon from '@lucide/svelte/icons/trash-2'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Menu from '@guillaumecatel/svelte/components/menu'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Menu.Root>

  const { Story } = defineMeta({
    title: 'Components/Menu',
    component: Menu.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A list of options that appears when a user interacts with a button.',
        },
      },
    },
    args: {
      onOpenChange: fn(),
      onSelect: fn(),
      onHighlightChange: fn(),
    },
    argTypes: {
      closeOnSelect: {
        control: { type: 'boolean' },
      },
      loopFocus: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Menu.Root {...args}>
    <Menu.Trigger>
      {m.menu_actions()}
      <Menu.Indicator aria-hidden="true"><ChevronDownIcon /></Menu.Indicator>
    </Menu.Trigger>
    <Portal.Root>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.ItemGroup>
            <Menu.ItemGroupLabel>{m.menu_file()}</Menu.ItemGroupLabel>
            <Menu.Item value="new"
              ><FilePlusIcon />{m.menu_new_file()}</Menu.Item
            >
            <Menu.Item value="open"
              ><FolderOpenIcon />{m.menu_open()}</Menu.Item
            >
            <Menu.Item
              value="delete"
              disabled
            >
              <Trash2Icon />{m.common_delete()}
            </Menu.Item>
          </Menu.ItemGroup>
          <Menu.Separator />
          <Menu.CheckboxItem
            value="wrap"
            checked={false}
          >
            <Menu.ItemIndicator aria-hidden="true"
              ><CheckIcon /></Menu.ItemIndicator
            >
            <Menu.ItemText>{m.menu_word_wrap()}</Menu.ItemText>
          </Menu.CheckboxItem>
          <Menu.Separator />
          <Menu.RadioItemGroup value="light">
            <Menu.ItemGroupLabel>{m.menu_theme()}</Menu.ItemGroupLabel>
            {#each ['light', 'dark'] as theme (theme)}
              <Menu.RadioItem value={theme}>
                <Menu.ItemIndicator aria-hidden="true"
                  ><CircleSmallIcon fill="currentColor" /></Menu.ItemIndicator
                >
                <Menu.ItemText
                  >{theme === 'light'
                    ? m.menu_theme_light()
                    : m.menu_theme_dark()}</Menu.ItemText
                >
              </Menu.RadioItem>
            {/each}
          </Menu.RadioItemGroup>
        </Menu.Content>
      </Menu.Positioner>
    </Portal.Root>
  </Menu.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(
      canvas.getByRole('button', { name: m.menu_actions() }),
    )

    await expect(await body.findByRole('menu')).toBeVisible()
    await userEvent.click(
      body.getByRole('menuitem', { name: m.menu_new_file() }),
    )

    await expect(args.onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ value: 'new' }),
    )
  }}
/>

<Story
  name="Placement"
  args={{ positioning: { placement: 'right-start' } }}
/>

<Story
  name="Keep open on select"
  args={{ closeOnSelect: false }}
/>

<Story name="Nested">
  {#snippet template(args)}
    <Menu.Root {...args}>
      <Menu.Trigger>{m.menu_actions()}</Menu.Trigger>
      <Portal.Root>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item value="new">{m.menu_new_file()}</Menu.Item>
            <Menu.Root>
              <Menu.TriggerItem>{m.common_share()}</Menu.TriggerItem>
              <Portal.Root>
                <Menu.Positioner>
                  <Menu.Content>
                    <Menu.Item value="email">{m.common_email()}</Menu.Item>
                    <Menu.Item value="link">{m.menu_copy_link()}</Menu.Item>
                  </Menu.Content>
                </Menu.Positioner>
              </Portal.Root>
            </Menu.Root>
          </Menu.Content>
        </Menu.Positioner>
      </Portal.Root>
    </Menu.Root>
  {/snippet}
</Story>

<Story name="Context menu">
  {#snippet template(args)}
    <Menu.Root {...args}>
      <Menu.ContextTrigger>{m.menu_right_click()}</Menu.ContextTrigger>
      <Portal.Root>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item value="copy">{m.common_copy()}</Menu.Item>
            <Menu.Item value="paste">{m.common_paste()}</Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Portal.Root>
    </Menu.Root>
  {/snippet}
</Story>
