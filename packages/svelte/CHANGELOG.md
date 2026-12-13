# Changelog

## 0.0.1

### Initial release

- Initial release of `@first-commit/components`.
- Svelte 5 wrappers around 46 Ark UI components, each exposed as a subpath
  export (`@first-commit/components/<component>`):
  - Disclosure: `accordion`, `collapsible`, `tabs`, `steps`, `toc`.
  - Overlays: `dialog`, `drawer`, `floating-panel`, `hover-card`, `menu`,
    `navigation-menu`, `popover`, `toast`, `tooltip`, `tour`.
  - Forms: `checkbox`, `combobox`, `date-picker`, `editable`, `field`,
    `fieldset`, `file-upload`, `listbox`, `number-input`, `password-input`,
    `pin-input`, `radio-group`, `rating-group`, `segment-group`, `select`,
    `slider`, `switch`, `tags-input`, `toggle`, `toggle-group`.
  - Display: `avatar`, `carousel`, `image-cropper`, `marquee`, `pagination`,
    `progress`, `qr-code`, `splitter`, `swap`, `timer`, `tree-view`.
- `portal` utility.
- Full Ark UI anatomy for every component, including `Context`, `ItemContext`
  and `RootProvider` parts.
- `ref` bindable on every part rendering an element, and every Ark UI bindable
  state (`open`, `checked`, `value`, `page`…) bindable on roots.
- One `tailwind-variants` slot per part, shared through a per-component styles
  context. Slots are empty: visual styles come in a later release.
- `<Part>Props` type exports for every part.
- Re-exports of the Ark UI hook expected by each `RootProvider` (`useDialog`,
  `useSelect`…) and of the helpers some components need: `createListCollection`,
  `useListCollection`, `createTreeCollection`, `createFileTreeCollection`,
  `createToaster` and `parseDate`.
- README documenting usage and the wrapper conventions.
