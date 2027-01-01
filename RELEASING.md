# Releasing

Releases are published by the [Release workflow](.github/workflows/release.yml) when a version tag is pushed.

## One-time setup

1. Create an npm **granular access token** on npmjs.com (Account → Access Tokens → Generate New Token):
   - check **Bypass two-factor authentication (2FA)**, so the workflow can publish without a 2FA code,
   - leave **Allowed IP ranges** empty (GitHub runners change IPs),
   - **Packages and scopes**: **Read and write**, limited to the `dz-wilayas` package only,
   - **Organizations**: **No access**,
   - **Expiration**: the longest allowed, and renew it before it expires.
2. Add it to the GitHub repository as a secret named `NPM_TOKEN` (Settings → Secrets and variables → Actions).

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
- publishes to npm with provenance,
- creates the GitHub release, using the version's `CHANGELOG.md` section as the notes.

If the version is already on npm (for example after a manual `npm publish`), the publish step is skipped and only the GitHub release is created.

If a step fails, nothing after it runs. Fix the problem, delete the tag (`git tag -d vX.Y.Z && git push origin :vX.Y.Z`), and tag again.
