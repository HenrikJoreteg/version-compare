const core = require('@actions/core')
const github = require('@actions/github')
const fetch = require('node-fetch')
const checkVersion = require('./check-version')

const run = async () => {
  try {
    if (github.context.eventName !== 'pull_request') {
      core.info('Skipping as it is not pull request')
      return
    }

    const token = core.getInput('token')
    const headers = {}
    if (token) {
      headers.Authorization = `token ${token}`
    }
    const baseBranchName = core.getInput('base-branch-name') || 'main'

    const url = `https://raw.githubusercontent.com/${github.context.repo.owner}/${github.context.repo.repo}/${baseBranchName}/package.json?token=${token}`
    const response = await fetch(url, { headers })
    if (!response.ok) {
      throw new Error(
        `Could not read package.json from '${baseBranchName}' (HTTP ${response.status})`
      )
    }
    const { version: baseVersion } = await response.json()
    const { version: localVersion } = require(
      `${process.env.GITHUB_WORKSPACE}/package.json`
    )

    checkVersion(localVersion, baseVersion)
  } catch (error) {
    core.setFailed(error.message)
  }
}

run()
