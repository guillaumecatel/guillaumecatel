<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Steps from '@guillaumecatel/svelte/components/steps'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Steps.Root>

  const steps = [
    { title: m.steps_account, description: m.steps_account_description },
    { title: m.steps_plan, description: m.steps_plan_description },
    { title: m.steps_payment, description: m.steps_payment_description },
  ]

  const { Story } = defineMeta({
    title: 'Components/Steps',
    component: Steps.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Used to guide users through a series of steps in a process.',
        },
      },
    },
    args: {
      count: steps.length,
      onStepChange: fn(),
      onStepComplete: fn(),
    },
    argTypes: {
      orientation: {
        control: { type: 'radio' },
        options: ['horizontal', 'vertical'],
      },
      linear: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Steps.Root {...args}>
    <Steps.List>
      {#each steps as step, index (step.title)}
        <Steps.Item {index}>
          <Steps.Trigger>
            <Steps.Indicator>{index + 1}</Steps.Indicator>
            <span>{step.title()}</span>
          </Steps.Trigger>
          <Steps.Separator />
        </Steps.Item>
      {/each}
    </Steps.List>
    <Steps.Progress aria-label={m.steps_progress()} />
    {#each steps as step, index (step.title)}
      <Steps.Content {index}>{step.description()}</Steps.Content>
    {/each}
    <Steps.CompletedContent>{m.steps_complete()}</Steps.CompletedContent>
    <Steps.PrevTrigger>{m.common_back()}</Steps.PrevTrigger>
    <Steps.NextTrigger>{m.common_next()}</Steps.NextTrigger>
  </Steps.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: m.common_next() }))

    await expect(args.onStepChange).toHaveBeenCalledWith({ step: 1 })
    await expect(canvas.getByText(m.steps_plan_description())).toBeVisible()
  }}
/>

<Story
  name="Linear"
  args={{ linear: true }}
/>

<Story
  name="Vertical"
  args={{ orientation: 'vertical' }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: m.common_next() }))

    await expect(canvas.getByTestId('step')).toHaveTextContent('2')
  }}
>
  {#snippet template(args)}
    {let step = $state(1)}

    <Steps.Root
      {...args}
      bind:step
    >
      <Steps.List>
        {#each steps as item, index (item.title)}
          <Steps.Item {index}>
            <Steps.Trigger>{item.title}</Steps.Trigger>
          </Steps.Item>
        {/each}
      </Steps.List>
      {#each steps as item, index (item.title)}
        <Steps.Content {index}>{item.description}</Steps.Content>
      {/each}
      <Steps.NextTrigger>{m.common_next()}</Steps.NextTrigger>
    </Steps.Root>
    <output data-testid="step">{step}</output>
  {/snippet}
</Story>
