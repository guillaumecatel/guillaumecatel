<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import type { Snippet } from 'svelte'

  import { cx } from '@guillaumecatel/recipes/lib/variants'

  import { useDatePickerVariants } from './context'

  interface Props extends Omit<DatePicker.ValueTextProps, 'children'> {
    /**
     * Custom rendering of each selected date. When provided, Ark UI renders
     * the snippets without the wrapping element, so `class` is not applied.
     */
    children?: Snippet<[DatePicker.ValueTextRenderProps]>
  }

  let { ref = $bindable(null), class: className, ...props }: Props = $props()

  const tw = useDatePickerVariants()

  // Ark UI types `children` as both `Snippet<[]>` and
  // `Snippet<[ValueTextRenderProps]>`, which no snippet satisfies. The
  // runtime only accepts the parameterized form, exposed by `Props` above.
  const arkProps = $derived(props as Omit<DatePicker.ValueTextProps, 'class'>)
</script>

<DatePicker.ValueText
  data-component="DatePicker.ValueText"
  bind:ref
  class={cx(tw.slots.valueText(), className)}
  {...arkProps}
/>
