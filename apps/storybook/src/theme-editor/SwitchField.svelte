<script lang="ts">
  import * as Switch from '@guillaumecatel/svelte/components/switch'

  import Hint from './Hint.svelte'

  interface Props {
    label: string
    helper: string
    checked: boolean
    onchange: (checked: boolean) => void
  }

  let { label, helper, checked, onchange }: Props = $props()

  const id = $props.id()
</script>

<div class="flex flex-col gap-2xs">
  <Switch.Root
    {checked}
    onCheckedChange={(details) => onchange(details.checked)}
  >
    <Switch.Control><Switch.Thumb /></Switch.Control>
    <Switch.Label>{label}</Switch.Label>
    <Switch.HiddenInput aria-describedby={id} />
  </Switch.Root>
  <Hint {id}>{helper}</Hint>
</div>
