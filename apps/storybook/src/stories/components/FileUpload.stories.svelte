<script
  lang="ts"
  module
>
  import XIcon from '@lucide/svelte/icons/x'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as FileUpload from '@guillaumecatel/svelte/components/file-upload'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof FileUpload.Root>

  const { Story } = defineMeta({
    title: 'Components/FileUpload',
    component: FileUpload.Root,
    parameters: {
      docs: {
        description: {
          component: 'A component that is used to upload multiple files.',
        },
      },
    },
    args: {
      onFileAccept: fn(),
      onFileReject: fn(),
      onFileChange: fn(),
    },
    argTypes: {
      disabled: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <FileUpload.Root
    translations={{ dropzone: m.file_upload_dropzone() }}
    {...args}
  >
    <FileUpload.Label>{m.file_upload_label()}</FileUpload.Label>
    <FileUpload.Dropzone>{m.file_upload_dropzone()}</FileUpload.Dropzone>
    <FileUpload.Trigger>{m.file_upload_choose()}</FileUpload.Trigger>
    <FileUpload.ItemGroup>
      <FileUpload.Context>
        {#snippet render(fileUpload)}
          {#each fileUpload().acceptedFiles as file (file.name)}
            <FileUpload.Item {file}>
              <FileUpload.ItemPreview type="image/*">
                <FileUpload.ItemPreviewImage />
              </FileUpload.ItemPreview>
              <FileUpload.ItemName />
              <FileUpload.ItemSizeText />
              <FileUpload.ItemDeleteTrigger
                ><XIcon /></FileUpload.ItemDeleteTrigger
              >
            </FileUpload.Item>
          {/each}
        {/snippet}
      </FileUpload.Context>
    </FileUpload.ItemGroup>
    <FileUpload.ClearTrigger>{m.common_clear()}</FileUpload.ClearTrigger>
    <FileUpload.HiddenInput />
  </FileUpload.Root>
{/snippet}

<Story
  name="Default"
  args={{ maxFiles: 3 }}
  play={async ({ args, canvasElement, canvas, userEvent }) => {
    const input =
      canvasElement.querySelector<HTMLInputElement>('input[type="file"]')
    const file = new File(['hello'], 'notes.txt', { type: 'text/plain' })

    await userEvent.upload(input as HTMLInputElement, file)

    await expect(await canvas.findByText('notes.txt')).toBeVisible()
    await expect(args.onFileAccept).toHaveBeenCalledWith(
      expect.objectContaining({ files: [file] }),
    )
  }}
/>

<Story
  name="Images only"
  args={{ maxFiles: 3, accept: 'image/*' }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>
