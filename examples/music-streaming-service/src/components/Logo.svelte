<script lang="ts">
  /**
   * The mark of Tonal: three waves in ink on the accent color of the brand,
   * acid green, the same in the light and the dark mode.
   */
  import WavesVerticalIcon from '@lucide/svelte/icons/waves-vertical'

  import * as Icon from '@guillaumecatel/svelte/components/icon'
  import * as Box from '@guillaumecatel/svelte/layout/box'

  interface Props {
    size?: 'sm' | 'md'
  }

  const { size = 'md' }: Props = $props()
</script>

<Box.Root
  style="display: inline-flex; flex-shrink: 0; align-items: center; justify-content: center; inline-size: var(--ds-control-height-{size}); block-size: var(--ds-control-height-{size}); border-radius: 50%; background: var(--ds-color-accent-solid); color: var(--ds-color-accent-on-solid)"
>
  <Icon.Root size={size === 'md' ? 'lg' : 'md'}
    ><WavesVerticalIcon /></Icon.Root
  >
</Box.Root>
