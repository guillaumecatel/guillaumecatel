<script lang="ts">
  import type {
    HTMLAnchorAttributes,
    HTMLButtonAttributes,
  } from 'svelte/elements'

  import { button } from '@guillaumecatel/recipes/components/button'
  import { cx } from '@guillaumecatel/recipes/lib/variants'
  import type { ButtonVariants } from '@guillaumecatel/recipes/shared'

  interface ButtonProps extends HTMLButtonAttributes {
    href?: undefined
  }

  interface LinkProps extends HTMLAnchorAttributes {
    /** Renders a link (`<a>`) that looks like a button: use it to navigate. */
    href: string
    /** Removes the link: it is announced as disabled and cannot be followed. */
    disabled?: boolean
  }

  type Props = ButtonVariants &
    (ButtonProps | LinkProps) & {
      ref?: HTMLButtonElement | HTMLAnchorElement | null
    }

  let {
    ref = $bindable(null),
    variant,
    tone,
    size,
    iconOnly,
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(
    cx(button({ variant, tone, size, iconOnly }), className),
  )
</script>

{#if props.href === undefined}
  {@const { type = 'button', ...rest } = props as ButtonProps}
  <button
    data-component="Button.Root"
    bind:this={ref}
    {type}
    class={classes}
    {...rest}
  >
    {@render children?.()}
  </button>
{:else}
  {@const { href, disabled, ...rest } = props as LinkProps}
  <!-- A disabled link has no href, so it cannot be focused nor followed. -->
  <a
    data-component="Button.Root"
    bind:this={ref}
    href={disabled ? undefined : href}
    role={disabled ? 'link' : undefined}
    aria-disabled={disabled ? 'true' : undefined}
    class={classes}
    {...rest}
  >
    {@render children?.()}
  </a>
{/if}
