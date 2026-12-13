<script lang="ts">
  import * as ToggleGroup from '@guillaumecatel/svelte/components/toggle-group'
  import { focusRing } from '@guillaumecatel/svelte/recipes'

  import { m } from '../../../translations/messages.js'
  import Artwork from '../shared/Artwork.svelte'
  import { pad } from '../shared/format'
  import ModeToggle from '../shared/ModeToggle.svelte'
  import {
    DISCIPLINES,
    disciplineLabel,
    PROJECTS,
    RECOGNITION,
    SERVICES,
    SOCIALS,
    STUDIO,
  } from './data'

  let filter = $state<string[]>(['all'])

  const selected = PROJECTS.filter((project) => project.selected)
  const visible = $derived(
    filter[0] === 'all'
      ? selected
      : selected.filter((project) => project.discipline === filter[0]),
  )

  /** Full-bleed page gutters and the 12-column grid of every section. */
  const gutter = 'px-lg md:px-xl'
  const columns = 'grid grid-cols-4 gap-x-lg md:grid-cols-12'
  const link = `rounded-element-sm underline-offset-4 transition-control hover:underline ${focusRing}`
  const overline = 'text-overline text-fg-muted'
</script>

<div class="min-h-dvh bg-bg-canvas text-fg">
  <!-- Header: the studio at a glance, in columns -->
  <header class="{gutter} {columns} gap-y-lg py-lg text-body-sm">
    <a
      href="/"
      class="col-span-2 self-start text-heading-sm {focusRing}"
      >{STUDIO.name}</a
    >
    <p class="col-span-2 flex items-center gap-xs self-start">
      <span
        class="size-(--ds-space-xs) rounded-full bg-fg"
        aria-hidden="true"
      ></span>
      {m.agency_availability()}
    </p>
    <div class="col-span-2 hidden md:block">
      <p class="text-fg-muted">{m.agency_services()}</p>
      <ul>
        {#each SERVICES as service (service.title)}
          <li>{service.title()}</li>
        {/each}
      </ul>
    </div>
    <div class="col-span-3 hidden md:block">
      <p class="text-fg-muted">{m.agency_recognition()}</p>
      <ul>
        {#each RECOGNITION as [award, count] (award)}
          <li>
            {award()} <span class="text-fg-muted tabular-nums">({count})</span>
          </li>
        {/each}
      </ul>
    </div>
    <nav
      aria-label={m.agency_nav()}
      class="col-span-4 flex items-start justify-between gap-md md:col-span-3"
    >
      <ul class="flex gap-md">
        <li>
          <a
            href="#work"
            class={link}
            >{m.agency_nav_work()}</a
          >
        </li>
        <li>
          <a
            href="#studio"
            class={link}
            >{m.agency_nav_studio()}</a
          >
        </li>
        <li>
          <a
            href="#contact"
            class={link}
            >{m.agency_nav_contact()}</a
          >
        </li>
      </ul>
      <ModeToggle />
    </nav>
  </header>

  <main>
    <!-- Statement -->
    <section
      aria-labelledby="statement"
      class="{gutter} {columns} gap-y-2xl pt-5xl pb-4xl md:pt-7xl"
    >
      <h1
        id="statement"
        class="col-span-full text-heading-2xl text-balance md:col-span-10 md:text-display-lg"
      >
        {m.agency_statement()}
      </h1>
      <p class="col-span-full {overline} md:col-span-3">
        {STUDIO.coordinates}
      </p>
      <p
        class="col-span-full text-body-lg text-fg-muted md:col-span-4 md:col-start-7"
      >
        {m.agency_intro()}
      </p>
    </section>

    <!-- Selected work -->
    <section
      id="work"
      aria-labelledby="work-title"
      class="{gutter} flex scroll-mt-lg flex-col gap-lg border-t border-border py-lg"
    >
      <div class="flex flex-wrap items-center justify-between gap-md">
        <h2
          id="work-title"
          class="text-body-sm"
        >
          {m.agency_selected_work()}
          <span
            class="text-fg-muted tabular-nums"
            aria-live="polite"
            >({visible.length})</span
          >
        </h2>
        <ToggleGroup.Root
          size="sm"
          bind:value={filter}
          deselectable={false}
          aria-label={m.agency_filter()}
        >
          <ToggleGroup.Item value="all">{m.agency_all()}</ToggleGroup.Item>
          {#each DISCIPLINES as discipline (discipline.id)}
            <ToggleGroup.Item value={discipline.id}
              >{discipline.label()}</ToggleGroup.Item
            >
          {/each}
        </ToggleGroup.Root>
      </div>

      <ul
        class="grid grid-cols-1 gap-x-lg gap-y-2xl sm:grid-cols-2 lg:grid-cols-3"
      >
        {#each visible as project (project.name)}
          {@const index = PROJECTS.indexOf(project) + 1}
          <li>
            <a
              href="#{project.name.toLowerCase().replaceAll(' ', '-')}"
              class="group flex flex-col gap-sm {focusRing}"
            >
              <Artwork
                seed={project.seed}
                kind={project.kind}
                ratio={4 / 5}
                class="aspect-4/5 w-full"
              />
              <span class="flex items-baseline justify-between gap-sm">
                <span
                  class="text-body-sm underline-offset-4 group-hover:underline"
                  >{project.name}</span
                >
                <span class="{overline} tabular-nums">{pad(index, 2)}</span>
              </span>
              <span class="-mt-sm text-body-sm text-fg-muted">
                {disciplineLabel(project.discipline)}, {project.year}
              </span>
            </a>
          </li>
        {/each}
      </ul>
    </section>

    <!-- Index -->
    <section
      aria-labelledby="index-title"
      class="{gutter} flex flex-col gap-lg py-4xl"
    >
      <h2
        id="index-title"
        class="text-body-sm"
      >
        {m.agency_index()}
        <span class="text-fg-muted tabular-nums">({PROJECTS.length})</span>
      </h2>
      <table class="w-full text-body-sm">
        <thead>
          <tr class="border-b border-border text-start">
            {#each [
              m.agency_col_number(),
              m.agency_col_project(),
              m.agency_col_sector(),
              m.agency_col_discipline(),
              m.agency_col_year(),
            ] as heading, column (heading)}
              <th
                scope="col"
                class="py-xs text-overline text-fg-muted {column === 2 ||
                column === 3
                  ? 'hidden md:table-cell'
                  : ''} {column === 4 ? 'text-end' : 'text-start'}"
              >
                {heading}
              </th>
            {/each}
          </tr>
        </thead>
        <tbody>
          {#each PROJECTS as project, index (project.name)}
            <tr
              class="border-b border-border transition-control hover:bg-neutral-subtle"
            >
              <td class="py-sm text-fg-muted tabular-nums">{pad(index + 1)}</td>
              <th
                scope="row"
                class="py-sm text-start text-body-sm"
              >
                {project.name}
              </th>
              <td class="hidden py-sm text-fg-muted md:table-cell">
                {project.sector()}
              </td>
              <td class="hidden py-sm text-fg-muted md:table-cell">
                {disciplineLabel(project.discipline)}
              </td>
              <td class="py-sm text-end tabular-nums">{project.year}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </section>

    <!-- Studio -->
    <section
      id="studio"
      aria-labelledby="studio-title"
      class="{gutter} {columns} scroll-mt-lg gap-y-2xl border-t border-border py-4xl"
    >
      <h2
        id="studio-title"
        class="col-span-full text-body-sm md:col-span-3"
      >
        {m.agency_nav_studio()}
      </h2>
      <p
        class="col-span-full text-heading-lg text-balance md:col-span-8 md:text-heading-2xl"
      >
        {m.agency_studio_text()}
      </p>
      <ol
        class="col-span-full grid gap-x-lg gap-y-2xl sm:grid-cols-2 md:col-span-9 md:col-start-4 lg:grid-cols-4"
      >
        {#each SERVICES as service, index (service.title)}
          <li class="flex flex-col gap-xs border-t border-border-strong pt-sm">
            <span class="{overline} tabular-nums">({pad(index + 1, 2)})</span>
            <h3 class="text-heading-xs">{service.title()}</h3>
            <p class="text-body-sm text-fg-muted">{service.description()}</p>
          </li>
        {/each}
      </ol>
    </section>
  </main>

  <!-- Contact -->
  <footer
    id="contact"
    class="flex scroll-mt-lg flex-col gap-4xl overflow-hidden border-t border-border pt-4xl"
  >
    <div class="{gutter} {columns} gap-y-xl">
      <h2 class="col-span-full {overline} md:col-span-3">
        {m.agency_new_business()}
      </h2>
      <div class="col-span-full flex flex-col gap-md md:col-span-9">
        <a
          href="mailto:{STUDIO.email}"
          class="self-start text-heading-xl md:text-display {link}"
          >{STUDIO.email}</a
        >
        <p class="text-body-sm text-fg-muted">{m.agency_address()}</p>
        <ul class="flex gap-md text-body-sm">
          {#each SOCIALS as social (social)}
            <li>
              <a
                href="#{social.toLowerCase()}"
                class={link}
                >{social}</a
              >
            </li>
          {/each}
        </ul>
      </div>
    </div>
    <div class={gutter}>
      <p
        class="flex items-end justify-between gap-md border-t border-border py-sm text-caption text-fg-muted"
      >
        <span>{m.agency_copyright()}</span>
        <span>{STUDIO.coordinates}</span>
      </p>
      <p
        class="-mb-lg text-display-lg md:text-display-xl"
        aria-hidden="true"
      >
        {STUDIO.name}
      </p>
    </div>
  </footer>
</div>
