const semver = require('semver')

module.exports = function checkVersion(version, baseVersion) {
  if (!semver.valid(version)) {
    throw new Error(`Current version '${version}' is invalid`)
  }
  if (!semver.valid(baseVersion)) {
    throw new Error(`Base version '${baseVersion}' is invalid`)
  }
  if (!semver.gt(version, baseVersion)) {
    throw new Error(
      `Version '${version}' must be higher than base version '${baseVersion}'`
    )
  }
}
