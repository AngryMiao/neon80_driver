import assert from 'node:assert/strict'
import test from 'node:test'

test('i18n module initializes without browser globals', async () => {
  await assert.doesNotReject(async () => {
    const module = await import('../i18n')
    assert.ok(module.default)
  })
})
