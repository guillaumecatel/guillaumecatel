<script
  lang="ts"
  module
>
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as NavigationMenu from '@guillaumecatel/svelte/components/navigation-menu'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof NavigationMenu.Root>

  const { Story } = defineMeta({
    title: 'Components/NavigationMenu',
    component: NavigationMenu.Root,
    parameters: {
      docs: {
        description: {
          component: 'A collection of links and menus for website navigation.',
        },
      },
    },
    args: {
      onValueChange: fn(),
    },
    argTypes: {
      orientation: {
        control: { type: 'radio' },
        options: ['horizontal', 'vertical'],
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet chevron()}
  <NavigationMenu.ItemIndicator aria-hidden="true">
    <ChevronDownIcon />
  </NavigationMenu.ItemIndicator>
{/snippet}

{#snippet richLink(href: string, title: string, description: string)}
  <NavigationMenu.Link
    {href}
    class="py-xs"
  >
    <span class="flex flex-col gap-3xs">
      <span class="text-action-md text-fg">{title}</span>
      <span class="text-body-sm text-fg-muted">{description}</span>
    </span>
  </NavigationMenu.Link>
{/snippet}

{#snippet template(args: Args)}
  <NavigationMenu.Root {...args}>
    <NavigationMenu.List>
      <NavigationMenu.Item value="products">
        <NavigationMenu.Trigger>
          {m.nav_products()}
          {@render chevron()}
        </NavigationMenu.Trigger>
        <NavigationMenu.Content>
          {@render richLink(
            '#analytics',
            m.nav_analytics(),
            m.nav_analytics_description(),
          )}
          {@render richLink(
            '#automation',
            m.nav_automation(),
            m.nav_automation_description(),
          )}
          {@render richLink(
            '#integrations',
            m.nav_integrations(),
            m.nav_integrations_description(),
          )}
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item value="resources">
        <NavigationMenu.Trigger>
          {m.nav_resources()}
          {@render chevron()}
        </NavigationMenu.Trigger>
        <NavigationMenu.Content>
          {@render richLink(
            '#guides',
            m.nav_guides(),
            m.nav_guides_description(),
          )}
          {@render richLink(
            '#changelog',
            m.nav_changelog(),
            m.nav_changelog_description(),
          )}
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item value="docs">
        <NavigationMenu.Link href="#docs">{m.nav_docs()}</NavigationMenu.Link>
      </NavigationMenu.Item>
      <NavigationMenu.Indicator />
    </NavigationMenu.List>
  </NavigationMenu.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: m.nav_products() })

    await userEvent.click(trigger)

    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await waitFor(() =>
      expect(
        canvas.getByRole('link', { name: new RegExp(`^${m.nav_analytics()}`) }),
      ).toBeVisible(),
    )
    await expect(args.onValueChange).toHaveBeenCalledWith({ value: 'products' })
  }}
/>

<Story name="With viewport">
  {#snippet template(args)}
    <NavigationMenu.Root {...args}>
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger>
            {m.nav_products()}
            {@render chevron()}
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            {@render richLink(
              '#analytics',
              m.nav_analytics(),
              m.nav_analytics_description(),
            )}
            {@render richLink(
              '#automation',
              m.nav_automation(),
              m.nav_automation_description(),
            )}
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="company">
          <NavigationMenu.Trigger>
            {m.nav_company()}
            {@render chevron()}
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            {@render richLink(
              '#about',
              m.nav_about(),
              m.nav_about_description(),
            )}
            {@render richLink(
              '#careers',
              m.nav_careers(),
              m.nav_careers_description(),
            )}
            {@render richLink(
              '#press',
              m.nav_press(),
              m.nav_press_description(),
            )}
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Indicator />
      </NavigationMenu.List>
      <NavigationMenu.ViewportPositioner>
        <NavigationMenu.Viewport />
      </NavigationMenu.ViewportPositioner>
    </NavigationMenu.Root>
  {/snippet}
</Story>

<Story
  name="Vertical"
  args={{ orientation: 'vertical' }}
/>
