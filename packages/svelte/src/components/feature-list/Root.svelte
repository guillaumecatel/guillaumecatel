<script lang="ts">
  import type { Snippet } from 'svelte'
  import type { HTMLAttributes } from 'svelte/elements'

  import { featureList } from '@guillaumecatel/recipes/components/feature-list'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useIcons } from '../../utilities/icons'

  interface Props extends Omit<HTMLAttributes<HTMLUListElement>, 'children'> {
    ref?: HTMLUListElement | null
    /** What is included, one line each. */
    items: string[]
    /** Mark of a line; `check` of `Icons.Provider` by default. */
    indicator?: Snippet
  }

  let {
    ref = $bindable(null),
    items,
    indicator,
    class: className,
    ...props
  }: Props = $props()

  const icons = useIcons()
  const check = $derived(indicator ?? icons.check)
  const slots = featureList()
</script>

<!-- biome-ignore-start lint/a11y/noRedundantRoles: Safari drops the role of a list without markers. -->
<ul
  data-component="FeatureList.Root"
  bind:this={ref}
  role="list"
  class={cx(slots.root(), className)}
  {...props}
>
  {#each items as item, index (index)}
    <li class={slots.item()}>
      {#if check}
        <span
          class={slots.indicator()}
          aria-hidden="true"
          >{@render check()}</span
        >
      {/if}
      {item}
    </li>
  {/each}
</ul>
<!-- biome-ignore-end lint/a11y/noRedundantRoles: end of the list -->
