<script lang="ts">
  import * as Slider from '@guillaumecatel/svelte/components/slider'

  import Hint from './Hint.svelte'

  interface Props {
    label: string
    helper: string
    value: number
    min?: number
    max: number
    step?: number
    /** Text of the value, next to the label and for assistive technologies. */
    format?: (value: number) => string
    onchange: (value: number) => void
  }

  let {
    label,
    helper,
    value,
    min = 0,
    max,
    step = 1,
    format = String,
    onchange,
  }: Props = $props()

  const id = $props.id()
</script>

<div class="flex flex-col gap-2xs">
  <Slider.Root
    size="sm"
    value={[value]}
    {min}
    {max}
    {step}
    getAriaValueText={(details) => format(details.value)}
    onValueChange={(details) => {
      const next = details.value[0]
      if (next !== undefined && next !== value) onchange(next)
    }}
  >
    <Slider.Label>{label}</Slider.Label>
    <Slider.ValueText>{format(value)}</Slider.ValueText>
    <Slider.Control>
      <Slider.Track>
        <Slider.Range />
      </Slider.Track>
      <Slider.Thumb
        index={0}
        aria-describedby={id}
      >
        <Slider.HiddenInput />
      </Slider.Thumb>
    </Slider.Control>
  </Slider.Root>
  <Hint {id}>{helper}</Hint>
</div>
