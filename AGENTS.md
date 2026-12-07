# Contributing to Checkfu Integrations

Read the [roadmap](docs/roadmap.md) for the launch criteria and the
[decision log](docs/decisions.md) for changes to the plan.

## Principles

**1. Integrations holds facts about third parties and pure functions over those facts.** A fact is something a vendor's documentation says: an address, a header name, how a signature is computed, which error code means a sign-in is dead. Everything else belongs to the host.
*Why:* it is the only split that tells you where a change goes. If the vendor changed their documentation tomorrow, the edit is in integrations. If the owner changed their mind about how Checkfu behaves, the edit is in Checkfu.

**2. Three questions sort any piece of code.**
- Would a second host, not Checkfu, want exactly this, unchanged? If no, it is Checkfu's.
- Does it need storage, a secret at rest, a timer or a network call? If yes, it is Checkfu's.
- Could Checkfu change it without any vendor changing anything? If yes, it is Checkfu's.

*Worked example, OAuth refresh.* Holding the refresh token, deciding when to refresh, sending the request, making sure only one refresh runs, retry delays and the reconnect screen are Checkfu's (storage, timer, network, choice). Whether a vendor rotates refresh tokens, how the client authenticates, the scope separator and which error codes mean the grant is dead are integrations' (vendor facts).

**3. The library never sends a request and has no dependencies.** Where a feature needs the network (registering a webhook, polling, calling an API, fetching a file), the library provides two pure functions: one builds the `Request`, one reads the `Response`. The host sends.
*Why:* the host owns outbound safety. Checkfu must be able to check every destination, attach the credential at the last moment and record the call. It is also why the package runs unchanged on Node, Bun and Workers. A test enforces it (PR 3). *Changing this needs the owner.*

**4. Only signed bytes are trusted.** An event name, delivery id or account is reported as fact only when the proof covers the bytes it came from. Anything read from an unsigned header is reported separately, as `claimed`. A source that proves itself with a shared token, not a signature, says so in the result.
*Why:* a host uses the event name to decide what to run and the delivery id to drop replays. If either can be changed by whoever relays the request, the signature protects nothing that matters. *Changing this needs the owner.*

**5. Supported means checked against the vendor.** A source, channel or scheme is switched on only when a test agrees with the vendor: a request signed by the vendor's SDK, or an example copied from the vendor's documentation with its address recorded. Everything else stays listed, and the catalog says which is which.
*Why:* A7, item 3. Emulators are a second opinion, never the first. One real request per scheme before launch is the third.

**6. A new service costs one file and no new code path.** Where a service needs code, that is a named exception in one list that is exported and shown in the README.
*Why:* 109 services today, a bar of 500, and an index of a thousand servers beside it. Anything that costs code per service will not get there. The exceptions list is the honest measure of how well the format fits reality; if it grows past a handful, the format is wrong.

**7. Official and custom go through the same functions.** Every function takes a catalog id or a definition object. An official integration is a definition that ships in the package; a custom one is a definition a developer or a Checkfu customer supplies.
*Why:* one interpreter means a fix to HMAC verification fixes both, and "can we add anything?" is answered by the format, not by a second code path. The forms that produce a custom definition are generated from the same format, so they cannot drift from what the interpreter accepts.

**8. Two tiers, never confused.** *Curated*: written from the vendor's own documentation, by a person or an agent, with a source for every fact, and passing every gate in PR 23; each of its capabilities is marked `supported` only once its vendor check passes. *Indexed*: imported by a script from a public registry, carrying where it was found and when it last answered. Every entry says which it is, and an indexed entry never overrides a curated one.
*Why:* the count comes from importing; the trust comes from review. An MCP server sees prompts and tool results, so an unreviewed one is third-party code with access to a customer's data. The tier is the control, and the host decides what to show.

## Each pull request

1. Read the files named in the roadmap and check its claims against current code.
2. Start with a failing test. Use an SDK or a documented example to check a vendor protocol.
3. Run the checks below. After the test passes, make a temporary change that
   breaks the behavior, observe the failure, and restore the implementation.
4. Describe behavior changes, include command output for each completion check,
   and list anything still unverified. Update the roadmap and record departures
   from the plan in the decision log.
5. Rebase on `origin/main` before merging. Keep pull requests small and leave
   both repositories working.

Use sample credentials in tests. Preserve transport checks, size limits, and
signature checks. Name third parties only when they are services we integrate,
tools we depend on, or registries we import. Ask the owner before changing
principles 3 or 4.

## Commands

In this repository, run `bun install --frozen-lockfile` and `bun run verify`.
After YAML edits, run `bun run generate`, rebuild with `bun run build`, and
commit the YAML, generated source, and distribution together.

In Checkfu, run `bun run check`, `bun run typecheck`, and `bun run knip`
before pushing. Run `bun run generate` first after schema changes. Run
`bun run verify api` and `bun run verify ui` for integration journeys.
Advance Checkfu's private workspace catalog pin after the library change merges.

For a release, increment only the patch number by one, update the
[changelog](CHANGELOG.md), and push the matching tag after the change merges.
