# Roadmap

What I plan to do here, in order. Each phase ends with a result I can check,
and the next one builds on it. There are no dates: this is a personal project.

## Goal

Start my projects, personal or for a client, from a base that is accessible,
fast, easy to rebrand and clear to AI agents, without writing the
configuration again.

The repository has two roles:

- **Template**: the packages, Storybook, the Figma plugin and the tooling.
  Anyone can copy them, so everything in them must be free to redistribute.
- **Portfolio**: my own projects. They use the template and are never copied
  with it.

## Already there

- Design tokens with themes, light and dark modes, contrasts, densities and
  reduced motion
- Svelte 5 components, documented and tested in Storybook
- Figma plugin generated from the same tokens
- Tonal, a complete example application
- CI: lint, types, tests, visual regression and token diff
- Generators for a TypeScript package and a Svelte component

## 1. Foundation

Make the design system legally and visually ready to be reused.

- [x] Rename the project from First Commit to `guillaumecatel`: the package
      scope, the metadata and the documentation
- [x] Rename the GitHub repository, so its README becomes my profile page
- [x] Choose one typeface under an open-source license, for headings, text and
      labels: Instrument Sans
- [x] Use it in the tokens, the fonts package, the apps and the Figma plugin
- [x] Let each theme set the ink of its actions, apart from its accent color;
      name the default theme `bauhaus`, mostly monochrome
- [x] Make a theme an identity, with a light and a dark mode, each in standard,
      high and low contrast
- [x] Set the letter spacing in `em`, so large titles keep their rhythm on
      small screens
- [x] Write one rule for corners and apply it everywhere
- [x] Review the hierarchy: page titles, section titles, form controls
- [x] Let each theme set the scale of its titles and the width of its lines, and
      prove it with a third theme, `mondrian`, its titles in a serif

**Done when** three very different themes work without changing a component.

## 2. Showcase

Make the work visible and solid in real conditions.

- [x] Fix the right-to-left layout of Tonal in Arabic
- [x] Give the themes more definition, within limits: rhythm (spacing and
      control sizes), motion, depth (shadows and focus)
- [x] Test what the CI does not see yet: right-to-left, the second theme, the
      compact density, small screens and the example pages
- [x] Cover Tonal's main journeys end to end: play, search, sign in
- [x] Add the missing common components: alert, breadcrumb, empty state
- [x] Set performance, accessibility and SEO budgets in the CI
- [ ] Put Storybook and Tonal online. On hold until I have a server: the CI
      already builds their Docker images and pushes them to GitHub
- [x] Add screenshots, live links and the main design decisions to the README:
      Storybook at `storybook.guillaumecatel.com`, Tonal at
      `tonal.examples.guillaumecatel.com`
- [x] Create `@guillaumecatel/motion`, an animation package built on anime.js
      (MIT), with animations and timelines that work with any framework
- [x] Integrate the animation package with the examples

**Done when** someone can judge the project without cloning it.

## 3. Releases

- [x] Upgrade to Storybook 11, with its patches
- [x] Document the release process
- [x] Create a theme editor, in Storybook: the identity of a theme, a live
      preview, the contrasts checked, the token files to export
- [x] Prepare the template for the CLI: list what a project takes, and what
      stays here; create one with its own names, languages and themes
- [x] Publish a first tagged version, `v0.1.0`, from the pending changesets
- [x] Make the CI steady: the browsers come with the Playwright image, and a
      pull request only runs what its changes can affect
- [x] Spend fewer tokens on AI agents: `bun run check` only prints what fails,
      and the skills that repeated others are gone
- [ ] Automate releases and deployments

**Done when** a version can be named, installed and compared with the next one,
and a new theme can be made without editing a token by hand.

## 4. Generators and references

- [ ] Application generator: Astro with Svelte
- [ ] More package templates, when a project needs one
- [ ] `inspirations/`: references for AI agents, one note per site (its link,
      what works, what to keep). Screenshots stay out of Git: they belong to
      their authors
- [ ] `apps/website`: a home for my own projects, apart from the examples
- [ ] My website, the first of them: created with the CLI, in my own theme, with
      the `/resume` page that the CLI opens

**Done when** a new application starts with the design system, the tests and
the CI in one command.

## 5. CLI

```bash
bunx guillaumecatel
```

A command that is also my business card: a full-screen terminal interface, in
the colors of the themes.

- [x] Draw it with OpenTUI and the design tokens (`apps/cli`)
- [x] **Create a project**: ask for the name, the scope, the languages, the themes
      and the parts, then copy the template
- [x] Copy the last tagged version of the template, instead of `main`
- [x] Check in the CI that a generated project installs, builds and passes its
      tests
- [x] **Portfolio**: open my website
- [x] **Resume**: open its address, `guillaumecatel.com/resume`
- [x] **Contact**: write me an email
- [ ] **Update a project** to a newer version of the template, from the version
      and the choices kept in its `meta.json`
- [x] Fix the endless loading of the published CLI, and the install of the
      agent skills in development
- [x] Publish a beta, `3.0.0-beta.0`: npm never accepts again the versions of my
      old `guillaumecatel` package (0.0.0 to 2.4.0)
- [x] Publish 3.0.0, without waiting for my website: until it is online, the
      portfolio and the resume of the card open addresses that do not answer

**Done when** a client project starts in a few minutes, under its own name.

## Later

Not planned yet, in no particular order.

- [ ] **Faster CI**: split the screenshots between two machines, like the stories.
      They are the longest job, almost 5 minutes of the 6 that a full run takes.
- [ ] **Theme editor**: improve it, and give it its own address,
      `themes.guillaumecatel.com`. Like the CLI, it stays in this repository: a
      project created with `bunx guillaumecatel` does not include it.
- [ ] **React and Vue components**: only when a project needs them. The tokens
      and the recipes (`packages/recipes`) already work with any framework; one
      Storybook would bring together the components of each.
- [ ] **Astro components**: shared between projects, such as Open Graph images
      generated on the server.
- [ ] **More components**: drag and drop, sortable lists, kanban boards, when a
      project needs them.
- [ ] **Publishing the packages to npm**: they are used from source, inside the
      monorepo.
