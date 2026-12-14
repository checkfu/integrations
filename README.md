# Checkfu Integrations

A standalone catalog and protocol library for model providers, MCP connectors, incoming webhooks, and channels. Hosts such as [Checkfu](https://github.com/checkfu/checkfu) use it to discover capabilities and verify protocol messages.

## Quick start

```sh
npm install @checkfu/integrations
```

Run these examples with Node.js 22 or Bun. They use sample values and prepare
requests for your application to send.

<!-- quick-start:start -->
### Prepare a model request

```js
import { providerRequest } from "@checkfu/integrations/providers"

const { baseURL, headers } = providerRequest("openrouter", "openai-completions", "example-key")
headers.set("content-type", "application/json")
const request = new Request(`${baseURL.replace(/\/$/u, "")}/chat/completions`, {
  method: "POST", headers,
  body: JSON.stringify({ model: "your-model-id", messages: [{ role: "user", content: "Hello" }] }),
})
console.log(request.method, new URL(request.url).pathname)
```

### Configure an MCP client

```js
import { credentialHeaders, mcpUrl } from "@checkfu/integrations/connectors"

const connection = {
  url: mcpUrl("linear"),
  headers: credentialHeaders("linear", "api_key", { token: "example-token" }),
}
console.log(new URL(connection.url).hostname)
```

### Verify a webhook

```js
import { generateWebhookSecret, signStandardWebhook, verifyStandardWebhook } from "@checkfu/integrations/webhooks"

const id = "example-delivery"
const timestampSeconds = Math.floor(Date.now() / 1000)
const payload = new TextEncoder().encode('{"type":"created"}')
const secrets = generateWebhookSecret()
const signature = await signStandardWebhook({ id, timestampSeconds, payload, secrets })
const headers = new Headers({ "webhook-id": id, "webhook-timestamp": String(timestampSeconds), "webhook-signature": signature })
const result = await verifyStandardWebhook({ headers, body: payload }, secrets)
if (!result.ok) throw new Error(result.reason)
console.log(result.id)
```

### Reply to a channel message

```js
import { discordReplyRequest } from "@checkfu/integrations/channels"

const request = discordReplyRequest("123", "example-interaction-token", "Done.")
console.log(request.method, (await request.json()).content)
```

### Define a private webhook

```js
import { fromForm } from "@checkfu/integrations/validate"

const source = fromForm("hmac_header", {
  id: "order-events", name: "Order events", domain: "orders.example.com",
  algorithm: "hmac_sha256", encoding: "hex", signature_header: "X-Webhook-Signature",
  event_path: "type", id_path: "id",
})
console.log(source.id)
```
<!-- quick-start:end -->

## Coverage

A capability is listed when the catalog describes it. Supported capabilities have a working adapter and evidence for the vendor protocol.

<!-- catalog-coverage:start -->
| Surface | Listed | Supported | Evidence |
| --- | ---: | ---: | --- |
| Ranked definitions | 500 | 500 | 0 remaining |
| Curated services | 501 | — | Vendor sources in definitions |
| Model providers | 12 | 12 |  |
| Indexed model providers | 273 | 273 | Unreviewed; credential-free probes |
| Curated MCP servers | 160 | 160 |  |
| Indexed MCP servers | 1494 | 1474 | Credential-free probes |
| Vendor webhook sources | 124 | 71 | Vendor SDK and documentation-based checks |
| Standard Webhooks | 1 | 1 | Reference implementation check |
| Webhook subscriptions | 47 | 47 | Documented create receipts |
| Subscription request fixtures | 47 | 47 | Exact HTTP method, destination, and body |
| Polling recipes | 20 | 20 | Vendor response fixtures |
| Polling services | 12 | 12 | Distinct services with a recipe |
| Services with an API base | 427 | 427 |  |
| Credential checks | 423 | 423 | Request and response fixtures |
| API actions | 384 | 384 | Request builders |
| Credential-free catalog probes | 424 | 374 | 6 suspect, 0 opted out |
| Linked OpenAPI documents | 69 | 69 | Import metadata |
| Channels | 15 | 15 | Vendor SDK and message examples |
| Guided custom surfaces | 5 | 5 | Package forms for MCP, polls, channels, providers, and webhooks |
| Executable catalog conformance | 810 | 810 | probe 315, contract 180, runtime 4, live 0 |
| Model provider evidence | 12 | — | sdk 0, example 0, openapi 0, probe 0, none 12 |
| API evidence | 476 | — | sdk 4, example 16, openapi 61, probe 145, none 250 |
| MCP evidence | 160 | — | sdk 0, example 0, openapi 0, probe 122, none 38 |
| CLI evidence | 10 | — | sdk 0, example 0, openapi 0, probe 0, none 10 |
| Webhook evidence | 125 | — | sdk 14, example 58, openapi 0, probe 0, none 53 |
| Polling evidence | 12 | — | sdk 0, example 12, openapi 0, probe 0, none 0 |
| Channel evidence | 15 | — | sdk 0, example 0, openapi 0, probe 0, none 15 |

SDK checks cover agentmail, beehiiv, bigcommerce, brandfetch, clerk, discord, github, linear, paddle, polar, resend, shopify, stripe.
Documentation-based checks cover airtable, ashby, bitbucket, box, calendly, canny, checkr, circleci, clickfunnels, customer-io, discourse, docusign, elevenlabs, exa, facebook-messenger, fathom, firecrawl, ghost, gitlab, gocardless, goto-webinar, grafana, granola, heroku, heygen, hibob, hugging-face, incidentio, instagram, intercom, lemonsqueezy, line, linq, loops, mindee, mux, okta, pagerduty, photon, pusher, quickbooks, razorpay, render, slack, smartlead, square, squarespace, tally, telegram, telnyx, toggl-track, twilio, typeform, vercel, viber, webflow, whatsapp, zendesk.
Sources awaiting vendor evidence include google-chat, microsoft-teams, notion.
<!-- catalog-coverage:end -->

YAML can derive webhook delivery IDs from a verified signature or from the
signed event without its send timestamp. The `webhookExceptions` export remains
available for compatibility.

## Install

The package includes JavaScript modules and TypeScript declarations for Bun and Node.js 22 or newer. It uses standard Web Crypto and Fetch APIs.

```sh
npm install @checkfu/integrations
# Or with Bun
bun add @checkfu/integrations
```

Every commit on `main` is published under the `next` tag, as the next patch version with the commit appended (`0.0.9-main-<commit>`). To try a catalog change before its release:

```sh
bun add @checkfu/integrations@next
```

## Browse the catalog

`@checkfu/integrations/catalog` exports the complete directory and indexes for providers, connectors, triggers, and channels.

```ts
import { catalog, catalogByKind } from "@checkfu/integrations/catalog"

const linear = catalog.find(entry => entry.id === "linear")
const channels = catalogByKind.channel
```

One service can appear in several indexes. Each entry lists the capabilities described in its YAML. Each entry has a typed export with endpoint, authentication, and source information where available. The discovery entries describe vendor capabilities. The runtime exports below contain the definitions and protocol helpers implemented by this package.

Andrew Lee wrote the original definitions from the vendors’ documentation. Each service and provider records the public vendor pages consulted and when they were reviewed.

## Read an individual definition

```ts
import slack from "@checkfu/integrations/services/slack"
import openai from "@checkfu/integrations/providers/openai"
import { validateDefinition } from "@checkfu/integrations/validate"

validateDefinition(slack)
const { header } = slack.reference.surfaces.events.verify
const routes = openai.reference.speaks
```

The per-definition shape may change before 1.0. See the [catalog format](docs/format.md) and [contribution guide](CONTRIBUTING.md).

## Providers

```ts
import { providerRequest, providers } from "@checkfu/integrations/providers"

const { baseURL, headers } = providerRequest("openrouter", "openai-completions", apiKey)
const { environment } = providers.openrouter
```

A provider can declare a different authentication rule for each inference format. Supply the API key and any required account or gateway settings. The package returns the address and headers. Your application makes the request.

```ts
import { modelsRequest, readModels } from "@checkfu/integrations/providers"

const request = modelsRequest("openrouter", apiKey)
const models = request === null ? [] : await readModels("openrouter", await fetch(request))
```

`modelsRequest` builds the provider's documented model list request, or returns `null` when the provider declares none. `readModels` returns each model's `id` and, where the vendor reports them, `name`, `contextWindow`, and `maxOutput`. It reads at most 8 MiB and 5,000 models.

Curated providers are the ones in `providers`, written from each vendor's documentation. A second,
indexed tier comes from [models.dev](https://models.dev): import `indexedProviders` from
`@checkfu/integrations/index`, pass a record to `indexedProvider`, and use the result with the same
three functions. `fromProviderEntry(json)` reads one registry entry directly, and
`providerEntryModels(json)` reads its model metadata, which the package does not ship. Indexed
entries are unreviewed: the registry is community-maintained, so label them as unreviewed and send
a key only to the record's `base_url`. An indexed entry never reuses a curated id or a curated
provider's host. The [registry source notes](catalog/index/SOURCES.md) describe how the list is
checked.

Use `forms.provider` and `fromForm("provider", values)` from `@checkfu/integrations/validate` to accept a customer's own provider: an HTTPS base address, an inference format, a bearer or named-header key, and an optional OpenAI-compatible model list. The same three functions accept the generated definition.


## Connectors

The catalog exports fixed and templated MCP connector addresses, credential instructions, and observed OAuth registration methods.

```ts
import { connectors, credentialHeaders, mcpUrl } from "@checkfu/integrations/connectors"

const url = mcpUrl("linear")
const headers = credentialHeaders("linear", "api_key", { token: signingToken })
const registration = connectors.linear.mcp.registration
```

Supply tenant or regional settings when the address requires them. Your application chooses the MCP transport, obtains credentials, and sends the requests. Use `credentialSend` if your host applies the credential rule when it sends. See [Linear's MCP documentation](https://linear.app/docs/mcp) for supported credentials and scopes.

Use `fromRegistryEntry(json)` to read an individual v0.1 MCP registry record
as a connector definition. It returns `null` if there is no fixed HTTPS remote.
The returned definition has the `indexed` tier, the declared transport, and a
credential hint. Your application supplies and governs any credentials.


Import `indexedConnectors` from `@checkfu/integrations/index` to browse
registry entries with an observed registration method and check date. The
[registry source notes](catalog/index/SOURCES.md) describe how the list is checked.
The `none` registration value means the probe observed a public handshake
and found no OAuth metadata. Tool calls can have separate access requirements.

Use `mcpSetup` to read a server's public credential choices. A one-field
header credential identifies the header name and whether to send a bare
token or a bearer value. Each choice can include documented `permissions`.
OAuth choices can include ordered `clientSetup` steps, such as registering
a callback or obtaining administrator approval. The host keeps credential values.

Use `forms.mcp` and `fromForm("mcp", values)` to configure a private HTTPS
MCP server. The form supports anonymous access, a bearer token held by
the host, and OAuth through the connector's discovery metadata. The same
`mcpSetup`, `mcpSetupUrl`, and connector helpers accept the generated
definition.

## Build API requests

`@checkfu/integrations/api` builds requests from service addresses, settings,
and action definitions. It returns credential placement instructions through
`credentialSend`. Hosts control credential access and send requests themselves.

Use `checkRequest` and `readCheck` to test the credentials a vendor API accepts.
When a read may be public, `check.require_anonymous_denial: true` requires
proof that it is protected. If `anonymousCheckDenialStatuses` returns a list,
send the credential-free GET to the same URL with redirects disabled. Attach
the credential only after a direct denial from that list, then pass the
denial status as the third argument to `readCheck`.
Use `include_not_found` for APIs that can mask a protected resource with 404.
These checks require an exact expected field in the authenticated response.
`actions` returns each documented tool's input schema, and `openApi` returns
the document address and vendor facts a host needs for importing tools.
`apiSetup` describes settings and checked single-secret credentials.
`actionDocument` offers a small OpenAPI document for compatible read actions.
Pass `{ action: name }` as its third argument to project one named action,
including a documented JSON write.

### Import an OpenAPI document

`fromOpenApi` reads a parsed OpenAPI 3 or Swagger 2 document as a private
service definition. The base address comes from `servers`, settings from server
variables, and the sign-in from the security schemes. It reads no operations.

```ts
import { apiSetup, fromOpenApi } from "@checkfu/integrations/api"

const url = "https://vendor.com/openapi.json"
const result = fromOpenApi(await (await fetch(url)).json(), { url })
if (result === null) throw new Error("Not a public HTTPS API.")
const { definition, unsupported } = result // schemes the format cannot express
const setup = apiSetup(definition) // settings and the document address
```

Call `allowedHosts(definition)` before saving it. For a credential sent as
`send: { query }`, `credentialQuery(definition, credential, values)` returns
the parameter to append to the request address.

## Poll for changes

`@checkfu/integrations/polling` builds requests for change feeds and timestamped
lists, then reads dated items and an opaque cursor. Use `pollSetups` to find a
service's recipes, settings and required credential. The first response
establishes the current time without replaying history. Persist the cursor
after accepting the page and pass it to the next request. The host owns the
clock, the secret, and the delivery schedule.

Use `forms.poll` and `fromForm("poll", values)` for a private HTTPS GET
endpoint. Describe the item list, ID, timestamp and query parameters. The
endpoint must return records in ascending timestamp order, accept an ISO 8601
time cursor and optionally link to the next sequential page. The host keeps the
bearer token apart from the definition and adds it using `credentialSend`.
Fixed non-secret query parameters, such as sorting, can go in the address.

## Read what a response means

`readOutcome` from `@checkfu/integrations/outcomes` turns a response into one class the host can act on, so the host never reads a vendor's error text. `token` reads an OAuth token endpoint, `api` a resource that takes a bearer credential, and `mcp` a Streamable HTTP MCP endpoint. [RFC 6749 §5.2](https://www.rfc-editor.org/rfc/rfc6749#section-5.2) · [RFC 6750 §3](https://www.rfc-editor.org/rfc/rfc6750#section-3) · [MCP session management](https://modelcontextprotocol.io/specification/2025-06-18/basic/transports#session-management)

```ts
import { readOutcome } from "@checkfu/integrations/outcomes"

const outcome = await readOutcome("token", response)
if (outcome.class === "credential_dead") {
	// Ask the person to sign in again.
} else if (outcome.class === "unavailable" || outcome.class === "rate_limited") {
	// Keep the grant and retry later.
}
```

`inference` reads a model provider's answer in the format named by `format`: `anthropic-messages`, `openai-responses` or `openai-completions`. A 2xx is `ok` and its body is never read, so an error event inside a stream is not classified. An error is classed by the vendor's error type and code, then by status: `credential_dead`, `denied`, `not_found`, `rate_limited`, `quota_exhausted` (out of credit or at a spend limit; a retry will not help), `context_overflow` (shorten the conversation), `too_large`, `unavailable` or `rejected`. [Messages errors](https://platform.claude.com/docs/en/api/errors) · [OpenAI error codes](https://developers.openai.com/api/docs/guides/error-codes)

```ts
const outcome = await readOutcome("inference", response, { format: "openai-responses" })
```

A refresh ends a grant only on a code listed in `deadGrantErrors`. A refused client (`invalid_client`) is reported as `client_misconfigured`, because a new sign-in does not fix it. On `api` and `mcp`, a 401 is `credential_expired` (refresh, then retry once), an `insufficient_scope` challenge is `scope_missing` with the scopes it names, and a 404 on an MCP request that carried a session id is `session_unknown`.

## Incoming events and channels

Use `verifyWebhook` from `@checkfu/integrations/webhooks` to authenticate a delivery. Pass the exact bytes, headers, and the current or previous signing secrets. Successful results contain the signed payload, identity fields, and a separate `claimed` object for unsigned metadata.

```ts
import { verifyWebhook } from "@checkfu/integrations/webhooks"

const body = new Uint8Array(await request.arrayBuffer())
const result = await verifyWebhook("github", { body, headers: request.headers }, signingSecret)
if (result.ok && result.event === "issues.opened") {
  await acceptIssue(result.account, result.id, result.payload)
}
```

For GitHub, the catalog infers event names for issue, pull request, and issue
comment payloads using documented signed fields. The event header remains
available in `claimed.event`. Use the trusted fields to route and deduplicate
deliveries. For Standard Webhooks, `verifyStandardWebhook` returns the signed ID.
Use `generateWebhookSecret` to provision a key and `signStandardWebhook` to sign a
delivery with the current and previous keys. In fixtures, `signedRequest` from
`@checkfu/integrations/testing` builds the raw bytes and headers for a supported
webhook. The [Discord channel](catalog/services/discord.yaml) uses signed
interactions, and its reply builder returns a request with manual redirect
handling. The host sends the reply.

A definition whose signature covers the raw JSON body can select a batch with
`batch: body`, `batch: body.events`, or a nested array path such as
`batch: body.entries.*.events`. `verifyWebhook` authenticates the delivery once
and returns an ordered `events` array, which can be empty. An event's metadata
can reference its item with `{event.id}` or its envelope with `{body.account}`.
The host routes and deduplicates each item using that item's signed metadata.

Use `manualWebhookSetup` from `@checkfu/integrations/webhook-setup` when an
operator supplies the signing secret and selects a signed event. It returns
the documented event names, whether a signed account is required, and any
vendor prerequisites. For a source that delegates freshness, call
`manualWebhookSetup(source, { timestampToleranceSeconds: 300 })` and pass the
same receiver limit to verification. Setups that need a different verification
mode, a challenge, or a receiver URL return `null`.

Private Ed25519 webhooks can also use the verifier. Define the hex
signature header and a separate timestamp header. Verification uses the
sender's public key and the exact timestamp followed by the original body.
Discord interactions use the same verifier.

For Square deliveries, pass the exact notification address registered with
Square as `{ receiverUrl }` in the verification options. The address comes
from the host binding and is authenticated together with the body.

For a verifier whose timestamp tolerance is declared as `host`, pass
`timestampToleranceSeconds` with the receiver's freshness limit. Verification
rejects the request if the host did not supply a limit.

For a private RS256 JWT webhook, `webhookKeysUrl` gives the key-set URL
and cache lifetime. The host provides keys it fetched from that URL, the
expected audience, and any values required by the definition. Verification
checks signature, issuer, audience, validity times, configured claims,
and key endorsements. A JWT authenticates its signed token claims. The verifier reports the request’s event and delivery ID as claimed metadata.

Use `explain` to diagnose a captured webhook request. It reports the configured
schemes, the body length, which proof headers are present, and the verification
result. It leaves out payload bytes, header values, claimed fields, and secret
material.

Use `@checkfu/integrations/channel-messages` to receive Slack and Telegram text messages and prepare replies. Slack normalizes direct messages and app mentions and reports the workspace from the signed event. Telegram proves possession of a receiver token, so scope its messages to the host's established receiver binding. `channelReplyRequest` returns the request and the credential ID the host needs to attach. [Slack Events API](https://docs.slack.dev/apis/events-api/) · [Telegram Bot API](https://core.telegram.org/bots/api)

Signed local Slack direct messages can carry hosted files, with or without a
caption. Each file carries a credential-free GET and names the bot credential
and `files:read` scope. The host authorizes the bound installation, scopes the
credential to `https://files.slack.com/files-pri/`, and keeps redirects disabled.
`readChannelFile` returns a direct download as a stream for the host to read
within its byte limit. The authored `files` mapping is also available to private
signed channels. [Slack file downloads](https://docs.slack.dev/messaging/working-with-files/#downloading-files)

Hosts that bind a Slack DM to a workspace installation can require
`delivery.admission`. It contains the signed delivery and app IDs, the
workspace and bot user from one installation, and a reply address whose thread
identifies the root message. The projection requires Slack's explicit
non-shared flag on an ordinary DM to a non-Enterprise bot installation.
Compare its installation with the
receipt from `channelCredentialCheckRequest` and `readChannelCredentialCheck`,
using the reply credential from the same workspace. The credential check
identifies the team and bot user. The signed callback supplies the app ID.
[Slack callback fields](https://docs.slack.dev/apis/events-api/#callback-field-overview) · [Slack bot credential check](https://docs.slack.dev/reference/methods/auth.test/)

Hosts own credential storage, replay protection, permissions, routing, and deployment. Each catalog surface describes what this library can provide to a host. [Standard Webhooks](https://www.standardwebhooks.com/) · [Discord interactions](https://docs.discord.com/developers/interactions/receiving-and-responding)

## Verify a private webhook

Use `defineService` to validate a private service definition before saving it.
Pass the resulting object to the same verifier used by catalog webhooks.

```ts
import { defineService } from "@checkfu/integrations/validate"
import { verifyWebhook } from "@checkfu/integrations/webhooks"

const service = defineService({
  format: 1, id: "private-hook", name: "Private hook",
  surfaces: { webhook: { setup: "import" } },
  reference: {
    domain: "hooks.example.com", categories: [], credentials: {},
    sources: { events: { read: "2026-12-07", from: ["https://hooks.example.com/docs"] } },
    surfaces: { events: {
      verify: { type: "hmac_sha256", encoding: "hex", header: "X-Hook-Signature",
        header_format: "sha256={signature}", signed_content: "{body}" },
      event_id: "{body.id}", event_type: "{body.type}",
    } },
  },
})

const result = await verifyWebhook(service, { body, headers }, signingSecret)
```

Supply the original request bytes and headers. Keep the signing secret in
your host. Use `validateDefinition(input, { issues: true })` to get a field and
message for a rejected definition.

## Use a private text channel

`receiveChannel`, `channelReplyRequest`, and `readChannelReply` also accept a
private service definition with webhook and channel surfaces. Use
`forms.channel` and `fromForm("channel", values)` to map incoming text,
conversation, sender, and thread fields and prepare a JSON reply to a fixed
HTTPS endpoint. Choose one of the guided webhook verifiers and supply the reply
bearer token separately at dispatch time. A signed webhook
routes only on an authenticated event name. The host owns the connection and
uses the credential ID returned with each prepared reply.

Render `forms.webhook` to guide setup for Standard Webhooks, a signature
header using HMAC, or a shared-token header. `fromForm` validates the field
values and returns a private service. Store the credential separately and
pass it only to the verifier. The round-trip test covers 49 curated
verification rules that use these fields.

```ts
import { fromForm } from "@checkfu/integrations/validate"

const source = fromForm("hmac_header", {
  id: "private-reports",
  name: "Private reports",
  domain: "reports.example.com",
  signature_header: "X-Reports-Signature",
  signature_prefix: "sha256=",
  algorithm: "hmac_sha256",
  encoding: "hex",
  event_path: "type",
  id_path: "id",
})
```

Use `allowedHosts(definition, settings)` to inspect outbound destinations
before saving a private definition. Supplied values use the catalog's hostname
rules. The result also identifies hostname settings still to resolve and
addresses that depend on OAuth discovery or an incoming delivery. The host
applies its destination policy before sending requests.

## Register webhooks

Use `subscriptionSetup(source)` to discover the required API credential and form
inputs, declared event choices, where the signing secret comes from, and whether
the vendor defines renewal or removal. This works for curated and custom
definitions and returns `null` for manual setup.

`@checkfu/integrations/subscriptions` builds and reads vendor registration
requests for GitHub, Resend, Airtable, Telegram, Mautic, Typeform, and Square. `subscribeRequest` returns a
`Request`, the ID of the vendor credential the host attaches, and whether
the host supplies, holds, or receives the signing secret. The host sends the
request, seals its secret, and schedules renewals if the response expires.

## Poll for changes

`pollSetups(source)` describes each recipe's inputs, endpoint settings, and
credential ID. `pollRequest(source, id, options)` builds the request without
credentials. Use those same options with `readPoll(source, id, response, options)`
and save the returned cursor after processing the page. The host owns scheduling,
credential attachment, and durable checkpointing. Start with a null cursor and
the same explicit `nowMs` for the first request and its response. For recipes
that declare a page size parameter, use a consistent `maxPageSize` to limit
the requested and accepted items per page.

## Contribute

```sh
git clone https://github.com/checkfu/integrations.git
cd integrations
bun install --frozen-lockfile
bun run verify
```

Edit one YAML file per service or provider. Start with [Linear](catalog/services/linear.yaml) for an MCP connector or follow an existing file in [catalog/providers](catalog/providers). Keep the filename and `id` in sync. Set a runtime provider endpoint to `null` to use the corresponding base URL from `reference.speaks`. Give it a URL when the reference does not describe that route. After editing YAML, run `bun run generate`, then run `bun run verify` and commit the YAML and generated files together so anyone can install directly from Git.

`bun run verify` checks generated source, rebuilds the distribution, runs the type checker, and tests under Bun and Node.js. Use `bun run test` for a fresh build and the Bun suite. Use `bun run test:built` or `bun run test:node` after an explicit build to exercise the existing distribution. CI installs the release tarball in clean Node and Bun projects and checks the public types, the MCP example, and signed event verification.

```sh
archive="$(npm pack --ignore-scripts --silent)"
bun run verify:installed "$archive"
```

Run `bun run generate --stale 365` to list vendor pages last reviewed more than a year ago. The report is sorted by review date.

Reference settings describe per-connection values such as a region, tenant host, or account identifier. Related caveats describe limits in the reference definition. Hosts supply the values and implement the corresponding setup.

Generation checks credential fields, HTTPS endpoint templates, and event verifier definitions. An invalid definition reports the field that needs attention. These checks establish structure. Vendor compatibility and credential permissions require separate verification.

For a new entry or route, include the vendor documentation for its endpoint and authentication in the pull request. Tests use no service accounts or API keys.

The integration order is providers, connectors for agent tools, triggers for incoming events, and channels for conversations.

[MIT](LICENSE)
