<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as QrCode from '@guillaumecatel/svelte/components/qr-code'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof QrCode.Root>

  const { Story } = defineMeta({
    title: 'Components/QrCode',
    component: QrCode.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A component that generates a QR code based on the provided data.',
        },
      },
    },
    args: {
      value: 'https://ark-ui.com',
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <QrCode.Root {...args}>
    <QrCode.Frame
      role="img"
      aria-label="QR code linking to {args.value}"
    >
      <QrCode.Pattern />
    </QrCode.Frame>
    <QrCode.DownloadTrigger
      fileName="qr-code.png"
      mimeType="image/png"
    >
      {m.common_download()}
    </QrCode.DownloadTrigger>
  </QrCode.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('img', {
        name: 'QR code linking to https://ark-ui.com',
      }),
    ).toBeVisible()
  }}
/>

<Story
  name="High error correction"
  args={{ encoding: { ecc: 'H' } }}
/>

<Story name="With overlay">
  {#snippet template(args)}
    <QrCode.Root
      {...args}
      encoding={{ ecc: 'H' }}
    >
      <QrCode.Frame
        role="img"
        aria-label="QR code linking to {args.value}"
      >
        <QrCode.Pattern />
      </QrCode.Frame>
      <QrCode.Overlay>
        <img
          src="/images/avatar.svg"
          alt=""
          width="24"
          height="24"
        >
      </QrCode.Overlay>
    </QrCode.Root>
  {/snippet}
</Story>
