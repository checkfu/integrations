# Changelog

Each release increments the patch number by one. List removed or renamed ids,
fields, and functions under **Breaking**, along with migration instructions.

## 0.0.11

- Setup steps read the same in an API response, a terminal and any UI: every
  step says what to do at the vendor and which value to copy, never "the box
  below" or "connect". Duplicate copy steps for Docusign and Polar are gone.
- A setup step can be written as `{ text, when: always }` when it is still
  needed after the host registers the events address through `subscribe`; a
  step written as text is needed only for manual setup. `channelSetupSteps(channel,
  { registered, url? })` in `/channels` and `setupSteps(source, { url,
  registered? })` return the steps for either case, keeping `{events_url}` when
  no `url` is given. Once registered, Discord still needs its command, its
  install and User Install, LINE needs Use webhook switched on, and Telegram
  needs the bot added to a group (with privacy mode off to read every message).
- Discord's registration can be removed: `unsubscribeRequest` clears the
  application's `interactions_endpoint_url` with `null`. Viber's removal is
  confirmed only when its answer carries `status` 0. LINE takes only an HTTPS
  endpoint and has no request that clears it or turns Use webhook off, so its
  registration still cannot be removed with the channel's credentials.
- `subscriptionSetup` lists only the settings the registration requests read.
  Viber's `sender_name`, which only replies use, no longer holds up
  registration; ClickFunnels drops `workspace_id`, which registration takes as
  an input.

**Breaking**

- `WebhookDefinition.instructions` holds `{ text, when: "always" | "manual" }`
  steps instead of strings. Read steps through `setupSteps` or
  `channelSetupSteps`.

## 0.0.10

- Typing indicators for Messenger, Instagram, LINE, Microsoft Teams, Slack
  and WhatsApp, beside Telegram's. `channelTypingRequest` takes a third
  argument, `{ message }`, the id of the message being answered: WhatsApp's
  indicator is tied to it (and marks it read), and Slack's status needs a
  thread, so each returns null without it. LINE's loading animation works only
  in a one-to-one chat, so a group or room gets null. Discord has no rule: a deferred interaction already
  shows that the app is thinking. Google Chat, Viber, Linq, AgentMail, GitHub
  and Linear have no indicator a bot can send. A typing response is accepted
  on any 2xx when its rule reads nothing from it.
- Buttons. `channelActionRequest(source, address, { text, actions }, verified?,
  { idempotencyKey?, settings? })` posts a message with buttons, each
  `{ id, label, style?: "primary" | "danger" }`; `readChannelAction` reads the
  posted message id; `channelActionUpdateRequest(source, address, messageId,
  text, { settings? })` replaces the buttons with text, or is null where the
  vendor cannot edit; `readChannelActionUpdate` reads its response.
  `channelActionLimits(source)` reports `maxActions`, `maxLabel` (code
  points), `maxId` (UTF-8 bytes), `maxText` and whether `update` exists, and
  `surface.actions` in `channels` holds the same limits. A message past any
  limit is refused, never shortened. Slack, Telegram, Discord, Microsoft
  Teams, Google Chat, LINE, WhatsApp, Messenger and Instagram have actions;
  only Slack, Telegram, Discord, Microsoft Teams and Google Chat can edit.
- `receiveChannelDeliveries` returns presses as `actions` beside `messages`
  (`{ id, kind, sender, action, message, space, thread, route?, base?,
  acknowledgement? }`), verified as messages are; the field is absent when a
  delivery has none. `acknowledgement` is the JSON body the host returns to
  the vendor (Telegram answers the callback query in it). A Slack press is
  direct only in a channel whose id starts with D; Discord's edit goes to the
  press's original response.
  `receiveDiscordInteraction` returns `{ kind: "action", action }` for a
  button press, with `route` set to the application and the acknowledgement
  `{"type":6}`. Messenger and Instagram admit the `postback` event type.
- `channelAppManifest(channel, { name, eventsUrl, features? })` in
  `/channels` returns Slack's app manifest, with the bot scopes and events the
  channel's rules use, the messages tab, and interactivity for buttons, and a
  `createUrl` that opens Slack's create-from-manifest page. Other channels
  return null. Definitions gain `manifest` on a channel and on a message rule,
  and `scopes` on a channel request.
- Discord's interactions are a native webhook: `webhooks.discord` has setup
  instructions, verified against the Discord SDK. Discord, LINE and Viber
  register their events address with the bot credential through
  `subscribeRequest` (Viber can also remove it). Slack's instructions add the
  messages tab and interactivity, Discord's the install settings, and Google
  Chat's the app's visibility.
- Channel requests gain `json` (send JSON to an API whose other requests are
  forms), `requires` and `space_starts_with` on a typing rule,
  `space_starts_with` on a press rule, `{message}` as a path segment, and fixed
  query values with a comma. `apiRequest` takes `json`.
- Discord's definition drops its `handshake`: a generic handshake cannot return
  the PING body `{"type":1}`, which `discordInteractionResponses.pong` gives.

## 0.0.9

- Google Chat is a `catalog` channel for direct messages with the app. A
  delivery is proven by the token Google Chat signs as
  `chat@system.gserviceaccount.com` for the app's project number, which does
  not sign the body: the result has `proof: "jwt"` and no `account`. Spaces
  and group conversations are not admitted, because the app cannot be told
  its own user id to recognise a mention. A reply goes to the space's
  messages in the same thread, with a bearer the host mints from the app's
  service account key.
- **Breaking:** Google Chat's events are those of a Chat app that is not a
  Google Workspace add-on, in project-number mode. The `audience` credential
  (endpoint address and add-on service account) is replaced by
  `project_number`, and event types are the interaction event's `type`
  (`MESSAGE`, `ADDED_TO_SPACE` and so on) instead of add-on payload keys. A
  host that connected an add-on app reconnects it as a Chat app with the
  project-number audience.
- `verify.keys_format: x509` says the key address serves key ids mapped to
  PEM certificates. `readWebhookKeys(source, response)` reads the host's
  response from the key address, in either format, into the key set the
  verifier takes. A certificate document is refused whole if any entry is
  malformed, oversized, or not RSA. `webhookKeysUrl` reports the `format`.
- A credential of type `jwt_bearer` is a private key the host holds, such as
  a service account key file. The host signs an assertion with it and
  exchanges it at `token_url` for the listed `scopes` (RFC 7523). The library
  mints nothing.
- A channel request can carry fixed `query` parameters, and a message rule a
  `space_prefix` that the space value must begin with and that is removed.
- `channelSigningKeys` returns `keyDocument`, the document the key address
  would serve; for a certificate definition it is a generated self-signed
  certificate.
- Microsoft Teams is a `catalog` channel. A delivery is proven by the Bot
  Connector's signed token, which does not sign the body: the result has
  `proof: "jwt"` and no `account`. `receiveChannelDeliveries` takes the
  host's audience and fetched key set as `jwt`. One-to-one messages are
  admitted, group chat and channel messages only when they mention the bot,
  and messages from bots are dropped.
- A message can carry `base`, the service address its reply goes to. It is
  set only from a verified delivery whose token names the same address, on a
  host the definition lists. `channelReplyRequest` sends the reply there.
- Definitions gain `verify.audience`, `verify.address_claims`,
  `channel.base_hosts`, and `mention` and `skip_when` on a message rule. The
  validator refuses a token-proven channel that omits any fact its proof or
  admission rests on.
- `/testing` has `channelSigningKeys`, a generated key pair that stands in for
  a vendor's token signing key, and `signedChannelDelivery` signs a token with
  it. `fakeService` accepts a reply sent to a listed service host.
- `modelsRequest` builds a provider's documented model list request and
  `readModels` reads the response. Runtime provider records keep the
  `models` block.
- `forms.provider` and `fromForm("provider", values)` create a private model
  provider. `allowedHosts` reports a provider's model list host.
- `readOutcome` from `@checkfu/integrations/outcomes` classifies an OAuth
  token response, a bearer resource response, or an MCP response into one
  outcome: expired, dead, misconfigured client, missing scope, unknown
  session, denied, rate limited, not found, gone, unavailable, rejected, or
  malformed. The body stays readable.
- `readOutcome("inference", response, { format })` classifies a model
  provider's response in the `anthropic-messages`, `openai-responses` or
  `openai-completions` format by the vendor's error type and code, then by
  status. A 2xx is `ok` and its body is not read.

- `indexedProviders` in `/index` lists model providers imported from
  models.dev, each with its base address, wire format, first-seen date and
  last probe. `indexedProvider(record)` in `/providers` rebuilds a definition
  that `providerRequest` and `modelsRequest` accept, `fromProviderEntry` reads
  one registry entry, and `providerEntryModels` reads its model metadata.
  Indexed providers are unreviewed and never reuse a curated id or host.
- `fromOpenApi` in `/api` reads a parsed OpenAPI 3 or Swagger 2 document as a
  private service definition: the base address and settings from `servers`,
  and credentials from the security schemes. It lists the schemes it cannot
  express and reads no operations.
- A credential can be sent in a query parameter with `send: { query: name }`.
  `credentialQuery` returns the parameter, and `checkRequest` adds it when
  given the secret.
- The `openid_connect` credential type names an OpenID Connect provider's
  metadata document in `metadata_url`. `allowedHosts` reports it as a host and
  as a discovery address.
- Instagram is a catalog channel for apps that use Instagram Login. It
  verifies the app-secret signature, maps signed direct text messages, and
  prepares a text reply through the account that received the message.
- A channel request path accepts `{address.thread}` as a whole segment. With
  `encoded_path: true` every substituted segment is percent-encoded, so an
  identifier such as an email address or a Message-ID can be a path segment.
  `apiRequest` takes `encodedSegments` for a path built that way.
- A channel message `id` can be `{delivery.id}`, the verified delivery ID.
- A reply body can read a declared setting as `{settings.id}`.
  `channelReplyRequest` takes `settings` in its fifth argument and uses them
  for the API address as well.
- AgentMail is a catalog channel for email. The conversation is the signed
  thread, and a reply goes to the signed message so AgentMail threads it.
- Viber is a catalog channel. Its published callback signature verifies, and
  a message keeps its 64-bit `message_token` as its ID.

- `@checkfu/integrations/testing` builds test doubles from definitions.
  `signedChannelDelivery` returns a signed delivery `Request` for a catalog
  channel and the message the library reads back from it.
  `channelHandshakeRequest` builds a source's activation request.
  `fakeService` is a fetch-shaped handler that answers a definition's
  credential check and channel reply, refuses a missing or different
  credential with 401, and records accepted calls. None of them opens a
  connection.

- Effect labels say which calls read and which change something, so a host can
  decide from data which calls need confirmation. `operationEffect` in `/api`
  labels an OpenAPI operation `read`, `write` or `destructive` from its HTTP
  method and one documented extension. `toolEffect` in `/connectors` labels an
  MCP tool from its annotations, and only for a server the host trusts. Each
  tool that `actions` returns now carries its `effect`.

- `apiOAuth` in `/api` reports the OAuth sign-in facts of each OAuth credential
  an API accepts: the authorization and token addresses resolved from
  settings, scopes, the client authentication method, refresh facts, the
  vendor's app setup steps and the header that carries the access token. An
  option whose settings are missing or refused comes back with `ready: false`
  and the settings it needs. The library still builds no OAuth request.
- 28 definitions now state `client_auth`, each from the vendor page recorded
  under its `client_auth` source. The validator refuses an unknown
  `client_auth`, a `refresh.url` that is not HTTPS, and an OAuth `send` rule
  that is not one header with one placeholder.
- `fakeService` in `/testing` takes an `oauth` client per credential. It then
  answers the definition's token address for the `authorization_code` and
  `refresh_token` grants, accepts the access tokens it issues, and offers
  `authorize` and `revoke`.

### Breaking

- `Outcome` has `quota_exhausted`, `context_overflow` and `too_large`
  members, and `OutcomeSurface` has an `inference` member. Code that switches
  over either must handle the new members. The `token`, `api` and `mcp`
  surfaces never return the new classes.
- `CredentialSend` has a `query` member and `CredentialDefinition` has an
  `openid_connect` member. Code that switches over either must handle the new
  member. `credentialHeaders` returns no header for a query placement, so a
  host that sends such a credential must also call `credentialQuery`.
- A provider `format` must be one of the four inference formats, and a
  `models` block accepts only its documented keys. Correct or remove other
  values in a private provider definition.
- `fromForm` returns a provider definition for `"provider"`. Code that
  passes a `GuidedFormKind` variable receives `Definition`; narrow the kind
  to keep `ServiceDefinition`.

## 0.0.8

- Hosts can build a bounded OpenAPI document for one named catalog action.
  JSON writes require explicit selection.
- A webhook can expose a signed positive integer as an account or delivery ID.
  The result contains its decimal string.
- The release archive check runs the README quick start in Node and Bun and
  checks package metadata and TypeScript entry points.

## 0.0.7

### Added

- The curated catalog covers 285 services and 293 ranked targets. The separate
  dated MCP index lists 1,494 endpoints. Use the catalog's capability flags and
  each definition's `reference.gaps` for qualification status.
- Shared request and receipt helpers cover API credential checks and actions,
  OAuth discovery, webhook registration, and 18 polling recipes across ten
  services.
- Signed Slack and Discord channel helpers and Telegram message and typing
  requests. The library returns network requests for the host to send with its
  own credential custody.
- Standard Webhooks signing, generated secrets, and signed request fixtures
  under `/testing`.
- The Standard Webhooks verifier accepts unprefixed base64 keys alongside
  `whsec_` secrets. Both forms require 24 to 64 decoded key bytes.
- Published examples or SDK fixtures cover 30 vendor webhook sources. Beehiiv
  and BigCommerce use the signed payload's event ID for deduplication.

### Breaking

- Use `webhookHandshake` with the source and request in place of
  `readNotionChallenge`. A captured setup token is returned as `{ secret }`.

- Provider authentication and base addresses are per inference format. Use
  `providerRequest` or read the provider's `routes` in place of `auth` and
  `endpoints`.

- The package ships typed definitions through `/services/<id>` and
  `/providers/<id>`. Read those imports in place of bundled YAML.

- Use `verifyWebhook` or `verifyStandardWebhook` from `/webhooks`. The old native
  and generic verifier exports and the `/triggers` entry point were removed.
- Route using authenticated fields. Unsigned provider metadata is in `claimed`.
- Catalog entries no longer include a repository `source` URL. Read the vendor
  pages and dates in a definition's `reference.sources`.

## 0.0.6

### Breaking

- Removed the tool catalog search entry point. Use the catalog and apply any
  search or ranking in the host.

[GitHub release](https://github.com/checkfu/integrations/releases/tag/v0.0.6)
