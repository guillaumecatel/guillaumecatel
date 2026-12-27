/**
 * What something includes (a plan, a role), one checked line each. Its mark comes
 * from `Icons.Provider`, or its `indicator`.
 *
 *   <FeatureList.Root items={['Unlimited projects', 'Email support']} />
 */
import type { ComponentProps } from 'svelte'

import type Root from './Root.svelte'

export { default as Root } from './Root.svelte'

export type RootProps = ComponentProps<typeof Root>
