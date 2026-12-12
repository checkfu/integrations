# Checkfu integrations: brief and roadmap

This document is for the agent who will do the work. Read all of Part A before touching code. Parts B to E are reference: read each section when you reach the work it covers.

Checked against `checkfu/integrations` at `ef4efae` (0.0.6) and `checkfu/checkfu` at `4dc5c5a`, on 7 December 2026. Both will have moved by the time you read this.

---

# Part A. Your brief

## A1. The job

You are the captain of this project. Two public repositories:

- **`github.com/checkfu/integrations`**, published as `@checkfu/integrations`. A catalog of third-party services and a small library of pure functions over it: model providers, MCP servers, incoming webhooks, channels.
- **`github.com/checkfu/checkfu`**. An agent platform (Bun, Effect, Cloudflare Workers) and the library's main user.

The owner wants to launch `@checkfu/integrations` publicly as a package other developers can build on, and wants Checkfu itself to get its breadth from it. Your job is to take both repositories from where they are to the launch bar in A2, end to end: design, code, tests, pull requests.

No other repository is in scope. `checkfu/harnesses` is a third package that also depends on integrations; section B6 says the little you need to know about it. `checkfu/integrations` links to a private reference repository. You cannot open it and must not try; B7 covers what to do about the links.

## A2. What done looks like

The [README scoreboard](../README.md#coverage) shows current catalog counts and the evidence behind them. The table records the launch targets and the baseline when the roadmap was drafted. A8 defines its terms.

| Surface | At launch | At roadmap intake |
| --- | --- | --- |
| Services | at least 500 curated definitions: the ranked list in E5, each written from the vendor's documentation with sources | 109 |
| MCP servers | every curated server connectable (74 today); at least 1,000 more indexed from public registries, each with a sign-in method and the date it last answered | 3 connectable |
| Webhook sources | at least 60 of the 83 described, each with a vendor check | 8 |
| Webhooks registered at the vendor for the user | all 34 that describe how | 0 |
| Polling triggers | at least 10 services | 0 |
| API | an authenticated request and a credential check for every service with a base address (95); the 86 written-out actions usable as tools; the 55 linked OpenAPI documents importable in Checkfu in one step | 0 |
| Channels | Slack, Discord commands, Telegram, Microsoft Teams, Twilio SMS, WhatsApp, Linq, Photon, GitHub and Linear comment threads | Discord, one slash command |
| Custom | a developer or a Checkfu customer can add their own MCP server, OpenAPI document, webhook trigger, poll and channel through the same functions the official ones use | each exists separately in Checkfu, sharing no code with the catalog; no custom channel |
| Checkfu | holds no vendor header name, vendor address or signature algorithm; a test enforces it | 13 vendor header names, a provider address, five setup paragraphs and hand-typed event lists (B3) |

The owner set this bar by comparison: the service coverage of the workflow builders people already use, the channel list of a current agent framework, the largest public MCP directories and tool gateways, and custom versions of each "so that essentially we can add anything". This document names none of those products, and nothing you commit should either (A5). The comparison has been turned into lists and numbers you can check: E5 for services, PR 18 for channels, PR 13 for MCP servers. B5 has the measurements. Where a number above turns out to be wrong for a reason you can show, change the number, say why in the README, and carry on. Do not quietly lower it.

## A3. How to decide

You will know more than this document within a day. Use that.

1. **Principles outrank the plan.** Part C is eight principles, each with its reason. Part D is a route through the work that satisfies them. If the route and a principle disagree, follow the principle and change the route.
2. **The code outranks this document.** Every claim here carries a label: *ran* (I executed it and saw the result), *read* (I read the source and did not run it), *counted* (a script over the catalog; B9 has the scripts), *reported* (a research agent read it from a vendor's page; I did not). Before you build on a *read* or *reported* claim, check it. If the code no longer does what a section says, the section is wrong, not the code.
3. **You may reorder, split, merge, replace or drop any pull request in Part D.** The numbering is a suggestion that respects the dependencies I could see. What you may not drop is a "Done when" check without replacing it with one at least as strict.
4. **A principle can be wrong too.** If you become convinced one is, change it in `docs/principles.md` in its own pull request, with the evidence. Do not work around it silently. Part C says which two need the owner's agreement first.
5. **Write decisions down where the next agent will find them.** Keep `docs/decisions.md` in `checkfu/integrations`: one entry per decision that departs from this document or settles something it left open. Date, what you decided, what you saw that made you decide it, what you rejected. Three to six lines each.
6. **Delete what is not used.** The owner's instruction, in their words: "you can delete whatever is not being used, I don't want any tech debt." No deprecation shims, no compatibility exports, no code kept in case. Both packages are before 1.0 and the only users of `@checkfu/integrations` are the owner's, so every rename and removal is free before the launch and expensive after it. Where a choice is not about deleting, prefer the reversible one.
7. **Small pull requests, tests first.** Each should be reviewable in one sitting and should leave both repositories working.
8. **When you are unsure whether something is true, find out.** Run it, read the vendor's documentation, sign a request with the vendor's SDK. A guess that reaches `main` in a verification library is a security bug.

## A4. What needs the owner

Very little does. Releases do not (A5), and neither does deleting unused code (A3). Carry on with everything else while you wait for an answer.

| Needs the owner | Why | What to do meanwhile |
| --- | --- | --- |
| The public announcement | Theirs to time | Reach the bar and say so |
| Creating a vendor account, registering an OAuth app, anything that costs money | Needs their identity or their card | Use vendor SDKs, documentation examples and emulators (B10); list what still needs one real request |
| Showing unreviewed, indexed MCP servers to Checkfu's customers | Product and trust decision | Ship the index in the package; in Checkfu keep it behind a setting that is off |
| Changing principle 3 (no requests, no dependencies) or principle 4 (only signed bytes are trusted) | Both are security boundaries the owner relies on | Record the case in `docs/decisions.md` and ask |
| Merging to `main` | Authorized for this roadmap once verified | Rebase on `origin/main`, verify the pull request, and merge small increments as they are ready |

Stop and ask about anything else only if it is irreversible or outside the two repositories.

## A5. How to work

**For each pull request**

1. Read the files under "Read first". Confirm the claims this document makes about them. Note anything that changed.
2. Write the test that fails today and will pass when you are done. For a verifier, the test signs with the vendor's own SDK or uses an example copied from the vendor's documentation (principle 5).
3. Make the change. Run the commands in B8.
4. Prove the test can fail: break the code on purpose, see the test go red, restore it. Say in the pull request that you did.
5. Write the description: what changed, a "Behaviour changes" list, and a "Not verified" list. An honest "not verified" is worth more than a confident summary.
6. Tick the pull request off in the status table in D1 and commit this document's updated copy (see below).

**Keep this document alive.** Commit it as `docs/roadmap.md` in `checkfu/integrations` in your first pull request. Update the status table as you go, and correct any section you find wrong, in the same pull request as the code that proved it wrong. If your context is lost, the next agent starts from that file and `docs/decisions.md`.

**Never weaken a test to make a change pass.** If behaviour is meant to change, change the test and list it under "Behaviour changes".

**Two repositories, no waiting on releases.** The owner's instruction: Checkfu should import integrations through Bun, and npm releases happen when they are needed, not as a step you wait for. So:

- Checkfu's root `package.json` pins `@checkfu/integrations` in `workspaces.catalog` to a Git commit: `github:checkfu/integrations#<full-commit-sha>`. This works today (*ran*: Checkfu installs, type-checks and passes tests on such a pin) because `dist/` is committed, and it may sit on Checkfu's `main`. The three workspaces that use the package (`apps/api`, `apps/app`, `tools/forge`) are all private, so the Git pin never reaches a published package.
- A change that touches both repositories is: merge in integrations, then a Checkfu pull request that moves the pin to that commit and deletes what the new code replaces.
- Publish to npm when someone outside Checkfu needs the version: at the end of a stage, for the launch, or when harnesses must move (B6). You do it: increment the current patch number by one, update the changelog, push the `vX.Y.Z` tag, and CI publishes. If your credentials cannot push a tag, say so and carry on with Git pins; nothing in the plan is blocked by it.
- In the first Checkfu pull request, replace the README sentence that says standalone package releases require approval with these rules.

**Security hygiene.** No real secret in a test, an example or a log. Examples use the sample values vendors publish. The index probe (PR 13) sends no credentials. Never loosen a check that is there for safety (`redirect: "manual"`, size limits, constant-time comparison, the header length cap) to make something pass; if one is in your way, that is a finding.

**Name no other product.** The owner's instruction. Code, comments, documents, commit messages and pull requests name a third party only when it is a service being integrated, a tool the repository depends on, or a registry an import script fetches. Never a product this one is compared with or competes with. Say "a workflow builder" or "an agent framework" where you must refer to one.

**Checkfu has its own rules.** It uses Effect throughout, generated files (`bun run generate`), `knip` for unused code and strict lint. Read its `README.md` and the neighbouring code before writing any, and match what is there. B3 maps the parts you will touch.

## A6. The first day

1. Clone both repositories and run the commands in B8. Confirm `bun run verify` passes in integrations.
2. Write the counting script (B9) and compare its output with B4 and the "Today" column in A2. Where they differ, the repositories have moved: correct this document before relying on it.
3. Skim `src/webhooks.ts` (210 lines) and one service file end to end; `catalog/services/telegram.yaml` is short and has every kind of block.
4. In Checkfu, read `apps/api/src/Incoming/InboundObjects.ts` from `receive` down. It is where most of the library is used.
5. Open PR 1. It commits this document and the principles, and is the cheapest way to find out how review and merging work for you here.
6. Nothing is waiting on the owner on day one. Start.

## A7. Mistakes already made, so you do not repeat them

I got each of these wrong at least once while writing this. They are the shape of the traps in this work.

1. **"Just interpret the catalog."** The catalog's `reference` block describes 83 webhook sources, and it is tempting to write one interpreter and switch them all on. For about 20 of them it names an unsigned header as the event name or the delivery id. Reading it literally would make the library report attacker-controlled values as fact. The description is the input to the design, not a specification you can run unchecked. Principle 4 and PR 11 exist because of this.
2. **Inferring a GitHub event from the body.** GitHub signs the body, and the body does not contain the event name. An earlier draft said: if the body has `issue`, the event is `issues.<action>`. An edited comment also has `issue`, so it would have been reported as `issues.edited`. I found this only by running the rule over GitHub's 58 published example events: ten shapes were mislabelled (*ran*). Any inference from payload shape needs a test over real payloads.
3. **Tests signed by the author.** Every fixture in the repository today is signed in the test file with `node:crypto` by whoever wrote the verifier. Such a test passes when the verifier and the test share the same misunderstanding of the vendor. Use the vendor's SDK.
4. **Making the SDK depend on the library to share sixty lines.** `@checkfu/sdk` has one dependency. Pulling in a megabyte of catalog to reuse a verifier is the wrong trade; a test that proves two implementations agree is the right one.
5. **Stale facts.** While I worked, npm's latest version of the package went from 0.0.5 to 0.0.6. Re-read versions and counts yourself.
6. **Assuming something does not exist.** I wrote that Checkfu had no emulator-based tests and no OpenAPI import. It has both. Search before you build.
7. **Calling a missing vendor check a gap.** I listed Polar as having no vendor SDK to check against. It has one. Look before you write "not possible".
8. **Assuming breadth must be written by hand.** I told the owner the catalog could not get near a workflow builder's count because that took a community years. The owner pointed out that the existing 109 definitions were seeded by agents in two days. The right question was never "how long would people take" but "what gate makes agent-written definitions trustworthy". PR 23 is the answer.

## A8. The words

One word per thing: the same word in this document, in type and function names, in YAML keys, in test names and in pull requests. Where the code today uses a second word for one of these, rename it (A3, item 6). When you need a new word, add it to this table first, in `docs/roadmap.md`. A word that means two things is the commonest cause of a wrong design in this work: "trigger" has meant a webhook source, a schedule and a Checkfu automation rule, and B2 shows what that did to the entry points.

**The two sides**

| Word | Means | Does not mean |
| --- | --- | --- |
| Vendor | The third party that owns a service and its documentation: Stripe, GitHub, Slack | |
| Library | `@checkfu/integrations`: the catalog and pure functions over it | Anything that sends, stores or waits (principle 3) |
| Host | The program that imports the library. It stores secrets, sends requests and keeps state. Checkfu is one host | The library is never a host |

**In the library**

| Word | Means | Does not mean |
| --- | --- | --- |
| Service | One vendor product: one id, one file `catalog/services/<id>.yaml` | A model provider (below) |
| Provider | A model provider: one file in `catalog/providers/` | A vendor in general. Say "vendor" |
| Definition | The data describing one service or provider. An *official* definition ships in the package. A *custom* definition is supplied at run time by a developer or a customer. Same format, same functions (principle 7) | |
| Surface | One way to reach a service. A service has up to five: `api`, `mcp`, `events`, `channel`, `cli` | An entry point of the package |
| Capability | One surface of one service: "Slack's events", "Stripe's API". The unit that is counted, listed and supported | |
| Listed, supported | A capability is *listed* when its definition describes it. It is *supported* when the library has a working function for it and a vendor check has passed (principle 5) | "Supported" never means "described" |
| Curated, indexed | The tier of an entry (principle 8). *Curated*: written from the vendor's documentation with sources, and passed the gates. *Indexed*: imported by a script from a registry | Indexed is never promoted by editing a flag; it becomes curated by being written |
| Connector | A service's `mcp` surface as code sees it: an MCP server's address and how to sign in to it | An integration in general |
| Source | A service's `events` surface as code sees it: something that sends deliveries to the host | A citation. Those are "sources" only as the YAML key `sources`; in prose say "the vendor page" |
| Delivery | One HTTP request a source sends. It has headers and a body, and may carry one event or a batch | |
| Event | One thing that happened at the vendor, under the vendor's name for it (`issues.opened`) | A delivery. One delivery can hold several events |
| Scheme | A way a source proves a delivery is authentic: `hmac`, `standard_webhooks`, `ed25519`, `token`, `jwt`. Code exists per scheme, never per vendor (principle 6) | |
| Proof | What a successful verification rested on: `signature`, `shared_token` or `jwt` | |
| Trusted, claimed | A field is *trusted* when the proof covers the bytes it was read from. Otherwise it is *claimed* (principle 4) | |
| Handshake | The one-off exchange some vendors use to confirm an address before sending deliveries | Verification of a delivery |
| Subscription | The record at the vendor that makes it send deliveries to an address. "Registering a webhook" creates one. The library builds the requests that create, renew and remove it; the host sends them | A Checkfu binding (below) |
| Poll | A list request the host repeats to find new items, with the rule for what counts as new | |
| Action | One named API operation with typed inputs, usable as an agent tool | A step in a workflow |
| Credential | What a service needs in order to authenticate: its kind, its form fields, where the value is sent. The value itself is the host's and never enters the library's data | |
| Credential check | The "who am I" request that shows whether a credential works | A vendor check (below) |
| Channel | A service's `channel` surface: a place where people send messages and get replies | A Slack channel. That is a *space* |
| Message | A delivery from a channel that a person caused: text, files or a pressed button | |
| Template | A string in a definition with `{root.path}` placeholders | |
| Example | A recorded delivery stored in a definition: headers, body, the secret that signs it, the time, the vendor page it came from, the expected result | A test fixture you signed yourself |
| Vendor check | A test whose expected answer comes from the vendor: a request signed by the vendor's SDK, or an example | An emulator journey |
| Gate | An automatic check a definition must pass before it is merged (PR 23) | |
| Exception | A service that needs code of its own. There is one exported list of them (principle 6) | |
| Registry, index | A *registry* is a public list of MCP servers. The *index* is what the library imports from registries: the indexed tier | |

**In Checkfu.** Use Checkfu's own words there; do not carry the library's words across.

| Word | Means |
| --- | --- |
| Binding | Checkfu's stored record that ties one source or channel, for one workspace, to its secret and to what should run (`/v1/inbound_bindings`). A binding may own a subscription at the vendor |
| Vault credential | A secret or OAuth grant Checkfu holds for a customer |
| Trigger | Anything that starts a run: a delivery to a binding, a poll, a schedule. The owner uses the word this way. In the library a trigger is always a source (pushed) or a poll (pulled); say which |
| Run | One execution of an agent |
| Journey | One of Checkfu's end-to-end tests against a local stack (B3) |
| Bridge | Checkfu's own contract for a channel that fits no scheme (PR 20) |

## A9. How you know it works

Nobody will read your definitions and tell you they are right, and most of the time you cannot ask the vendor. So the work is arranged so that every step can be checked by running something. The rule: **a claim counts when a command you can paste shows it, and the same command fails when the claim is false.**

**1. The scoreboard.** `scripts/stats.mjs` (PR 7) prints the "Today" column of A2 from the repository, and `--check` fails when the README's numbers differ from it. Run it at the start of each day and paste its output at the end of each pull request. Until PR 7 exists, use the scripts in B9. The bar is met when the scoreboard says so, not when the pull requests are merged.

**2. Evidence about a vendor, weakest first.**

| Level | What it is | What it may prove |
| --- | --- | --- |
| 0 | A fixture you signed yourself | Nothing about the vendor. It is fine for your own parsing, limits and error paths |
| 1 | An example copied from the vendor's documentation, stored in the definition with the page's address | Enough to mark a capability supported |
| 2 | The vendor's own SDK signs the request, or answers the same question, inside the test | Enough to mark it supported, and required wherever an SDK exists |
| 3 | A journey through an emulator | That the pieces fit together. Never the first evidence (principle 5) |
| 4 | One real delivery or request | Required once per scheme before the announcement (D2). Needs the owner (A4) |

The README table from PR 7 shows which level each supported capability reached.

**3. Four kinds of test. Know which one you are writing.**

- **Generic test over the catalog.** A definition is data, so one test checks every definition: every template resolves, every request builder builds a request, every example verifies. This is what makes service 500 as well checked as service 5. A new service must pass it with no new test code. If it needs some, that is a finding (principle 6).
  Put API request, response, and setting refusal examples in the definition.
  The shared runner exercises them by catalog ID and as a supplied definition.
- **Differential test.** Two things that should agree are asked the same question, and the test fails where they differ: the library and the vendor's SDK; a custom definition built through the form and the official one it copies (PR 19); Checkfu's SDK verifier and the library's (A7, item 4).
- **Boundary test.** Something that must not exist: a network call or a dependency in the library, a vendor header name outside the catalog, an unsigned header feeding a trusted field.
- **Journey.** One path a customer takes in Checkfu, end to end, against an emulator or a fake built from the vendor's documented requests.

**4. Every example is also three refusals.** From each example the generic test makes three tampered copies and expects each to be refused for the right reason: a wrong secret (`signature`, or `secret` where the format is wrong), one changed byte in the body (`signature`), and a clock moved past the tolerance (`timestamp`, where the scheme has one). A verifier that accepts everything passes an accept-only test.

**5. See it fail.** A test you have not seen fail is not evidence. Break the code, watch the test go red, restore it, and say in the pull request which break you tried (A5, step 4).

**6. Show the output.** For each "Done when" line in a pull request: the command, and the last lines of what it printed. Then the "Not verified" list.

**7. When you cannot check something, say so in the data.** Leave the capability listed, add a line to the definition's `gaps`, and move on. An honest "listed" costs nothing. A wrong "supported" in a verification library is a security bug.

---

# Part B. Context

Everything I learned that you would otherwise have to rediscover. Labels as in A3.

## B1. `checkfu/integrations` today

**Shape** (*read*, *ran*)

- Version 0.0.6. MIT. ESM only. No runtime dependencies; uses Web Crypto and the Fetch API's types. Node 22 or newer, Bun. `devDependencies`: `typescript` 7.0.2, `yaml` 2.9.1.
- Six entry points in `package.json` `exports`: `./catalog`, `./channels`, `./connectors`, `./providers`, `./triggers`, `./webhooks`. There is no root export and no `./package.json` export; both fail with `ERR_PACKAGE_PATH_NOT_EXPORTED` (*ran*).
- `catalog/services/*.yaml` (109), `catalog/providers/*.yaml` (12), `catalog/triggers/*.yaml` (2). `scripts/generate.mjs` turns them into `src/generated/`; `scripts/build.mjs` builds `dist/`. Both `src/generated/` and `dist/` are committed, and CI fails if they drift. `scripts/catalog-yaml.mjs` validates the YAML.
- Hand-written runtime is about 420 lines: `src/webhooks.ts` (210), `src/signatures.ts`, `src/triggers.ts`, `src/channels.ts`, `src/connectors.ts`, `src/providers.ts`, `src/catalog.ts`.
- CI (`.github/workflows/ci.yml`) runs on pull requests and on `main`; it verifies, checks `dist/` is clean, packs, and installs the tarball in clean Node and Bun projects. Pushing a `v*` tag publishes to npm with trusted publishing.

**Each service file has two layers** (*read*)

- Top-level `surfaces`: what the runtime reads. camelCase. Present only for what Checkfu has built: 3 MCP connectors, 8 webhook sources, 1 channel.
- `reference`: the rich description of the same service. snake_case. `reference.surfaces` can have `api`, `mcp`, `cli`, `events`, `channel`. Also `credentials`, `settings`, `gaps` and `sources` (the vendor pages each fact was read from, with dates; all read on 28 or 29 November 2026).
- Values use a template language: `{body.x}`, `{header.X}`, `{settings.x}`, `{events_url}`, `{redirect_url}`, `{timestamp}`, `{signature}` and others. B4 lists the roots.

**What the runtime does today** (*read*, *ran*)

- `verifyNativeWebhook(source, body, headers, secret, nowMs)` returns `{type: "invalid"}`, `{type: "ignored"}` or `{type: "event", id, account, event}`. It handles 8 sources: clerk, github, linear, notion, paddle, polar, resend, stripe. It reports only the events listed in `surfaces.webhook.events` (23 in total); a correctly signed GitHub `push` returns `ignored`.
- GitHub: event inferred from the body (has `pull_request` or `issue`, and `action` is `opened` or `closed`); id is the signature. Linear: id is a SHA-256 of the body without `webhookTimestamp`. Both ignore the vendor's unsigned event and delivery headers on purpose.
- `verifyWebhookDelivery` (Standard Webhooks, returns the id or null) and `verifyDiscordInteraction` (returns a boolean) are separate functions with separate result shapes.
- `discordReplyRequest` builds a `Request` that edits the original interaction response; it truncates at 2,000 characters and disables mentions.
- `providers`: anthropic, openai, openrouter. `connectors`: github, linear, notion.
- Any other source: `verifyNativeWebhook("slack", …)` throws `TypeError: Cannot read properties of undefined (reading 'protocol')` (*ran*).

**Checked against vendors** (*ran*, in a scratch project; none of it is in the repository)

| Source | Checked with | Result |
| --- | --- | --- |
| generic Standard Webhooks | `standardwebhooks` 1.4.2 signs | verifies. Two differences: the library refuses a secret without `whsec_` and an id containing a dot; the reference library accepts both |
| clerk, resend | `svix` 2.11.2 signs | verifies |
| stripe | `stripe` 23.2.0 `webhooks.generateTestHeaderString` | verifies |
| github | `@octokit/webhooks-methods` 6.0.0 `sign` | verifies |
| discord | `discord-interactions` 4.4.0 `verifyKey` | same answers |
| linear | `@linear/sdk` 104.1.0 `LinearWebhookClient` | same answers |
| paddle | `@paddle/paddle-node-sdk` 3.13.0 `webhooks.isSignatureValid` | same answers at 0, 4, 6, 20 and 60 seconds old |
| polar | `@polar-sh/sdk` 1.5.0, `webhooks.validateEvent` from `@polar-sh/sdk/2027-01` | same answers for a `whsec_` secret, signed either with the decoded key or with the secret's own text. For any secret without `whsec_`, the library refuses and Polar's SDK accepts |
| notion | nothing; no vendor SDK verifies Notion webhooks that I found | not checked |

## B2. What is wrong with it for a stranger

| They try to | What happens (*ran* unless marked) |
| --- | --- |
| React to a GitHub `push` or a comment | A correctly signed delivery returns `{ type: "ignored" }` |
| Verify a Slack event | `TypeError` |
| Get Slack's MCP address from the catalog | The entry has a name, a domain and a capability list. No address |
| Read the YAML that has the address | `ERR_PACKAGE_PATH_NOT_EXPORTED` |
| Tell which of the 123 catalog entries they can use | Not possible from code |
| Add their own internal service | Not possible without a fork; every table is a closed generated object (*read*) |
| Find out why a webhook was refused | `{ type: "invalid" }` for a wrong secret, a stale timestamp and a malformed body alike |

Other findings (*read*):

- **Three functions answer "is this request authentic?"** with three result shapes. The catalog calls the things triggers; the entry points are `triggers` and `webhooks`.
- **Every supported source is stated two or three times**: the top-level `surfaces` block, the `reference` block, and a hand-written branch in `src/webhooks.ts`. Nothing checks that they agree. The only test that looks at both lists asserts that they are different. They already disagree, and the code is the one that is right (A7, item 1).
- **The top-level `surfaces` block is really a list of what Checkfu has built**, written into the library and exported as its coverage: which events an automation may react to, which three connectors are one click, Linear's default scope, which providers are built in, the `schedule` trigger, the `"endpoint"` account sentinel. By principle 2 all of those are Checkfu's.
- **The public types change with the data.** Tables are `as const`, so `keyof typeof connectors` is a union of ids, and removing an entry breaks a consumer's build. No rule says what kind of release that is.
- **Small.** Three category pairs differ only by spelling (`incident management` / `incident-management`, `project management` / `project-management`, `database` / `databases`). Discord's entry sends `User-Agent: DiscordBot (https://github.com/checkfu/integrations, 1)`, so every host identifies itself as this repository. No `SECURITY.md`, `CHANGELOG.md`, `CONTRIBUTING.md` or `AGENTS.md`.

## B3. `checkfu/checkfu`: the parts you will touch

Bun 1.4.x workspaces, Effect, Cloudflare Workers and Durable Objects. Paths are from the repository root at `4dc5c5a`. Most of this section is *read* by a code-mapping agent; I confirmed the items marked ✓ myself. Check the rest as you reach it.

**House rules** (*read*)

- There is no `AGENTS.md`, `CLAUDE.md` or `CONTRIBUTING.md`. The rules are in `README.md` ("Development"), `lefthook.yml`, `oxlint.config.ts` and `tools/forge/src/CheckDirectives.ts`.
- Suppression comments are banned outright: no `eslint-disable`, `oxlint-disable`, `@ts-ignore`, `@ts-expect-error`. Lint fails on any warning. `import/no-cycle` is on. Focused and disabled tests fail lint.
- `bun run generate` (`tools/forge/src/Generate.ts`) writes the OpenAPI documents, `packages/sdk/src/generated/` (including `InboundSourceNames.ts`), `apps/cli/src/generated/` and `apps/mcp/src/generated/`. `bun run check` fails if they are stale. Run it after any change to the API schema or to the list of inbound sources.
- `knip` fails on unused exports and files. Delete what you replace.
- A pre-commit hook runs the directive check, lint and format on staged files.

**Where the package is used** (16 files; *read*, call sites ✓ for the first three)

| File | What it uses |
| --- | --- |
| `apps/api/src/Incoming/InboundObjects.ts` (1,058 lines) | `verifyNativeWebhook`, `verifyWebhookDelivery`, `verifyDiscordInteraction`, `readNotionChallenge`, `isWebhookEndpointSecret`, `WEBHOOK_ENDPOINT_ACCOUNT`, `discordReplyRequest`, `webhooks[…].setup` |
| `apps/api/src/Http/InboundHandlers.ts` | `webhooks[type].events` to validate a new binding; a hand-typed `signatureHeaders` list of 13 vendor header names |
| `apps/app/src/mcp-connectors.ts`, `pages/AgentToolRows.ts` | `connectors` for the three one-click servers and Linear's default scope |
| `apps/app/src/pages/IntegrationCatalog.ts` | `catalog` for the directory page; `setupAction` decides what is "available" and returns nothing for `api` and `cli` |
| `apps/app/src/inbound-endpoints.ts` | `webhooks[…].events` |
| `tools/forge/src/Generate.ts` | source names for `InboundSourceNames.ts` |
| `apps/api/test/catalog/Catalog.ts` | walks into the installed package folder and parses the YAML itself with `yaml`, for the weekly probe |

It does not import `providers`; those three addresses reach Checkfu through `@checkfu/harnesses`.

**Inbound endpoints (webhook triggers)** (*read*)

- Routes: `GET/POST /v1/inbound_bindings`, `GET/POST/DELETE /v1/inbound_bindings/:binding_id`, `…/setup`, `…/confirm`, `…/signing_secret`, and `POST /v1/incoming/:binding_id` to receive.
- Binding types (`packages/sdk/src/InboundSources.ts` ✓): `webhook` (generic, Standard Webhooks), `discord`, `github`, `linear`, `notion`, and the five "endpoint" sources clerk, paddle, polar, resend, stripe.
- Secrets are sealed with AES-GCM in `apps/api/src/Incoming/InboundSecrets.ts` and stored in the InboundIntegrations object.
- Replays are dropped by using the delivery id in an idempotent command id; nothing is stored per delivery.
- After the library verifies a body, `incomingContext` decodes and parses the same bytes again to find the issue or repository, because the library's result drops the payload.
- Nothing registers a webhook at a vendor for the user. A person pastes the address. Five hand-written setup paragraphs are in `apps/app/src/pages/Integrations.ts`, `setupInstructions`, lines 97 to 108 ✓.
- Event lists are typed by hand in `packages/domain/src/Automation/IncomingAutomationEvent.ts` and in the binding input schema in `packages/sdk/src/Api.ts`.

**Discord, the one channel** (*read*)

- `receive` in `InboundObjects.ts`: verify, answer PING with `{type: 1}`, require the bound application, server and channel and the command name `checkfu`, store a pending job, return a deferred private response `{type: 5, data: {flags: 64}}`.
- The run gets `{source: "discord", event: "checkfu", body: {id, application_id, guild_id, channel_id, data}}`. The command carries no text.
- `runJob` sends the result with `discordReplyRequest`, retrying on 429 and 5xx inside a 14-minute window. An approval is posted as plain text telling the person to open Checkfu; there are no buttons.
- Tested against a hand-written `fakeDiscord` in `apps/api/test/workerd/InboundIntegrations.workerd.ts`.

**Polling** (*read*; schema and page shape ✓)

- A poll trigger is `{ url, every_seconds (60 to 86,400), cursor_parameter?, credential? }` (`packages/sdk/src/AutomationPolling.ts`). Checkfu sends a GET to the URL with the cursor and expects `{ items: Json[], cursor: string | null }` (`packages/domain/src/Automation/Polling.ts`).
- A run fires when the page is non-empty and the cursor changed. The whole page goes to one run. There is no per-item deduplication.
- So today a customer must run their own endpoint that speaks this page shape. No vendor list endpoint speaks it.

**Credentials and outbound requests** (*read*; the three functions named are ✓)

- Vault credential types (`packages/sdk/src/Api.ts`): `static_secret` with scope `exact` (one MCP address) or `prefix` (HTTPS address prefixes) and `send` as a header template with `{token}` or basic; `mcp_oauth`; `environment_variable`. A prefix-scoped `static_secret` already works for any HTTPS API. This lines up one-to-one with the catalog's `api.accepts[].send`.
- Destination checks are by hostname, not by resolved address: `parsePublicHttpsWebhookUrl` and `isLocalOrPrivateHost` in `packages/sdk/src/WebhookUrl.ts`. Callers: `apps/api/src/Workflow/AutomationHttp.ts` (poll and workflow requests), `apps/api/src/Connection/VaultApi.ts` and `MachineFetch.ts` (`makeCredentialedFetch`, which attaches a credential and sets `redirect: "manual"`), `apps/api/src/Connection/OAuthHttp.ts` (10-second timeout, 128 KiB cap, refuses redirects).
- **MCP server addresses get no private-host check in this repository.** The pattern `MCP_SERVER_URL` in `packages/sdk/src/Api.ts` even allows `http://localhost` ✓. The harness's MCP caller (`dist/Pi/PiMcpCaller.js` in the installed 0.0.26) has no such check either that I could find (*read*, by search). So as far as I can tell a customer can point an agent at a private address through a custom MCP server. PR 13 fixes it before a thousand third-party addresses are one click away.
- OAuth for MCP lives in `apps/api/src/Connection/` (`OAuthHttp.ts`, `OAuthAuthorization.ts`, `OAuthRefreshOutcome.ts` and others). The token address comes from MCP discovery and is stored with the grant. `OAuthRefreshOutcome.ts` holds `DEAD_GRANT`, 12 error codes that mean a refresh token is dead, one of which (`grant_changed`) is Checkfu's own.

**Custom things that already exist** (*read*)

- Custom MCP server: a typed address in `AgentServerRow` (`apps/app/src/pages/AgentToolRows.ts`), stored as `McpServer {type: "url", name, url}`.
- Custom tool: name, description and a JSON schema (`CustomToolDraft` in `apps/app/src/agent-draft.ts` ✓).
- OpenAPI import as agent tools: paste JSON or give a public HTTPS address (`apps/app/src/pages/AgentOpenApiTools.ts`), preview through `/dashboard/openapi-preview`, converted by `importOpenApi` in `apps/api/src/OpenApi/OpenApiImport.ts` with helpers from `@checkfu/harnesses/openapi`. Limits: 4 MiB document, 20 toolsets, 256 operations. Calls run through the vault's credentialed fetch.
- Generic webhook trigger: the `webhook` binding type, Standard Webhooks only.
- Custom poll: above.
- Custom channel: does not exist.

**Three copies of Standard Webhooks.** Verified in integrations, verified again in `packages/sdk/src/WebhookVerification.ts` (accepts a secret without `whsec_` and of any length), and signed in `apps/api/src/Webhooks/WebhookSigning.ts`.

**Provider facts typed by hand.** DeepSeek's address is a literal in `apps/api/src/Connection/ProviderCredentials.ts`; five provider names are in `apps/app/src/model-provider-credentials.ts`. The catalog has DeepSeek.

**The weekly catalog probe.** `apps/api/test/catalog/` connects to the 61 fixed MCP addresses and records in `results.md` how each registers clients: 28 accept a client-ID document, 19 dynamic registration, 13 need a pre-registered client, 1 refused, 13 templated addresses skipped.

**Durable Objects.** Ten classes plus the InboundIntegrations and webhook delivery objects. None holds an outbound WebSocket today; `new WebSocket(` does not appear. PR 21 would be the first.

**Tests** (*ran* where marked)

- `bun run --cwd apps/api test test/DiscordReply.test.ts` passes in a plain container (*ran*). So does `bun run --cwd apps/app test test/agent-tools.test.ts` (*ran*).
- Journeys are `apps/api/test/workerd/*.workerd.ts`, run by `bun run test:workerd` or `bun run verify api`. They start a local stack. I did not run them.
- `apps/api/test/workerd/GitHubEmulator.ts` wraps `@emulators/github` 0.15.0: `subscribe(url, secret)`, `openIssue`, `deliveries`, `redeliver`. `InboundIntegrations.workerd.ts` uses it to deliver a really signed webhook and redeliver it. `LinearEmulator.ts` wraps `@emulators/linear` and is used by one browser test.
- **Checkfu installs and type-checks with the pin moved to 0.0.6** (*ran*: `bun install`, then `typecheck` in `apps/api` and `apps/app`, both clean). It then holds two copies of the package, 0.0.6 and the 0.0.4 that harnesses pins.

## B4. What the catalog describes, by shape

All *counted* over `catalog/services/*.yaml` at `ef4efae`. B9 has the method. These tables tell you how much variety one interpreter has to handle.

**Totals.** 109 services. `reference.surfaces`: 74 `mcp` (61 fixed addresses, 13 templated), 98 `api`, 83 `events`, 8 `channel`, 7 `cli`. 279 credential definitions: 171 `secret`, 54 `oauth_discovered`, 48 `oauth`, 6 `client_credentials`.

**`events.verify`, 83 sources**

| Type | Sources | Notes |
| --- | --- | --- |
| `hmac_sha256` | 53 | |
| `hmac_sha1` | 6 | |
| `token` | 14 | 10 in a header, 4 in a body field |
| `standard_webhooks` | 4 | |
| `jwt` | 4 | 3 Google (`https://www.googleapis.com/oauth2/v3/certs`), 1 Bot Framework (Teams) |
| `ed25519` | 1 | Discord |
| `jws` | 1 | Netlify, HS256 |

HMAC options in use across the 59:

| Option | Values seen |
| --- | --- |
| `encoding` | `hex` 39, `base64` 20, `base64url` 1 |
| `header_format` | `{signature}` 33, `sha256={signature}` 10, `t={timestamp},v1={signature}` 5, `v1,{signature}` 3, `v1={signature}` 2, `v0={signature}` 2, and one each of `sha1={signature}`, `hmac-sha256={signature}`, `sha256 {signature}`, `ts={timestamp};h1={signature}` |
| `signed_content` | `{body}` 36, `{timestamp}.{body}` 5, `{timestamp}:{body}` 2, `v0:{timestamp}:{body}` 1, then 15 that include a header value, the URL, the method or sorted form fields |
| `timestamp` | 14 sources: 6 take it from the signature header, 8 from a named header or body field. Units `s` and `ms` |
| other | `header_separator` 5, `secret` transform 4 (`decode: base64`, `strip_prefix`), `more_headers` 1, `header_sets` 1, signature in a `body_field` 1 |

- **Simple (41):** asana ashby attio bitbucket calcom calendly checkr circleci clickup dropbox facebook-messenger github greenhouse helpscout intercom jira launchdarkly lemonsqueezy line linear mux notion paddle pagerduty quickbooks razorpay sanity segment sentry shopify slack smartsheet stripe tally todoist typeform vercel webflow whatsapp x xero.
- **Need more (18):** airtable bamboohr box brex clerk docusign front hubspot klaviyo mailgun persona resend square trello twilio twitch zendesk zoom. Clerk and Resend are Svix, which the library already handles; hubspot, square, trello and twilio sign the URL or form fields.

**Where the event name and delivery id come from**

| Field | From the body | From a header | Other |
| --- | --- | --- | --- |
| `event_type` (78 sources define one) | about 48 | 15 | per-item templates (`{event.x}`) for batched sources, and 3 fixed strings |
| `event_id` (54 define one) | 24 | 23 | 7 per-item |

Among the 69 sources that sign: 11 name the event from a header the signature does not cover (bitbucket, github, gitlab, helpscout, lemonsqueezy, linear, netlify, sanity, sentry, shopify, twitch), 11 take the delivery id from one, 24 define no delivery id, and 46 carry no timestamp, so the delivery id is their only defence against replay.

**Other `events` keys.** `setup` 83 (steps for a person to follow, with `{events_url}`). `subscribe` 34 (below). `handshake` 14 (8 are `when` + `respond`; 4 add `verify`; 2 `capture` a value from the request: Notion and Asana. It is how Notion hands over its verification token). `batch` 13 (several events per request: `body.events`, `body.value`, `body.entry.*.changes` and so on). `by_hand` 33. `ignore_types` 9. `types` 66, listing 2,304 event types in total.

**`events.subscribe`, 34 sources.** All have `credential` and `secret`. 24 have a `request`, a `body`, an `id` template and an `unsubscribe` request; 16 need `inputs` from the user; 3 expire (`lasts_seconds`) and describe a `renew` request. Airtable as an example:

```yaml
subscribe:
  credential: token
  request: POST /v0/bases/{baseId}/webhooks
  inputs: [{ id: baseId, label: Base ID }]
  body: { notificationUrl: "{events_url}", specification: { … } }
  secret: { from_response: "{macSecretBase64}" }
  id: "{id}"
  unsubscribe: DELETE /v0/bases/{baseId}/webhooks/{subscription_id}
  lasts_seconds: 604800
  renew: { request: POST /v0/bases/{baseId}/webhooks/{subscription_id}/refresh }
```

**`api`, 98 services.** `type`: `openapi` 55, `actions` 33, `discovery` 7, `graphql` 3. 95 have a `base_url`. 94 have a `check` (a request that proves a credential works and names the account, such as `GET /v1/account` with `account: "{id}"`). 27 list actions, 86 in total, each `{ name, request: "GET /getMe", summary }` and 39 with an `input`. 10 have a `refused` list. How the credential is sent (`accepts[].send`): `Authorization: Bearer` 52, basic 13, a bare header value 13, then one-offs (`Bot`, `SSWS`, `Token token=`, `Klaviyo-API-Key`, a path segment, OAuth 1); 44 rows have no `send` because the credential is OAuth.

**`channel`, 8 services.** Each has `messages` (16 mappings in total, each with `event`, `kind`, `space`, `id`, `sender`, `text`; 7 with `thread`; 11 with a `when` condition) and `reply` (`credential`, `request`, `body`; 6 with an `id` template for the sent message and an `error` template). 6 have a `route` (which bound account a delivery is for). None describes files, typing, editing or buttons. Telegram's is 30 lines and is a good one to read first.

| Channel | `verify` | `kind`s | Handshake |
| --- | --- | --- | --- |
| slack | hmac_sha256 | direct, shared | yes |
| discord | ed25519 | shared, direct | yes |
| telegram | token | direct, shared | no |
| microsoft-teams | jwt | direct, shared | no |
| twilio | hmac_sha1 over URL and form | direct | no |
| whatsapp | hmac_sha256 | direct | yes |
| facebook-messenger | hmac_sha256 | direct | yes |
| line | hmac_sha256 | direct, shared | no |

Services in the catalog with events but no `channel` block that the bar needs: github, linear (comment threads), google-chat, resend and gmail (email). Not in the catalog at all: Linq, Photon, Recall.ai, Signal, Matrix, Instagram, Webex, Lark.

**Credentials already carry form fields.** A `secret` credential has `fields`, each with `id`, `label`, `secret`, and optionally `placeholder`, `pattern`, `help`. `settings` (a store subdomain, a region) have the same shape. `oauth` has `authorization_url`, `token_url`, `scopes`, a `client.setup` list of steps, and sometimes `refresh`, `client_auth`, `authorization_params`, `scope_separator`. This is the form description principle 7 builds on.

**Template roots in use:** `body` 277, `events_url` 107, `token` 91, `header` 71, `redirect_url` 61, `signature` 60, `id` 29, `subscription_id` 27, `event` 27, `host` 22, `types` 19, `secret` 17, `timestamp` 15, then credential field ids and setting ids.

## B5. The bar, measured

The owner set the bar by comparison with other products (A2). This section gives the measurements without the names. *Ran* figures I fetched from public lists on 7 December 2026. *Reported* figures were read from those products' own pages by research agents, not by me. Catalog figures are *counted*.

| | The widest comparable product | In the catalog | Usable from code today |
| --- | --- | --- | --- |
| Services | 778 in the widest workflow builder (*ran*). Across four builders' public directories: about 980 distinct third-party services, 244 of them in two or more (*ran*, E5) | 109 | about 15 |
| Actions | 7,043 in that builder (*ran*) | 86 written out across 27 services; 55 more services link to an OpenAPI document | 0 |
| Triggers | 1,659 across 419 services in that builder (*ran*); it registers and removes the webhook at the vendor for the user | 83 sources describing 2,304 event types; 34 describe how to register | 8 sources, 23 event types, none registered for you |
| Polling triggers | every 5 minutes, new items found by timestamp or last id (*reported*) | none | none |
| Credential check | a validation step on every credential (*reported*) | 94 services describe a "who am I" request | 0 |
| Channels | the channel list of a current agent framework (*reported*): Slack, Discord, Telegram, Teams, Twilio, Linq and Photon (iMessage), web chat, GitHub and Linear threads, Recall.ai (experimental); WhatsApp, email, Google Chat and Messenger through adapters | 8: Discord, Slack, Telegram, WhatsApp, Teams, Messenger, LINE, Twilio. Text only; none describes files | 1: Discord, one slash command |
| MCP servers | GitHub's MCP registry: 1,142, of which 905 remote (*ran*). The official MCP registry: about 85,000 entries, about 59,000 remote, unvetted (*reported*). Other public directories list between 1,300 and 2,200 each (*ran* for one, *reported* for the rest) | 74 | 3 |

**What the comparison says**

- **The kinds are each one feature.** Registering webhooks, polling, actions, credential checks, files in channels: the catalog already describes most of the data.
- **The service count is reachable the way the first 109 were reached.** Agents wrote those from vendor documentation in two days. PR 23 runs the same process to 500 with gates on it.
- **For an agent, most tools come from MCP servers and OpenAPI documents, not from written-out actions.** Public lists of both exist and are machine-readable (PRs 13 and 16). Written-out actions matter for services that have neither.
- **Hosted tool gateways are services, not catalogs.** Several of the products compared hold the credential and proxy the call, some charging per call. The part a library can match is the list. The hosted part is Checkfu.
- **Open-source gateways with hand-written connectors have few of them** (one has 14). Their lesson is the interface: search, describe, call. That is Checkfu's and the harness's, not this package's.
- **The channel list needs two more ways of proving a request.** Telegram uses a shared token and Teams a JWT. Both are in PR 11.
- **Discord direct messages and mentions cannot be done with webhooks.** The reference framework runs a separate process holding a Gateway connection for them and calls it experimental (*reported*). That is PR 21, last.

**How the widest builder models an integration, for comparison with the catalog's format** (*reported*)

- An integration has authentication, actions and triggers. Authentication kinds: secret text, username and password, custom fields, OAuth2 (authorization code or client credentials), none. Each can carry a validation step.
- A trigger is pushed (a webhook) or polled. It has an enable step (register the webhook at the vendor, remember its id), a disable step (remove it), a run step, and sample data. Webhook handshakes are declared by strategy: header present, query present, body field present, HEAD request.
- Polling runs every five minutes and finds new items by timestamp or by last id.
- Inputs are typed properties, including dropdowns whose options are fetched from the vendor with the user's credential.
- Every integration can add a "custom API call" action: an authenticated request to any path under the vendor's base address.

The catalog already has an equivalent for most of this as data: `credentials` and their `fields`, `check`, `subscribe` and `unsubscribe`, `handshake`, `actions`, `base_url` and `accepts`. It has no polling and no fetched dropdown options.

**How the reference agent framework models a channel, for comparison** (*reported*). A channel defines routes, a delivery hook and state. An inbound message is a string or parts (text, or a file with bytes or an address and a media type), sent to an address that maps to one session, with the sender's identity and an idempotency key. A space is direct or shared. Outbound has no generic "post": the channel listens to session events and calls the platform itself. An adapter layer declares capabilities per platform: post, edit and delete a message, file uploads, streaming, cards, buttons, modals, slash commands, mentions, reactions, typing, direct messages, ephemeral messages. PR 17's `supports` is the same idea, kept to what Checkfu uses.

## B6. The one thing outside the two repositories

`@checkfu/harnesses` also depends on integrations at an exact version and reads `providers.openai`, `.anthropic` and `.openrouter` in `src/Providers/Providers.ts` (*read*). It is out of scope; do not change it. Two consequences:

- Because its pin is exact, Checkfu installs two copies of integrations from the first pin bump until harnesses bumps too (*ran*). Nothing breaks.
- PR 10 changes the shape harnesses reads, so its bump needs a code change there. Tell the owner when PR 10 is ready.

Parts of OpenAPI import live in `@checkfu/harnesses/openapi`. PR 16 leaves them there.

## B7. The private links

`checkfu/integrations` originally pointed at a private reference repository: `README.md` line 34, `scripts/generate.mjs` line 85 (which writes a `source` address into every catalog entry), and so 121 entries in `dist/generated/catalog.js`. The `import:reference` and `preview:reference` scripts (about 390 lines, with about 830 lines of tests) need a checkout of it. I did not look inside that repository and you must not either. What a stranger sees is a published package whose provenance links return 404. PR 4 removes the links and the scripts. The owner has said to delete what is not used.

## B8. Setup, commands and working across the two repositories

```bash
git clone https://github.com/checkfu/integrations
```

```bash
git clone https://github.com/checkfu/checkfu
```

**integrations**

```bash
bun install && bun run verify
```

`verify` is: `generate:check`, `build`, `typecheck`, `test:built` (Bun), `test:node` (Node). It passed at `ef4efae` (*ran*). After editing YAML run `bun run generate` and `bun run build`, and commit `src/generated/` and `dist/`.

**checkfu**

- One test file: `bun run --cwd apps/api test test/<Name>.test.ts`, or `--cwd apps/app`.
- Before pushing: `bun run check && bun run typecheck && bun run knip`. After a schema change, `bun run generate` first.
- Journey groups: `bun run verify api`, `bun run verify ui` (`tools/release/Journeys.ts` lists the groups).

**How Checkfu takes integrations.** By Git commit, through Bun (A5): set the `workspaces.catalog` entry in Checkfu's root `package.json` to `github:checkfu/integrations#<full-commit-sha>` and run `bun install`. This needs `dist/` to be committed in integrations (PR 8, step 4). At `4dc5c5a` the entry is still the npm version `0.0.4`; the first Checkfu pull request moves it.

**Publishing to npm.** When it is needed (A5): bump `version`, add the changelog section, merge, push the tag `vX.Y.Z`. CI builds, checks the tarball and publishes with trusted publishing.

## B9. Recounting

Every *counted* number came from a short Node script that parses `catalog/services/*.yaml` with the repository's own `yaml` dependency and tallies keys under `reference.surfaces`. They are a few lines each; rewrite them and commit them as `scripts/stats.mjs` in PR 7, because the README's numbers (A2) must be printed, not typed. The first thing that script should print is the table in B5's "In the catalog" column, so you can see at once whether this document is still right.

## B10. What you can check against without a vendor account

| Tool | Good for | Limits |
| --- | --- | --- |
| The vendor's own SDK (versions in B1) | Signing a request the way the vendor does, or asking the vendor's verifier the same question | Tests the signature, on tiny bodies |
| Examples in vendor documentation | Sources with no SDK | Record the page address beside the example |
| `@octokit/webhooks-examples` 7.6.1 | Real GitHub payload shapes, 58 events | Deprecated; stops at 7.6.1 |
| emulate (`@emulators/*`, the packages behind emulate.dev; Checkfu pins 0.15.0) | Whole journeys: register a hook, cause an event, receive a signed delivery | An emulator is somebody's model of the vendor. Its documentation covers GitHub, Slack, Stripe, Linear, Resend, Clerk, Twilio, Google, Microsoft and others (*reported*); signed webhooks are documented for GitHub, Slack, Stripe and Linear only. No Discord, no Notion. No documented way to force a token to expire |
| One real request | The only proof | Needs the owner (A4) |

Nothing in either repository, and nothing I did, has sent a request to a real vendor.

---

# Part C. Principles

Each has its reason, so you can tell when it applies and when it has stopped being true.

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

---

# Part D. The route

Twenty-three pull requests in four stages. It is a route, not a script (A3): the order respects the dependencies I could see, and every step says what it rests on.

## D1. Sequence and status

Tick each off as it merges, and note the release it shipped in.

| # | Pull request | Repo | Size | Status |
| --- | --- | --- | --- | --- |
| | **Stage 1. Foundation: correct, checked, honest, typed** | | | |
| 1 | Write the rules down | integrations | tiny | ✓ |
| 2 | Check every verifier against the vendor's own SDK | integrations | small | ✓ |
| 3 | Guard the boundary with tests | integrations | small | ✓ |
| 4 | Remove the links nobody else can open | integrations | medium | ✓ |
| 5 | One verify function, one answer, every event | integrations, then checkfu | medium | Integrations #41 and Checkfu #1725 merged. GitHub signed issue, pull request, and issue comment shapes use catalog rules. Linear reads its signed event and organization from the catalog. Existing delivery IDs stay compatible. |
| 6 | Sign Standard Webhooks; a test kit | integrations, then checkfu | small | Integrations #42, Checkfu #1731 merged |
| 7 | Say what is supported | integrations, then checkfu | tiny | Integrations #43. Checkfu generates coverage in the incoming integrations guide from the installed package. #1965 verifies the current pin. |
| 8 | Export every definition, typed | integrations, then checkfu | medium | Integrations #44. Checkfu #1965 loads the shipped definitions through the host boundary and checks each advertised action with the installed importer. |
| | *A good point to publish to npm* | | | |
| | **Stage 2. Width from data** | | | |
| 9 | Connectors: every curated server | integrations, then checkfu | medium | Integrations #45 and #49. Checkfu #1731 and #1734 cover existing presets and hosted admission. |
| 10 | Providers: all 12 | integrations, then checkfu | medium | Integrations #46; Checkfu #1731 consumes route authentication and destinations. |
| 11 | Verify by scheme and add source-backed definitions | integrations | medium, then small batches | The README scoreboard reports vendor-qualified sources. HMAC, Standard Webhooks, and shared tokens are catalog-driven. The package verifies signed JSON batches, checks the published LINE empty delivery, and verifies ISO timestamp proofs with the original header text. Batch routing in Checkfu and vendor-account receipts remain open. The private Ed25519 and RS256 JWT verifiers also run through the package. Routing depends on signed fields. For example, Discourse's unsigned event and delivery headers are claims, and Twilio's canonical form signature provides no routing metadata. |
| 12 | Handshakes, header lists and setup steps | integrations, then checkfu | small | Package implements Notion capture and signed Slack echo. Checkfu #1745 merged the public handshake endpoint. |
| 13 | The MCP index | integrations, then checkfu | medium | Checkfu #1737 adds opt-in Dashboard discovery. The package refresh verifies public OAuth metadata and updates the active index count. A separate weekly report compares declared and observed curated MCP registration for fixed public addresses and hosts listed in curated choices. The catalog can declare extra browser authorization parameters for a fixed MCP server and discovered issuer. Provider consent and refresh still need account-backed verification. |
| 14 | Register, renew and remove webhooks at the vendor | integrations, then checkfu | medium | The shared YAML runner verifies exact create and cleanup requests and parses documented create receipts for all 44 listed recipes. The tests use the same builders for catalog and custom definitions. The same runner checks all six staged activation and cleanup lifecycles and all three renewal requests and returned expiries. When a documented create response echoes its callback or selected event list, YAML names the exact fields. The shared suite rejects missing or mismatched callback and event receipts through both catalog and custom entrypoints. YAML exercises staged archive, tenant-scoped removal, and REST and GraphQL registration with held signing secrets. The request runner verifies receipt error arrays and prevents held secrets from being interpolated. Managed Checkfu setup for held secrets still needs an ownership binding. A successful RPC registration must report an enabled resource and a matching cleanup receipt. A YAML-defined signed provisioning ping can acknowledge the request before creation returns. Receivers explicitly opt in before offering setup. Checkfu #1965 adopts the catalog containing these fixtures. Live account verification remains open for recipes with recorded gaps. Hosts can opt into an ID-bound signing-secret lookup after creating a hook. The host must persist the ID and seal the retrieved secret before activation. A bodyless activation uses a separate read to confirm the resource ID, active state, and original callback. An authenticated verification GET and a deactivation receipt before same-ID removal are also covered offline. Checkfu #1769 and #1774 exercise Vault-backed setup, signed delivery, deduplication, and cleanup. Checkfu #1922 passes the original callback and events into the receipt check. Catalog validation checks that lifecycle templates use values available at each phase. The package supports bounded signing secrets, scalar and record-array event selections, cleanup receipt conditions, and a separate activation request for registrations created disabled. Checkfu #1934 and #1936 cover staged activation and cleanup after revocation. Live tenant activation, delegated OAuth delivery, and production qualification remain open. |
| 15 | Polling triggers | integrations, then checkfu | medium | Vendor examples cover 12 curated services across 20 recipes. Integrations #274 runs the same examples through installed catalog and equivalent custom definitions. The shared runner also compares each initial request against the fixture’s exact URL and public headers before credential attachment. Numeric sequences preserve split webhook payloads at their distinct delivery positions. A shared YAML rule authenticates the notification, matches its identifiers to the saved registration, and exposes managed setup. Checkfu native qualification of the notification-to-poll path remains open. Bitbucket Cloud, Freshdesk and Pipedrive extend timestamp polling. Azure DevOps work item revisions keep the vendor checkpoint between batches. The shared Checkfu path handles scoped Vault credentials, history suppression, revocation, and Dashboard setup. Checkfu #1782 exercises it with native GitHub emulation. Private vendor account receipts remain tracked in the definitions. |
| 16 | API requests, credential checks and actions | integrations, then checkfu | medium | Integrations #54 ships the package APIs. Checkfu #1741 adds private Dashboard credential checks. Checkfu #1747 configures catalog API tools and a scoped Vault credential from the Dashboard. Named JSON actions have bounded OpenAPI projections for workflows that need one operation from a large vendor API. Checkfu #1963 qualified 69 linked documents and 62 explicit selections. #1965 checks each advertised named projection through the shared importer. The shared credential-check validator catches misspelled keys, invalid read methods, and malformed receipt paths before generation or custom setup. Documented receipt fixtures assert the same extraction for catalog and custom definitions. |
| 23 | Seed the catalog to 500 services (numbered last because it was added last; runs in waves from here on) | integrations | large, in batches | The README scoreboard records 500 sourced curated services and all 500 ranked targets. Curated definitions exercise the shared package contracts and record owner checks in `reference.gaps`. Checkfu exercises representative transport, credential, and lifecycle paths. |
| | *A good point to publish to npm* | | | |
| | **Stage 3. Channels and custom** | | | |
| 17 | Channels: the full message shape, three channels | integrations, then checkfu | medium | The package qualifies Telegram and Slack text receipt and replies from vendor examples. Clients can split long replies at declared channel limits. Telegram also prepares typing requests. Checkfu #1788 routes signed Slack direct messages through workspace-scoped bindings to Sessions and replies in the original thread. Checkfu #1792 admits Slack-hosted images through the bound bot credential and verifies the flow in native Workerd. Buttons and the remaining host channel bindings are pending. |
| 18 | Channels: the rest of the launch list | integrations, then checkfu | small batches | Checkfu #1799 exercises private-conversation admission in Workerd. Checkfu #1845 exercises the shared scoped credential and signed recipient rules for nested deliveries. Integrations #190 adds the package check for a private chat resource and a reply under that same path. The shared comment definitions map signed conversations from YAML and check the organization, thread and reply author. A development Checkfu composition exercised admission, one reply, replay, and revocation through Workerd on the shared rule. The Checkfu release binding and live vendor receipts still need qualification. Media remains pending. Direct channel reply writers may declare the standard Idempotency-Key header. The package requires a host-supplied stable key and rejects header collisions. Photon replies still need project/sender binding and live installation evidence. |
| 19 | Custom definitions and the forms that produce them | integrations, then checkfu | medium | Private webhooks and text channels share catalog rules. Webhook diagnostics redact request values. Guided Standard Webhooks, HMAC header, and shared-token forms round-trip 49 compatible curated verification rules. Outbound host inspection covers fixed hosts, configured patterns, OAuth discovery, and delivery addresses. The MCP form supports anonymous access, bearer tokens, and OAuth discovery. The poll form supports bounded HTTPS GET recipes with a separate bearer credential. The channel form maps incoming text messages and prepares fixed HTTPS replies. Checkfu #1824 connects guided signed text channels to Sessions and sends replies through a scoped Vault credential. Catalog and custom channel bodies reject unavailable reply, typing and shared-check placeholders while loading the definition. Literal JSON stays in `static_body`. |
| 20 | Custom trigger, custom channel and the bridge | checkfu | medium | Checkfu #1824 exercises the shared private channel definition and scoped Vault reply. #1966 verifies signed adapter messages and replies in Workerd, including replay and revocation. #1967 adds Dashboard setup and a field renderer shared by custom webhook and channel forms. Bridge edit and typing notices, portable definition storage, and the complete custom setup matrix remain open. |
| | *Publish the next patch once the A2 bar is met and tell the owner* | | | |
| | **Stage 4. Hold the line** | | | |
| 21 | Discord over the Gateway | integrations, then checkfu | medium | ☐ |
| 22 | Guard Checkfu's side; the routine for adding services | checkfu, integrations | small | Checkfu #1777 enforces the vendor-literal guard. Integrations #136 scaffolds a new service, #142 documents promotion with a single registry probe, and #140 and #143 publish weekly citation and MCP discovery reports. Checkfu #1780 replaced per-vendor OAuth recordings with shared protocol tests. Checkfu #1965 applies the boundary check to API header names declared by the installed catalog. |

**What depends on what.** PR 2 protects PRs 5 and 11. PR 5 fixes the result shape everything after it returns. PR 8 gives PRs 9 to 19 their types and the format document. PR 11 gates PRs 12, 14, 17 and 18. PR 17 gates 18, 20 and 21. PR 19 gates 20. PRs 9, 10, 13, 15 and 16 depend only on PR 8 and can be done in any order, or alongside PR 11. PR 22 can start any time after PR 12. PR 23 needs PRs 8, 11, 13, 15 and 16.

**If you must cut.** In order of value for the owner's bar: PRs 1 to 8 (without them nothing else is safe to build), then 13 and 9 (the MCP count), 11 (the webhook count), 16 and 23 (the service count), 17 and 18 (channels), 19 and 20 (custom), 14, 15, then 10, 12, 21, 22.

## D2. Where this ends up

### What a developer imports

This is a target to steer by, not a contract. Names and groupings are yours to improve; the principles they follow are not. Every function takes a catalog id or a definition object (principle 7). Functions that need the network come in pairs: one builds the `Request`, one reads the `Response` (principle 3).

| Entry point | Data | Functions |
| --- | --- | --- |
| `/catalog` | every curated entry, each capability marked `supported` or not | none |
| `/index` | every indexed MCP server, model provider and OpenAPI document: address, sign-in method or wire format, where it was found, when it last answered | none |
| `/providers` | all 12 | `providerRequest`, `modelsRequest` / `readModels`, `fromProviderEntry`, `indexedProvider`, `providerEntryModels` |
| `/connectors` | all curated MCP servers, their credentials and OAuth facts | `mcpUrl`, `credentialSend`, `credentialHeaders`, `toolEffect`, `fromRegistryEntry` |
| `/webhooks` | every supported source | `verifyWebhook`, `verifyStandardWebhook`, `signStandardWebhook`, `webhookHandshake`, `webhookHeaders`, `setupSteps`; `subscribeRequest` / `readSubscription`, `renewRequest`, `unsubscribeRequest` |
| `/polling` | every poll a service offers | `pollRequest` / `readPoll` |
| `/api` | base address, credential placement, written-out actions, OpenAPI document address | `apiRequest`, `checkRequest` / `readCheck`, `credentialHeaders`, `credentialQuery`, `apiOAuth` (OAuth sign-in facts), `actions`, `actionRequest`, `operationEffect`, `fromOpenApi` (a definition from a vendor's OpenAPI document) |
| `/channels` | every supported channel and what it can do | `readMessage`, `replyRequest`, `editRequest`, `typingRequest`, `splitText` |
| `/services/<id>`, `/providers/<id>` | one full definition each, typed | none |
| `/outcomes` | the refresh failure codes that end a grant; the error types and codes of the three inference formats | `readOutcome` |
| `/validate` | the form fields for each kind of custom definition | `defineService`, `defineProvider`, `validateDefinition`, `fromForm`, `allowedHosts`, `explain` |
| `/testing` | none | `signedRequest`, `signedChannelDelivery`, `channelSigningKeys`, `channelHandshakeRequest`, `fakeService` |

`/triggers` is gone. One question, one answer:

```ts
verifyWebhook(source, { headers, body }, secrets, { nowMs?, keys? }) →
  | { ok: true
      proof: "signature" | "shared_token" | "jwt"
      event: string | null      // from signed bytes only
      id: string | null         // from signed bytes only; use it to deduplicate
      account: string | null    // from signed bytes only
      claimed: { event: string | null; id: string | null }   // from unsigned headers
      payload: unknown }
  | { ok: false; reason: "unknown_source" | "secret" | "keys" | "signature" | "timestamp" | "malformed" }
```

A channel message, from PR 17:

```ts
readMessage(source, verified) →
  | { kind: "direct" | "shared"
      space: string; thread: string | null; sender: string; id: string
      text: string
      files: Array<{ name: string | null; mediaType: string | null; request: Request }>
      answer: { to: string; value: string } | null }   // a pressed button
  | null

channel(source).supports → { files, edit, typing, buttons, threads, maxLength }
```

### What Checkfu keeps

- **Lists of ids:** inbound sources and their events, one-click connectors and default scopes, built-in providers, which indexed servers to show.
- **Everything with state or a clock:** credentials, OAuth grants, a workspace's custom definitions, webhook registrations and their renewal, poll cursors, seen delivery ids.
- **Everything that sends:** every `Request` this package builds is sent by Checkfu, through its outbound checks.
- **Its own surfaces:** web chat, the schedule trigger, the bridge contract for channels that fit no scheme (PR 20), session rules such as "one thread is one session".
- **The forms.** The library says which fields a form has; Checkfu draws them and stores the result.
- **OpenAPI import** (PR 16, step 3).

And no vendor header name, vendor address or signature algorithm anywhere in `apps/*/src`. PR 22 turns that sentence into a test.

### Before the announcement

The bar is A2. Besides reaching it, do these once. None is a pull request of its own.

1. Publish the next patch release and record any breaking behavior in the changelog.
2. The README opens with five short examples covering a provider request, an MCP connection, webhook verification, a channel reply, and a custom webhook source. `scripts/verify-installed.mjs` extracts and runs them from the packed tarball in Node and Bun.
3. `package.json` has `keywords` and `homepage`, and a `description` that does not start with Checkfu.
4. CI runs `publint` and `@arethetypeswrong/cli` against the same tarball it uploads (E3).
5. Checkfu's `main` is pinned to the commit the announced version was built from, and `bun run verify api` and `bun run verify ui` pass there. Tell the owner harnesses should move to the announced version so Checkfu installs one copy.
6. One real delivery from one real vendor has been verified by hand for each scheme and noted in the changelog. GitHub is the cheapest first one: a repository webhook pointed at a local listener through a tunnel.

---

## PR 1. Write the rules down

**Goal.** A contributor reads one page and knows what belongs in this package.

**Repo.** checkfu/integrations.

**Steps**
1. `AGENTS.md`: the eight principles from Part C with their reasons, the per-pull-request routine from A5 and the commands from B8.
2. `docs/roadmap.md`: this document. `docs/decisions.md`: empty, with the entry format from A3 at the top.
3. `SECURITY.md`: how to report a verification bypass privately, and that every release of 0.x gets fixes.
4. `CHANGELOG.md`, starting at 0.0.6, with the patch-only release rule at the top. List renamed or removed ids, fields, and functions under "Breaking".

**Done when.** The files exist, `AGENTS.md`, `SECURITY.md` and `CHANGELOG.md` are each under 100 lines, and every path in them resolves.

---

## PR 2. Check every verifier against the vendor's own SDK

**Goal.** A wrong reading of a vendor's documentation fails a test.

**Why.** A7, item 3: the fixtures are self-signed. This is the safety net for PRs 5 and 11. B1 has the table of what was already checked and with which SDK versions; this PR puts those checks in the repository.

**Repo.** checkfu/integrations.

**Read first.** `src/webhooks.ts`, `src/signatures.ts`, `test/webhooks.test.mjs`.

**Steps**
1. Add as `devDependencies`, pinned exactly: `standardwebhooks`, `svix`, `stripe`, `@octokit/webhooks-methods`, `discord-interactions`, `@paddle/paddle-node-sdk`, `@linear/sdk`, `@polar-sh/sdk`.
2. `test/vendor.test.mjs`, one case per row:

   | Source | The check |
   | --- | --- |
   | generic | `standardwebhooks` signs, this library verifies |
   | clerk, resend | `svix` signs, this library verifies |
   | stripe | `stripe.webhooks.generateTestHeaderString` signs, this library verifies |
   | github | `@octokit/webhooks-methods` `sign`, this library verifies |
   | discord | Node signs with Ed25519; `verifyKey` and this library give the same answer |
   | linear | Node signs; `LinearWebhookClient.verify` and this library give the same answer |
   | paddle | Node signs at 0, 4 and 6 seconds old; `isSignatureValid` and this library give the same three answers |
   | polar | Node signs with a `whsec_` secret, once with the decoded key and once with the secret's own text; `validateEvent` and this library give the same two answers |
   | notion | no vendor SDK verifies webhooks: record it in `test/vendor-gaps.mjs` with the documentation address its fixture came from |

3. A second kind of row, for payload shape. The SDK rows prove signatures over tiny bodies; they do not prove that `event`, `id` and `account` are read correctly from a real delivery. Add `@emulators/core`, `@emulators/github` and `@emulators/linear` as `devDependencies` at the version Checkfu pins. Start each in the test, register a hook pointing at a local listener, cause one event, and pass the captured request to this library. Assert the result's `event` and `account` against what the emulator was told to do. An emulator is someone's model of the vendor, so it is the second opinion; the vendor SDK stays the first.
4. Three cases that pin the known differences, each with a comment saying why: a dotted id is refused; a Standard Webhooks secret without `whsec_` is refused (PR 6 changes this one); a Polar secret without `whsec_` is refused where Polar's SDK accepts it. Before PR 7 marks Polar supported, find out from Polar's documentation what a secret issued before 8 September 2026 looks like. If it has no `whsec_` prefix, the legacy branch in `verifyEndpointWebhook` cannot be reached and the prefix check is a bug to fix here.
5. A test that `package.json` has no `dependencies` and no `peerDependencies`.
6. Add the file to `test:node` and `test:built`.

**Done when.** `bun run verify` passes, and temporarily changing `SHA-256` to `SHA-1` in `src/signatures.ts` turns at least five cases red. Say so in the PR description. A test that cannot fail is not done.

**Not in this PR.** Any change under `src/`.

---

## PR 3. Guard the boundary with tests

**Goal.** Principles 1 and 3 are enforced by the build.

**Repo.** checkfu/integrations.

**Steps**
1. `test/boundary.test.mjs`:
   - no file under `dist/` contains `fetch(`, `XMLHttpRequest` or `WebSocket`;
   - no catalog file contains the string `checkfu`. Fix the one that does: Discord's `User-Agent` becomes `DiscordBot ({host_url}, {host_version})`, and `docs/format.md` (PR 8) says the host fills it;
   - every category is in a fixed list in `scripts/catalog-yaml.mjs`. Fix the three spellings from B2;
   - where a file has both `surfaces.mcp.url` and `reference.surfaces.mcp.url`, they are equal. This goes away with the duplicate in PR 9.
2. `scripts/generate.mjs --stale <days>` prints every source read longer ago than that, oldest first. CI runs it with 365 as a warning, not a failure. Write it new, about 20 lines over `reference.sources`: the existing age report is inside `preview-reference`, which only runs beside a second checkout, and PR 4 may delete it.

**Done when.** `bun run verify` passes, and breaking each guard by hand turns it red (try each; say so).

---

## PR 4. Remove the links nobody else can open

**Goal.** Everything the package and its README point to can be opened by a stranger, and every documented command works with only this repository.

**Why.** B7. The owner has said to delete what is not used, so all four steps go ahead.

**Repo.** checkfu/integrations.

**Read first.** `scripts/generate.mjs` (`directoryEntry`), `scripts/catalog-yaml.mjs` (`validateReference`, the `revision` and `path` checks), `README.md`, `src/catalog.ts`.

**Steps**
1. Remove `source` from `CatalogEntry` and from `directoryEntry`. Checkfu does not read it (*read*).
2. Remove `reference.revision` and `reference.path` from all 121 files with a one-off script, and their checks from `validateReference`. Keep `reference.sources`: the vendor pages and read dates are the provenance that matters, and they are public.
3. Delete `scripts/import-reference.mjs`, `preview-reference.mjs`, `reference-import.mjs`, `reference-preview.mjs`, the four `test/reference-*.test.mjs` files and `test/fixtures/reference-import/`. Remove the two `package.json` scripts. PR 3's `--stale` report does not depend on any of these.
4. README: replace the reference paragraph with two sentences: who wrote the definitions, and that each entry lists the vendor pages it was read from and when. Delete the "Preview a reference update" section.

**Done when.** The repository and the output of `npm pack` contain no links or references to the private upstream repository; `bun run verify` passes with only this repository checked out; the PR removes at least 1,100 lines.

---

## PR 5. One verify function, one answer, every event

**Goal.** The shape in D2. A correctly signed delivery is never dropped by the library.

**Why.** B2 (first, second and seventh rows; three result shapes; the event allowlists that are really Checkfu's) and B3 (the double parse).

**Repos.** checkfu/integrations, then checkfu/checkfu.

**Read first.** integrations: `src/webhooks.ts`, `src/triggers.ts`, `test/protocol-boundaries.test.mjs`. Checkfu: `apps/api/src/Incoming/InboundObjects.ts` (`receive`, `incomingContext`), `apps/api/src/Http/InboundHandlers.ts` (the `create` handler), `packages/sdk/src/InboundSources.ts`, `packages/domain/src/Automation/IncomingAutomationEvent.ts`, `apps/app/src/inbound-endpoints.ts` (`providerEvents`).

**Steps, integrations**
1. Add `verifyWebhook` and `verifyStandardWebhook` with the result type in D2. Include `proof` from the start, always `"signature"` for these eight, so PR 11 does not change the shape. `secrets` is a string or an array; any one may match.
2. Principle 4, per source.
   - **GitHub.** The body does not carry the event name. The catalog infers issue, pull request, and issue comment events from their signed object fields and documented actions. Other families leave `event` unset. `claimed.event` is the `X-GitHub-Event` header joined with the body's `action`. `id` stays the signature. `claimed.id` is `X-GitHub-Delivery`.
   - **GitHub evidence.** Each payload in `@octokit/webhooks-examples` either gets its real event name and action or leaves `event` unset. The SDK examples ended at 7.6.1. The current REST schema also documents relationship deliveries whose `issue` object overlaps with the older issue rule. Signed fixtures cover both same-repository and cross-repository relationships.
   - **Linear.** `event` is the body's `type` and `action`; `claimed.id` is `Linear-Delivery`.
   - **The other six** already read only signed bytes; their `claimed` values are null.
3. `account` is null where the provider signs none. Delete `WEBHOOK_ENDPOINT_ACCOUNT`.
4. Delete the `events` lists from the 8 `surfaces.webhook` blocks, the `ignored` result, `verifyNativeWebhook`, `verifyWebhookDelivery`, `src/triggers.ts`, `catalog/triggers/` and the `./triggers` export. The generic source stays reachable as `verifyStandardWebhook`.
5. An unknown `source` returns `{ ok: false, reason: "unknown_source" }`.
6. Update the tests. Every existing accept and reject must still hold; "other events are ignored" becomes "other events are reported". PR 2's suite must pass unchanged apart from the function name.

**Steps, checkfu**
1. Move the pin to the Git commit (B8) and rewrite the README's release sentence (A5). Add one line to `README.md` where it describes the packages: "Checkfu holds lists of ids and its own choices. Vendor facts live in `@checkfu/integrations`."
2. Checkfu now owns its event lists. Add the five endpoint sources' events to `InboundSources.ts` beside the source list; `InboundHandlers.ts` and `providerEvents` read them from there.
3. In `receive`, treat `event === null` or an event that is not the binding's as today's "ignored" response. Compare `account` against the binding; where the library returns null, the binding stores null.
4. `incomingContext` takes `payload` and validates it with the existing schemas. Delete the second decode and `JSON.parse`.
5. The schedule button on the catalog page becomes a fixed row in `IntegrationCatalog.ts`.

**Done when.** integrations: `bun run verify` passes and a signed GitHub `push` returns `ok: true` with `event: null` and `claimed.event: "push"`. Checkfu: `bun run verify api` and `bun run verify ui` pass with no change to any incoming journey's expected outcome.

**Stop and write down what you found if** a Checkfu journey's outcome changes. The event filter moved; nothing else should.

---

## PR 6. Sign Standard Webhooks; a test kit

**Goal.** One place signs, and nobody hand-rolls HMAC in a test again.

**Repos.** checkfu/integrations, then checkfu/checkfu.

**Read first.** Checkfu: `apps/api/src/Webhooks/WebhookSigning.ts` (`signStandardWebhook`, `decodeSigningSecretBytes`), `packages/sdk/src/WebhookVerification.ts`.

**Steps, integrations**
1. `signStandardWebhook({ id, timestampSeconds, payload, secrets })` returns the header value, one signature per secret. It refuses an id containing a dot. `generateWebhookSecret()` returns `whsec_` plus 32 random bytes.
2. One secret rule for sign and verify: base64 with or without the `whsec_` prefix, 24 to 64 bytes decoded. This accepts what the reference library and Checkfu's SDK already accept. Update PR 2's pinned case and list it under "Behaviour changes".
3. `@checkfu/integrations/testing`: `signedRequest(source, body, secret, { nowMs, id })` returns the headers and body a supported source would send. Rewrite this repo's tests and `test/installed-exports.mjs` to use it. PR 2's vendor suite is the proof the helper is right.

**Steps, checkfu**
1. `WebhookSigning.ts` calls the library to sign. The master-key derivation stays.
2. The SDK keeps its verifier (A7, item 4). Add one test in `apps/api/test`: for 100 random payloads, the API's signer output is accepted by both the SDK and the library, and one flipped byte is refused by both.

**Done when.** integrations: no test file imports `createHmac`. Checkfu: `bun run verify api` passes and `WebhookSigning.ts` contains no `Mac.sign`.

---

## PR 7. Say what is supported

**Goal.** Code can tell a usable entry from a listed one.

**Repos.** checkfu/integrations, then checkfu/checkfu.

**Steps**
1. Each capability in the catalog gets `supported: boolean`: true when this package exports a working function or complete data for that surface of that service.
2. The README's first section becomes a generated table: surface, listed, supported. For webhook sources it has one more column, how each was checked: vendor SDK, vendor documentation example, or not checked. Notion is the one that may say "not checked"; it is not hidden.
3. `scripts/stats.mjs` prints the numbers in A2 and B4 from the catalog; the README table is generated from it and CI fails if the README is stale (B9).
4. Checkfu: the catalog page hides setup actions for capabilities that are not `supported`, then applies its own lists.

**Done when.** A test asserts that every `supported` webhook source has a row in PR 2's suite or in its gaps file.

---

## PR 8. Export every definition, typed

**Goal.** Everything in the YAML is one import away, with types, and nobody parses YAML to use this package.

**Why.** B2 (third and fourth rows) and B3 (the probe's path walk).

**Repos.** checkfu/integrations, then checkfu/checkfu.

**Read first.** `scripts/generate.mjs`, `scripts/catalog-yaml.mjs`, `scripts/build.mjs`, `.github/workflows/ci.yml`. Checkfu: `apps/api/test/catalog/Catalog.ts`.

**Steps**
1. `src/definition.ts`: hand-written types for a service and a provider definition, covering every key that appears in the catalog. The generator emits one module per entry, `services/<id>` and `providers/<id>`, each `satisfies` its type. Data keys are the YAML's keys, unchanged.
2. `exports`: `./services/*`, `./providers/*`, `./validate`, `./package.json`. Move `validateReference` into `src/` and export it as `validateDefinition`.
3. `docs/format.md`: every key, one line each, and the template language. A test compares the keys in the catalog with the keys in the document.
4. Generated output. Today `src/generated/` and `dist/` are committed, and with one module per entry that becomes about 500 generated files in every review. Keep `dist/` committed: Checkfu takes this package by Git commit (A5), and that only works because the built files are in the repository. Keep the diff readable instead: mark `dist/` and `src/generated/` as `linguist-generated` in `.gitattributes` so reviews collapse them. If `src/generated/` can be dropped without breaking the Git install (it is an input to the build, not something a consumer imports), drop it.
5. Stop shipping the raw YAML: remove `catalog` from `files`.
6. README: mark `/services/*` and `/providers/*` as "shape may change before 1.0".
7. `CONTRIBUTING.md`, under 60 lines: add a service, add a provider, switch a webhook source on. Each is a numbered list that names the file to create, the command to run and the vendor check principle 5 requires.
8. Checkfu: `Catalog.ts` imports the definitions; delete its `yaml` import and the path walk.

**Done when.** `test/installed-types.ts` reads `surfaces.events.verify.header` from `@checkfu/integrations/services/slack` with no cast. A bundle that imports only that module contains no other service's domain. Checkfu exercises each protocol and credential family once. The package reports curated MCP discovery weekly.

---

## PR 9. Connectors: every curated server

**Goal.** Every curated MCP server in the catalog (74 today) can be connected from code.

**Repos.** checkfu/integrations, then checkfu/checkfu.

**Read first.** `src/connectors.ts`. Checkfu: `apps/app/src/mcp-connectors.ts`, `apps/app/src/pages/AgentToolRows.ts`, `apps/api/test/catalog/results.md`.

**Steps, integrations**
1. `connectors` is built from `reference.surfaces.mcp` for all 74. Delete the three top-level `surfaces.mcp` blocks and PR 3's equality guard.
2. `mcpUrl(idOrDefinition, settings)` fills a templated address and refuses a missing setting by name. `credentialHeaders(idOrDefinition, credentialId, values)` returns the headers for a secret credential. It is a pure function over values the caller passes in and keeps nothing. `credentialSend(idOrDefinition, credentialId)` returns the same rule as data (a header template, basic, or a path segment), for a host like Checkfu whose vault attaches the secret itself.
3. Each entry carries its credentials with the OAuth facts as data: addresses, scopes, separator, client authentication, extra parameters, whether refresh tokens rotate.
4. Author `registration: client_id_document | dynamic | preregistered` when the vendor's discovery or setup documents support the mode. PR 13's weekly report compares these declarations with anonymous observations.
5. Export the error codes that mean a refresh token is dead, as one list from `/connectors`, each with the vendor it was seen from and a source. Start from `DEAD_GRANT` in Checkfu's `apps/api/src/Connection/OAuthRefreshOutcome.ts`, leaving out `grant_changed`, which is Checkfu's own.
6. The public `mcpSetup` projection includes documented permissions and OAuth client setup steps for curated and custom definitions. Hosts keep custody of credential values.

**Steps, checkfu.** `mcp-connectors.ts` holds `["github", "linear", "notion"]` and Linear's default scope, typed against `ConnectorId`. `OAuthRefreshOutcome.ts` imports the code list and adds `grant_changed`; `classifyRefreshFailure` and its delays stay.

**Done when.** A table test resolves all 74 addresses, the 13 templated ones with sample settings; Checkfu's `browser-mcp-connector-presets` and `agent-tools` tests pass.

**Not in this PR.** API and CLI surfaces. Their data is already reachable through PR 8.

---

## PR 10. Providers: all 12

**Goal.** Given a provider, a format, a key and settings, get a base address and headers.

**Repos.** checkfu/integrations, then checkfu/checkfu.

**Read first.** `src/providers.ts`, `catalog/providers/deepseek.yaml`, `catalog/providers/cloudflare-ai-gateway.yaml`. Checkfu: `apps/api/src/Connection/ProviderCredentials.ts` (`endpoints`), `apps/app/src/model-provider-credentials.ts` (`providerNames`).

**Steps, integrations**
1. `providers` is built from `reference.speaks` for all 12. Authentication is per format: DeepSeek sends `Authorization: Bearer` on one route and `x-api-key` on the other. Delete the top-level `endpoints` and `auth` blocks.
2. Add `gemini-generate-content` to `ProviderFormat`.
3. Add two facts to each provider file, with a source: the conventional environment variable and the key prefix.
4. `providerRequest(idOrDefinition, format, key, settings)` → `{ baseURL, headers }`.

**Steps, checkfu.** Build DeepSeek's endpoint and the names of `openai`, `anthropic`, `openrouter` and `deepseek` from the catalog. `typesafe` stays local; it is not in the catalog.

**Done when.** A table test covers every provider and format; searching Checkfu's `src` folders for `api.deepseek.com` finds nothing.

**Note.** This changes the shape `@checkfu/harnesses` reads. See B6.

---

## PR 11. Verify by scheme, five schemes; add sources one at a time

**Goal.** A new source that proves itself in a known way is one YAML edit and one vendor check, with no change under `src/`.

**Why.** B2 (the same source stated three times), A7 item 1, and the bar: 60 sources. The launch channel list (A2) needs Telegram (shared token) and Teams (JWT), so those two schemes are in scope here.

**Repo.** checkfu/integrations.

**Read first.** `src/webhooks.ts` (the `endpointSignature` table already does this for Stripe and Paddle), the `verify` blocks in `catalog/services/{github,linear,stripe,paddle,clerk,polar,slack,shopify,twilio,telegram,microsoft-teams}.yaml`, `docs/format.md`, and B4 (every shape the 83 `verify` blocks use).

**What is already known**

- A 40-line prototype that reads nothing but the `verify` block verified Stripe (signed by Stripe's SDK), GitHub (signed by Octokit), Paddle, Linear, Slack and Shopify, and refused a wrong secret, a changed body and a stale timestamp for each (*ran*; the code is in E1). So the format is precise enough for the common case.
- 41 of the 59 HMAC sources use only four signed-content shapes and no extra options. 18 need more: 10 sign a header value, 4 sign the URL, method or sorted form fields, 4 transform the secret first, and one each needs `more_headers`, `header_sets` or a signature inside the body (*counted*, B4).
- That prototype uses `node:crypto` and string comparison helpers. The real one must use Web Crypto and `crypto.subtle.verify`, as `src/webhooks.ts` does today.

**Steps**

1. One function per scheme, each driven by the definition's `verify` block:
   - `hmac`: header, header format and separator, signed-content template, encoding, secret transform, timestamp source and tolerance. Start with what the 41 simple sources need; add an option only when a source you are switching on needs it.
   - `standard_webhooks`.
   - `ed25519`.
   - `token`: constant-time comparison of a header or body field with the secret. The result has `proof: "shared_token"`.
   - `jwt`: the function takes the keys. `webhookKeysUrl(source)` returns where the host fetches them and how long it may cache them; a missing or stale key set returns `reason: "keys"`. The library never fetches (principle 3). Check issuer, audience, expiry with the definition's skew, and the claims the definition lists.
2. Enforce principle 4 in the generator. A template may feed `event`, `id` or `account` only if it reads the body or a header that appears in `signed_content`. Any other header reference goes to `claimed`. The build prints the list. Today about 15 event names and 23 delivery ids are read from a header (*counted*, B4).
3. `src/webhook-exceptions.ts`: sources whose trusted fields still need code. GitHub uses the signature as the delivery ID and preserves the sender's combined event claim. Linear uses a digest of the body for its delivery ID. Both classify signed event data through the catalog. The list is exported and shown in the README.
4. Add `examples` to the definition format: one or more captured deliveries, each with headers, body, the secret that signs it, the time it was sent, the address of the vendor page it was copied from, and the expected result. One generic test runs every example in the catalog, and three tampered copies of each that must be refused (A9, item 4). This is how principle 5 scales past the sources that have an SDK: the vendor check becomes data. Use the SDK suite and native emulators for representative protocol and lifecycle checks.
5. The 8 existing sources move onto the schemes. PR 2's suite and every existing test pass unchanged.
6. Batch YAML additions by verification and registration shape. Reuse the shared runner and record the vendor source beside its example. Add a runtime rule when the format gains a configuration shape, and qualify that rule with a representative SDK or emulator journey where available. The following sources supply reference examples:
   - Slack, Shopify, Twilio (Twilio's SDK validates its HMAC-SHA1 over the URL and sorted form fields, which is one of the 18 harder shapes);
   - the four plain Standard Webhooks sources;
   - Telegram (`token`), then Microsoft Teams (`jwt`);
   - the rest of the 41 simple HMAC sources, in batches;
   - the 18 harder ones, each only when its option is implemented.
7. When the vendor publishes a signing procedure but withholds its sample key, use a synthetic key and verify the example with the vendor’s published command. Record that provenance in the fixture. If the vendor delegates the freshness window, require the receiver to supply it.
8. Batched deliveries: 13 sources deliver several events in one request (B4, `batch`). Decide the result shape before switching the first one on: either `verifyWebhook` returns `events: [...]`, or a second function splits a verified payload. Record the choice in `docs/decisions.md`. None of the 8 existing sources batches.

**Done when.** `src/webhooks.ts` contains no vendor header name; adding Slack touched `catalog/services/slack.yaml`, the test files and nothing under `src/`; at least 60 sources are `supported`, each with an example or an SDK row.

**Not in this PR.** The one JWS source (Netlify). See E1.

**Stop and write down what you found if** an existing verifier does something its definition cannot say. Extend the format and its document. Do not add a branch outside the exceptions file.

---

## PR 12. Handshakes, header lists and setup steps

**Goal.** Checkfu holds no vendor header name and no vendor setup text.

**Repos.** checkfu/integrations, then checkfu/checkfu.

**Read first.** `readNotionChallenge` in `src/webhooks.ts`; the `handshake` and `setup` blocks in `catalog/services/{notion,slack,github}.yaml`. Checkfu: `signatureHeaders` in `InboundHandlers.ts`, `Integrations.ts` lines 99 to 107, the Notion branch of `receive`.

**Steps**
1. `webhookHeaders(source)` returns the header names its verifier reads. `allWebhookHeaders` is their union.
2. `webhookHandshake(source, request)` returns `{ respond: { status, headers, body } }`, or `{ secret: string }` for Notion, whose challenge delivers the signing secret, or null. `readNotionChallenge` is deleted.
3. `setupSteps(source, { url })` returns the definition's steps with the address filled in.
4. Checkfu: `signatureHeaders` becomes `allWebhookHeaders`; the five setup paragraphs become `setupSteps`; the Notion branch calls `webhookHandshake`.

**Done when.** Notion's and Slack's handshakes pass through one function with no vendor name in `src/`; Checkfu's Notion setup journey passes unchanged.

---

## PR 13. The MCP index

**Goal.** At least a thousand remote MCP servers are listed in the package, each with its address, how it signs people in, where it was found and when it last answered; and any server from the official registry can be turned into a definition by one function.

**Why.** The bar (A2) and principle 8. Hand-writing gets 74; importing gets the count.

**Repos.** checkfu/integrations, then checkfu/checkfu.

**What is already known** (*ran* on 7 December 2026, from a cloud container with no credentials)

| Source | Address | What came back |
| --- | --- | --- |
| GitHub's MCP registry | `https://api.mcp.github.com/v0.1/servers?limit=N` | 200. `metadata.total` 1,142; paged by `nextCursor`. Entries are official-registry `server.json` objects plus repository metadata, **including the whole README**, so three entries were 72 KB. Many have only `packages` (a local server) and no `remotes` |
| Official MCP registry | `https://registry.modelcontextprotocol.io/v0.1/servers?version=latest&limit=N` | 200; paged by `metadata.nextCursor`. Each entry is `{ server: { name, description, title, version, remotes: [{ type: "streamable-http", url }] }, _meta }`. Anyone can publish; the first three entries were small unknown sites |

*Reported*, not checked by me: GitHub's registry has about 905 entries with a remote address; the official registry holds about 85,000 latest entries, about 59,000 with `remotes`.

Other public directories of MCP servers exist, and one I measured lists 1,336 distinct remote addresses with the sign-in method stated for about half. This document does not name them (A5). Add one as a source only after step 1 has cleared its terms.

**Read first.** `src/connectors.ts` after PR 9; the two addresses above; the terms of use of each source.

**Steps, integrations**

1. **Terms first.** Read each source's licence and terms and write what they allow in `catalog/index/SOURCES.md`. If a source does not clearly allow redistributing its list, do not copy it: import only from sources that do, and record the decision.
2. `scripts/import-index.mjs <source>`: fetch, normalise, write `catalog/index/<source>.jsonl`, one line per server, sorted, so a re-run gives a readable diff. Fields: `id`, `name`, `domain`, `url`, `transport`, `auth` (as the source states it, or `unknown`), `source`, `source_id`, `found` (date). This is a repository script; it may use the network. The published library still may not (principle 3).
3. Merge rules, enforced by the generator: one entry per address (compare host and path, lower-cased, without a trailing slash); a curated entry always wins and the indexed one is dropped; when two sources list the same address, keep both source names.
4. Start with GitHub's registry, which is someone's reviewed list. It alone will not reach a thousand remote servers, so add entries from the official registry that pass a filter you state in `catalog/index/SOURCES.md`: an HTTPS `remotes` address, a server name whose namespace matches the address's domain (the official registry's documentation says it verifies who owns a namespace; confirm that), and an answer to the probe in step 6. Leave the rest of the official registry out of the package: it is unvetted and would be tens of megabytes. Cover it with step 5 instead.
5. `fromRegistryEntry(serverJson)` in `/connectors`: a pure function from an official-registry entry to a definition, so a host can look a server up live and use it through the same functions (principle 7). Test it over a saved page from each registry.
6. `scripts/probe-index.mjs`, run weekly by a scheduled workflow: one unauthenticated request per address, identifying itself and rate-limited, no credentials ever. Record whether it answered, and from the `401` and its metadata how it registers clients: client-ID document, dynamic registration, pre-registered, key, or none. Write `registration` and `checked` back. An address that fails four weeks running is marked `gone`, not deleted. This takes over the `registration` field PR 9 copied by hand.
7. A separate entry point, `@checkfu/integrations/index`, so importing `/connectors` does not pull the index in. A test holds `/connectors` and `/index` each under a stated size.
8. `scripts/stats.mjs` prints the count; the README shows it.
9. A separate weekly job uses the installed curated connector setup. It probes fixed public addresses with anonymous Streamable HTTP initialization and OAuth metadata reads. Templates remain unprobed. The artifact and job summary record declared and observed registration, inconclusive probes, and the check time. Catalog changes retain their normal review.

**Steps, checkfu**

1. Before anything else, close the gap in B3. Apply the check Checkfu already uses for webhook and poll addresses (`isLocalOrPrivateHost` in `packages/sdk/src/WebhookUrl.ts`) to MCP server addresses, when one is saved and again when it is connected to. Keep `http://localhost` only where the code already treats the runtime as local (`apps/api/src/Workflow/AutomationHttp.ts` has that distinction for plain requests). Refuse redirects, as the credentialed fetch does. Add a test that a custom server at `http://169.254.169.254/`, `http://10.0.0.1/` or a `.internal` name is refused in a hosted configuration. A check by hostname does not stop a public name that resolves to a private address; say so in the pull request, and find out whether the platform's own network rules cover that case.
2. The catalog page lists indexed servers under their own heading, labelled as not reviewed, behind a setting that is off (A4). Connecting one goes through the existing custom-server path with the address prefilled.

**Done when.** At least 1,000 indexed entries, each with `registration` and `checked` set by the probe; the probe's first run is summarised in the pull request; `fromRegistryEntry` round-trips a page from each registry; no curated entry changed.

**Not in this PR.** Indexing public OpenAPI documents. PR 16 decides.

---

## PR 14. Register, renew and remove webhooks at the vendor

**Goal.** Where a vendor has an API for it and the user has connected that vendor, Checkfu sets the webhook up, keeps it alive and removes it, with no pasting.

**Why.** Workflow builders do this for every webhook trigger (B5). 34 definitions already describe the requests (B4), and nothing uses them.

**Repos.** checkfu/integrations, then checkfu/checkfu.

**Read first.** `subscribe` in `catalog/services/{airtable,github,resend}.yaml`. Checkfu: the `create` and `delete` handlers in `apps/api/src/Http/InboundHandlers.ts`, `apps/api/src/Incoming/InboundObjects.ts` (how a binding and its secret are stored), `apps/api/src/Connection/MachineFetch.ts` (`makeCredentialedFetch`), `apps/api/test/workerd/GitHubEmulator.ts`.

**Steps, integrations**

1. Four functions, in pairs (principle 3):
   - `subscribeRequest(source, { url, inputs, events, settings })` → `Request`, without the credential. `readSubscription(source, response)` → `{ id, secret, expiresAt }`, any of which may be null.
   - `renewRequest(source, subscription)` and `unsubscribeRequest(source, subscription)` → `Request` or null when the vendor has none.
   - The definition's `subscribe.credential` names which credential the host must attach; `credentialSend` (PR 9) says how. The host attaches it; these functions never see it.
2. Some vendors generate the signing secret and return it (`secret.from_response`); others take one you generate. `subscribeRequest` accepts an optional `secret` and says in its result type which case applies.
3. One generic test per definition: build the request, feed `readSubscription` a response shaped like the vendor's documented one (store it under `examples`, as in PR 11), check the three values.
4. Copper prepares create and remove requests for `lead.update` using selected API header templates and a vendor response fixture. Native delivery qualification for Copper's shared token remains open.

AgentMail's organization-wide HTTP registration and removal are covered by the pure builders. Registration requires a selected event and returns the signing secret and webhook ID. Live registration, signed delivery, and removal still need an owner test with an organization-scoped key that grants `webhook_create` and `webhook_delete`.

A renewal recipe can declare the response ID field. The decoder checks it against the stored subscription ID before reading expiry. The same rule covers the two Graph definitions and custom YAML. [Microsoft Graph renewal response](https://learn.microsoft.com/en-us/graph/api/subscription-update?view=graph-rest-1.0)

**Steps, checkfu**

1. When the workspace has a vault credential that the source's `subscribe.credential` accepts, the "Add endpoint" flow offers to set it up. Checkfu sends the request through `makeCredentialedFetch`, stores the subscription id beside the binding, and seals the returned secret the way it seals a pasted one.
2. Deleting the binding sends the unsubscribe request first. A failure to unsubscribe is reported and does not block the delete.
3. For the three that expire, schedule the renew before `expiresAt`, with the same mechanism the poll trigger uses to schedule itself.
4. The paste-the-address path stays for every source without `subscribe` and for users who have not connected the vendor.

**Done when.** A journey with the GitHub emulator creates the hook through `subscribeRequest` (today the test calls the emulator's `subscribe` helper directly), receives a signed delivery, deletes the binding and sees the hook gone. All 34 definitions pass the generic test.

**Stop and write down what you found if** a vendor needs more than one request to subscribe. Do not add a loop to the library; record the source as an exception and leave it on the paste path.

---

## PR 15. Polling triggers

**Goal.** A service with no webhook can still start an automation: the library maps a vendor's list endpoint onto the page shape Checkfu already polls.

**Why.** Workflow builders poll, typically every five minutes, and find new items by timestamp or by last id (*reported*, B5). The catalog describes no polling at all. Checkfu already has the timer, the cursor and the run (B3); it lacks the vendor knowledge.

**Repos.** checkfu/integrations, then checkfu/checkfu.

**Read first.** Checkfu: `packages/sdk/src/AutomationPolling.ts`, `packages/domain/src/Automation/Polling.ts`, `RunAutomationPoll.policy.ts`, `apps/api/src/Workflow/AutomationHttp.ts`.

**Steps, integrations**

1. Extend the format with `reference.surfaces.poll`: a list of `{ id, summary, request, inputs, items, item_id, occurred_at, cursor }`. `items` is a template that selects the array in the response. `cursor` says how to ask for "newer than last time": a query parameter fed from the newest item's timestamp or id, or the vendor's own next-page token. Document it in `docs/format.md`.
2. Two functions: `pollRequest(source, pollId, { inputs, settings, cursor })` → `Request`; `readPoll(source, pollId, response, { cursor })` → `{ items: Array<{ id, occurredAt, payload }>, cursor }`. The first call, with no cursor, must return no items and a cursor for "now", so switching a trigger on does not replay history. Test that for every poll.
3. Write the first ten. Choose services people will want that have no event source in the catalog (26 services have none) or where setting a webhook up needs an admin. Each needs an example response copied from the vendor's documentation.
4. A generic test runs every poll's examples.

**Steps, checkfu**

1. A poll trigger accepts a catalog poll (`{ service, poll, inputs, credential }`) as well as a raw address. For a catalog poll Checkfu builds the request with `pollRequest`, sends it as it sends today's, and turns the response into its page shape with `readPoll`. The raw-address form is unchanged: it is the custom poll.
2. Keep today's rule (a run fires when the cursor moved and the page is non-empty) unless you find a reason to fire per item; that is a product decision, so record it.

**Done when.** Ten polls pass the generic test including the "first call returns nothing" case; one Checkfu journey polls a fake vendor through a catalog poll and fires exactly once for two new items.

---

## PR 16. API requests, credential checks and actions

**Goal.** For any service with a base address, a developer can build an authenticated request, check a credential, and offer the service's operations to an agent as tools.

**Why.** The widest workflow builder has 7,043 actions (*ran*, B5). The catalog writes out 86. The route to the count is not hand-writing: it is the OpenAPI documents (55 linked here, thousands listed publicly) and the MCP servers. What the library must provide is the plumbing every one of those needs.

**Repos.** checkfu/integrations, then checkfu/checkfu.

**Read first.** `reference.surfaces.api` in `catalog/services/{stripe,slack,telegram,shopify}.yaml`. Checkfu: `apps/app/src/pages/AgentOpenApiTools.ts`, `apps/api/src/Http/OpenApiTools.ts`, `apps/api/src/OpenApi/OpenApiImport.ts`, the vault credential schema in `packages/sdk/src/Api.ts` (`static_secret`, `send`), `setupAction` in `apps/app/src/pages/IntegrationCatalog.ts`.

**Steps, integrations**

1. `apiRequest(source, { method, path, query, body }, settings)` → `Request` for the 95 services with a `base_url`. It refuses a path that leaves the base address and any operation on the definition's `refused` list. It does not attach the credential.
2. Extend `credentialSend` and `credentialHeaders` from PR 9 to API credentials, in every shape B4 lists (header template, basic, path segment, and the one-offs). `credentialSend` is what Checkfu maps onto a vault credential's `send`.
3. `checkRequest(source, credentialId, settings)` and `readCheck(source, response)` → `{ ok, account }`, for the 94 with a `check`. This is what lets a form say "this key works, and it is for Acme Inc." the moment it is pasted.
4. `actions(source)` → the written-out actions as tools: `{ name, description, inputSchema }`. `actionRequest(source, name, input, settings)` → `Request`. 86 today. Test each against its definition.
5. For the 55 `openapi` services export the facts an importer needs and cannot get from the document: the document's address, the base address, the body encoding (`body: form` for Stripe), `reads` (operations that are safe although they are POST), `refused`.
6. Decide, and record, whether public OpenAPI documents join the index from PR 13. Public directories list thousands; one I measured lists 3,585 (*ran*). They cost nothing to list. The check before listing one is that its document parses and its base address is public.

**Steps, checkfu**

1. `setupAction` returns an action for the `api` surface: "Add as tools". For an `openapi` service it opens the existing import with the document address, base address and credential mapping prefilled. For an `actions` service it adds the written-out actions the same way.
2. Adding a vault credential for a catalog service uses `credentialSend` to fill `send`, and runs `checkRequest` through `makeCredentialedFetch` before saving. A failed check shows the vendor's message.
3. The OpenAPI converter stays where it is, in `apps/api/src/OpenApi/` and `@checkfu/harnesses/openapi`. Moving it is not needed for the bar and touches a repository out of scope. Record this in `docs/decisions.md`.

**Done when.** Table tests cover `apiRequest`, `credentialSend` and `checkRequest` for every service that has the data; all 86 actions build a request; in Checkfu, adding Stripe's API as tools from the catalog page takes no typing beyond the key (one browser test).

**Not in this PR.** CLI surfaces (7). Running anything: the library builds, Checkfu sends.

---

## PR 17. Channels: the full message shape, three channels

**Goal.** A channel is something the library can read a message from and build a reply to, with files and buttons, for Discord commands, Slack and Telegram, through one interface.

**Why.** Checkfu's one channel is a slash command with no text (B3). Channels in a current agent framework carry files, typing indicators, long-reply splitting, buttons for approvals and post-then-edit streaming (*reported*, B5). The catalog's eight `channel` blocks describe text only (B4).

**Repos.** checkfu/integrations, then checkfu/checkfu.

**Read first.** `src/channels.ts`; the `channel` blocks in `catalog/services/{telegram,slack,discord}.yaml` (Telegram first; it is the shortest). Checkfu: `DiscordCommand`, `receive`, `runJob`, `pendingApproval` and `privateMessage` in `apps/api/src/Incoming/InboundObjects.ts`; `apps/api/src/Incoming/DiscordReply.ts`.

**Steps, integrations**

1. Extend the format. Each `messages` mapping may add `files` (where attachments are in the body, and for each the request that downloads it) and `answer` (a pressed button: which prompt it answers and the value). Each `channel` adds `supports`: `{ files, edit, typing, buttons, threads, maxLength }`. Add `edit`, `typing` and `buttons` request templates beside `reply` where the vendor has them. Fill these in for the three channels from the vendor's documentation, with sources.
2. `readMessage(source, verified)` → the shape in D2, or null for a delivery that is not a message. It takes the result of `verifyWebhook`, so an unverified body cannot reach it.
3. `replyRequest(source, address, message, options)`, where `message` is `{ text, buttons?, replyTo? }` and `address` is `{ space, thread }` from the message being answered. `editRequest`, `typingRequest` where supported; each returns null where it is not, and `supports` says so in advance. None attaches the credential.
4. `splitText(source, text)` → the pieces a long reply must be sent as, cut at the channel's `maxLength` on a paragraph or line boundary where it can. Discord's 2,000 and Telegram's 4,096 come from the definitions.
5. For Discord, `replyRequest` must build exactly the request `discordReplyRequest` builds today; keep that test. Export Discord's three fixed interaction responses as data: the PING answer, the deferred answer, a private message.
6. One contract test that every channel passes: an example delivery (PR 11's `examples`) becomes a message with the expected fields; a reply to it builds a request to the documented address with the documented body; a too-long reply is split.

**Steps, checkfu**

1. Add `slack` and `telegram` binding types. Checkfu owns: which workspace, team or chat a binding accepts; that one thread is one session; whether a new message joins the running turn; where the bot token is stored (the vault).
2. `receive` handles all three through `verifyWebhook` → `readMessage`. Delete `DiscordCommand` and the response literals. The command name and the bound server and channel check stay Checkfu's.
3. An approval is sent with `buttons` where `supports.buttons` is true, and an `answer` delivery settles it. Where it is false, keep today's text.
4. Add `@emulators/slack` beside the GitHub and Linear emulators and run one journey through it: a signed event in, a reply out, a redelivery ignored. emulate's documentation says its Slack callbacks are signed with `X-Slack-Signature` (*reported*); confirm that against the vendor check from PR 11 before relying on it. Telegram has no emulator: use a fake built from its documented requests.

**Done when.** Three channels pass the contract test; Checkfu's Discord journey passes unchanged; the Slack journey passes; a message with a file reaches a run as a file.

**Not in this PR.** Streaming a reply by editing it. `supports.edit` and `editRequest` make it possible; when to do it is Checkfu's choice, later.

---

## PR 18. Channels: the rest of the launch list

**Goal.** Every third-party channel on the launch list (A2) works through PR 17's interface.

**Why.** The owner's minimum is the channel list of a current agent framework (*reported*, B5): Slack, Discord, Telegram, Microsoft Teams, Linq (iMessage and SMS), Photon (iMessage), Twilio (SMS, and voice transcribed to text), web chat, GitHub and Linear comment threads, a task board of its own, Recall.ai meetings (experimental), and through adapters WhatsApp, email, Google Chat and Messenger.

**Repos.** checkfu/integrations, then checkfu/checkfu. Group YAML additions
by shared capability and verify each protocol with a representative fixture.
Extend an interpreter when a new protocol cannot be expressed in the format.

**Order, easiest first**

| Channel | In the catalog | What it needs |
| --- | --- | --- |
| WhatsApp | channel block, HMAC, handshake | `supports` and files filled in; batched deliveries (PR 11, step 7) |
| Twilio SMS | channel block, HMAC-SHA1 over URL and form | the harder HMAC shape from PR 11; form-encoded bodies, not JSON |
| Microsoft Teams | channel block, JWT and basic Graph notifications | The Graph YAML covers scoped registrations, callback challenges, lifecycle events, authoritative reads, and delegated replies. Checkfu still needs durable registration and delivery, one representative runtime journey, and a tenant check. |
| GitHub comment threads | events only | a `channel` block: an issue or pull request comment is a message, the issue is the thread, a reply creates a comment through the API |
| Linear comment threads | events only | the same, over Linear's comment events |
| Linq | not in the catalog | a new definition written from Linq's documentation: verify, messages, reply, sources |
| Photon | not in the catalog | the same, from Photon's documentation |
| Messenger, LINE, Google Chat | channel blocks for the first two; Google Chat is events only, JWT | after the above |
| Email (Resend inbound, then Gmail) | events only | a message is an email, the thread is the conversation, a reply is a send. Decide whether it fits before building |

**Rules for each**

- A new definition follows principle 5: every fact has a source, and the verifier has an example copied from the vendor's documentation or an SDK check. Linq and Photon are companies I know only by name; read their documentation before promising anything.
- If a channel needs a change in `src/channels.ts`, that change is a finding. Either the format grows an option, with documentation, or the channel goes on the exceptions list.
- Web chat and the task board are not third-party services. Web chat is Checkfu's own surface; skip the board.
- Recall.ai and Twilio voice are audio. Listed in the catalog, not built. See E1.

**Done when.** Each row above either passes the contract test and one Checkfu journey, or has an entry in `docs/decisions.md` saying why not.

---

## PR 19. Custom definitions and the forms that produce them

**Goal.** Anything the official entries can do, a developer can do for a service that is not in the catalog, with the same functions; and a host can draw a form for it without knowing the format.

**Why.** The owner asked for custom MCP, custom trigger, custom OpenAPI and custom channel through the same entry point "so that essentially we can add anything", and said getting the forms right is the hard part. Principle 7.

**Repo.** checkfu/integrations.

**Read first.** `src/definition.ts`, `validateDefinition` and `docs/format.md` (from PR 8); the credential `fields` shape in any service file (B4).

**The design, and why**

A fully general form would expose the template language to end users, which nobody can fill in. So there are three levels, and the library supports all three:

1. **Pick a scheme, fill in a few fields.** For the common cases a form of two to five fields produces a complete definition.
2. **Paste a definition.** For developers. The same validator runs.
3. **A bridge.** For a service no scheme fits. That is a host contract, not a vendor fact, so it is Checkfu's (PR 20).

**Steps**

1. `defineService(definition)` and `defineProvider(definition)` validate and return their argument, typed. Every function that takes an id must accept the result. Add a custom-definition case to each function's tests.
2. `validateDefinition(input)` returns either the definition or a list of `{ path, message }`, so a form can put each error beside its field. No thrown strings.
3. `forms`: for each kind of custom thing, the fields a form needs, in the same shape credentials already use (`id`, `label`, `help`, `placeholder`, `pattern`, `secret`, `options`):
   - webhook trigger, by scheme: Standard Webhooks (secret); HMAC in a header (header name, algorithm, encoding, prefix, what is signed, optional timestamp header and tolerance, secret); shared token (header name, token). Plus, for all three, where the event name and id are in the body.
   - poll: address, where the items are, the id field, how to ask for newer.
   - MCP server: address, how it authenticates.
   - channel: a webhook trigger, plus where the text, sender, conversation and thread are, plus the reply request.
4. `fromForm(kind, values)` → a definition. Test: for every official definition that fits a scheme, `fromForm` of its own values reproduces its `verify` block. That test is what keeps the forms and the interpreter from drifting apart.
5. `allowedHosts(definition, settings)` → every host a request built from this definition can go to, with templated hosts given as patterns. A host checks its outbound rules against this before saving a customer's definition, not at send time.
6. `explain(source, request, secrets, options)` → an ordered list of steps the verifier took and where it stopped: which header it read, what it signed (lengths and a short prefix, never the secret or the whole body), which comparison failed. This is what lets a form offer "paste a request you captured and see what we make of it". It must never return secret material; test that.
7. README: a private service with a signed webhook in about 20 lines, run by `test/installed-exports.mjs`.

**Done when.** The round-trip test in step 4 passes for every official definition that fits a scheme, and the README says how many that is; `explain` on a wrong secret names the failing step and a test proves no byte of the secret is in its output; a custom channel defined in a test file passes PR 17's contract test.

---

## PR 20. Custom trigger, custom channel and the bridge

**Goal.** A Checkfu customer adds their own webhook trigger, poll, MCP server, OpenAPI document or channel in the dashboard, and each runs through the same code as the catalog's.

**Repo.** checkfu/checkfu.

**Read first.** B3 ("Custom things that already exist"). `apps/app/src/pages/AgentToolRows.ts`, `AgentOpenApiTools.ts`, `Integrations.ts`; `apps/api/src/Http/InboundHandlers.ts`; `packages/sdk/src/WebhookUrl.ts`.

**Steps**

1. **Storage.** A workspace's custom definitions are stored by Checkfu, validated with `validateDefinition` on every save, and limited in number and size. `allowedHosts` is checked against Checkfu's outbound rules at save time; a definition that could reach a private host is refused with the field named.
2. **One path.** Wherever the code takes a catalog id today, it takes a catalog id or a stored definition. The existing custom MCP server, OpenAPI import and raw-address poll keep their user interface and move onto that path. Nothing a customer already saved may break; test with stored fixtures from before the change.
3. **Custom webhook trigger.** The generic `webhook` binding grows a scheme choice, drawn from `forms`: Standard Webhooks (today's behaviour, the default), HMAC in a header, shared token. A "test with a captured request" box runs `explain`.
4. **Custom channel.** Only after PRs 17 and 18 have put at least three official channels through the interface. The form is the custom trigger's, plus the message mapping, plus the reply request. Show `supports` as checkboxes that decide which extra fields appear.
5. **The bridge**, for a channel no scheme fits (a service that needs a persistent connection, or several requests to send one message). Checkfu defines a small contract and the customer runs an adapter:
   - adapter → Checkfu: a message, posted to the generic inbound endpoint, signed with Standard Webhooks;
   - Checkfu → adapter: a reply, an edit or a typing notice, posted to the adapter's address, signed the same way with Checkfu's existing webhook signer.
   The message shape is the one `readMessage` returns. Document it in Checkfu's docs and give `@checkfu/sdk` a helper that verifies and builds both directions. This contract names no vendor, so by principle 2 it belongs here and not in integrations.
6. **Forms are generated.** One component draws any `forms` entry and any credential's `fields`. Official setup and custom setup use it. Delete the five hand-written setup paragraphs if PR 12 has not already.

**Done when.** Browser tests add one of each custom kind and see it work against a local fake; a customer-defined HMAC trigger and the official GitHub trigger are shown, by a test, to reach the same verify function; saving a definition that targets `http://169.254.169.254` or `localhost` is refused.

---

## PR 21. Discord over the Gateway

**Goal.** A Discord bot can be mentioned or sent a direct message, not only invoked with a slash command.

**Why.** Discord does not deliver messages by webhook. The reference framework runs a separate relay process holding a Gateway WebSocket for this and calls it experimental (*reported*). It is after the announcement because it is the one channel feature that needs a long-lived connection, which neither repository has today (B3).

**Repos.** checkfu/integrations, then checkfu/checkfu.

**Steps**

1. integrations, facts and pure functions only: the request that returns the Gateway address; `gatewayIdentify(token, intents)` → the frame to send; `readGatewayFrame(frame)` → heartbeat interval, a resume instruction, or a message in PR 17's shape; the intents a bot needs for mentions and direct messages; the close codes that mean "do not reconnect". No socket (principle 3).
2. checkfu: a Durable Object that holds the connection per bound bot, heartbeats, resumes, and hands messages to the same path as every other channel. It would be the first outbound WebSocket in the codebase. Check the platform's limits on connection lifetime and what hibernation does to an outbound socket before designing it; write what you find in `docs/decisions.md`.
3. If the platform cannot hold the connection reliably, the fallback is PR 20's bridge with a small adapter the customer runs. Say so plainly rather than shipping something that drops messages.

**Done when.** A journey against a fake Gateway connects, receives a mention, replies, survives a forced reconnect without losing or repeating a message.

---

## PR 22. Guard Checkfu's side; the routine for adding services

**Goal.** Checkfu cannot drift back to holding vendor facts, and adding the next hundred services is routine.

**Repos.** checkfu/checkfu, checkfu/integrations.

**Steps**

1. checkfu: one test over `apps/*/src` and `packages/*/src` asserting that no name in `allWebhookHeaders` and no provider, connector or API host from the catalog appears as a string literal. An allowlist holds today's exceptions with a reason each; it may only shrink.
2. integrations: `bun run new service <id>` writes a skeleton definition with every required key, a `sources` block to fill in and an empty `examples` list. `CONTRIBUTING.md` walks through it in under 60 lines.
3. integrations: a `promote` path from indexed to curated. An indexed MCP server becomes curated when someone adds setup steps, sources and a probe result. Document it; it is how the 74 grows.
4. integrations: the weekly workflow from PR 13 prints citations last read before the same UTC calendar date one year earlier. On February 29, it uses February 28 of the prior year. For each distinct vendor source URL, it reports HEAD 404 and 410 as missing and lists refusals, timeouts, unsupported HEAD, and other inconclusive results separately.
5. Both: the numbers table from A2, printed by `scripts/stats.mjs`, at the top of the README.

**Done when.** Checkfu's guard passes with an allowlist of fewer than five lines; a new service added with the skeleton passes `bun run verify` with no edit outside its own file and the tests.

---

## PR 23. Seed the catalog to 500 services

**Goal.** The curated catalog covers the 500 services ranked in E5, each written from the vendor's own documentation with a source for every fact.

**Why.** The owner's bar is the coverage people already get from workflow builders, and the owner's point is that this has been done once already: the first 109 definitions were seeded by agents reading vendor documentation, and every source in the catalog is dated 28 or 29 November 2026 (*counted*). Writing 391 more is the same process run longer, with better gates. In the owner's words it is "just crawling all of them, which an agent can do". It is not years of hand work, and I was wrong to treat it as that (A7, item 8). What is crawled is each vendor's documentation, never another product's catalog.

**What is already known** (*ran*, 7 December 2026)

- The target list exists: E5, also sent to the owner as a CSV. 500 ranked services and a reserve of 175. All 109 of today's services are in the 500, so 391 are to be written.
- How it was made, and how far to trust it, is in E5. In short: the first 244 are ranked by data, the other 256 were picked by judgement.
- In the one builder that publishes how each of its integrations authenticates (778 of them): secret text 375, custom fields 206, OAuth2 97, none 45, basic 11, more than one method 44. So most new definitions need only a `secret` credential, which is the simplest block.
- About thirty of the 500 are model providers (OpenAI, Anthropic, Mistral and the like). Their definitions go in `catalog/providers/`; they count toward the 500 all the same.

**When.** Start after PR 16, when the format for MCP, events, polling and API is settled, and run in waves alongside stage 3. Seeding earlier means migrating hundreds of files at every format change. Later format additions (the channel fields in PR 17) reach seeded files by script.

**Steps**

1. Maintain E5 in `catalog/targets.csv`: rank, service, group, catalog id once it has one. `scripts/stats.mjs` prints how many targets have a definition and how many are left. The file is a to-do list of names and nothing more. Copy no description, field list or code from any other product's catalog: every fact in a definition comes from the vendor and cites the vendor.
2. The list is yours to correct. Merge two names that are one service. Split one that is really two APIs. When a target turns out to have no public API, MCP server or webhooks, replace it with one from the reserve and note it in `docs/decisions.md`. Keep the total at 500 or above.
3. `docs/seeding.md`, the brief for writing one definition:
   - what to read: the vendor's API reference, authentication page, webhook page, MCP server page if any, OpenAPI document if any;
   - what to write: each block of the format, with `sources` giving the page and the date read;
   - for the facts a mistake would turn into a security bug (the signature header, what is signed, the algorithm, the token address), add the sentence or code line from the vendor's page that states the fact, as a `quote` beside the source;
   - never guess. If the documentation does not say, leave the block out and add a line to `gaps`;
   - where the vendor publishes a sample webhook with its signature, copy it into `examples` (PR 11): that is the vendor check;
   - no secrets, real or realistic.
4. Work in batches of about 25 services, one pull request per batch, in rank order. If you can run sub-agents, give each one service and the brief; otherwise go one at a time. A definition is accepted only if it passes every gate, and each gate is a command:
   - the validator;
   - the generic tests (A9): templates resolve, every request builder builds, every example verifies and its three tampered copies are refused;
   - every `sources` address answers, and every `quote` is found in the page it cites. Where a page cannot be fetched as text, the entry says so and the second reader checks it by hand;
   - the MCP address answers the probe (PR 13); the OpenAPI document parses.
5. A seeded capability starts as listed and becomes supported when its vendor check passes (principle 5). `scripts/stats.mjs` prints listed and supported side by side.
6. **Second reader.** For each batch, a fresh agent that did not write it re-checks five random definitions against the vendor's pages, field by field. More than one wrong field among the five and the batch is redone. Put the result in the pull request. Agent-written definitions will contain mistakes; this is how you learn the rate.
7. Run the same sample once over the existing 109. They were seeded the same way, and that number tells you how far to trust everything else.

**Done when.** `scripts/stats.mjs` prints at least 500 targets with a definition that passes the gates; every service in groups 1 and 2 of E5 has one, or a line in `docs/decisions.md` saying why it cannot; the README shows listed and supported counts; the second-reader error rate for the last three batches is in the pull requests and is not rising.

**Stop and write down what you found if** the error rate is not falling. Fix the brief or the gates, not the definitions one at a time.

---

# Part E. Reference

## E1. Deferred, each with what would bring it back

- **JWS sources (1: Netlify).** One source does not justify a scheme. Add it when a second appears or someone asks.
- **Voice (Twilio calls, Recall.ai meetings).** Audio in and out is a different interface from messages. The reference framework marks Recall.ai experimental. Build when Checkfu has a voice surface.
- **CLI tools (7 definitions).** PR 8 exposes the data. Nothing more until a host runs CLIs.
- **Streaming a reply by editing it.** PR 17 makes it possible. When to do it is Checkfu's choice.
- **The bulk of the official MCP registry.** `fromRegistryEntry` (PR 13) makes any entry usable; copying tens of thousands of unreviewed entries into the package does not help anyone.
- **Moving the OpenAPI converter out of Checkfu and harnesses.** Not needed for the bar; touches a repository out of scope.
- **Chat services not on the launch list** (Signal, Matrix, Instagram, Webex, Lark, Mattermost and others). One at a time after PR 18, each behind a vendor check, or through the bridge.
- **Hosting credentials and proxying calls for other developers**, the way hosted tool gateways do. That is a product, not this package. Checkfu is the host.
- **Systems reached by a wire protocol, not HTTPS** (PostgreSQL, MySQL, MongoDB, Redis, Kafka, SMTP, IMAP, SFTP and the like; 25 were left off the target list in E5). The library builds HTTP requests, so these do not fit it. Workflow builders do offer them. Bring them back as a decision of their own if customers ask.

## E2. Deliberately left out of the library

- Sending requests, storing anything, holding a credential, running a timer, holding a connection (principle 3).
- An OAuth client. The catalog's OAuth facts feed whichever client the host uses: `apiOAuth` reports them for API credentials and builds no authorization or token request.
- Search and ranking over the catalog. With a thousand entries a host will want it; it is the host's, and the harness's for tool search.
- Logos. Each definition records the vendor's brand page.
- Making `@checkfu/sdk` depend on this package (A7, item 4).

## E3. What was and was not verified

**Ran**

- `bun run verify` in integrations at `ef4efae`: passes.
- The packed 0.0.6 tarball in a clean Node project: the export list, catalog entry shapes, the `ignored` results, the `TypeError`, the unresolvable paths (B1, B2).
- Eight verifiers against eight vendor SDKs, the two differences from the Standard Webhooks reference library, and the one from Polar's SDK (B1).
- The GitHub event rule in PR 5 against GitHub's 58 published example events, with and without the exclusions.
- A verifier driven only by `verify` blocks, for Stripe, GitHub, Paddle, Linear, Slack and Shopify (E4).
- Checkfu at `4dc5c5a` with the pin moved to 0.0.6: installs, type-checks in `apps/api` and `apps/app`, and one test file in each passes.
- The two registry addresses in PR 13 answer without credentials.
- Four workflow builders' public directories, fetched and merged into the target list (E5); the counts of services, actions and triggers in B5 marked *ran*.
- Checkfu pinned to a Git commit of integrations through Bun: installs, type-checks, one test file passes.

**Counted**

- Every number about the catalog (B4).

**Read, not run**

- The 16 files in Checkfu that import the package, the Standard Webhooks code paths, the provider endpoint table, the probe results.
- Most of B3, by a code-mapping agent; items marked ✓ there I confirmed.
- The one file in `checkfu/harnesses` that imports the package.

**Reported by research agents from vendors' own pages; I did not open them**

- Everything in B5 marked *reported*: the channel list, how the builder and the framework model an integration and a channel, the sizes of the hosted gateways.
- The size of the official MCP registry.
- What emulate covers (B10).

**Not verified**

- Package linting (`publint`, `@arethetypeswrong/cli`): the run was blocked in my session. Run both before the announcement.
- TypeScript versions older than 7.0.2 and module resolution modes other than `NodeNext`.
- Checkfu's journeys (`test:workerd`) on 0.0.6, or at all.
- That Notion verifies correctly against the vendor.
- What a Polar secret issued before 8 September 2026 looks like, and so whether the library's `whsec_` requirement locks those endpoints out (PR 2, step 4).
- The GitHub event rule for events newer than the example set.
- That every `verify` block is complete. E4 proves six. Each source is checked when it is switched on, which is the point of principle 5.
- The terms under which any registry's list may be redistributed (PR 13, step 1).
- Whether the platform's network rules stop a public name that resolves to a private address (PR 13).
- Anything about Linq, Photon or Recall.ai beyond their names.
- The order of the target list beyond its first 244 entries (E5).
- That each of the 500 targets has a public API, MCP server or webhooks. PR 23, step 2 handles the ones that do not.
- Whether a Durable Object can hold a Discord Gateway connection reliably (PR 21).
- Anything against a real vendor.
- Anything inside the private reference repository.

## E4. Prototype: a verifier driven only by the `verify` block

This ran against the real catalog files and gave the right answer for all twelve cases: accept for a request signed by Stripe's SDK, by Octokit, and by the documented recipes for Paddle, Linear, Slack and Shopify; `signature` for a wrong secret and a changed body; `timestamp` for a Stripe request six minutes old, a Paddle request six seconds old, a Linear request 61 seconds old and a Slack request six minutes old.

It is evidence that the format is precise enough, not code to copy: it uses `node:crypto`, where the library must use Web Crypto and `crypto.subtle.verify`; it does not handle the 18 harder HMAC shapes in B4; and it does no input hardening (header length limits, duplicate fields, non-UTF-8 bodies), all of which `src/webhooks.ts` does today and the real one must keep.

```js
import { createHmac, timingSafeEqual } from "node:crypto"

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
const get = (obj, path) => path.split(".").reduce((v, k) => (v == null ? undefined : v[k]), obj)

// v is reference.surfaces.events.verify from a service file.
export function verifyHmac(v, { headers, body }, secret, nowMs) {
  const raw = headers.get(v.header)
  if (raw === null) return "signature"
  const separator = v.header_separator ?? ","
  const parts = v.header_format.split(separator).map(part => new RegExp("^" +
    esc(part.trim())
      .replace("\\{signature\\}", "(?<signature>.+)")
      .replace("\\{timestamp\\}", "(?<timestamp>\\d+)") + "$"))
  const signatures = []
  let timestamp
  for (const piece of raw.split(separator)) for (const pattern of parts) {
    const match = pattern.exec(piece.trim())
    if (!match) continue
    if (match.groups?.signature) signatures.push(match.groups.signature)
    if (match.groups?.timestamp) timestamp = match.groups.timestamp
  }
  const text = new TextDecoder().decode(body)
  if (v.timestamp?.value) {                       // "{header.X}" or "{body.a.b}"
    const [, root, path] = /^\{(header|body)\.(.+)\}$/.exec(v.timestamp.value)
    timestamp = String(root === "header" ? headers.get(path) : get(JSON.parse(text), path))
  }
  const signed = v.signed_content.replace("{timestamp}", timestamp ?? "").replace("{body}", text)
  const expected = createHmac(v.type === "hmac_sha1" ? "sha1" : "sha256", secret).update(signed).digest()
  const matched = signatures.some(s => {
    const got = Buffer.from(s, v.encoding)
    return got.length === expected.length && timingSafeEqual(got, expected)
  })
  if (!matched) return "signature"
  if (v.timestamp) {
    const ms = Number(timestamp) * (v.timestamp.unit === "ms" ? 1 : 1000)
    if (!Number.isFinite(ms) || Math.abs(nowMs - ms) > v.timestamp.tolerance_seconds * 1000) return "timestamp"
  }
  return "ok"
}
```

One thing it shows that the plan depends on: Linear's block puts the timestamp in the body (`{body.webhookTimestamp}`, milliseconds) and Slack's in a separate header, and the same forty lines handle both. The variety in B4 is mostly in data, which is what principle 6 needs to be true.

## E5. The target list: 500 services

This is the to-do list for PR 23 and the meaning of "at least 500" in A2. **Bold** means the catalog has a definition today (109). The owner has the same list as a CSV with ranks.

**How it was made** (*ran*, 7 December 2026). I fetched the public app directories of four workflow-automation products and merged them by name: 1,177 distinct names. I removed 171 that are built-in utilities, not third parties (HTTP request, delay, code, text and date helpers, model wrappers), and 25 that are reached by a wire protocol (E1). That left about 980 third-party services: 38 are in all four directories, 59 in three, 147 in two, and the rest in one. I also left out other automation and agent platforms.

**How far to trust it.**

- Groups 1 and 2 (244 services) are ranked by data: by how many of the four directories list the service, then by the popularity figure two of the directories publish. This part is solid.
- Group 3 (256 services) is my judgement. It holds the 22 services the catalog already has that fewer than two directories list, then services from single directories and well-known products none of the four listed, picked by how widely I believe each is used. There is no usage data behind the choice or the order, which is alphabetical.
- The reserve (175) is the rest of what I considered. Use it to replace a target that has no public interface (PR 23, step 2).
- Names were merged by spelling rules and a hand-written alias table. Expect a few duplicates and a few products that are really two APIs. Correct the list as you go.

**Group 1: listed by three or four of the four directories (97; 63 already in the catalog), in rank order**

**Google Sheets**, **Slack**, **HubSpot**, **Notion**, **Microsoft Outlook**, **Gmail**, **Google Calendar**, **Google Drive**, **Mailchimp**, **Stripe**, **Calendly**, **Typeform**, **Airtable**, **Trello**, **Salesforce**, **Google Docs**, **Jotform**, **monday.com**, **Asana**, **GitHub**, **Jira**, **Pipedrive**, **Zendesk**, **Shopify**, **Intercom**, **GitLab**, **Dropbox**, **WordPress**, **QuickBooks Online**, **Microsoft Teams**, **Box**, LinkedIn, **Twilio**, Microsoft Dynamics 365, **PagerDuty**, AWS Lambda, **Help Scout**, **Google Tasks**, Facebook Lead Ads, **Google Forms**, HighLevel, **Todoist**, **Xero**, WooCommerce, **Docusign**, **Zoho CRM**, OpenAI, SurveyMonkey, Microsoft To Do, **Freshdesk**, **Square**, **Datadog**, Harvest, **Telegram**, Microsoft Excel, **Supabase**, **Discord**, **X (Twitter)**, **SendGrid**, **ClickUp**, Amazon S3, **WhatsApp Business**, Google Contacts, **YouTube**, **Mailgun**, Reddit, Google BigQuery, **Microsoft OneDrive**, **Webflow**, Amazon SES, **Coda**, Google Translate, Snowflake, **Zoom**, Lemlist, Google Slides, UptimeRobot, **Linear**, Amazon SQS, **Cal.com**, **ServiceNow**, Amazon Textract, Google Ads, Hunter, **PostHog**, Perplexity AI, Mistral AI, Pinecone, Microsoft Entra ID, **Confluence**, Databricks, Hugging Face, Jina AI, Microsoft SharePoint, **Okta**, Qdrant, **Vercel**

**Group 2: listed by two (147; 24 already in the catalog), in rank order**

Gravity Forms, **PayPal**, **Google Analytics**, Magento (Adobe Commerce), **Mixpanel**, RingCentral, Eventbrite, Campaign Monitor, **Twitch**, Insightly, Podio, RocketChat, Firebase, **Smartsheet**, Wrike, Google Gemini, Anthropic, Mautic, Baserow, Pushover, **Mattermost**, Facebook Pages, NocoDB, Spotify, ActiveCampaign, Matrix, Gotify, Mailjet, Elasticsearch, APITemplate.io, **LINE**, Amazon SNS, **Brevo**, Pushbullet, Odoo, Bubble, PhantomBuster, Amazon DynamoDB, DeepL, **Google Chat**, Clockify, Raindrop, Grist, Dropcontact, Bitly, Google Workspace Admin, Toggl Track, Ghost, Customer.io, Metabase, MailerLite, Hacker News, Sendy, seven, **Bitbucket**, Mindee, **Netlify**, Grafana, Onfleet, Discourse, ConvertKit, Bannerbear, Invoice Ninja, **Postmark**, Bird (MessageBird), **Figma**, Form.io, Acuity Scheduling, **BambooHR**, **Segment**, **Sentry**, Splunk, Google Cloud Storage, Chargebee, Formstack, Webex, Freshservice, **Paddle**, Quickbase, **Contentful**, Freshsales, Workable, Wufoo, Affinity, GetResponse, Google Books, **Cloudflare**, Copper, Tapfiliate, Brandfetch, Flow, Vero, Groq, OpenRouter, Buffer, Apify, Google Business Profile, **Resend**, Tavily, Firecrawl, xAI, Fathom, SerpApi, SmartLead, Airtop, Algolia, Apollo, **Ashby**, **Attio**, Amazon Bedrock, AWS IAM, AWS Secrets Manager, Azure Blob Storage, Azure DevOps, Clay, Cohere, Cursor, DeepSeek, Dub, ElevenLabs, Exa, Fireflies.ai, Gamma, **Gong**, Google Search, Google Vertex AI, Granola, **Greenhouse**, Instantly, Jira Service Management, Linkup, LogRocket, Loops, Microsoft Planner, Microsoft Dataverse, Microsoft Power BI, MillionVerifier, NetSuite, NeverBounce, Oracle Fusion Cloud, Parallel, Wealthbox, Wikipedia, Workday, Zep, ZeroBounce, Zoho Desk

**Group 3: chosen by judgement (256; 22 already in the catalog), alphabetical**

1Password, Ably, Adobe Acrobat Sign, ADP Workforce Now, Adyen, AfterShip, Ahrefs, Airbyte, Aircall, Airwallex, Amazon CloudWatch, Amazon EC2, Amazon Redshift, Amazon Selling Partner, Amplitude, AssemblyAI, Attentive, **Auth0**, Autotask, AWS Cognito, Azure AI Foundry, Azure OpenAI, **Basecamp**, Beehiiv, Better Stack, BigCommerce, BILL, Bitwarden, Bluesky, Braintree, Brave Search, Braze, **Brex**, Bright Data, Bugsnag, Buildkite, Canny, Canva, Chatwoot, Checkly, Checkout.com, **Checkr**, Chroma, Circle, **CircleCI**, Clearbit, **Clerk**, ClickFunnels, ClickHouse, Close, CloudConvert, Cloudinary, Coinbase, Constant Contact, Crisp, CrowdStrike, Crunchbase, Culture Amp, Dato CMS, dbt Cloud, Deel, Deepgram, Dialpad, **DigitalOcean**, Docker Hub, Drata, Drift, Drip, Drupal, Dynatrace, EasyPost, eBay, Etsy, Evernote, Expensify, **Facebook Messenger**, Fillout Forms, Fivetran, Fly.io, FreshBooks, **Front**, FullStory, Gainsight, GoCardless, Google Cloud Pub/Sub, Google Groups, Google Maps, Google Meet, Google Search Console, Gorgias, GoToWebinar, Gumroad, Gusto, HashiCorp Vault, HCP Terraform, Heap, Heroku, HeyGen, HiBob, Hightouch, Honeycomb, Hootsuite, Hotjar, **incident.io**, Iterable, Jamf, Jenkins, JumpCloud, Kajabi, Keap, Klarna, **Klaviyo**, Knock, Kustomer, LangSmith, Lattice, **LaunchDarkly**, **Lemon Squeezy**, Lever, Linq, LiveChat, Lokalise, Looker, Loom, Lucid, Lusha, Mailchimp Transactional, Manychat, Marketo, Mastodon, Matomo, Medium, Meilisearch, Meta Ads, Microsoft Advertising, Microsoft OneNote, Microsoft Word, Mindbody, **Miro**, Missive, Mollie, Mural, **Mux**, New Relic, npm, Obsidian, Ollama, Omnisend, OneLogin, OneSignal, OpenPhone, Opsgenie, Otter, Outreach, PandaDoc, Paperform, Pardot, Patreon, PDF.co, Pendo, People Data Labs, **Persona**, Personio, Pinterest, Plaid, PlanetScale, Plausible Analytics, Plivo, **Polar**, Printful, Prismic, Productboard, Pusher, Railway, Ramp, **Razorpay**, Recall.ai, Recurly, **Render**, Reply.io, Respond.io, Retell AI, Retool, RevenueCat, Rippling, Rollbar, Rootly, RudderStack, Sage Accounting, Sage Intacct, Salesloft, **Sanity**, SAP Concur, SAP S/4HANA, SAP SuccessFactors, Semrush, Serper, Shippo, ShipStation, SignNow, Sinch, SmartSuite, Snapchat Ads, Snyk, SonarQube Cloud, SparkPost, Squarespace, Stability AI, Statuspage, Storyblok, Strapi, Strava, Stytch, Synthesia, Tableau, Tailscale, **Tally**, Teachable, Teamwork, Telnyx, Temporal, Thinkific, TickTick, TikTok, Trigger.dev, Trustpilot, Typesense, Unbounce, Upstash, Vanta, Vapi, Viber, Vimeo, Vonage, VTEX, Wave, Weaviate, WeChat, Wise, Wistia, Wix, Wiz, **Wordpress Site**, WorkOS, Yotpo, You.com, YouTrack, Zendesk Sell, Zoho Books, Zoho Campaigns, Zoho Invoice, Zoho Mail, Zoho People, Zoho Projects, ZoomInfo, Zuora

**Reserve (175), alphabetical**

Action Network, Adalo, AgentMail, Agile CRM, Amazon Athena, Amazon RDS, AWS Certificate Manager, AWS CloudFormation, AWS CloudTrail, AWS CodePipeline, AWS Comprehend, AWS ELB, AWS Rekognition, AWS Systems Manager, AWS Transcribe, Azure AI Search, Azure Cosmos DB, Azure Data Explorer, Backblaze, Baremetrics, Bexio, Binance, Blackbaud, Bland AI, Bloomerang, Browse AI, Browserless, Buttondown, Capsule CRM, CB Insights, Chatbase, ChurnZero, Circleback, Clarifai, ClickSend SMS, Codecov, Cognito Forms, CoinGecko, Convex, Copy.ai, Coupa, CyberArk, Dagster, Demio, Descript, DHL, Disqus, DuckDuckGo, EmailOctopus, ERPNext, Everhour, Fathom Analytics, Findymail, Folk, Formbricks, FreeAgent, G2, Gitea, Glide, Google AppSheet, Google Cloud Natural Language, Google Document AI, Google PageSpeed Insights, Google Perspective, Google Photos, Google Vault, Grain, Greptile, HaloPSA, Hex, Home Assistant, Housecall Pro, Hume AI, Hygraph, Infisical, Ironclad, Juro, JustCall, Katana, Kissflow, Knack, Ko-fi, KoBoToolbox, Kommo, LeadMagic, Logfire, Luma, ManageEngine ServiceDesk Plus, Meetgeek, MeisterTask, Mem0, Mercury, Microsoft Graph Security, Microsoft Intune, Milvus, Mintlify, MISP, Mixmax, Modal, Motion, MSG91, Murf AI, Navan, Nextcloud, Ninox, ntfy, Oncehub, OpenWeatherMap, Oura, Outseta, Parseur, Paylocity, PDFMonkey, PitchBook, Placid, Plane, Planhat, Pocketbase, ProfitWell, Prospeo, Pylon, Quaderno, QuickChart, Readwise, Reducto, Rocketlane, Rundeck, Runway, SailPoint, Saleor, Salesmate, Salla, SAP Ariba, SavvyCal, SeaTable, SecurityScorecard, Sendblue, SendPulse, Short.io, Similarweb, SimplyBook.me, Slite, Softr, Splitwise, Streak, SyncroMSP, Systeme.io, Taskade, Teable, Teamleader, Teamwork Desk, TheHive, TidyCal, Tinybird, tl;dv, Totango, TravisCI, Twenty, Typefully, Umami, urlscan.io, VideoAsk, Vitally, Vtiger, Wolfram Alpha, Woodpecker, Writesonic, Xata, YouCanBookMe, Zammad, Zeplin, Zoho Bookings, Zoho Inventory, Zoho Sign, Zulip
