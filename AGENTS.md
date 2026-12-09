# Checkfu Integrations

Set up with `bun install --frozen-lockfile`; `bun run verify` is the full check.

After a YAML edit, run `bun run generate && bun run build`, then commit the YAML,
`src/generated/` and `dist/` together.

This package holds facts about vendors and pure functions over them. Code that needs storage, a
secret at rest, a timer or a network call belongs in Checkfu. The package never sends a request
and has no runtime dependencies.

A webhook value is reported as fact only when the signature covers the bytes it came from.
Anything read from an unsigned header is reported as `claimed`.

Ask the owner before changing either of the two rules above.

Start each change with a failing test that agrees with the vendor's SDK or a documented example.
A change to a webhook verifier must keep `bun run mutation` at or above its threshold. Use sample
credentials in tests.

Before a design change read `docs/principles.md`. The plan is `docs/roadmap.md`; record
departures from it in `docs/decisions.md`.

For a release, raise only the patch number by one, update `CHANGELOG.md`, and push the matching
tag after the change merges. Checkfu pins this repository by commit, so a change reaches Checkfu
only when that pin moves.
