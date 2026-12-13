import type { ReactNode } from 'react'

import { cssVar, type Token } from './tokens'

interface Props {
  caption: string
  tokens: Token[]
  /** Visual sample of a token. */
  preview?: (token: Token) => ReactNode
  /** Utility class exposing the token, when there is one. */
  utility?: (token: Token) => string | undefined
  value: (token: Token) => string
  /** Extra column (contrast ratio…). */
  extra?: { header: string; cell: (token: Token) => ReactNode }
}

const headerCell = 'py-xs pe-md text-start font-medium'

/** Table of tokens; scrolls horizontally when its column is narrow. */
export function TokenTable({
  caption,
  tokens,
  preview,
  utility,
  value,
  extra,
}: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-start text-body-sm">
        <caption className="mb-sm text-start text-heading-xs text-fg">
          {caption}
        </caption>
        <thead>
          <tr className="border-b border-border text-label-sm text-fg-muted">
            {preview && (
              <th
                scope="col"
                className={headerCell}
              >
                Preview
              </th>
            )}
            <th
              scope="col"
              className={headerCell}
            >
              Token
            </th>
            <th
              scope="col"
              className={headerCell}
            >
              Value
            </th>
            {extra && (
              <th
                scope="col"
                className={headerCell}
              >
                {extra.header}
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {tokens.map((token) => (
            <tr
              key={token.id}
              className="border-b border-border align-top"
            >
              {preview && <td className="py-sm pe-md">{preview(token)}</td>}
              <td className="py-sm pe-md">
                <code className="block text-code-sm text-fg">{token.id}</code>
                <code className="block text-code-sm text-fg-muted">
                  {cssVar(token.id)}
                </code>
                {utility?.(token) && (
                  <code className="block text-code-sm text-accent-fg">
                    {utility(token)}
                  </code>
                )}
                {token.$description && (
                  <p className="mt-3xs max-w-layout-sm text-caption text-fg-muted">
                    {token.$description}
                  </p>
                )}
              </td>
              <td className="py-sm pe-md">
                <code className="text-code-sm text-fg">{value(token)}</code>
                {token.aliasOf && (
                  <p className="text-caption text-fg-muted">
                    → <code className="text-code-sm">{token.aliasOf}</code>
                  </p>
                )}
              </td>
              {extra && <td className="py-sm pe-md">{extra.cell(token)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** CSS `var()` of a token. */
export const tokenVar = (token: Token) => `var(${cssVar(token.id)})`
