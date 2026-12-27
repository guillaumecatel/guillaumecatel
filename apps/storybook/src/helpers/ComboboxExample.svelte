<script lang="ts">
  import CheckIcon from '@lucide/svelte/icons/check'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import XIcon from '@lucide/svelte/icons/x'
  import type { ComponentProps } from 'svelte'

  import * as Combobox from '@guillaumecatel/svelte/components/combobox'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../translations/messages.js'

  type Props = Omit<ComponentProps<typeof Combobox.Root>, 'collection'>

  let props: Props = $props()

  const frameworks = ['React', 'Solid', 'Svelte', 'Vue', 'Angular', 'Qwik']

  // useListCollection must run during component initialization, hence this
  // example component instead of an inline story snippet.
  const { collection, filter } = Combobox.useListCollection({
    initialItems: frameworks,
    filter: (itemText, filterText) =>
      itemText.toLowerCase().includes(filterText.toLowerCase()),
  })
</script>

<Combobox.Root
  {...props}
  collection={collection()}
  onInputValueChange={(details) => {
    filter(details.inputValue)
    props.onInputValueChange?.(details)
  }}
>
  <Combobox.Label>{m.combobox_framework()}</Combobox.Label>
  <Combobox.Control>
    <Combobox.Input placeholder={m.combobox_search()} />
    <Combobox.Trigger><ChevronDownIcon /></Combobox.Trigger>
    <Combobox.ClearTrigger><XIcon /></Combobox.ClearTrigger>
  </Combobox.Control>
  <Portal.Root>
    <Combobox.Positioner>
      <Combobox.Content>
        <Combobox.Empty>{m.combobox_empty()}</Combobox.Empty>
        <Combobox.ItemGroup>
          <Combobox.ItemGroupLabel
            >{m.combobox_frameworks()}</Combobox.ItemGroupLabel
          >
          {#each collection().items as item (item)}
            <Combobox.Item {item}>
              <Combobox.ItemText>{item}</Combobox.ItemText>
              <Combobox.ItemIndicator aria-hidden="true"
                ><CheckIcon /></Combobox.ItemIndicator
              >
            </Combobox.Item>
          {/each}
        </Combobox.ItemGroup>
      </Combobox.Content>
    </Combobox.Positioner>
  </Portal.Root>
</Combobox.Root>
