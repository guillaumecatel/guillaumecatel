<script lang="ts">
  import type { Customer } from './data'

  interface Props {
    customer: Customer
  }

  let { customer }: Props = $props()

  // The wordmark is SVG text: the width follows the length of the name.
  const width = $derived(42 + customer.name.length * 10.5)
</script>

<svg
  role="img"
  aria-label={customer.name}
  viewBox="0 0 {width} 32"
  class="h-2xl w-auto fill-current"
>
  <path d={customer.mark} />
  <text
    x="40"
    y="23"
    class="font-display font-semibold"
    font-size="19"
    letter-spacing="-0.4"
  >
    {customer.name}
  </text>
</svg>
