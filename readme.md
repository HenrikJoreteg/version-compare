# Require a higher package version

On pull requests, this action checks that the version in the root `package.json` is strictly higher than the base branch version using semantic versioning. Both versions must be valid.

For a base version of `1.2.3`, versions `1.2.4` and `1.3.0-beta.1` pass. Versions `1.2.2` and `1.2.3` fail. Changing only the build metadata to `1.2.3+build.2` also fails.

Add it as a step to a job in a GitHub Action as follows:

```yaml
on: pull_request
jobs:
  basic-checks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: henrikjoreteg/version-compare@main
        with:
          # token only required if private repo
          token: ${{ secrets.GITHUB_TOKEN }}
          # base-branch-name only required if not "main"
          base-branch-name: 'main'
```

## Development

Run `npm ci` and `npm test` with Node.js 22. After changing the source or dependencies, run `npm run build` and commit the generated `index.js`. GitHub runs that file directly. CI rebuilds it with esbuild and checks that it matches the committed copy.
