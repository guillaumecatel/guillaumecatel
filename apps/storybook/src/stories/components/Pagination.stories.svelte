<script
  lang="ts"
  module
>
  import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left'
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right'
  import ChevronsLeftIcon from '@lucide/svelte/icons/chevrons-left'
  import ChevronsRightIcon from '@lucide/svelte/icons/chevrons-right'
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import * as Pagination from '@guillaumecatel/svelte/components/pagination'

  type Args = ComponentProps<typeof Pagination.Root>

  const { Story } = defineMeta({
    title: 'Components/Pagination',
    component: Pagination.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A navigation component that allows users to browse through pages.',
        },
      },
    },
    args: {
      count: 100,
      pageSize: 10,
      onPageChange: fn(),
      onPageSizeChange: fn(),
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Pagination.Root {...args}>
    <Pagination.FirstTrigger><ChevronsLeftIcon /></Pagination.FirstTrigger>
    <Pagination.PrevTrigger><ChevronLeftIcon /></Pagination.PrevTrigger>
    <Pagination.Context>
      {#snippet render(pagination)}
        {#each pagination().pages as page, index (index)}
          {#if page.type === 'page'}
            <Pagination.Item {...page}>{page.value}</Pagination.Item>
          {:else}
            <Pagination.Ellipsis {index}><EllipsisIcon /></Pagination.Ellipsis>
          {/if}
        {/each}
      {/snippet}
    </Pagination.Context>
    <Pagination.NextTrigger><ChevronRightIcon /></Pagination.NextTrigger>
    <Pagination.LastTrigger><ChevronsRightIcon /></Pagination.LastTrigger>
  </Pagination.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'next page' }))

    await expect(args.onPageChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 2 }),
    )
    await expect(
      canvas.getByRole('button', { name: 'page 2' }),
    ).toHaveAttribute('aria-current', 'page')
  }}
/>

<Story
  name="Many pages"
  args={{ count: 500, defaultPage: 10 }}
/>

<Story
  name="Sibling count"
  args={{ count: 500, defaultPage: 10, siblingCount: 2 }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'page 3' }))

    await expect(canvas.getByTestId('page')).toHaveTextContent('3')
  }}
>
  {#snippet template(args)}
    {let page = $state(1)}

    <Pagination.Root
      {...args}
      bind:page
    >
      <Pagination.PrevTrigger><ChevronLeftIcon /></Pagination.PrevTrigger>
      <Pagination.Context>
        {#snippet render(pagination)}
          {#each pagination().pages as item, index (index)}
            {#if item.type === 'page'}
              <Pagination.Item {...item}>{item.value}</Pagination.Item>
            {:else}
              <Pagination.Ellipsis {index}
                ><EllipsisIcon /></Pagination.Ellipsis
              >
            {/if}
          {/each}
        {/snippet}
      </Pagination.Context>
      <Pagination.NextTrigger><ChevronRightIcon /></Pagination.NextTrigger>
    </Pagination.Root>
    <output data-testid="page">{page}</output>
  {/snippet}
</Story>
