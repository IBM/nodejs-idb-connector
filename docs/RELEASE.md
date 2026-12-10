# Release Process

Releases follow a two-phase flow: one or more **release candidates (RC)** are
published first, then the **final release** is cut once the RC is validated.

---

## Phase 1 - Release Candidate

### 1. Bump the version to an RC

Run `npm version prerelease` to bump the version, create the commit, and create the RC tag (configured via `.npmrc`).

```sh
npm version prerelease
```

### 2. Push the branch and RC tag

```sh
git push origin main
git push origin $(git describe --tags --abbrev=0)
```

### 3. Build & Publish

1. **Jenkins Build**: On Jenkins, initiate a tag scan and kick off the build for the pushed tag. Jenkins builds the native addon on the IBM i build node and runs `.github/create-release.js` to create the GitHub release and upload the precompiled `prebuilds/os400-ppc64/db2ia.node` binary asset.
2. **GitHub Action**: Once the GitHub release is published, the [Create Release workflow](../.github/workflows/create-release.yml) triggers automatically. It downloads the `db2ia.node` binary from the release and publishes the package to npm.

---

## Phase 2 - Final Release

### 1. Copy the auto-generated changelog from GitHub

After the RC release is published, GitHub auto-generates release notes.
Open the release on GitHub, copy the generated notes, and paste them
as a new entry at the top of [`CHANGELOG.md`](../CHANGELOG.md).

### 2. Bump the version to the final release

Stage `CHANGELOG.md`, then run `npm version release` to convert the RC to the final release, commit the changes, and create the release tag.

```sh
git add CHANGELOG.md
npm version release --force
```

### 3. Push the branch and tag

```sh
git push origin main
git push origin $(git describe --tags --abbrev=0)
```

### 4. Build & Publish

1. **Jenkins Build**: On Jenkins, initiate a tag scan and kick off the build for the pushed tag. Jenkins builds the native addon on the IBM i build node and runs `.github/create-release.js` to create the GitHub release and upload the precompiled `prebuilds/os400-ppc64/db2ia.node` binary asset.
2. **GitHub Action**: Once the GitHub release is published, the [Create Release workflow](../.github/workflows/create-release.yml) triggers automatically. It downloads the `db2ia.node` binary from the release and publishes the package to npm.
