import { tv } from 'tailwind-variants/lite'

import { label } from '../../recipes'

const row = [
  'flex w-full cursor-pointer select-none items-center gap-(--ds-tree-view-gap) min-h-(--ds-tree-view-height) rounded-(--ds-tree-view-radius)',
  'pe-(--ds-tree-view-padding-x)',
  'text-body-sm text-fg outline-none transition-control',
  'hover:bg-neutral-subtle focus-visible:focus-ring-inset',
  'data-selected:bg-action-subtle data-selected:text-action-fg',
  'data-disabled:cursor-not-allowed data-disabled:text-fg-disabled',
].join(' ')

export const styles = tv({
  slots: {
    root: 'flex w-full flex-col gap-xs',
    branch: 'flex flex-col',
    branchContent: 'relative flex flex-col',
    branchControl: `${row} ps-[calc(var(--ds-tree-view-padding-x)+var(--ds-tree-view-indent)*(var(--depth,1)-1))]`,
    branchIndentGuide:
      'absolute inset-y-0 start-[calc(var(--ds-tree-view-padding-x)+var(--ds-tree-view-indent)*(var(--depth,1)-1)+var(--ds-size-icon-sm)/2)] w-(--ds-separator-thickness) bg-(--ds-separator-color)',
    branchIndicator:
      'inline-flex size-icon-sm shrink-0 items-center justify-center text-fg-muted transition-layout data-[state=open]:rotate-90 [&_svg]:size-full',
    branchText: 'flex-1 truncate',
    branchTrigger: 'inline-flex items-center',
    item: `${row} ps-[calc(var(--ds-tree-view-padding-x)+var(--ds-size-icon-sm)+var(--ds-tree-view-gap)+var(--ds-tree-view-indent)*(var(--depth,1)-1))]`,
    itemIndicator:
      'inline-flex items-center text-action-fg [&_svg]:size-icon-sm',
    itemText: 'flex-1 truncate',
    label,
    nodeCheckbox:
      'inline-flex size-icon-sm items-center justify-center rounded-(--ds-checkbox-radius) border border-control-border',
    nodeRenameInput:
      'min-w-0 flex-1 rounded-element-sm border border-control-border bg-control-bg px-2xs text-body-sm outline-none focus-visible:focus-ring',
    tree: 'flex flex-col gap-3xs outline-none',
  },
  variants: {},
  defaultVariants: {},
})
