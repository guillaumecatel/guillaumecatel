<script
  lang="ts"
  module
>
  import CheckIcon from '@lucide/svelte/icons/check'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import MinusIcon from '@lucide/svelte/icons/minus'
  import PlusIcon from '@lucide/svelte/icons/plus'
  import { defineMeta } from '@storybook/svelte-vite'
  import { expect } from 'storybook/test'

  import * as CheckboxField from '@guillaumecatel/svelte/components/checkbox-field'
  import * as NumberField from '@guillaumecatel/svelte/components/number-field'
  import * as SelectField from '@guillaumecatel/svelte/components/select-field'
  import * as Icons from '@guillaumecatel/svelte/utilities/icons'

  import { m } from '../../translations/messages.js'

  const { Story } = defineMeta({
    title: 'Utilities/Icons',
    component: Icons.Provider,
    parameters: {
      docs: {
        description: {
          component:
            'Gives their icons to the assembled components (`SelectField`, `NumberField`, `CheckboxField`…), once for the whole application: the library ships no icon set. A provider inside another one changes only the icons it is given.',
        },
      },
    },
    tags: ['autodocs'],
  })
</script>

<Story
  name="Default"
  play={async ({ canvas, canvasElement }) => {
    await expect(
      canvas.getByRole('button', { name: 'increment value' }),
    ).toBeVisible()
    await expect(
      canvasElement.querySelector('[data-component="Select.Indicator"] svg'),
    ).toBeVisible()
    await expect(
      canvasElement.querySelector('[data-component="Checkbox.Indicator"] svg'),
    ).toBeVisible()
  }}
>
  {#snippet template()}
    <Icons.Provider>
      {#snippet expand()}
        <ChevronDownIcon />
      {/snippet}
      {#snippet check()}
        <CheckIcon />
      {/snippet}
      {#snippet increment()}
        <PlusIcon />
      {/snippet}
      {#snippet decrement()}
        <MinusIcon />
      {/snippet}

      <div class="flex max-w-layout-xs flex-col gap-md">
        <SelectField.Root
          label={m.field_country()}
          options={[{ value: 'fr', label: m.country_france() }]}
          value="fr"
        />
        <NumberField.Root
          label={m.number_input_quantity()}
          value={1}
        />
        <CheckboxField.Root
          label={m.checkbox_accept_terms()}
          checked
        />
      </div>
    </Icons.Provider>
  {/snippet}
</Story>
