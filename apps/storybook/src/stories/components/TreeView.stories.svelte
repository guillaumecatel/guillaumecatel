<script
  lang="ts"
  module
>
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as TreeView from '@guillaumecatel/svelte/components/tree-view'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof TreeView.Root<Node>>

  interface Node {
    id: string
    name: string
    children?: Node[]
  }

  const collection = TreeView.createTreeCollection<Node>({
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
            {
              id: 'src/lib',
              name: 'lib',
              children: [{ id: 'src/lib/index.ts', name: 'index.ts' }],
            },
            { id: 'src/app.ts', name: 'app.ts' },
          ],
        },
        { id: 'package.json', name: 'package.json' },
        { id: 'README.md', name: 'README.md' },
      ],
    },
  })

  const { Story } = defineMeta({
    title: 'Components/TreeView',
    component: TreeView.Root,
    parameters: {
      docs: {
        description: {
          component: 'A component that is used to show a tree hierarchy.',
        },
      },
    },
    args: {
      onExpandedChange: fn(),
      onSelectionChange: fn(),
    },
    argTypes: {
      selectionMode: {
        control: { type: 'radio' },
        options: ['single', 'multiple'],
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet treeNode(node: Node, indexPath: number[])}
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
            {@render treeNode(child, [...indexPath, index])}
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

{#snippet template(args: Args)}
  <TreeView.Root
    {...args}
    {collection}
  >
    <TreeView.Label>{m.tree_view_files()}</TreeView.Label>
    <TreeView.Tree>
      {#each collection.rootNode.children ?? [] as node, index (node.id)}
        {@render treeNode(node, [index])}
      {/each}
    </TreeView.Tree>
  </TreeView.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    const branch = canvas.getByRole('treeitem', { name: 'src' })

    await userEvent.click(canvas.getByText('src'))

    await expect(branch).toHaveAttribute('aria-expanded', 'true')
    await expect(args.onExpandedChange).toHaveBeenCalledWith(
      expect.objectContaining({ expandedValue: ['src'] }),
    )
  }}
/>

<Story
  name="Expanded"
  args={{ defaultExpandedValue: ['src', 'src/lib'] }}
/>

<Story
  name="Multiple selection"
  args={{ selectionMode: 'multiple' }}
/>
