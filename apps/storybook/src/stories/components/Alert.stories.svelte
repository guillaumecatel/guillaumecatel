<script
  lang="ts"
  module
>
  import CircleAlertIcon from '@lucide/svelte/icons/circle-alert'
  import InfoIcon from '@lucide/svelte/icons/info'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Alert from '@guillaumecatel/svelte/components/alert'
  import * as Button from '@guillaumecatel/svelte/components/button'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Alert.Root>

  const { Story } = defineMeta({
    title: 'Components/Alert',
    component: Alert.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A message in the page, about its content or an action: an `Indicator` (an icon), then in `Content` a `Title`, a `Description` and `Actions`. `tone` sets its colors; say what matters in the text too, never by color alone. It is silent by default: when it appears after an action, add `role="alert"` for an error or `role="status"` for the rest, so screen readers announce it. For a message that leaves on its own, use `Toast`.',
        },
      },
    },
    args: { tone: 'info' },
    argTypes: {
      tone: {
        control: 'inline-radio',
        options: ['neutral', 'info', 'success', 'warning', 'danger'],
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Alert.Root {...args}>
    <Alert.Indicator><InfoIcon /></Alert.Indicator>
    <Alert.Content>
      <Alert.Title>{m.alert_title()}</Alert.Title>
      <Alert.Description>{m.alert_description()}</Alert.Description>
      <Alert.Actions>
        <Button.Root
          size="sm"
          variant="outline"
          tone="neutral"
          >{m.alert_action()}</Button.Root
        >
      </Alert.Actions>
    </Alert.Content>
  </Alert.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByText(m.alert_title())).toBeVisible()
    // Silent: it was there when the page loaded.
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument()
  }}
/>

<Story name="Tones">
  {#snippet template()}
    <div class="flex flex-col gap-sm">
      {#each [
        'neutral',
        'info',
        'success',
        'warning',
        'danger',
      ] as const as tone (tone)}
        <Alert.Root {tone}>
          <Alert.Indicator><InfoIcon /></Alert.Indicator>
          <Alert.Content>
            <Alert.Title>{m.alert_title()}</Alert.Title>
            <Alert.Description>{m.alert_description()}</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      {/each}
    </div>
  {/snippet}
</Story>

<Story
  name="Announced"
  args={{ tone: 'danger', role: 'alert' }}
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('alert')).toHaveTextContent(m.alert_failed())
  }}
>
  {#snippet template(args)}
    <Alert.Root {...args}>
      <Alert.Indicator><CircleAlertIcon /></Alert.Indicator>
      <Alert.Content>
        <Alert.Title>{m.alert_failed()}</Alert.Title>
      </Alert.Content>
    </Alert.Root>
  {/snippet}
</Story>
