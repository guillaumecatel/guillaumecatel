<script
  lang="ts"
  module
>
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right'
  import CircleCheckIcon from '@lucide/svelte/icons/circle-check'
  import GitBranchIcon from '@lucide/svelte/icons/git-branch'
  import HouseIcon from '@lucide/svelte/icons/house'
  import LibraryIcon from '@lucide/svelte/icons/library'
  import SearchIcon from '@lucide/svelte/icons/search'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, within } from 'storybook/test'
  import type { Component } from 'svelte'

  import * as Heading from '@guillaumecatel/svelte/components/heading'
  import * as Nav from '@guillaumecatel/svelte/components/nav'
  import * as Tabs from '@guillaumecatel/svelte/components/tabs'
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as TreeView from '@guillaumecatel/svelte/components/tree-view'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Inline from '@guillaumecatel/svelte/layout/inline'
  import * as Shell from '@guillaumecatel/svelte/layout/shell'
  import * as Show from '@guillaumecatel/svelte/layout/show'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  import { arrowsOf } from '../../helpers/play'
  import { m } from '../../translations/messages.js'

  const LINKS: { id: string; label: () => string; icon: Component }[] = [
    { id: 'home', label: m.nav_home, icon: HouseIcon },
    { id: 'search', label: m.nav_search, icon: SearchIcon },
    { id: 'library', label: m.nav_library, icon: LibraryIcon },
  ]

  interface FileNode {
    id: string
    name: string
    children?: FileNode[]
  }

  /** Files of the workbench example: names, not story text. */
  const files = TreeView.createTreeCollection<FileNode>({
    nodeToValue: (node) => node.id,
    nodeToString: (node) => node.name,
    rootNode: {
      id: 'ROOT',
      name: '',
      children: [
        {
          id: 'src',
          name: 'src',
          children: [
            { id: 'src/player.ts', name: 'player.ts' },
            { id: 'src/queue.ts', name: 'queue.ts' },
          ],
        },
        { id: 'package.json', name: 'package.json' },
        { id: 'README.md', name: 'README.md' },
      ],
    },
  })

  const CODE = [
    "import { Queue } from './queue'",
    '',
    'export class Player {',
    '  queue = new Queue()',
    '  playing = false',
    '',
    '  play() {',
    '    this.playing = true',
    '  }',
    '}',
  ]

  const SYMBOLS = ['Player', 'queue', 'playing', 'play()']

  const TERMINAL = ['$ bun run dev', '  ➜  Local: http://localhost:4321/']

  const { Story } = defineMeta({
    title: 'Layout/Shell',
    component: Shell.Root,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Frame of an application, the height of the viewport: `Header`, then a `Body` with a `Sidebar` (from `lg` up) and a `Main` area that scroll on their own, then a `Footer` that stays in view (a player, a tab bar). Wrap the parts that only belong to small screens, a header or a tab bar, in `Show below="lg"`. The `shell.sidebar-width` token sets the width of the sidebar. The parts need no context, so they also work in an Astro page. With `resizable`, the sidebar gets a handle to resize it with the pointer or the keyboard (arrows, Home collapses, End widens, Enter toggles); below `minSize` it narrows to icons, where `Label` hides its text (still read by assistive technologies) and `Expanded` hides its content. Bind `size` (in rem) to keep the width. A `Sidebar` goes at the `end` of the body with `side="end"`; `hideBelow` sets the breakpoint it hides below (`false` keeps it). For a panel under the main area (a terminal, logs), put `Main` and a `Panel` in a `Content` column: `Panel` resizes from its top edge (Up grows it, Home collapses it). `collapsedSize={0}` collapses a part to nothing and takes its content out of the tab order. The `shell.sidebar-end-width` and `shell.panel-height` tokens set their sizes.',
        },
        story: { inline: false, iframeHeight: 480 },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet navigation(layout: 'vertical' | 'tabs', labelled = false)}
  <Nav.Root label={m.nav_label()}>
    <Nav.List {layout}>
      {#each LINKS as link, index (link.id)}
        <Nav.Item>
          <Nav.Link
            href="#{link.id}"
            {layout}
            current={index === 0}
          >
            <link.icon />
            {#if labelled}
              <Shell.Label>{link.label()}</Shell.Label>
            {:else}
              {link.label()}
            {/if}
          </Nav.Link>
        </Nav.Item>
      {/each}
    </Nav.List>
  </Nav.Root>
{/snippet}

{#snippet template()}
  {@render shell(false)}
{/snippet}

{#snippet shell(resizable: boolean)}
  <Shell.Root>
    <Show.Root below="lg">
      <Shell.Header>
        <Box.Root
          paddingX="lg"
          paddingY="sm"
        >
          <Text.Root variant="label-lg">{m.shell_brand()}</Text.Root>
        </Box.Root>
      </Shell.Header>
    </Show.Root>
    <Shell.Body>
      <Shell.Sidebar
        aria-label={m.shell_sidebar()}
        {resizable}
        resizeLabel={m.shell_resize()}
      >
        <Box.Root padding="lg">
          <Stack.Root gap="xl">
            {#if resizable}
              <Shell.Expanded>
                <Text.Root variant="label-lg">{m.shell_brand()}</Text.Root>
              </Shell.Expanded>
            {:else}
              <Text.Root variant="label-lg">{m.shell_brand()}</Text.Root>
            {/if}
            {@render navigation('vertical', resizable)}
          </Stack.Root>
        </Box.Root>
      </Shell.Sidebar>
      <Shell.Main>
        <Box.Root padding="2xl">
          <Stack.Root gap="md">
            <Heading.Root
              level={1}
              size="xl"
              >{m.shell_title()}</Heading.Root
            >
            <Text.Root tone="muted">{m.shell_body()}</Text.Root>
          </Stack.Root>
        </Box.Root>
      </Shell.Main>
    </Shell.Body>
    <Shell.Footer>
      <Box.Root
        surface="default"
        border="top"
        paddingX="lg"
        paddingY="md"
      >
        <Text.Root
          variant="body-sm"
          tone="muted"
          >{m.shell_footer()}</Text.Root
        >
      </Box.Root>
      <Show.Root below="lg">
        <Box.Root
          surface="default"
          border="top"
        >
          {@render navigation('tabs')}
        </Box.Root>
      </Show.Root>
    </Shell.Footer>
  </Shell.Root>
{/snippet}

{#snippet fileNode(node: FileNode, indexPath: number[])}
  <TreeView.NodeProvider
    {node}
    {indexPath}
  >
    {#if node.children}
      <TreeView.Branch>
        <TreeView.BranchControl>
          <TreeView.BranchIndicator aria-hidden="true"
            ><ChevronRightIcon /></TreeView.BranchIndicator
          >
          <TreeView.BranchText>{node.name}</TreeView.BranchText>
        </TreeView.BranchControl>
        <TreeView.BranchContent>
          <TreeView.BranchIndentGuide />
          {#each node.children as child, index (child.id)}
            {@render fileNode(child, [...indexPath, index])}
          {/each}
        </TreeView.BranchContent>
      </TreeView.Branch>
    {:else}
      <TreeView.Item>
        <TreeView.ItemText>{node.name}</TreeView.ItemText>
      </TreeView.Item>
    {/if}
  </TreeView.NodeProvider>
{/snippet}

{#snippet lines(items: string[])}
  <!-- Code reads left to right in every locale, with its indentation. -->
  <Stack.Root
    gap="3xs"
    dir="ltr"
    class="whitespace-pre"
  >
    {#each items as line, index (index)}
      <Text.Root
        as="code"
        variant="code-sm"
        >{line || ' '}</Text.Root
      >
    {/each}
  </Stack.Root>
{/snippet}

{#snippet workbench()}
  <Shell.Root>
    <Shell.Header>
      <Box.Root
        paddingX="lg"
        paddingY="sm"
      >
        <Inline.Root justify="between">
          <Text.Root variant="label-lg">{m.shell_brand()}</Text.Root>
          <Text.Root
            variant="body-sm"
            tone="muted"
            >{m.shell_project()}</Text.Root
          >
        </Inline.Root>
      </Box.Root>
    </Shell.Header>
    <Shell.Body>
      <Shell.Sidebar
        aria-label={m.shell_explorer()}
        hideBelow={false}
        resizable
        minSize={12}
        maxSize={28}
        collapsedSize={0}
        resizeLabel={m.shell_resize_explorer()}
      >
        <Box.Root padding="md">
          <TreeView.Root
            collection={files}
            defaultExpandedValue={['src']}
            defaultSelectedValue={['src/player.ts']}
          >
            <TreeView.Label>{m.shell_explorer()}</TreeView.Label>
            <TreeView.Tree>
              {#each files.rootNode.children ?? [] as node, index (node.id)}
                {@render fileNode(node, [index])}
              {/each}
            </TreeView.Tree>
          </TreeView.Root>
        </Box.Root>
      </Shell.Sidebar>
      <Shell.Content>
        <Shell.Main>
          <Tabs.Root defaultValue="player">
            <Tabs.List aria-label={m.shell_open_files()}>
              <Tabs.Trigger value="player">player.ts</Tabs.Trigger>
              <Tabs.Trigger value="queue">queue.ts</Tabs.Trigger>
              <Tabs.Indicator />
            </Tabs.List>
            <Tabs.Content value="player">
              <Box.Root padding="lg">{@render lines(CODE)}</Box.Root>
            </Tabs.Content>
            <Tabs.Content value="queue">
              <Box.Root padding="lg"
                >{@render lines(['export class Queue {}'])}</Box.Root
              >
            </Tabs.Content>
          </Tabs.Root>
        </Shell.Main>
        <Shell.Panel
          aria-label={m.shell_terminal()}
          resizable
          resizeLabel={m.shell_resize_terminal()}
        >
          <Box.Root padding="md">
            <Stack.Root gap="sm">
              <Text.Root variant="label-sm">{m.shell_terminal()}</Text.Root>
              {@render lines(TERMINAL)}
            </Stack.Root>
          </Box.Root>
        </Shell.Panel>
      </Shell.Content>
      <Shell.Sidebar
        side="end"
        aria-label={m.shell_outline()}
        hideBelow={false}
        resizable
        minSize={12}
        maxSize={28}
        collapsedSize={0}
        resizeLabel={m.shell_resize_outline()}
      >
        <Box.Root padding="md">
          <Stack.Root gap="sm">
            <Text.Root variant="label-sm">{m.shell_outline()}</Text.Root>
            {@render lines(SYMBOLS)}
          </Stack.Root>
        </Box.Root>
      </Shell.Sidebar>
    </Shell.Body>
    <Shell.Footer>
      <Box.Root
        surface="default"
        border="top"
        paddingX="lg"
        paddingY="2xs"
      >
        <Inline.Root gap="lg">
          <Inline.Root gap="2xs">
            <GitBranchIcon aria-hidden="true" />
            <Text.Root variant="body-sm">main</Text.Root>
          </Inline.Root>
          <Inline.Root gap="2xs">
            <CircleCheckIcon aria-hidden="true" />
            <Text.Root variant="body-sm">{m.shell_no_problems()}</Text.Root>
          </Inline.Root>
        </Inline.Root>
      </Box.Root>
    </Shell.Footer>
  </Shell.Root>
{/snippet}

<Story
  name="Default"
  tags={['wide']}
  play={async ({ canvas }) => {
    // The test viewport is 1024px wide: the sidebar shows, the tab bar not.
    await expect(
      canvas.getByRole('complementary', { name: m.shell_sidebar() }),
    ).toBeVisible()
    await expect(canvas.getByRole('main')).toBeVisible()
    await expect(canvas.getAllByRole('navigation')).toHaveLength(1)
    await expect(
      canvas.getByRole('heading', { level: 1, name: m.shell_title() }),
    ).toBeVisible()
  }}
/>

<Story
  name="Resizable"
  tags={['wide']}
  play={async ({ canvas, userEvent }) => {
    const sidebar = canvas.getByRole('complementary', {
      name: m.shell_sidebar(),
    })
    const handle = canvas.getByRole('separator', {
      name: m.shell_resize(),
    })
    const inSidebar = within(sidebar)
    const expanded = sidebar.getBoundingClientRect().width

    // Home narrows the sidebar to icons: the links keep their name.
    handle.focus()
    await userEvent.keyboard('{Home}')
    await expect(sidebar.getBoundingClientRect().width).toBeLessThan(expanded)
    await expect(inSidebar.getByText(m.shell_brand())).not.toBeVisible()
    await expect(
      inSidebar.getByRole('link', { name: m.nav_home() }),
    ).toBeInTheDocument()

    // Enter restores the width, an arrow then widens it.
    await userEvent.keyboard('{Enter}')
    await expect(sidebar.getBoundingClientRect().width).toBe(expanded)
    await expect(inSidebar.getByText(m.shell_brand())).toBeVisible()
    const value = Number(handle.getAttribute('aria-valuenow'))
    await userEvent.keyboard(arrowsOf(handle).toEnd)
    await expect(Number(handle.getAttribute('aria-valuenow'))).toBeGreaterThan(
      value,
    )

    // The review state: narrowed to icons.
    await userEvent.keyboard('{Home}')
  }}
>
  {#snippet template()}
    {@render shell(true)}
  {/snippet}
</Story>

<Story
  name="Workbench"
  play={async ({ canvas, userEvent }) => {
    const explorer = canvas.getByRole('complementary', {
      name: m.shell_explorer(),
    })
    const outline = canvas.getByRole('complementary', {
      name: m.shell_outline(),
    })
    const terminal = canvas.getByRole('region', { name: m.shell_terminal() })
    await expect(canvas.getByRole('banner')).toBeVisible()
    await expect(explorer).toBeVisible()
    await expect(outline).toBeVisible()
    await expect(terminal).toBeVisible()

    // The outline, at the end, grows toward the start.
    const outlineHandle = canvas.getByRole('separator', {
      name: m.shell_resize_outline(),
    })
    const outlineWidth = outline.getBoundingClientRect().width
    outlineHandle.focus()
    await userEvent.keyboard(arrowsOf(outlineHandle).toStart)
    await expect(outline.getBoundingClientRect().width).toBeGreaterThan(
      outlineWidth,
    )

    // The terminal grows upward; Home collapses it and takes its content
    // out of the tab order, Enter brings it back.
    const terminalHandle = canvas.getByRole('separator', {
      name: m.shell_resize_terminal(),
    })
    await expect(terminalHandle).toHaveAttribute(
      'aria-orientation',
      'horizontal',
    )
    const terminalHeight = terminal.getBoundingClientRect().height
    terminalHandle.focus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(terminal.getBoundingClientRect().height).toBeGreaterThan(
      terminalHeight,
    )
    await userEvent.keyboard('{Home}')
    await expect(terminalHandle).toHaveAttribute('aria-valuenow', '0')
    await expect(terminal.getBoundingClientRect().height).toBeLessThan(2)
    await expect(terminal.querySelector('[inert]')).not.toBeNull()
    await userEvent.keyboard('{Enter}')
    await expect(terminal.getBoundingClientRect().height).toBeGreaterThan(
      terminalHeight,
    )
    await expect(terminal.querySelector('[inert]')).toBeNull()

    // The explorer collapses to nothing, the editor keeps the space.
    const explorerHandle = canvas.getByRole('separator', {
      name: m.shell_resize_explorer(),
    })
    explorerHandle.focus()
    await userEvent.keyboard('{Home}')
    await expect(explorer.getBoundingClientRect().width).toBeLessThan(2)
    await userEvent.keyboard('{Enter}')
    await expect(
      canvas.getByRole('treeitem', { name: 'player.ts' }),
    ).toBeVisible()
    explorerHandle.blur()
  }}
>
  {#snippet template()}
    {@render workbench()}
  {/snippet}
</Story>

<!-- The test runner has a fixed 1024px viewport: this story is for review in Storybook. -->
<Story
  name="Mobile"
  globals={{ viewport: { value: 'mobile1', isRotated: false } }}
  tags={['!visual']}
/>
