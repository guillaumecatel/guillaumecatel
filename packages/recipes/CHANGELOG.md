# Changelog

## 0.2.0

### Minor Changes

- 977aabf: Add the package: the looks of the components, for any framework. It holds one
  `tailwind-variants` recipe per module, exported under the name of the module
  (`datePicker`), the shared looks, the helpers without a framework and the style check.
  They come from `@guillaumecatel/svelte`, whose changelog says how to upgrade.
- b4ebaab: Add ten assembled fields: a label, a control and its message in one component, from
  the parts of the others. `TextField`, `TextareaField`, `SelectField`, `NumberField`,
  `CodeField`, `CheckboxField`, `CheckboxGroupField`, `SegmentField`, `SliderField` and
  `SwitchField`. `Icons.Provider` gives them their icons, once for the application.
- cc4d487: Add nine components of content and navigation: `List`, `DataList`, `FeatureList`,
  `TaskList`, `Stat`, `StepBar`, `AppBar`, `SegmentNav` and `SkipLink`.
  `Icons.Provider` takes a `back` icon, for `AppBar.Back`.

### Patch Changes

- b4ebaab: The cells of a `PinInput` shrink on a narrow screen instead of running past it.
- Updated dependencies [1ba21dd]
- Updated dependencies [d29a266]
  - @guillaumecatel/design-tokens@0.2.0
