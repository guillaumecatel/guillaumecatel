<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { HTMLLiAttributes } from 'svelte/elements'

  import { taskList } from '@guillaumecatel/recipes/components/task-list'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useIcons } from '../../utilities/icons'

  interface Props extends HTMLLiAttributes {
    ref?: HTMLLIElement | null
    /** What there is to do. */
    label: string
    /** A sentence about it. */
    description?: string
    done?: boolean
    /** Read after the label once it is done ("Done"). */
    doneLabel: string
    /** Its picture, until it is done. */
    icon?: Snippet
    /** Its picture once done; `check` of `Icons.Provider` by default. */
    doneIcon?: Snippet
    /** Heading level, for the document outline. */
    level?: 2 | 3 | 4 | 5 | 6
  }

  let {
    ref = $bindable(null),
    label,
    description,
    done = false,
    doneLabel,
    icon,
    doneIcon,
    level = 3,
    children,
    class: className,
    ...props
  }: Props = $props()

  const icons = useIcons()
  const picture = $derived(done ? (doneIcon ?? icons.check) : icon)
  const slots = $derived(taskList({ done }))
</script>

<li
  data-component="TaskList.Item"
  bind:this={ref}
  data-state={done ? 'complete' : 'incomplete'}
  class={cx(slots.item(), className)}
  {...props}
>
  {#if picture}
    <span
      class={slots.media()}
      aria-hidden="true"
      >{@render picture()}</span
    >
  {/if}
  <div class={slots.content()}>
    <svelte:element
      this={`h${level}`}
      class={slots.title()}
    >
      {label}
      {#if done}
        <span class={slots.status()}>{doneLabel}</span>
      {/if}
    </svelte:element>
    {#if description}
      <p class={slots.description()}>{description}</p>
    {/if}
  </div>
  {@render children?.()}
</li>
