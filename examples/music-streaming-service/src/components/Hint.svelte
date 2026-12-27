<script lang="ts">
  import type { ComponentProps } from 'svelte'

  import * as Tooltip from '@guillaumecatel/svelte/components/tooltip'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { uniqueId } from '#/lib/unique-id'
  import { getTextDirection } from '#/messages/runtime'

  type Positioning = NonNullable<
    ComponentProps<typeof Tooltip.Root>['positioning']
  >
  type Trigger = NonNullable<ComponentProps<typeof Tooltip.Trigger>['asChild']>
  type PropsFn = Parameters<Trigger>[0]

  /**
   * Names an icon-only control on hover and focus. The control comes as a
   * snippet: spread the attributes it receives on its element, merged with
   * its own (`{...props({ 'aria-label': … })}`), or hand them to another
   * trigger's (`menuProps(props())`).
   */
  interface Props {
    /** The control's name, as short as its `aria-label`. */
    label: string
    /** `end`: beside the control, towards the end of the line. */
    placement?: Positioning['placement'] | 'end'
    /** Shows nothing, as when the control already shows its name. */
    disabled?: boolean
    /**
     * The control's id. Required when it is also another component's
     * trigger (a menu's): give that component the same, so both find it.
     */
    id?: string
    /** The element to point at, when the control is not the one seen. */
    anchor?: HTMLElement | null
    children: Trigger
  }

  const {
    label,
    placement = 'bottom',
    disabled,
    id,
    anchor,
    children,
  }: Props = $props()

  /** Ark's sides are physical: the end is on the left in Arabic. */
  const side = $derived(
    placement === 'end'
      ? getTextDirection() === 'rtl'
        ? 'left'
        : 'right'
      : placement,
  )

  const tooltipId = uniqueId('hint')

  /**
   * The trigger's attributes, without its look, its name nor its
   * direction: the control keeps its own (`class`, `data-component`, and
   * the page's `dir`, which Ark would set to `ltr`).
   */
  const unstyled =
    (props: PropsFn): PropsFn =>
    (extra) => {
      const {
        class: _class,
        'data-component': _component,
        dir: _dir,
        ...attributes
      } = props(extra)
      return attributes
    }
</script>

{#snippet trigger(props: PropsFn)}
  {@render children(unstyled(props))}
{/snippet}

<Tooltip.Root
  id={tooltipId}
  openDelay={400}
  closeDelay={0}
  positioning={{
    placement: side,
    getAnchorRect: anchor ? () => anchor.getBoundingClientRect() : undefined,
  }}
  {disabled}
  ids={id ? { trigger: id } : undefined}
>
  <Tooltip.Trigger asChild={trigger} />
  <Portal.Root>
    <Tooltip.Positioner>
      <Tooltip.Content>
        <Tooltip.Arrow>
          <Tooltip.ArrowTip />
        </Tooltip.Arrow>
        {label}
      </Tooltip.Content>
    </Tooltip.Positioner>
  </Portal.Root>
</Tooltip.Root>
