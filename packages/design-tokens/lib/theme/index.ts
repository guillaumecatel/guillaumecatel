/** The colors of a theme and their contrast, in the browser. */
export { type ColorValue, contrastRatio, linearRgb } from './color'
// template:if repository
// Engine of the theme editor: creates the files of a theme from a few settings,
// shows it live and checks its contrasts, on the sources of
// `@guillaumecatel/design-tokens/sources`.
export * from './create'
export {
  type ContrastFailure,
  contrastFailures,
  durationsOf,
  rampColors,
  themeVariables,
} from './preview'
export { formatJson, type ThemeFiles, type TokenTree } from './tree'
// template:end
