import { describe, expect, test } from 'bun:test'

import { coverageBadge, lineCoverage } from './coverage-badges'

describe('lineCoverage', () => {
  test('weights each file by its number of lines', () => {
    const report =
      'SF:a\nLF:10\nLH:8\nend_of_record\nSF:b\nLF:30\nLH:15\nend_of_record\n'
    expect(lineCoverage(report)).toBeCloseTo(57.5)
    expect(coverageBadge(lineCoverage(report))).toContain('57.5%')
  })

  test('rejects empty or incomplete reports rather than publishing a value', () => {
    expect(() => lineCoverage('')).toThrow()
    expect(() => lineCoverage('SF:a\nLF:10\nend_of_record\n')).toThrow()
    expect(() => lineCoverage('SF:a\nLF:10\nLH:8\n')).toThrow()
    expect(() => lineCoverage('SF:a\nLF:2\nLH:3\nend_of_record\n')).toThrow()
  })
})
