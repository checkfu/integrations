# Integration decisions

Give each decision a dated heading. In three to six lines, record the decision,
the evidence behind it, and the alternative considered.

## 2026-12-10 · Probes say suspect only for a 404, 405 or disagreeing metadata

`scripts/probe-catalog.mjs` sends each credential check, OAuth metadata request
and MCP handshake with no credential. `ok: false` is kept for answers that
contradict the YAML. A 400, a GraphQL error in a 200, a server error or no
answer is `ok: null`, so an outage does not fail the weekly job. Unlisted
scopes are noted only, since RFC 8414 lets a server omit them.

## 2026-12-10 · A base address the builders refuse is invalid

`validateDefinition` now refuses an API `base_url` or `document_base_url` with
credentials, a query or a fragment. The request builders already refused them,
so a definition could pass validation and never build a request. The property
tests in `test/definitions.property.test.mjs` found this. Loopback and private
hosts are still accepted; issue #296 holds that question.

## 2026-12-10 · An API example counts only with its source

A credential-check or action example now names the vendor page it was copied
from in `source`. Only such an example makes `evidence: example`. The 109
existing check examples carry no source, so API `example` evidence falls from
111 to 2 until each is traced to its page. Counting them anyway was the
alternative, but an example with no page could have been written from the YAML.

## 2026-12-10 · Evidence beside supported

Every catalog capability now reports `evidence`: `sdk`, `example`, `openapi`, `probe` or `none`.
On the webhook surface, `supported` already requires `sdk` or `example`. On the api and mcp
surfaces, `supported` will come to mean that `evidence` is not `none` once 90% of them have
evidence. Until then `evidence` is reported beside it. The alternative, narrowing `supported` now,
would drop most API and MCP entries from hosts at once.

## 2026-12-10 · Build output is not committed

Every `main` commit is now published to npm under `next` (`0.0.9-main-<commit>`), and
Checkfu, the cloud host and harnesses all pin a published version. So no consumer installs this
repository from Git, and `dist/` (1,318 files) no longer needs to be committed. The roadmap's Git
pin needed it. The alternative was to keep committing `dist/` and guard it in CI, which doubled
every diff.

## 2026-12-07 · Raw-body HMAC evidence for Docusign and Lemon Squeezy

Docusign Connect sends one numbered signature header per configured key.
Lemon Squeezy embeds the event name in its signed JSON resource envelope.
Both document resource IDs, so the plans leave delivery IDs unset and stay
out of guided replay-safe setup. Live receipt checks remain pending.
[Docusign example](https://developers.docusign.com/platform/webhooks/connect/validate)
· [Lemon Squeezy example](https://docs.lemonsqueezy.com/help/webhooks/signing-requests)

## 2026-12-07 · Slack channel admission

The optional admission record combines signed routing facts from one local
direct-message delivery. Use the documented parent timestamp for threaded
replies and the message timestamp for a new root. Slack's bot credential
receipt supplies the team and bot user. The host owns the installation match,
conversation policy, and delivery deduplication.

## 2026-12-07 · Slack hosted file downloads

The published ordinary direct-message example gives the hosted file fields and
private path. Slack's download guide warns that remote file URLs can point to
any host. The shared channel interpreter uses an exact authored HTTPS origin
and directory with manual redirects. Slack Connect file lookup and Checkfu
ingestion have separate authorization and delivery work.

## 2026-12-07 · Patch releases

The owner directed each package release to increment its patch number by one.
Record breaking changes under **Breaking** in the changelog.
This supersedes the roadmap's minor-release and fixed launch-version proposals.

## 2026-12-07 · Target list in the repository

The roadmap and the owner's CSV arrived together. Keep the 500 ranked targets
and 175 reserve entries in `catalog/targets.csv` from the first pull request.
This gives the catalog work a versioned input before the seeding gates land.

## 2026-12-07 · Polar webhook secrets

[Polar's prefix change](https://github.com/polarsource/polar/pull/12712) moved new
secrets from `polar_whs_` to `whsec_` and preserved existing secrets. The SDK test
confirms the former prefix uses literal key bytes. Keep the vendor evidence
change test-only and fix the legacy prefix in a focused follow-up.

## 2026-12-07 · Curated MCP registration evidence

The fixed addresses use Checkfu's recorded OAuth discovery outcomes.
Smartsheet's discovery lacked PKCE support. Its curated connector uses the
documented API token and has no OAuth registration method. The templated
addresses require the host to discover OAuth metadata after applying settings.

## Verify existing webhook sources from their definitions

The HMAC interpreter and Standard Webhooks verifier now read the catalog's
verification plans. The generator classifies metadata as claimed if any
accepted proof leaves a referenced input unsigned. GitHub and Linear retain
their signed event inference and deduplication rules as named exceptions.
Notion still lacks a vendor signature example or an SDK verifier. Its
compatibility adapter remains available with the existing test coverage.

## Qualify subscription requests against vendor examples

The catalog lists 34 subscription records. Some contain only the credential
and signing-secret fact. A source ID can build a request once it has a documented
request, API base, and response example. GitHub, Resend, and Airtable are the
first three. Airtable returns an optional expiration and a different renewal
response. Registration and custody in Checkfu remain pending.
## API request and OpenAPI import boundary

Documented API bases now build requests, and checks and actions reuse those
bases. The existing `refused` records describe authorization responses. The
request builder only blocks operations where a rule declares a method and path.
Checkfu keeps its current OpenAPI converter. OpenAPI index expansion awaits
a source with established redistribution terms and a public-base validator.

## Bootstrap polls without replaying history

The first catalog polls use timestamp-ordered GitHub and GitLab issue lists.
A cursor carries the latest timestamp, the IDs seen at that timestamp, and
an in-progress page position. The response can advance a page number while
the request stays on the configured API origin. Checkfu scheduling and more
vendor response formats are still pending.

## 2026-12-07 · Shopify signs the webhook body

Shopify's SDK accepts a delivery with a replaced topic or delivery-ID header
when the raw body and its signature still match. The verifier reports those
headers as claims. The independently authenticated fields exclude them.
Shopify's separate Events API has its own header names and remains listed
in the setup notes.

## 2026-12-07 · Checkr's published HMAC vector

Checkr's verification repository gives the exact compact JSON, fixture key,
and expected hex digest. The generic verifier checks the exact received
bytes. The vendor uses the oldest Secret API key for delivery signing, so
Checkfu activation needs a separate review of production credential custody.

## 2026-12-07 · HMAC-SHA512 webhook verification

Authored and guided private definitions can verify SHA-512 signatures in the
shared HMAC interpreter and decode hexadecimal signing keys. The Onfleet test
combines its public payload and documented calculation with a synthetic key.
Native delivery needs a vendor-signed fixture. Direct registration needs
support for Onfleet's GET challenge.

## 2026-12-07 · Dynamics 365 and Dataverse share a definition

The ranked Dynamics 365 target covers applications that use the Dataverse Web
API, including Sales, Customer Service, and Field Service. Its separate
Dataverse row duplicated this credential and API. Move Action Network from
the reserve to that slot. Business Central and Finance and Operations have
separate vendor APIs.

## 2026-12-07 · HighLevel's canonical MCP URL

The documented examples include a trailing slash. Both URL forms return the
same OAuth challenge, and the protected-resource document identifies the
versioned resource without the slash. The unauthenticated probe confirmed
dynamic registration for that canonical URL.


## Preserve throwing validation while adding field-level results

The published `validateDefinition(input)` call continues to throw on invalid
input. Private setup forms can call `validateDefinition(input, { issues: true })`
to receive a field path and message. TypeScript callers can use `defineService`
or `defineProvider` to validate a definition and retain its literal type.
Catalog generation and private webhook verification compile the same webhook
rules, so both classify metadata according to what the signature covers.

## Webhook verification diagnostics

Use the same verifier for receipt and diagnostics so the reported failure
matches delivery behavior. Describe the configured schemes, proof header
presence and byte length. Raw body prefixes can contain credentials or
customer data, so diagnostics leave them out.

## Eighth catalog batch and scoped requests

The published Mailjet and APITemplate.io files parse as OpenAPI YAML.
Checkfu currently decodes JSON for import. Keep those files as source
references and expose the explicit API requests. The Elasticsearch action
uses a checked concrete-index setting, and APITemplate.io's operation
refusal covers equivalent safe encodings of its documented route.

## 2026-12-07 · Evidence for bounded reads and MCP prerequisites

Google Cloud Storage returned bucket metadata anonymously. Google Books
can return personalization under the lite projection, and Copper's user
record identifies a user instead of an account. Verify each credential
check against the operation's access model and inspect the actual
response fields. Record MCP client eligibility with the OAuth evidence.

## 2026-12-07 · Replace retired Flow with AgentMail

Rank 188 referred to the former Flow project-management service. Its original
API is unavailable, and the [current domain owner](https://www.getflow.com/about)
describes a different product. Move AgentMail from the reserve into that slot.
Its official sources cover regional APIs, a hosted MCP server, and Svix delivery.

The current Checkfu OpenAPI form uses the catalog's US default. Select
`https://api.agentmail.eu/v0` as the OpenAPI base when configuring an action
with an EU credential. The selected credential remains scoped to its region.

## 2026-12-07 · Copper subscription request evidence

Subscriptions can select API headers whose values are static or come from
declared non-secret settings. Copper selects its application and key owner
headers. The host still attaches the API key through the credential descriptor.
The first qualified pair is `lead.update`. Copper's request body and curl
examples disagree on whether to return computed custom fields. The curl request
and response example both use `false`, which the catalog follows. The delivery
fixture uses a shared token and still needs native evidence support.

## 2026-12-07 · Zendesk ticket export fixture

The shared poll interpreter accepts an authored opaque cursor that keeps the
original activation and sends the vendor token as a bounded query value on
the configured endpoint. Zendesk's published ticket export example qualifies
the runtime in a private fixture. Zendesk is withdrawing access to incremental
ticket exports for third-party integrations. The documented Tickets API
alternative still needs a check for equivalent change tracking before a
Zendesk catalog poll can be enabled.

## 2026-12-07 · Replace retired Airtop with Browserless

Airtop's former documentation, API, and account portal no longer provide a
working integration. The [current Airtop homepage](https://www.airtop.ai/)
announces a future product. Move Browserless from the reserve into rank 202.
Its read-only MCP Connector has a documented bearer setup. Browserless REST
and OAuth qualification are tracked separately.

## 2026-12-07 · WorkOS Events API polling

The directory user poll starts at a UTC range timestamp and then uses the
last event ID. WorkOS's own sync engine retains the preceding ID on an
empty page and can advance from a nonempty terminal page where pagination
metadata contains no next marker. The catalog recipe applies the same
checkpoint rule and checks that any supplied marker agrees with the last
event. A workspace with no event ID can reach the documented 30-day range
limit. The poll checks a bounded window ending five seconds before the cap,
then overlaps that end by one millisecond only after a successful empty
response, keeping the original activation. Beyond WorkOS's 90-day
retention, restart the poll and reconcile any missing history separately.
The credential is an environment key with broader access than the poll's
two fixed event types.

## 2026-12-07 · PagerDuty incident polling

The incident list supports ascending creation time and incident number.
The poll freezes each UTC window and page size until the response reports
completion. It checks the echoed offset and limit, and uses a one-second
overlap at the lower bound so the next window can include incidents created
exactly at the preceding end. Cursor advancement stops if the ordered page
or receipt cannot be validated, or if the vendor's 10,000-record cap would
prevent another page. Responses only describe new incident creation. Live
tests of concurrent visibility changes remain pending.


## 2026-12-07 · Replace Google Custom Search with Agent Search

Google closed Custom Search JSON API to new customers and gives existing
customers until January 1, 2027 to transition. Rank 222 now refers to its
documented site-search successor, Google Agent Search. The catalog reads
the metadata of one configured global app through Discovery Engine. This
scope leaves public-web queries and regional apps for separate qualification.

## 2026-12-07 · Twilio canonical form proof

Twilio's published HMAC-SHA1 example qualifies the default Primary Auth Token
form signature offline. The receiver supplies the exact HTTPS callback. The
library preserves its port and query spelling and refuses repeated form names.
The Node SDK also tries alternate port and query serialization and handles
repeated values. Those behaviors, JSON `bodySHA256`, and shared-key signatures
need separate qualification. [Published signature](https://www.twilio.com/docs/usage/security#explore-the-algorithm-yourself)

Delimiter-free name/value concatenation lets distinct forms carry the same
signature. The proof exposes only successful verification of the canonical
string. The payload, routing fields, and replay identity stay unset.
Owner delivery, Checkfu routing, and messaging receipt handling remain open.

## 2026-12-07 · Signed webhook batches

`verifyWebhook` returns ordered `events` for a full-body signed JSON batch.
An empty array is an authenticated delivery with no routable events. Each
item carries its own metadata and payload. The original envelope stays in
`payload`, and its delivery-level event and ID are empty. This lets a host
deduplicate by signed item ID without inventing a batch-level identity.
Checkfu fan-out is a separate gate for enabling the curated sources.
[Published empty delivery](https://developers.line.biz/en/docs/messaging-api/verify-webhook-signature/#signature-verification-procedure)

The first catalog examples cover an empty confirmation with a signed envelope
account and a root array with different signed company accounts per item. Both
use the same published-fixture runner. Vendor-account delivery receipts remain
open. [LINE confirmation](https://developers.line.biz/en/docs/messaging-api/verify-webhook-signature/#signature-verification-procedure) · [Intuit CloudEvents and signature procedure](https://developer.intuit.com/app/developer/qbo/docs/develop/webhooks/configure-webhooks)

## 2026-12-07 · Equality between signed event fields

The verifier can require two signed fields to contain the same string. A
matching header alone cannot authenticate a payload field. Photon Beta uses
this rule for delivery IDs and project coordinates. Linq and Photon both use
the existing Standard Webhooks verification. App-account delivery and channel
reply receipts remain pending. [Photon rules](https://photon.codes/docs/beta/apps/webhooks)

## 2026-12-07 · Signed private conversation batches

Channels interpret each authenticated webhook item independently. The
package preserves its signed account and uses its payload for message and
attachment fields. LINE exercises a fixed profile address, nested reply
JSON, and UTF-16 text limits. Host admission checks the signed account and
the private conversation against the credential-bound coordinates.
[LINE Messaging API](https://developers.line.biz/en/reference/messaging-api/) · [Character counting](https://developers.line.biz/en/docs/messaging-api/text-character-count/)

## 2026-12-07 · Bounded reads for additional credential shapes

Braintree uses fixed GraphQL queries because the API check planner cannot send
a JSON body. Checkout.com's Workflows metadata proves access without declaring
merchant identity. Circle's check returns only the community ID, following
the production Bearer guide. Cloudinary explicitly selects the upload delivery
type, and Constant Contact's manually acquired token leaves managed OAuth open.

## 2026-12-07 · Signing the timestamp after a JSON body

The verifier supports a decimal timestamp captured from the signature header
after the exact JSON object bytes. The object boundary prevents the final
digits of a JSON number from being interpreted as part of the timestamp.
Ghost and Firecrawl fixtures came from pinned first-party senders with fake
credentials and intercepted transport. Ghost still needs a stable delivery ID
before Checkfu can offer managed routing.

## 2026-12-07 · Standard Webhooks source fixtures and note registration

The documented Granola, incident.io and Fathom payloads use the shared
Standard Webhooks verifier. Granola verifies that its signed header and body
IDs match, and the registration request selects one explicit note scope.
Fathom supplies a stable delivery ID and no signed event type. Its fixture
qualifies verification. Live registration and delivery still need owner access.

## 2026-12-07 · Query webhook challenges

The receiver holds an endpoint verification token distinct from the delivery
signing key. It echoes a single challenge only after checking that stored
token and each declared query condition. The two dormant Meta definitions
describe the same query handshake. Checkfu token custody, public GET routing
and live app setup are separate gates.

## 2026-12-07 · Signed Page messages and opted-in recipients

A signed batch can identify its event by a configured key in each item.
Two matching keys leave the event type unset. Boolean echo markers use the
same channel filter as other catalogs. The Page credential verifies the Page
and the opted-in recipient with separate reads. Profile checks request only
the recipient identifier and require Meta's Advanced Access feature.
An owner Page is still needed to register and exercise the live callback.

## 2026-12-07 · Signed event names and delivery receipts

Some sources use different signed fields for different events. The optional
fallback must be covered by every verifier, and a present primary field takes
precedence. GitLab's informational event header and legacy plain-text token
do not affect the signed adapter. Render uses the same signed event ID in the
header and its body, and its create response returns a signing secret.
Owner accounts are still needed to verify live creation and delivery.

## 2026-12-07 · OpenAPI documents for individual actions

A host can request one named action when a full vendor specification exceeds
its import limits. A JSON POST requires explicit selection and uses the YAML
input, media, and status declarations. The default projection stays read-only.
GitHub issue creation and Slack message sending exercise the same projection.
Credential and write authorization remain with the host.

## 2026-12-07 · Signed integer webhook identifiers

A source can declare an account or delivery ID as a positive safe JSON
integer. The verifier checks that every signature covers the field and returns
the decimal string used for account matching. ClickFunnels V2 uses this
format for its signed workspace ID. Its registration uses a workspace-scoped
path and the signing secret returned by the create request.

## 2026-12-07 · Signed 64-bit routing keys

A signed routing field declared as `positive_int64` uses the original JSON
number token and returns its decimal text. GoTo Webinar sends organizer keys
above JavaScript’s safe integer limit. Adjacent IDs must stay distinct because
they can identify different incoming bindings. The ordinary parsed payload and
existing `positive_integer` fields keep their current behavior.

## 2026-12-08 · ISO timestamps and decimal account IDs

The HMAC interpreter checks calendar-valid timestamp headers with an explicit
offset. It uses the original header text when computing the signature. Box
appends the header to the request body and Zendesk prepends it. The receiver
chooses the freshness window when the vendor delegates that decision.

A source can explicitly accept a 64-bit number or a canonical decimal string
as the same signed routing key. Zendesk uses quoted IDs in messaging metrics
and numeric IDs in other event families. Live delivery and retry timestamp
behavior still need owner verification. Managed Box creation also needs to
bind the webhook ID returned by registration.

## 2026-12-08 · HEAD reachability before signed deliveries

A sender can check whether an already configured callback answers HEAD.
The protocol helper gives that exact empty request an empty acknowledgement.
The host must establish callback ownership before it can use this response.
The probe cannot supply a secret or event. Signed delivery tests continue to
run on the raw payload and shared verifier for each catalog definition.

## 2026-12-08 · Event types from signed JSON object shapes

Catalog rules can infer an event from signed object fields and an exact
string discriminator. GitHub issue relationships can omit the related issue,
so the issue rule also requires an action documented for the ordinary issue
family. The GitHub and Linear delivery receipts keep their existing IDs.
Routing comment threads still needs a separate account and reply binding.

## 2026-12-08 · Replies bound to a private resource

Some senders identify the conversation with a signed chat ID. The resource
binding reads that exact chat with the reply credential and matches the returned
ID and privacy fields. Replies stay under the same chat path. The Linq recipe
uses its 30-minute automatic retry window. Owner-backed manual replay remains a
separate check.

## 2026-12-08 · Promote CoinGecko into the hosted integration list

Move CoinGecko from the reserve to rank 390. Its Pro API has a protected usage
read with a status-only check. A successful check uses a plan credit. Leave
Obsidian available as an unranked catalog definition for its desktop CLI and
Headless Sync. Both require a local vault setup, and no hosted API, webhook or
MCP setup has been established.

## 2026-12-08 · Pin shared comment replies to the checked author

A shared channel uses a signed conversation coordinate and a credentialed
read that returns its organization, the thread, and the reply author.
GraphQL documents stay fixed and address and text values use mapped JSON
variables. The host checks the author before replying and ignores that
author's signed messages to avoid reply loops.

### Account filtering with keys issued per registration

Some subscription APIs cannot take the account identifier that appears in signed
events. A recipe can declare `account_via_signing_key: true` when the provider
issues a distinct HMAC key for each registration. The recipe must require a
selected signed account, an inactive create receipt bound to the callback and
events, key lookup by the returned registration ID, staged activation and removal.
The owner-entered account remains a filter on signed fields. Before any delivery
can run, Checkfu must install the exact registration's key from the same credential
route and confirm activation. Never use this field for a key shared across an app
or tenant. [Zendesk signing-key lifecycle](https://developer.zendesk.com/documentation/webhooks/verifying/).

### Read message resources when signed form fields are ambiguous

A signature over sorted form names and values without delimiters authenticates
the canonical string. Different layouts can share that string. For channels
that document a message read, a signature may permit a bounded resource lookup
using one untrusted form locator. The host supplies the account and recipient
and attaches its own scoped credential. Only the response supplies message
content and identity after exact account, recipient, ID, direction and age
checks. The form supplies no routing identity or text. This package change
does not enable Checkfu channel setup; the host must wire custody, arrival
deduplication and scoped replies first. [Documented message read](https://www.twilio.com/docs/messaging/api/message-resource#fetch-a-message-resource).

### Read chat messages from the resource named by a notification

The Bot Framework bearer token proves the connector and intended bot. It does
not supply a signature over the Activity body. We have no tenant evidence that
an Activity ID can safely identify the same Graph message. The Teams YAML
instead describes basic Graph channel-message notifications and an independent
GET on Graph. The registration's token, ID, tenant and selected channel must
match before the host can read a locator. Only the credentialed read can supply
identity and content. The package describes a delegated identity read and a
reply to that same root. Checkfu must perform those reads and writes with the
pinned Vault credential, handle the subscription lifecycle and demonstrate the
owner's selected channel before the catalog advertises channel setup.
[Basic Graph notifications](https://learn.microsoft.com/en-us/graph/teams-changenotifications-chatmessage#notifications-without-resource-data).
[Graph message resource](https://learn.microsoft.com/en-us/graph/api/chatmessage-get?view=graph-rest-1.0).

### Resource notification registration and lifecycle

A resource-backed channel may declare its subscription collection, create and
renew bodies, receipt fields, and lifecycle events in YAML. The package
prepares requests and checks receipts. The host creates a pending nonce before
calling the provider and binds the receipt to the selected resource, delegated
identity, and both callbacks before admitting delivery. The provider's POST
challenge is an echo on those exact pending paths. Notification and lifecycle
rows use a separate registration secret. Teams emits reauthorization and
removal events for channel messages. The format also accepts resync events
for resources that document them.
[Subscription resource](https://learn.microsoft.com/en-us/graph/api/resources/subscription).
[Validation callbacks](https://learn.microsoft.com/en-us/graph/change-notifications-delivery-webhooks).
[Lifecycle event coverage](https://learn.microsoft.com/en-us/graph/change-notifications-lifecycle-events).

### Require an idempotency key on a declared channel reply

A direct write may declare `reply.idempotency_key: true`. The package validates
and attaches the standard header using the host's stable reply identifier.
The host owns the identifier, retry policy, and credential. The request builder
refuses an absent key or a collision with a configured API or credential header.
Photon documents the key on message creation. Its channel also needs a signed
project and sender binding, plus an approved installation for live verification.
[Photon reply request](https://photon.codes/docs/beta/get-started/send-messages).

### Credential checks for resources hidden from anonymous requests

A credential check can opt into HTTP 404 as an anonymous denial when the
authenticated response has an exact expected value. An exact expectation lets
the same check refuse a public response or a success reply for a different kind
of resource. A regular anonymous-denial check accepts HTTP 401 and 403.
[Docker Hub repository API](https://docs.docker.com/reference/api/hub/latest/operations/GetRepository/).

### Settings in a POST credential read

A declared setting can supply a top-level JSON field. Literal fields and
credential fields keep their existing behavior. LiveChat uses this for its
agent read and offers the vendor-issued Base64 credential for hosts that store
one secret. The raw username and password are available as a separate form.
[LiveChat Get Agent](https://platform.text.com/docs/management/configuration-api/v3.5#get-agent).
[Text personal access tokens](https://platform.text.com/docs/authorization/personal-access-tokens).

### Declared query values in selected API reads

A named read can project a documented literal query parameter as a required
OpenAPI string constant. A query parameter whose value is exactly its own
input template becomes a required input. The compiler rejects ambiguous
bindings, duplicates, and collisions with other inputs. The generated catalog
distinguishes individually projectable actions from aggregate or linked
documents. Checkfu supplies literal values in the workflow editor and must
reject changes before transport.

## 2026-12-11 · Sign-in facts from an OpenAPI document

`fromOpenApi` reads the facts a sign-in form needs from a vendor's OpenAPI
document: the base address and its variables from `servers`, and credentials
from the security schemes and the top-level `security` list. It returns a
private definition that has passed `validateDefinition`, or null. Converting
operations to tools stays in the host, and the function never reads `paths`.
The address check for a published descriptor is shared with `fromRegistryEntry`.

A query parameter is now a member of the closed set of credential placements,
beside a header, Basic authentication, and a path segment. OpenAPI documents
describe API keys sent this way, and the format previously had no way to record
that. `credentialQuery` returns the parameter, and the host appends it.

An `openIdConnect` scheme becomes the new `openid_connect` credential type.
The `discover` address of `oauth_discovered` is a protected resource where MCP
authorization discovery starts. An OpenID Connect address is the provider's
metadata document, so it has its own field, `metadata_url`.
[Security Scheme Object](https://spec.openapis.org/oas/v3.1.0#security-scheme-object).

## 2026-12-11 · Indexed providers come from models.dev

A second provider tier is imported from models.dev, a community-maintained
registry whose repository is MIT licensed. `fromProviderEntry` accepts an entry
only with a fixed public HTTPS address and a client package that names one of
three wire formats; `indexedProviders` lists those that answered a
credential-free probe. An indexed entry never reuses a curated id, and never
sits on a curated provider's route host, domain or their subdomains, so it
cannot override or imitate a curated one (principle 8). Model metadata changes
daily, so it is not shipped: a host reads it from a feed entry at run time with
`providerEntryModels`. Shipping a snapshot of models and prices was the
alternative; it would be stale between releases and many times the size.

## 2026-12-11 · Inference responses are classed by the vendor's type and code

`readOutcome("inference", response, { format })` reads a model provider's
error object and returns the same `Outcome` union as the other surfaces, with
three new members: `quota_exhausted`, `context_overflow` and `too_large`. A
host needs these apart from `rate_limited` and `rejected` because the next
step differs: stop and tell the owner, compact the conversation, or send less.
The alternative was a second function with its own union; one union keeps a
host's retry code in one switch.

The code decides first, then the type, then the status. A 2xx is `ok` and its
body is never read or copied, because it may be a stream. An error event
inside a 2xx stream is therefore not classified. A body that is not a JSON
object, or is over 64 KiB, is classed by status alone.

Messages format. The type is `error.type` and the code is
`error.details.error_code`. A 429 `rate_limit_error` with
`enforced_spend_limit_reached`, `contract_spend_limit_reached` or
`linked_organization_spend_limit_reached` is `quota_exhausted`, as is
`billing_error` or a 402; `ramp_limit_exceeded` stays `rate_limited`. The
vendor documents no type or code for a prompt over the context window, only a
400 `invalid_request_error` whose message is "prompt is too long". That phrase
is the one place message text is matched. A 400 for a spend limit the owner
set is also told apart only by its message, which the vendor says not to match
in code, so it is `rejected`. `x-should-retry` is not read.
[Errors](https://platform.claude.com/docs/en/api/errors) ·
[Error details](https://platform.claude.com/docs/en/api/$shared#error_details) ·
[Rate limits](https://platform.claude.com/docs/en/api/rate-limits) ·
[Context window overflow](https://platform.claude.com/docs/en/build-with-claude/context-windows#context-window-overflow-behavior)

Responses and Chat Completions formats. The type is `error.type` and the code
is `error.code`. The type `insufficient_quota`, or a code of
`credit_balance_exhausted`, `organization_spend_limit_exceeded`,
`project_spend_limit_exceeded`, `api_key_spend_limit_exceeded` or
`organization_usage_limit_exceeded`, is `quota_exhausted`. `slow_down` and
`rate_limit_exceeded` are `rate_limited`, `server_is_overloaded` is
`unavailable`, and `model_not_found` is `not_found`. `context_length_exceeded`
is `context_overflow`; the vendor lists that code for a failed agent turn and
not for these two endpoints' HTTP errors. A dead key has no documented code,
so every 401 is `credential_dead` and carries whatever code the body gave;
this includes a 401 for an address outside the IP allowlist.
[Error codes](https://developers.openai.com/api/docs/guides/error-codes) ·
[Rate limits](https://developers.openai.com/api/docs/guides/rate-limits) ·
[Turn errors](https://developers.openai.com/api/docs/guides/agents-api/errors#turn-errors)

Neither vendor documents a `retry-after-ms` header, so only `Retry-After` is
read, with the existing 24 hour bound.

## 2026-12-12 · Encoded path segments, delivery IDs and settings in channel replies

Email and Viber needed three additions to the channel template language. None
is specific to a vendor.

A reply or typing path can use `{address.thread}` as a whole segment. The
strict segment rule (letters, digits, dots, underscores and hyphens) stays the
default. A definition opts in to percent-encoding with `encoded_path: true`.
The rule was not replaced, because encoding is only as safe as the vendor's
router: a server that decodes `%2F` before routing would read an encoded
separator as a real one. The strict rule also keeps mistyped coordinates away
from definitions whose identifiers never need encoding. With the option, a
value becomes exactly one segment and cannot add a `/`, `?`, `#` or
dot-segment. Empty values, `.`, `..`, control characters, unpaired surrogates
and values over 256 characters are refused.

A message `id` can be `{delivery.id}`. The verified delivery ID already keeps
a 64-bit number as exact digits, and the parsed JSON body cannot. Only the
message ID may use it, and only alone.

A reply body can read a declared non-secret setting. Viber requires a sender
name on every message, which is the owner's choice and not a vendor fact.

AgentMail is the email channel. Its signature covers a body that carries the
text, the thread and the message. The conversation is the thread. The reply
target is the message, in the address's thread field, because AgentMail's
reply endpoint sets the reply headers itself. A host that keeps one session
per conversation keys it on the space. Resend stays out: its documentation
does not show the `email.received` payload, and the body needs a separate
read.
[AgentMail event](https://docs.agentmail.to/api-reference/webhooks/events/message-received.md) ·
[AgentMail reply](https://docs.agentmail.to/api-reference/inboxes/messages/reply.md) ·
[Viber callbacks](https://developers.viber.com/docs/api/rest-bot-api/#callbacks)

## 2026-12-12 · Test doubles built from definitions

A host tested each channel and credential against a fake vendor written by
hand. `/testing` now builds those doubles from the definition, so a new
definition needs no new test code in the host.

`signedChannelDelivery` inverts a channel's own templates: it writes the
message, the event name, the account and the delivery ID where the definition
reads them, then signs the bytes. It returns the message the library will
read, because a definition can compose an ID from the address. It signs with
an HMAC, a Standard Webhooks key or a shared token in a header. Ed25519 and
JWT deliveries return `asymmetric_signature`: the definition holds no private
key, and signing with a generated one would test the generator.

`fakeService` matches a request against the definition's check and reply. It
looks for the credential only where the definition places it: headers, Basic
authentication, a query parameter, a path segment, or the check body. A
credential the definition gives no placement is accepted when it is
configured. The handler is a function over `Request`. The host passes it as
`fetch`, so the library still opens no connection.

One test walks every catalog channel and every credential check. A definition
that cannot round-trip must be listed there with its reason. Discord is the
only entry: its interactions are not a `catalog` channel.

## 2026-12-12 · Effect labels for operations and tools

A host needs to know which calls an agent may make without asking. The label
is one of `read`, `write` and `destructive`, and it comes from data the caller
already holds. No rule names a vendor.

`operationEffect(method, operation?)` starts from the HTTP method. GET, HEAD,
OPTIONS and TRACE are the safe methods of
[RFC 9110 section 9.2.1](https://www.rfc-editor.org/rfc/rfc9110#section-9.2.1)
and read. DELETE is destructive. Every other method writes, including one the
function does not know.

One extension can change that label: `x-openai-isConsequential`, described at
<https://developers.openai.com/api/docs/actions/production>. That page says
`false` lets a user allow the operation always, `true` asks every time, and an
absent field treats GET as `false` and every other method as `true`. So a
boolean `false` makes a write a read, and a boolean `true` makes a read a
write. DELETE stays destructive, because the extension speaks about
confirmation and not about removal. No other extension is recognised; we found
none with a published meaning.

The path, summary, description and operation ID are never read. A search or
GraphQL request sent with POST is a write unless the document declares
otherwise. A wrong `write` costs a confirmation. A wrong `read` lets an agent
change something unasked.

The extension is a claim by the document's author. A host that does not trust
a document passes the method alone.

`toolEffect(tool, { trusted })` reads the annotations of the
[2025-11-25 schema](https://modelcontextprotocol.io/specification/2025-11-25/schema#toolannotations).
`readOnlyHint: true` is a read. Otherwise `destructiveHint: false` is a write.
Anything else is destructive, including a tool with no annotations: the schema
gives `readOnlyHint` the default false and `destructiveHint` the default true.
`idempotentHint` and `openWorldHint` do not change the label.

The same schema says clients "should never make tool use decisions based on
ToolAnnotations received from untrusted servers", and the
[tools page](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
says clients must consider annotations untrusted unless they come from trusted
servers. So `trusted` is false unless the host passes true, and without trust
every tool is `destructive` whatever it claims. We considered letting an
untrusted server raise its own label. There is nothing above `destructive` to
raise to, so the rule is one line: no trust, no reading of annotations.

## 2026-12-12 · OAuth sign-in facts for API credentials

73 curated services accept an OAuth credential on their API. `apiSetup` lists
only single-secret credentials, so a host could not offer those sign-ins
without reading YAML. `apiOAuth(source, settings)` now reports them.

It is a sibling of `apiSetup`, not a new member of its `credentials` list.
That list is typed as `{ id, label }`, `apiSetup` takes no settings, and it
returns null for a service without a base address, which one of the 73 lacks.

The library is still not an OAuth client. `apiOAuth` returns addresses, scopes,
the client authentication method, refresh facts, setup steps and the token
header. It builds no authorization address, no token request and no PKCE
value, and it reads no token response.

Addresses go through `integrationUrl`, the function that resolves a base
address, so a hostname setting is confined by the same choices and suffixes.
An option whose settings are missing or refused is returned with
`ready: false` and `needs`, the settings its addresses name. This matches
secrets, which `apiSetup` lists beside the settings they will need. Eight
services are in that state until the host gives a setting.

`clientSetup` is the `client.setup` list unchanged. `{redirect_url}` stays in
the text for the host to replace with its callback, as in `mcpSetup`.

The access token goes in `Authorization: Bearer` unless the `accepts` row has a
`send` rule. One service states another scheme, Zoho CRM
(<https://www.zoho.com/crm/developer/docs/api/v8/access-refresh.html>). We
checked six services whose other credentials use a different header. The
pages for ClickUp, Klaviyo, GitLab and Intercom show Bearer for OAuth tokens;
the Pipedrive and Figma pages we read do not show the header.

`client_auth` was absent from 33 of the 73. We added it to 28 from the vendor
page now recorded in each definition's `client_auth` source. Slack and Okta
are `client_secret_basic`: Slack recommends it and Okta makes it the default.
The other 26 show the secret in a form body. Five stay unstated and report
`clientAuth: null`: Square shows a JSON body, DigitalOcean and Basecamp show
query parameters, and the ServiceNow and Webflow pages show no request. None
of those is one of the three standard methods, so we did not pick one.

`fakeService` gained a vendor-side token address so a host can test its own
client. It is a fake vendor: it checks an authorization request's parameters,
issues a code, and answers the token address by the definition's
`client_auth`. It opens no connection, like the rest of `/testing`.

## 2026-12-12 · A chat channel can be proven by a vendor-signed token

Principle 4 says an event name, delivery id or account is fact only when the
proof covers the bytes it came from, and that a source proven by a shared
token says so. An earlier entry, "Read chat messages from the resource named
by a notification", kept Microsoft Teams out of the channel list for that
reason: the Bot Connector's token proves who sent the request and for which
bot, but it does not sign the body.

This entry makes one narrow exception. A `catalog` channel may be proven by a
vendor-signed JSON Web Token. The owner delegated this call; it was made on
that delegation. The principle's text is unchanged.

The exception is a property of the data, and the validator enforces it. A
token-proven channel must state:

- an HTTPS key address, the exact issuer, and `algorithm: RS256`. The
  verifier accepts no other algorithm, so an unsigned token and an HMAC made
  with the public key are both refused;
- `audience`, the credential that holds the host's own app or bot id. The
  host supplies the value when it verifies. It is never read from the request;
- `skew_seconds` and `keys_max_age_seconds`. We use the verifier's existing
  clock tolerance on `exp` and `nbf` and did not add a separate maximum age;
- how a one-to-one conversation is recognised, on every `direct` rule;
- how a mention of the bot is recognised, on every `shared` rule;
- when replies go to an address the delivery names: the hosts that address
  may use, and the claim that binds it.

Why this is safe enough. The body is treated as a shared-token body is: the
result has `proof: "jwt"`, no `account`, no files and no admission, and the
message fields are the vendor's statement over TLS, authenticated as coming
from the vendor for this bot. The one body value that decides where a
credential is sent, the service address, must equal a signed claim and sit on
a listed host. By default only one-to-one messages are admitted. A group or
channel message needs a mention of the bot's own account as the delivery
names it. There is no switch that skips verification: without a token, a
fresh key set and the audience, the receiver returns nothing.

The library still sends nothing and holds no keys. The host fetches the key
set with `webhookKeysUrl` and passes it in. We added no cache.

**Microsoft Teams.** Issuer `https://api.botframework.com`, keys at
`https://login.botframework.com/v1/.well-known/keys` (the `jwks_uri` of
`https://login.botframework.com/v1/.well-known/openidconfiguration`), RS256,
audience the bot's Microsoft App ID, five minutes of tolerance, keys at most
a day old, and the key's endorsements must include the activity's
`channelId`
(<https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-authentication>).
The token must carry `serviceurl`, equal to the activity's `serviceUrl` after
lower-casing and removing trailing slashes. Microsoft's page asks for a
match; the normalising is ours, since Microsoft writes the same address with
and without the slash.

Replies go to `{serviceUrl}/v3/conversations/{id}/activities`
(<https://learn.microsoft.com/en-us/azure/bot-service/rest-api/bot-framework-rest-connector-api-reference>)
with a bearer the host mints by client credentials for the scope
`https://api.botframework.com/.default`. The address is confined to four
hosts Microsoft lists
(<https://learn.microsoft.com/en-us/microsoftteams/platform/bots/how-to/conversations/send-proactive-messages>):
`smba.trafficmanager.net`, `smba.infra.gcc.teams.microsoft.com`,
`smba.infra.gov.teams.microsoft.us` and `smba.infra.dod.teams.microsoft.us`.
We left out the address for Microsoft's China cloud because we found no
Microsoft page that states it.

`conversationType: personal` is a direct message. `groupChat` and `channel`
are admitted when an entity of type `mention` names `recipient.id`
(<https://learn.microsoft.com/en-us/microsoftteams/platform/bots/how-to/conversations/channel-and-group-conversations>).
Messages whose sender has the role `bot`, or is the recipient itself, are
dropped. The message's `route` is the tenant id and its `space` the
conversation id, both claims of the delivery. A personal chat is one
conversation. We did not confirm from today's pages that a channel
conversation id always carries its root message, so `thread` stays empty.
The reply limit is 40,000 UTF-16 units, from Microsoft's advice to keep a
message within 80 KB counted as UTF-16
(<https://learn.microsoft.com/en-us/microsoftteams/platform/bots/build-conversational-capability>).

**Google Chat was left out** (superseded by the last paragraph of this entry). Its verification page
(<https://developers.google.com/workspace/chat/verify-requests-from-chat>)
does not support a safe definition in this library today:

- In the project-number mode the token is issued by
  `chat@system.gserviceaccount.com` and its keys are published only as X.509
  certificates, at
  `https://www.googleapis.com/service_accounts/v1/metadata/x509/chat@system.gserviceaccount.com`.
  The verifier reads JSON Web Keys. Reading certificates is a new family of
  code, and the page states no signing algorithm for us to pin.
- The endpoint-address mode is a Google ID token, which the verifier can
  check today with `email` and `email_verified`. It was not enough on its own
  because of the next two points.
- No claim in either token binds the request body, and the interaction event
  does not name the app's own account. A mention annotation says that some
  app was mentioned, so a mention of this bot cannot be recognised from the
  delivery.
- A reply is `POST https://chat.googleapis.com/v1/{parent=spaces/*}/messages`
  with a service-account token
  (<https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces.messages/create>).
  The catalog has no credential for it, and a channel definition requires a
  reply.

**For hosts.** Send a reply with redirects refused (`redirect: "error"`), so
the bearer never follows a redirect to another host. Store a conversation's
address for later messages only from a delivery this library verified, never
from caller input. `channelReplyRequest` rechecks the address, but it cannot
know where a stored value came from.

`signedChannelDelivery` signs a token with a key pair from
`channelSigningKeys`, so the catalog-wide round trip covers Teams. Discord
stays on the allow-list.

**Update, 2026-12-12: Google Chat is a channel for direct messages.** Each
gap above was closed or narrowed as follows.

- Keys as certificates. `verify.keys_format: x509` says the key address
  serves key ids mapped to PEM certificates, and `readWebhookKeys` reads the
  host's response into the verifier's key set. It walks the DER certificate
  only as far as the SubjectPublicKeyInfo, with definite minimal lengths and
  a size bound, and accepts only the rsaEncryption key type; Web Crypto then
  imports the key. A document with any entry that fails is refused whole. The
  certificate's signature, names and dates are not read: trust comes from
  the HTTPS address, as with a key set. Google's page still states no
  algorithm, so the token header must say RS256 and anything else is
  refused. Google's response on 2026-12-12 held two 2048-bit RSA
  certificates.
- Only the project-number mode. Issuer exactly
  `chat@system.gserviceaccount.com`, audience the project number the host
  holds as the `project_number` credential, keys at most six hours old (the
  response's `Cache-Control` allowed about 6.5), five minutes of tolerance.
  The endpoint-address mode is not described, and neither are apps built as
  Google Workspace add-ons, which Google verifies differently. The events
  surface changed to match: event types are the interaction event's `type`.
- No body binding. No claim of the token covers the body, so the body is
  treated as for any token-proven channel: `proof: "jwt"`, no `account`, no
  files and no admission.
- Mentions. A `USER_MENTION` annotation names the mentioned user, and an app
  user has type `BOT`, but nothing tells the app its own user id. The User
  reference offers `users/app` only as an alias in requests, and the
  Membership reference documents `spaces/{space}/members/app` for user
  authentication only, so a host could not fill the setting from a
  documented source. Only direct messages are admitted: `space.singleUserBotDm`
  must be `true`, which the Space reference defines as a direct message
  between a Chat app and a single human, and which Google's own interaction
  sample reads. `spaceType: DIRECT_MESSAGE` was not used because it also
  covers messages between two people, and `type: DM` is deprecated. Messages
  whose sender has type `BOT` are dropped. The space is the part of
  `space.name` after `spaces/`, through a new `space_prefix` rule, so the
  reply path keeps the strict one-segment rule.
- Replies. `POST https://chat.googleapis.com/v1/spaces/{space}/messages` with
  `thread.name` set to the message's thread and the query
  `messageReplyOption=REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD`, so the reply
  lands in the same thread or, where that fails, starts one. Google says the
  thread is ignored in a space without threading. The bearer is minted by the
  host from the app's service account key for the scope
  `https://www.googleapis.com/auth/chat.bot`. No existing credential kind
  said that honestly (`client_credentials` is a different grant), so a
  `jwt_bearer` kind states the token address and scopes of an RFC 7523
  assertion; the library still mints nothing. A reply is at most 4,000 code
  points, within Google's 32,000-byte message limit.

No signed sample exists, so the checks run against a generated certificate,
and a live delivery and reply are pending.
[Verify requests](https://developers.google.com/workspace/chat/verify-requests-from-chat) ·
[Event](https://developers.google.com/workspace/chat/api/reference/rest/v1/Event) ·
[Space](https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces) ·
[User](https://developers.google.com/workspace/chat/api/reference/rest/v1/User) ·
[Membership get](https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces.members/get) ·
[Message](https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces.messages) ·
[Create message](https://developers.google.com/workspace/chat/api/reference/rest/v1/spaces.messages/create) ·
[Send a message](https://developers.google.com/workspace/chat/create-messages) ·
[App authentication](https://developers.google.com/workspace/chat/authenticate-authorize-chat-app) ·
[Service account tokens](https://developers.google.com/identity/protocols/oauth2/service-account)
