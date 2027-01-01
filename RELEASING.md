# Releasing

Releases are published by the [Release workflow](.github/workflows/release.yml) when a version tag is pushed.

## One-time setup

The workflow publishes with npm **trusted publishing**: npm trusts this repository's workflow directly, so there is no token to create, store or renew, and no 2FA code is asked.

On npmjs.com, open the `dz-wilayas` package → **Settings** → **Trusted Publisher** → **GitHub Actions**, and enter:

| Field | Value |
| --- | --- |
| Organization or user | `ay-ub` |
| Repository | `dz-wilayas` |
| Workflow filename | `release.yml` |
| Environment name | (leave empty) |

No `NPM_TOKEN` secret is needed.

## Each release

1. Make sure `main` is green in CI.
2. Update `version` in `package.json`, following [Semantic Versioning](https://semver.org/).
3. Add a section for that version at the top of `CHANGELOG.md`, with today's date, and update the compare links at the bottom.
4. Commit: `git commit -am "Release vX.Y.Z"`.
5. Tag and push:

   ```bash
   git tag vX.Y.Z
   git push origin main vX.Y.Z
   ```

The workflow then:

- checks that the tag matches the `package.json` version,
- runs the typecheck, tests and build,
- publishes to npm through trusted publishing (with provenance),
- creates the GitHub release, using the version's `CHANGELOG.md` section as the notes.

If the version is already on npm (for example after a manual `npm publish`), the publish step is skipped and only the GitHub release is created.

If a step fails, nothing after it runs. Fix the problem, delete the tag (`git tag -d vX.Y.Z && git push origin :vX.Y.Z`), and tag again.
