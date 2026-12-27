<script lang="ts">
  import CheckIcon from '@lucide/svelte/icons/check'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'

  import * as Select from '@guillaumecatel/svelte/components/select'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../../../translations/messages.js'
  import type { Option } from './data'

  interface Props {
    label: string
    items: Option[]
    value: string[]
    placeholder: string
    size?: 'sm' | 'md' | 'lg'
    class?: string
  }

  let {
    label,
    items,
    value = $bindable(),
    placeholder,
    size = 'sm',
    class: className,
  }: Props = $props()

  // The collection needs plain labels: read the messages in the current locale.
  const collection = $derived(
    Select.createListCollection({
      items: items.map((item) => ({ value: item.value, label: item.label() })),
    }),
  )
</script>

<Select.Root
  {collection}
  {size}
  bind:value
  class={className}
>
  <Select.Label>{label}</Select.Label>
  <Select.Control>
    <Select.Trigger>
      <Select.ValueText {placeholder} />
      <Select.Indicator>
        <ChevronDownIcon />
      </Select.Indicator>
    </Select.Trigger>
  </Select.Control>
  <Portal.Root>
    <Select.Positioner>
      <Select.Content>
        {#each collection.items as item (item.value)}
          <Select.Item {item}>
            <Select.ItemText>{item.label}</Select.ItemText>
            <Select.ItemIndicator aria-hidden="true"
              ><CheckIcon /></Select.ItemIndicator
            >
          </Select.Item>
        {/each}
      </Select.Content>
    </Select.Positioner>
  </Portal.Root>
  <Select.HiddenSelect />
</Select.Root>
