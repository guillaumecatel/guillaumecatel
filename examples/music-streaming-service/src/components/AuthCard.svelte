<script lang="ts">
  import type { Snippet } from 'svelte'

  import * as Card from '@guillaumecatel/svelte/components/card'
  import * as Heading from '@guillaumecatel/svelte/components/heading'
  import * as Separator from '@guillaumecatel/svelte/components/separator'
  import * as Stack from '@guillaumecatel/svelte/layout/stack'

  /** The frame of an account's form: its heading, the form, other pages under it. */

  interface Props {
    /** The page's heading (`<h1>`). */
    title: string
    description: string
    children: Snippet
    /** Under the form: the other forms (log in, sign up). */
    footer?: Snippet
    /**
     * Moves the focus to the heading as the card shows: for a card that
     * replaces a sent form, whose button the focus was on.
     */
    focus?: boolean
  }

  const { title, description, children, footer, focus }: Props = $props()

  let heading = $state<HTMLHeadingElement | null>(null)

  $effect(() => {
    if (focus) heading?.focus()
  })
</script>

<Card.Root size="lg">
  <Card.Header>
    <Heading.Root
      bind:ref={heading}
      level={1}
      size="lg"
      tabindex={-1}
    >
      {title}
    </Heading.Root>
    <Card.Description>{description}</Card.Description>
  </Card.Header>
  <Card.Body>
    {@render children()}
    {#if footer}
      <Separator.Root decorative />
      <Stack.Root
        direction="row"
        justify="center"
        gap="2xs"
        wrap
      >
        {@render footer()}
      </Stack.Root>
    {/if}
  </Card.Body>
</Card.Root>
