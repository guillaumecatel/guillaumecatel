<script lang="ts">
  import XIcon from '@lucide/svelte/icons/x'

  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Input from '@guillaumecatel/svelte/components/input'
  import * as Tour from '@guillaumecatel/svelte/components/tour'
  import * as Portal from '@guillaumecatel/svelte/utilities/portal'

  import { m } from '../translations/messages.js'

  // useTour must run during component initialization, hence this example
  // component instead of an inline story snippet.
  const tour = Tour.useTour({
    steps: [
      {
        id: 'welcome',
        type: 'dialog',
        title: m.tour_welcome(),
        description: m.tour_welcome_description(),
        actions: [{ label: m.common_next(), action: 'next' }],
      },
      {
        id: 'search',
        type: 'tooltip',
        title: m.common_search(),
        description: m.tour_search_description(),
        target: () => document.querySelector<HTMLElement>('#tour-search'),
        actions: [
          { label: m.common_back(), action: 'prev' },
          { label: m.tour_finish(), action: 'dismiss' },
        ],
      },
    ],
  })
</script>

<Button.Root
  type="button"
  onclick={() => tour().start()}
>
  {m.tour_start()}
</Button.Root>
<Input.Root
  id="tour-search"
  type="search"
  aria-label={m.common_search()}
  class="mt-sm max-w-layout-xs"
/>

<Tour.Root {tour}>
  <Portal.Root>
    <Tour.Backdrop />
    <Tour.Spotlight />
    <Tour.Positioner>
      <Tour.Content>
        <Tour.Arrow>
          <Tour.ArrowTip />
        </Tour.Arrow>
        <Tour.Title />
        <Tour.Description />
        <Tour.ProgressText />
        <Tour.CloseTrigger aria-label={m.tour_close()}
          ><XIcon /></Tour.CloseTrigger
        >
        <Tour.Control>
          <Tour.Actions>
            {#snippet children(actions)}
              {#each actions() as action (action.label)}
                <Tour.ActionTrigger {action}>{action.label}</Tour.ActionTrigger>
              {/each}
            {/snippet}
          </Tour.Actions>
        </Tour.Control>
      </Tour.Content>
    </Tour.Positioner>
  </Portal.Root>
</Tour.Root>
