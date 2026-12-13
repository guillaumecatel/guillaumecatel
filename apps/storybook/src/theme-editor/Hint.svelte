<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    /** For `aria-describedby`. */
    id?: string
    children: Snippet
  }

  let { id, children }: Props = $props()
</script>

<p
  {id}
  class="text-caption text-fg-muted"
>
  {@render children()}
</p>
