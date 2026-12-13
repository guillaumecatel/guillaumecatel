/**
 * The notifications of the app (a library change, a copied link): one
 * toaster, shown by `Notifications.svelte` in the layout, kept from page to
 * page. Create toasts in the browser only.
 *
 * At the bottom, above the footer (the player, the tab bar on small
 * screens), so they cover none of the header's buttons:
 * `Notifications.svelte` keeps `--app-footer-height` to the footer's height.
 */
import * as Toast from '@guillaumecatel/svelte/components/toast'

const SPACE = 'var(--ds-space-lg)'

export const toaster = Toast.createToaster({
  placement: 'bottom-end',
  offsets: {
    top: SPACE,
    right: SPACE,
    left: SPACE,
    bottom: `calc(var(--app-footer-height, 0px) + ${SPACE})`,
  },
  overlap: true,
  gap: 16,
  duration: 4000,
})
