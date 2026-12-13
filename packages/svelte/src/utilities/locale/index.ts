/**
 * Locale of the components: date and number formatting, and the text direction
 * (`rtl` for Arabic, Hebrew…) used by keyboard navigation and positioning.
 *
 *   <Locale.Provider locale="ar">…</Locale.Provider>
 */
export {
  LocaleProvider as Provider,
  type LocaleProviderProps as ProviderProps,
  useLocaleContext,
} from '@ark-ui/svelte/locale'
