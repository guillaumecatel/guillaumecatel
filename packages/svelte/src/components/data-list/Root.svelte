<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'

  import { dataList } from '@guillaumecatel/recipes/components/data-list'
  import { cx } from '@guillaumecatel/recipes/lib/variants'

  interface Props extends HTMLAttributes<HTMLDListElement> {
    ref?: HTMLDListElement | null
    /**
     * `rows`: one per line, the value at the end; `columns`: side by side, the
     * value under its name.
     */
    layout?: 'rows' | 'columns'
  }

  let {
    ref = $bindable(null),
    layout = 'rows',
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<dl
  data-component="DataList.Root"
  bind:this={ref}
  data-layout={layout}
  class={cx(dataList().root(), className)}
  {...props}
>
  {@render children?.()}
</dl>
