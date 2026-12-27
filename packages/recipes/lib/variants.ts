/**
 * What a framework needs from `tailwind-variants` to use the recipes, so its
 * components do not depend on it: the props of the variants of a recipe, and
 * `cx`, which joins the classes of a slot with those of the caller.
 *
 *   interface Props extends VariantProps<typeof button> {}
 *   class={cx(button({ size }), className)}
 */
export type { VariantProps } from 'tailwind-variants/lite'
export { cx } from 'tailwind-variants/utils'
