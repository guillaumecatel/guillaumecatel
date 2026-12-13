/**
 * Variants of a component set: every combination of its variant properties,
 * named the way Figma reads them (`variant=solid, size=md`).
 */

export type Axes = Record<string, readonly string[]>

export type Combination<A extends Axes> = { [K in keyof A]: A[K][number] }

/** Every combination of the axes, the first axis varying slowest. */
export function combinations<A extends Axes>(axes: A): Combination<A>[] {
  return Object.entries(axes).reduce<Record<string, string>[]>(
    (acc, [axis, values]) =>
      acc.flatMap((combination) =>
        values.map((value) => ({ ...combination, [axis]: value })),
      ),
    [{}],
  ) as Combination<A>[]
}

/** Figma variant name: `variant=solid, tone=accent, size=md`. */
export const variantName = (combination: Record<string, string>): string =>
  Object.entries(combination)
    .map(([axis, value]) => `${axis}=${value}`)
    .join(', ')

/** Prototype trigger of an interaction. */
export type Trigger = 'ON_HOVER' | 'ON_PRESS' | 'ON_CLICK'

/**
 * Interactive component rule: on `trigger`, a variant matching `when` changes
 * to the same variant with the `set` values (`state: default` → `hover`).
 * Figma reverts hover and press when the pointer leaves or is released.
 */
export interface Interaction<A extends Axes> {
  trigger: Trigger
  when: Partial<Combination<A>>
  set: Partial<Combination<A>>
}

export interface Reaction {
  from: number
  to: number
  trigger: Trigger
}

const matches = (
  combination: Record<string, string>,
  partial: Record<string, string | undefined>,
) =>
  Object.entries(partial).every(([axis, value]) => combination[axis] === value)

/** Index pairs of the variants each rule links, in the order of `all`. */
export function reactions<A extends Axes>(
  all: Combination<A>[],
  rules: Interaction<A>[],
): Reaction[] {
  const names = all.map((c) => variantName(c))
  return all.flatMap((combination, from) =>
    rules
      .filter((rule) => matches(combination, rule.when))
      .map((rule) => ({
        from,
        to: names.indexOf(variantName({ ...combination, ...rule.set })),
        trigger: rule.trigger,
      }))
      .filter((reaction) => reaction.to >= 0 && reaction.to !== from),
  )
}
