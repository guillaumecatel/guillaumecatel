<script
  lang="ts"
  generics="Value extends string"
>
  import CheckIcon from '@lucide/svelte/icons/check'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'

  import * as Field from '@guillaumecatel/svelte/components/field'
  import * as Select from '@guillaumecatel/svelte/components/select'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  interface Props {
    label: string
    helper?: string
    value: Value
    options: readonly { value: Value; label: string }[]
    onchange: (value: Value) => void
  }

  let { label, helper, value, options, onchange }: Props = $props()

  const collection = $derived(Select.createListCollection({ items: options }))
</script>

<Field.Root>
  <Select.Root
    {collection}
    value={[value]}
    onValueChange={({ items }) => {
      const item = items[0]
      if (item && item.value !== value) onchange(item.value)
    }}
  >
    <Select.Label>{label}</Select.Label>
    <Select.Control>
      <Select.Trigger>
        <Select.ValueText />
        <Select.Indicator aria-hidden="true"
          ><ChevronDownIcon /></Select.Indicator
        >
      </Select.Trigger>
    </Select.Control>
    <Portal.Root>
      <Select.Positioner>
        <Select.Content>
          {#each options as item (item.value)}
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
  {#if helper}
    <Field.HelperText>{helper}</Field.HelperText>
  {/if}
</Field.Root>
