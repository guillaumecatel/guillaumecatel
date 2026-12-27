<script lang="ts">
  import * as Slider from '../slider'

  interface Props
    extends Omit<
      Slider.RootProps,
      'children' | 'defaultValue' | 'onValueChange' | 'value'
    > {
    /** Name of the field, above it. */
    label: string
    value?: number
    /** How the value is written beside the label, and read ("18 km"). */
    format?: (value: number) => string
    onValueChange?: (value: number) => void
  }

  let {
    ref = $bindable(null),
    label,
    min = 0,
    value = $bindable(min),
    format = String,
    onValueChange,
    ...props
  }: Props = $props()
</script>

<Slider.Root
  data-component="SliderField.Root"
  bind:ref
  {min}
  value={[value]}
  onValueChange={(details) => {
    value = details.value[0] ?? value
    onValueChange?.(value)
  }}
  getAriaValueText={(details) => format(details.value)}
  {...props}
>
  <Slider.Label>{label}</Slider.Label>
  <Slider.ValueText>{format(value)}</Slider.ValueText>
  <Slider.Control>
    <Slider.Track><Slider.Range /></Slider.Track>
    <Slider.Thumb index={0}><Slider.HiddenInput /></Slider.Thumb>
  </Slider.Control>
</Slider.Root>
