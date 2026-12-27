<script lang="ts">
  import CheckIcon from '@lucide/svelte/icons/check'

  import * as Badge from '@guillaumecatel/svelte/components/badge'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Card from '@guillaumecatel/svelte/components/card'
  import * as Checkbox from '@guillaumecatel/svelte/components/checkbox'
  import * as Field from '@guillaumecatel/svelte/components/field'
  import * as Item from '@guillaumecatel/svelte/components/item'
  import * as Progress from '@guillaumecatel/svelte/components/progress'
  import * as Switch from '@guillaumecatel/svelte/components/switch'
  import * as Tabs from '@guillaumecatel/svelte/components/tabs'

  import { m } from '../translations/messages.js'

  interface Props {
    /** Name of the scheme, for assistive technologies. */
    label: string
    theme: string
    mode: string
    contrast: string
    /** CSS variables that turn the base theme into the new one. */
    style: string
  }

  let { label, theme, mode, contrast, style }: Props = $props()

  const projects = [
    m.theme_editor_project_website,
    m.theme_editor_project_poster,
    m.theme_editor_project_catalogue,
  ]
</script>

<section
  aria-label={label}
  data-theme={theme}
  data-mode={mode}
  data-contrast={contrast}
  {style}
  class="@container flex min-w-0 flex-col gap-xl bg-bg-canvas p-xl text-body-md text-fg"
>
  <div class="flex flex-col gap-sm">
    <p class="text-label-md text-fg-muted">{m.theme_editor_overline()}</p>
    <p class="text-heading-2xl text-fg-heading">{m.theme_editor_title()}</p>
    <p class="text-fg-muted">{m.theme_editor_intro()}</p>
  </div>

  <div class="flex flex-wrap gap-sm">
    <Button.Root>{m.theme_editor_create()}</Button.Root>
    <Button.Root variant="outline">{m.common_share()}</Button.Root>
    <Button.Root
      variant="ghost"
      tone="neutral"
      >{m.common_cancel()}</Button.Root
    >
  </div>

  <Tabs.Root defaultValue="projects">
    <Tabs.List aria-label={m.theme_editor_title()}>
      <Tabs.Trigger value="projects">{m.theme_editor_projects()}</Tabs.Trigger>
      <Tabs.Trigger value="archive">{m.theme_editor_archive()}</Tabs.Trigger>
      <Tabs.Indicator />
    </Tabs.List>
    <Tabs.Content value="projects">
      <ul class="flex flex-col gap-3xs">
        {#each projects as project, index (index)}
          <Item.Root
            as="li"
            interactive
            padding="md"
            class="px-sm"
            current={index === 0}
          >
            <Item.Content>
              <Item.Title>{project()}</Item.Title>
              <Item.Description>{m.theme_editor_updated()}</Item.Description>
            </Item.Content>
          </Item.Root>
        {/each}
      </ul>
    </Tabs.Content>
    <Tabs.Content value="archive"
      >{m.theme_editor_archive_empty()}</Tabs.Content
    >
  </Tabs.Root>

  <Card.Root>
    <Card.Header>
      <Card.Title>{m.theme_editor_card_title()}</Card.Title>
      <Card.Description>{m.theme_editor_card_description()}</Card.Description>
    </Card.Header>
    <Card.Body>
      <Field.Root>
        <Field.Label>{m.common_email()}</Field.Label>
        <Field.Input
          type="email"
          placeholder="name@company.com"
        />
      </Field.Root>
      <Checkbox.Root defaultChecked>
        <Checkbox.Control>
          <Checkbox.Indicator aria-hidden="true"
            ><CheckIcon /></Checkbox.Indicator
          >
        </Checkbox.Control>
        <Checkbox.Label>{m.theme_editor_can_edit()}</Checkbox.Label>
        <Checkbox.HiddenInput />
      </Checkbox.Root>
      <Switch.Root defaultChecked>
        <Switch.Control><Switch.Thumb /></Switch.Control>
        <Switch.Label>{m.theme_editor_notify()}</Switch.Label>
        <Switch.HiddenInput />
      </Switch.Root>
      <Progress.Root defaultValue={60}>
        <Progress.Label>{m.theme_editor_progress()}</Progress.Label>
        <Progress.ValueText />
        <Progress.Track><Progress.Range /></Progress.Track>
      </Progress.Root>
    </Card.Body>
    <Card.Footer>
      <Button.Root size="sm">{m.theme_editor_invite()}</Button.Root>
    </Card.Footer>
  </Card.Root>

  <div class="flex flex-wrap gap-2xs">
    <Badge.Root tone="accent">{m.theme_editor_badge_new()}</Badge.Root>
    <Badge.Root tone="neutral">{m.theme_editor_badge_draft()}</Badge.Root>
    <Badge.Root tone="success">{m.theme_editor_badge_online()}</Badge.Root>
    <Badge.Root tone="danger">{m.theme_editor_badge_late()}</Badge.Root>
  </div>
</section>
