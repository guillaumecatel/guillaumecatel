<script lang="ts">
  import type { HTMLOlAttributes } from 'svelte/elements'

  import { taskList } from '@guillaumecatel/recipes/components/task-list'
  import { autoColumns, joinStyle } from '@guillaumecatel/recipes/lib/layout'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLOlAttributes {
    ref?: HTMLOListElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    style,
    ...props
  }: Props = $props()

  // As many columns as fit, whatever the screen.
  const columns = `grid-template-columns: ${autoColumns('7xl')}`
</script>

<!-- biome-ignore-start lint/a11y/noRedundantRoles: Safari drops the role of a list without markers. -->
<ol
  data-component="TaskList.Root"
  bind:this={ref}
  role="list"
  class={cx(taskList().root(), className)}
  style={joinStyle(columns, style)}
  {...props}
>
  {@render children?.()}
</ol>
<!-- biome-ignore-end lint/a11y/noRedundantRoles: end of the list -->
