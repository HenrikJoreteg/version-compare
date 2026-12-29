const assert = require('node:assert/strict')
const test = require('node:test')
const checkVersion = require('../src/check-version')

test('accepts higher versions using numeric and prerelease ordering', () => {
  checkVersion('1.2.10', '1.2.9')
  checkVersion('1.3.0-beta.1', '1.2.3')
  checkVersion('2.0.0-rc.10', '2.0.0-rc.2')
  checkVersion('2.0.0', '2.0.0-rc.1')
})

test('rejects lower versions, equal versions and metadata-only changes', () => {
  for (const version of ['1.9.9', '2.0.0-rc.1', '2.0.0', '2.0.0+build.2']) {
    assert.throws(() => checkVersion(version, '2.0.0'), /must be higher/)
  }
})

test('rejects missing or invalid versions on either branch', () => {
  for (const invalid of [undefined, 'not-a-version']) {
    assert.throws(() => checkVersion(invalid, '1.0.0'), /Current version/)
    assert.throws(() => checkVersion('1.0.0', invalid), /Base version/)
  }
})
