# Release and deployment guide

This guide documents the current release process for `easy_odoo_ts`: commit the
release changes, bump the package version with pnpm, push the generated tag, and
publish a GitHub release.

## Before releasing

Start from the branch you intend to release (normally `main`) and make sure the
working tree contains only the changes you intend to ship. Run the checks
locally:

```bash
pnpm run type-check
pnpm test
pnpm run lint
pnpm run build
```

The GitHub Actions release workflows need the repository's `NPM_TOKEN` secret
to publish to npm. GitHub provides `GITHUB_TOKEN` automatically for workflow
operations; it does not need to be added as a repository secret.

## Release steps

### 1. Commit the release changes

Stage and commit the changes you intend to include:

```bash
git status
git add .
git commit -m "chore: prepare release"
```

### 2. Bump the version and create its tag

Choose one version bump:

```bash
pnpm version patch
# or
pnpm version minor
# or
pnpm version major
```

Use `patch` for backwards-compatible fixes, `minor` for backwards-compatible
features, and `major` for breaking changes. `pnpm version` updates the package
version and lockfile, creates a version commit and tag, and runs the version
lifecycle scripts. Check the output to see the exact tag name.

### 3. Push the version commit and tag

The normal explicit push command is:

```bash
git push --follow-tags
```

**This repository currently has a `postversion` script** in `package.json` that
runs `git push && git push --tags` as part of step 2. That means the branch and
tags are usually pushed before `pnpm version` finishes, making this explicit
push redundant. Verify that the version commit and generated tag are on the
remote; run the command above only if they are not. Avoid running the version
bump a second time if the push hook reports an error.

### 4. Publish a GitHub release

After confirming the tag is present on GitHub:

1. Open the repository's **Releases** page and choose **Draft a new release**.
2. Select the tag created in step 2. Do not create a different tag.
3. Add a release title and notes describing the changes.
4. Publish the release.

## What runs on GitHub

The release workflows build and publish the package to npm:

- [release.yml](.github/workflows/release.yml) listens for the `release.created`
  event.
- [npm-publish.yml](.github/workflows/npm-publish.yml) listens for the
  `release.published` event.

Both workflows currently contain npm publish steps. Creating and then
publishing a release can therefore start both workflows and cause two attempts
to publish the same package version. Check the Actions page after publishing;
only one workflow can successfully publish a given version to npm. The
workflow behavior is documented here but is not changed by this guide.

## Verify the release

Check that the release workflows completed successfully in the repository's
**Actions** tab, then verify that npm has the new version:

```bash
npm view easy_odoo_ts@X.Y.Z version
```

Replace `X.Y.Z` with the version in `package.json`. A published version can be
installed with:

```bash
npm install easy_odoo_ts@X.Y.Z
```

## Troubleshooting

- **The version or tag already exists:** npm versions cannot be overwritten.
  Choose the next appropriate version and create a new tag rather than reusing
  the published version.
- **The version command fails during `postversion`:** it may have created the
  version commit and tag before its push failed. Inspect `git status`,
  `git log -1`, and `git tag --list` before taking action; do not run
  `pnpm version` again until you know whether the version commit/tag exists.
- **An npm publish job fails:** check the corresponding workflow logs and
  confirm that the `NPM_TOKEN` secret is valid and has permission to publish
  this package.
- **A release workflow fails:** inspect the failed step in the Actions logs.
  The branch CI workflow is separate from this release procedure.
