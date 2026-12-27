<script
  lang="ts"
  module
>
  import CheckIcon from '@lucide/svelte/icons/check'
  import FolderPlusIcon from '@lucide/svelte/icons/folder-plus'
  import UsersIcon from '@lucide/svelte/icons/users'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as TaskList from '@guillaumecatel/svelte/components/task-list'
  import * as Icons from '@guillaumecatel/svelte/utilities/icons'

  import { m } from '../../translations/messages.js'

  const { Story } = defineMeta({
    title: 'Components/TaskList',
    component: TaskList.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A few things to do to get started, side by side, each with its action, checked once done. The mark of a task done is the `check` of `Icons.Provider`, or its `doneIcon`; `doneLabel` says it in words.',
        },
      },
    },
    tags: ['autodocs'],
  })
</script>

<script lang="ts">
  let invited = $state(false)
</script>

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole('heading', {
        name: `${m.task_list_photo()} ${m.task_list_done()}`,
      }),
    ).toBeVisible()

    await userEvent.click(
      canvas.getByRole('button', { name: m.task_list_invite_action() }),
    )
    await expect(
      canvas.getByRole('heading', {
        name: `${m.task_list_invite()} ${m.task_list_done()}`,
      }),
    ).toBeVisible()
    await expect(
      canvas.queryByRole('button', { name: m.task_list_invite_action() }),
    ).toBeNull()
  }}
>
  {#snippet template()}
    <Icons.Provider>
      {#snippet check()}
        <CheckIcon />
      {/snippet}
      <TaskList.Root>
        <TaskList.Item
          label={m.task_list_photo()}
          description={m.task_list_photo_description()}
          doneLabel={m.task_list_done()}
          done
        />
        <TaskList.Item
          label={m.task_list_invite()}
          description={m.task_list_invite_description()}
          doneLabel={m.task_list_done()}
          done={invited}
        >
          {#snippet icon()}
            <UsersIcon />
          {/snippet}
          {#if !invited}
            <Button.Root
              size="sm"
              onclick={() => {
                invited = true
              }}
              >{m.task_list_invite_action()}</Button.Root
            >
          {/if}
        </TaskList.Item>
        <TaskList.Item
          label={m.task_list_project()}
          description={m.task_list_project_description()}
          doneLabel={m.task_list_done()}
        >
          {#snippet icon()}
            <FolderPlusIcon />
          {/snippet}
          <Button.Root
            size="sm"
            variant="outline"
            tone="neutral"
            >{m.task_list_project_action()}</Button.Root
          >
        </TaskList.Item>
      </TaskList.Root>
    </Icons.Provider>
  {/snippet}
</Story>
