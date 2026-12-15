# Catalog definition format

The catalog contains one YAML file per service or provider. The same fields
are available as typed JavaScript objects through the per-definition exports.

## Identity and sources

- `format` is the format number. The current value is 1.
- `id` is a lowercase identifier and matches the filename.
- `name` is the vendor's product name.
- `reference` holds the vendor facts. Its `domain` is the vendor's domain.
- `categories` lists the service tags accepted by the catalog validator.
- `sources` maps an area to vendor URLs in `from` and the review date in `read`.
  `quote` can record a short passage supporting a security-sensitive fact.
- `gaps` describes an unverified or missing capability. Each record uses
  `surface`, a reason identifier in `needs`, and the explanation in `detail`.
- `probe`, set to `false`, keeps the service out of the weekly credential-free probes
  (`scripts/probe-catalog.mjs`). It requires `probe_reason`, such as the
  vendor's request not to be probed.

## Credentials and settings

- `credentials` maps credential IDs to a `type`, a display `label`, and optional
  `permissions`.
- Secret credentials list `fields`. Each field has an `id` and `label` and may
  provide `help`, `pattern`, `placeholder`, or a `secret` flag.
- `two_secrets` describes a credential with two independently issued values.
- OAuth facts use `authorization_url`, `token_url`, `authorization_params`,
  `client_auth`, `scope_separator`, and `scopes`. A `client` block describes app setup through its `setup` list. `discover` and `registration` describe discovery and registration.
- `client_auth` is `client_secret_post`, `client_secret_basic` or `none`. Leave
  it out when the vendor's pages do not show a standard method. An OAuth
  credential the API accepts carries its access token as `Bearer` in the
  `Authorization` header unless its `accepts` row gives a `send` rule, which
  must be one header with one placeholder. `apiOAuth` reports these facts with
  the addresses resolved from settings.
- A `jwt_bearer` credential is a private key the host holds, such as a
  service account key file. It gives `token_url` and `scopes`: the host signs
  an assertion with the key and exchanges it at `token_url` for an access
  token (RFC 7523), then sends that token as the `accepts` row says. The
  library mints nothing. Send the assertion only to `token_url`, never to an
  address named inside the key file.
- An `oauth_discovered` credential starts discovery at the protected resource in
  `discover`, such as an MCP server. An `openid_connect` credential names the
  provider's published metadata document in `metadata_url`. The host reads the
  authorization and token addresses from that document.
- A `refresh` block can give its `url`, `default_lifetime_seconds`,
  `include_redirect_uri`, and whether the token `rotates`.
- `settings` contains non-secret fields. A `default`, `host` rule, or named
  `choices` can be supplied. Each choice records its `value`, `label`, `hosts`,
  and which `surfaces` it applies to.
- A host rule may restrict `suffixes` or mark the hostname `owner_named`.
- Shared options for discovered OAuth clients are declared in
  `catalog/oauth-authorization.yaml`. One entry names the fixed curated MCP
  services, issuer, authorization endpoint, browser parameters, and vendor
  source. `mcpAuthorizationOptions` returns the extra fields only for the
  matching server, issuer, and endpoint. The host adds fields that the OAuth
  client has left unset. The generator accepts only the source-checked
  `access_type=offline` extension. Standard protocol parameters such as the client ID,
  redirect URI, state, scope, resource, and PKCE stay with the OAuth client.
- A surface's `accepts` list refers to a declared `credential`. Its `send`
  instructions place a value in a `header`, additional `headers`, a `path`
  segment, a `query` parameter, or `basic` authentication with a `username`
  and `password`.
- `send: { query: api_key }` names the one query parameter that carries the
  credential's single secret. The name uses letters, digits, `_`, `.`, `~`
  and `-`, up to 64 characters, and stands alone in `send`.
  `credentialQuery(source, credential, values)` returns the name and value for
  the host to append to the address, and `credentialHeaders` returns no header.
  `checkRequest` adds the parameter when the host passes the secret as its
  fourth argument. Provider inference routes, model lists, and
  `require_anonymous_denial` checks do not accept this placement. A secret in
  an address can reach logs, so prefer a header where the vendor offers one.

## Service surfaces

- The `api` surface describes the API `type`, `base_url`, `url`, OpenAPI
  `description` and `more_descriptions`, request `body` format, and `headers`.
  `document_base_url` overrides the API base for imported OpenAPI operations.
  For wide documents, set `document_operations` to the initial operation names
  accepted by the importer. Use the names shown in the tool preview and verify
  that the selection compiles against the linked document. `apiSetup` returns
  the selection as `documentOperations` when declared.
  Set `document_response_schemas` to `false` with an explicit selection when its
  response definitions exceed the import budget. The host can omit the
  response annotations while validating and compiling the full selected request.
  For a published standalone Path Item, set `document_path_item` with
  its full request `path` and its source `openapi` version. Use
  `document_omit_query_parameters` to leave deprecated optional query
  arguments out of the selection. The importer refuses a required parameter
  named by that list.
  `reads`, `writes`, and `refused` record access and response behavior.
- `check` describes a relative `GET` or `POST` credential read and any expected
  response in the `expect` mapping. Unknown check fields are rejected when the
  definition is loaded. The `account` and `name` templates read the identity
  using the same dotted JSON paths as `response_fields`. A numeric path segment
  selects an array item, as in `{data.0.id}`. When `account` is declared, the
  response must provide its identifier.
  Set `response_type` when the check must return a top-level JSON `array`
  or `object`. An empty array can confirm a successful authenticated list.
  `response_fields` lists fields that must be present in a successful response.
  Null fields and blank strings do not satisfy this check. Use dotted paths for nested
  fields. Each segment may contain letters, digits, underscores, hyphens,
  dollar signs, or colons, as they appear in the original response.
  Set `require_anonymous_denial` to `true` when a resource could be public. The
  host first sends the same GET without credentials or redirects and requires
  HTTP 401 or 403 before attaching credentials. This option supports only
  header credentials and a request without preset headers.
  Use `include_not_found` to also accept HTTP 404 where an API hides a
  protected resource. Declare an exact scalar `expect` field to verify the
  authenticated response identifies the intended kind of resource.
  A documented POST credential read can declare a fixed JSON `body`. The
  interpreter sends its values literally. Use `body_settings` to map
  additional top-level JSON fields to declared non-secret settings. The interpreter
  validates each setting and keeps these fields separate from literal and
  credential body fields.
  Use `body_credential` to associate an accepted single-secret `credential`
  with a top-level JSON `field` when the vendor requires that token in the
  check body. The fixed body leaves this field unused. The host passes the
  token separately when constructing this check request. Other operations
  keep their own credential rules.
  A check or action example copied from the vendor's documentation names that
  page in `source`, an HTTPS URL on a host the definition's `sources` list or
  under its `domain`. Only an example with a `source` counts as evidence.
  In check `examples`, use sample `credential_values` and optional `settings`
  with an accepted `credential`. Record the expected public `request`,
  separate `auth_headers`, and the documented `response` body and account
  (or null). Match the request `method` to the check. The runner verifies
  that the public request carries no credential and refuses the response at the
  `denied_status` (401 by default). Put any documented JSON error envelopes
  returned with HTTP 200 in `refused_responses`. Use `setup_credentials`
  when the guided credential list differs from just the selected credential,
  and `action` when an existing named read shares the same URL.
  Use `rejected_settings` to give one or more pairs of a `setting` name and a
  sample `value`.
  The runner replaces one public setting at a time and checks that the
  interpreter rejects the request for that setting.
  The examples ship with each typed service definition and stay out of the
  compact API request catalog.
- `actions` lists named requests. An action has `name`, `request`, `summary`,
  and optional `input`. Input fields describe their `type`, `description`,
  `required` status, `enum`, and placement `in` the request.
  `actionDocument` represents fully expressible GET actions as OpenAPI.
  Requests that need fixed query values, required static headers, or extra
  access rules still use `actionRequest`. A named read may declare
  `response_media_type` as `application/json` when the vendor documents a JSON
  response variant. This qualifies an otherwise expressible GET whose only
  static header is `Accept: application/json`.
  `actionDocument(source, settings, { action: name })` selects one action.
  It can represent a POST, PUT, or PATCH with explicit JSON (`application/json`
  or `application/*+json`) request media types, declared scalar or structured
  (`array`/`object`) body inputs, and a `success_status` of 200 (the default),
  201, or an empty 202/204 response without `response_media_type`.
  A bodyless POST requires an explicit JSON 200/201 or empty 202/204 response
  and only path or query inputs.
  Static non-credential, non-transport API headers project as required fixed
  OpenAPI header parameters (`const`), while `Content-Type` requires a matching
  request body and credential or transport header collisions are refused.
  Path placeholders, fields with `in: query`, and body fields remain separate.
  Explicitly selected bodyless DELETE actions need a documented `success_status`
  of 204 without a response media type, or 200 with a JSON response media type.
  Declare non-path inputs with `in: query`. An example for a 202 or 204 response
  omits `operation.media_type`.
  A selected action can bind a public path setting supplied by the host or its
  catalog default. The resulting document exposes the remaining path inputs.
  Catalog entries list `configuredApiActions` when the selected action needs
  setup settings and a catalog example can be projected with those settings.
  The list contains only action names and public setting IDs.
  A named action can describe an `application/*+json` response type. An explicit
  `request_media_type` of `application/json` also applies to `actionRequest`, including
  when the service's general API request format is form encoding.
  An action can carry `examples` with public `settings`, concrete `input`,
  and an expected `request` containing its resolved HTTPS `url`, `method`,
  complete `headers` and optional `body`. A body mapping is compared as JSON.
  A string body is compared as sent, including form encoding. Supply sample
  values and omit credentials. Use `rejected_inputs` for complete input objects
  the action must reject. Use `operation` to verify the selected OpenAPI
  `path`, response `status` and `media_type`. The same test reads every
  example and checks the packaged definition and the supplied definition.
  These examples stay out of the compact API request catalog.
- The `mcp` surface describes the server `url`, accepted credentials, observed OAuth `registration` method, and optional validated `events` webhook profile.
  An MCP `events` profile declares `delivery` (`webhook`), `capability_advertisement` (`true`),
  `signing` (`standard_webhooks`), `challenge` (`signed_body`), optional `subscription_header`
  (`x-mcp-subscription-id`, used only as an unsigned consistency check against the selected
  binding), `replay` (`unsupported`), `lease` (`renewable`, optional `default_ttl_seconds` and
  `max_ttl_seconds`), `reconciliation` (`matching_tuple_resubscribe` with an explicit HTTPS
  protocol evidence `source` whenever `true`), and optional bounded `arguments` (`max_bytes`,
  `max_depth`, `max_nodes`, and `editor_hints` naming scalar `type`, `description`, `required`,
  and `enum` fields without remote schema references).
- The `cli` surface lists named command entries with `command`, `credential`,
  `env`, `hosts`, and `install` instructions containing `manager`,
  `package`, and `version`.
- The `events` surface contains `verify` and optional `more_verify` blocks.
- Use `notification_poll` for a signed notification that only signals an ordered
  payload feed. `poll` names a sequence poll using the registration's credential.
  `subscription_input` is the poll input supplied by the stored registration ID,
  and `subscription_field` names the signed JSON field that must match that ID.
  `input_fields` maps the remaining poll input names to signed JSON fields that
  must match the saved public registration inputs. The host sends the bound poll
  request and keeps the cursor. The notification has no dispatchable event ID.
  The catalog marks this source for managed setup. The `webhookSetup` export
  describes the source for endpoint creation. Setup requires a scoped credential
  to register the feed and obtain its signing secret.
  For a header-only wake, set `auth` to `registration_token`. The host
  generates a key for that registration and supplies it as a whole
  value in the create body. Use a header-based token verifier and an opaque
  Link stream through the same credential. The interpreter ignores
  callback bytes. Any poll path inputs must come from public inputs used
  in registration. The returned API rows supply all events and IDs.
  Set `catch_up_seconds` to an integer from 1 to 300 when API rows may
  appear after the notification. A host can check the same saved stream
  through that deadline even after an empty page. Each authenticated wake
  sets a new deadline.
  The source can record `requires`, `setup`, `by_hand`, `body`, `batch`,
  `deliveries_repeat`, `event_id`, `event_type`, `event_account`, and `type_from_key` with
  `in` and `keys`. `occurred_at` records a `value` and `unit`.
  Each `setup` step says what to do at the vendor and which value to copy,
  never where a value goes in a host's screens, since hosts show the steps in
  an API response, a terminal or a UI. `{events_url}` stands for the events
  address. A step written as text is needed only when the host does not
  register the address itself. Write a step that is still needed after a
  `subscribe` registration, such as installing the app, as `text` with
  `when: always`. Such a step cannot name `{events_url}`, and a source without
  a `subscribe` request has none. `setupSteps(source, { url, registered })`
  and `channelSetupSteps(channel, { registered, url? })` return the steps for
  either case.
  Set `delivery_types` when only some documented events have qualified
  identity and routing fields. The direct setup form offers that subset.
  With `event_id_from` set to `signed_body_without_timestamp`, the verifier derives a delivery ID from the
  signed JSON object after removing its top-level send timestamp. Every
  configured verifier must check that field. An unsigned `event_id` remains
  available as a claim. Set `event_id_from` to `authenticated_signature` to use
  the verified MAC as a hexadecimal ID for a single raw JSON body HMAC verifier.
  The source may list event `types`, their `subscribe_as` values, and
  `ignore_types`. `body_formats` can allow signed URL-encoded `form` bodies
  alongside `json`. Adding delivery `examples` requires `surfaces.webhook` in
  the same YAML so the shared suite can run them against the compiled verifier.
  Published request `examples` supply the vendor `source`,
  published fixture `secret`, exact `body`, `headers`, signing time `at`,
  and the `expected` `proof` and metadata. Signed examples can also declare the expected
  decoded `payload` and unsigned `claimed` event and ID. The shared verifier suite mutates
  direct claim headers and checks that authenticated metadata and payload stay the same.
  A signed batch includes an ordered
  `expected.events` array of event names, IDs, and accounts. These fields contain
  public test data. A signed batch can use `type_from_key` with `in: event` to
  select a delivery type when exactly one declared key is present on that event.
  An optional `event_type_fallback` is used only when the primary `event_type`
  resolves to no value. Both templates must have the same proof coverage. A
  fallback for a claimed event remains a claim.
  `event_shapes` classifies a signed JSON object in declaration order. Each
  rule requires the listed top-level `objects` and checks that its `absent`
  fields are missing. The optional `when` maps top-level fields to permitted
  string values and compares each field exactly. The `value` can read signed
  body fields. The verifier requires every proof to cover the raw body. A
  separate event header can still be reported as a sender claim.
  The verifier reads the format from the signed bytes so an unsigned
  Content-Type cannot change how metadata is extracted. `field_formats` can
  constrain an `id` or `account` to a canonical `uuid` or an `opaque_id` of
  1–256 ASCII letters, digits, underscores, and hyphens. The `positive_integer`
  format reads one signed JSON number between 1 and Number.MAX_SAFE_INTEGER and
  returns it as a decimal string. `positive_int64` reads the signed JSON token
  from 1 to 9223372036854775807 and returns its exact digits, including above
  the JavaScript safe integer limit. When a vendor encodes the same signed
  identifier as either a number or a string, `positive_int64_or_string` also
  reads canonical decimal strings in that range. Both 64-bit formats reject
  leading zeroes, decimals, signs, and exponent notation. All integer
  formats require one signed field in the body or a batch item. The generator evaluates the authentication coverage
  of every field across the supported verification methods. It moves event
  and delivery IDs that depend on unsigned inputs into `claimed`. It drops
  unsigned account fields.
  `require_equal` can pair two nonempty strings from signed body fields or
  signed headers. Every configured signature must cover both fields. A
  missing or unequal field makes delivery verification fail.
  When a signature delegates freshness to the receiver, manual setup requires
  `manualWebhookSetup(source, { timestampToleranceSeconds })`. The receiver
  passes the same policy to `verifyWebhook`. Every alternate proof must also
  enforce that receiver’s policy for the setup to be eligible. A root-array
  batch can use a timestamp in the proof headers. Body timestamps require
  an object envelope.
- A verifier chooses a `type` and may give `credential`, `encoding`, and
  `signed_content`. A `signing_id` can name a signed opaque header when the
  logical event ID comes from another field. It requires a distinct signed timestamp
  header and the `{header.id}.{header.timestamp}.{body}` layout.
  `header`, `header_format`, `header_separator`,
  `header_sets`, `more_headers`, and `body_field` describe signature placement
  and layout. With `header_format: "{signature}"` and no timestamp or separator,
  HMAC accepts up to 99 distinct `more_headers` beyond the primary header.
  Any declared header can authenticate the same signed input.
  HMAC can sign the registered receiver URL followed by the raw
  body using `{url}{body}`. The host supplies the exact configured URL in
  the verification options. The `{url}{form_sorted}` layout signs the exact
  configured HTTPS URL followed by sorted, decoded name/value pairs without
  delimiters. The receiver supplies the registered address in `receiverUrl`
  and preserves the port and query spelling. The form must have one or more
  UTF-8 pairs with unique decoded names made of ASCII letters, digits,
  underscores, dots, or hyphens. Empty values are allowed. Malformed encoding
  and repeated names fail verification. The optional
  `reject_url_query_parameter` refuses one named query parameter, including its
  percent-encoded spelling. Twilio uses it to exclude its `bodySHA256` variant.
  Different forms can produce the same signed string. This layout returns
  `proof: "signature"` and `payload: null` and leaves all routing metadata and
  claims unset. Its definition uses one verifier without a handshake,
  metadata templates, timestamps, or signing IDs. HMAC types are `hmac_sha1`, `hmac_sha256`, and
  `hmac_sha512`. In the HMAC `secret` block, `decode` selects `base64` or `hex`
  key decoding. Hex keys require a nonempty, even number of hexadecimal
  characters. `strip_prefix`, if set, removes a required prefix before decoding.
  `encoding` describes the signature bytes in the header.
  Ed25519 accepts hex or padded Base64 for the signature and public key.
  Its signed content puts the epoch-seconds timestamp header before the
  raw body. An optional fixed punctuation delimiter goes between the
  timestamp and body, as in `{header.timestamp}|{body}`.
  A `{body}{timestamp}` layout signs the raw JSON object followed by the
  timestamp from the signature field or a separate signed header. The verifier
  needs a timestamp unit and freshness limit. Other JSON values are refused
  because a number could share the same signed bytes with a different split.
  A `token` verifier accepts one header or one top-level JSON field and can
  constrain it with `token_max_length`. Its `shared_token` proof leaves
  account, event, and delivery ID unset. Its event and delivery claims come
  from the remaining payload or non-secret headers. The payload returned to
  a host excludes a token carried in the JSON body.
- `timestamp` describes its `unit`, `value`, and `tolerance_seconds`.
  HMAC timestamps can be epoch seconds (`s`), epoch milliseconds (`ms`),
  or a date and time with an explicit UTC offset (`iso`). The original
  timestamp text enters the signature. The parsed instant is used for
  freshness in either direction from receipt time.
  An HMAC verifier can use `host` as its tolerance. The receiver must then
  provide `timestampToleranceSeconds` at verification time.
  Token verifiers can give `algorithm`, `issuer`, `more_issuers`,
  `claims`, `keys`, `keys_format`, `keys_max_age_seconds`, `skew_seconds`, and
  `endorsement`. `keys_format` says what the `keys` address serves: `jwks`, a
  JSON Web Key Set (the default), or `x509`, a JSON object of key id to PEM
  certificate. `readWebhookKeys(source, response)` reads the host's response
  into the key set the verifier takes. A certificate entry must be one PEM
  certificate of at most 8 KiB whose key is RSA; a document with more than 16
  entries or any entry that fails is refused whole. The certificate's own
  signature, names and dates are not read: trust comes from the HTTPS key
  address, as with a key set.
  `audience` names the events credential that holds the host's own app or bot
  id. The host passes that value when it verifies, and a token addressed to
  anyone else is refused. `address_claims` maps a claim to a body field that
  must name the same address. The two are compared in lower case with trailing
  slashes removed, and a token without the claim is refused.
- A `handshake` describes `when` to respond, what to `respond` or
  `capture`, and whether to `verify` the delivery. A POST challenge echo uses a JSON
  `body_field`. An unsigned capture requires
  `exact_body: true` and yields only that field when no verification header
  is present. Echoing the field requires a verified delivery and can require
  fixed body `values`. For a signed provisioning probe that needs an
  empty acknowledgement, omit `body_field`, require one or more fixed body
  `values`, set `verify: true`, and declare `respond: { status: 200 }`.
  The host can acknowledge a matching probe without treating it as a delivery.
  If the definition also declares `subscribe`, it supplies the signing key
  when creating the registration. `subscriptionSetup` requires the host
  option `acknowledgeProvisioning`. Manual setup also requires that option.
  The subscription setup reports
  `requiresProvisioningAcknowledgement` so the host can fence ordinary
  deliveries while the receipt is pending.
  GET activation declares a challenge parameter in `when.query` and a separate
  token parameter in `when.token_query`. The host supplies the request's parsed
  `query` and its configured `challengeToken` to `webhookHandshake`.
  Each declared query parameter must appear exactly once. A matching token
  authorizes a plain-text response containing the challenge field.
  A HEAD reachability probe declares only `when: { method: HEAD }` and
  `respond: { status: 200 }`. It returns an empty acknowledgement for an
  empty request. The host checks that the callback exists before it handles
  the probe. Deliveries still require the declared signature.
- `subscribe` describes a vendor webhook registration. Its `credential`,
  `request`, `body`, `inputs`, and `types_as` build the initialization.
  Request templates can use declared input IDs. Creation also supplies
  `{events_url}`, `{types}`, and `{secret}` when available. Renewal and removal
  can use `{subscription_id}`. A declared `lasts_seconds` supplies `{expires_at}`.
  Definition validation reports unavailable placeholders at their YAML field path.
  In `response_example`, an optional `request` records the exact provider URL,
  `method`, expected `body`, and any expected `headers`. Give its fixture
  `inputs`, `settings`, and placeholder `secret` as needed, plus the callback
  `request_url` and `request_events` on the example. Add `cleanup_request` with the expected method,
  URL, headers and body when the example also covers removal. For staged
  catalog registrations include `activation` with a vendor `source`, resolved
  `request`, and successful JSON response `body`. Include `cleanup_request`
  and `cleanup_response` with its vendor `source`, HTTP `status`, and `body`
  when the acknowledgement has one. The shared check builds follow-up requests
  from the parsed creation receipt and the same registration inputs and settings,
  then checks the acknowledgements against that receipt. It exercises both the
  generated catalog entry and the loaded definition without sending requests.
  For renewable catalog registrations, add `at` to the creation `request` and
  include a `renewal` with its `source`, `at`, exact `request`, and JSON
  response `body`. Use UTC timestamps with milliseconds. Set `expires_at` to
  the expected parsed timestamp or `null`. The check treats the returned expiry
  as authoritative, including when the provider grants a shorter lifetime.
  A receipt condition can compare a scalar or require a field to be an empty
  array (`[]`). A missing field, `null`, and a nonempty array all fail that
  condition. Use it for APIs that report operation failures in a successful
  HTTP response.
  `secret: { held: true }` means receivers already have the signing secret.
  The registration request cannot reference that secret.
  A `retrieve` rule under `secret` uses a `GET` with `{subscription_id}` as an
  entire path segment and names the response `field` containing the signing
  secret. An optional `expect` checks the response before returning the key.
  Creation must return an ID. The host retains that ID and authorizes
  `subscriptionSecretRequest` with the same account that created the hook,
  then calls `readSubscriptionSecret`. A caller must pass `{ retrieveSecret: true }`
  to `subscriptionSetup` and `subscriptionEvent` to use recipes requiring this step.
  Add `secret_retrieval` to the fixture with the lookup `source`, exact
  `request`, response `body`, and expected fixture `secret`.
  When an activation mutation returns no resource, `confirm` declares an
  `acknowledgement_status` and a separate `GET` by registration ID. Configure
  `response_id`, `response_callback_url`, and status conditions for the read
  response. Call `readActivationAcknowledgement`, execute the request from
  `activationConfirmationRequest`, then pass the read response to
  `readActivation`. Hosts pass `{ confirmActivation: true }` to opt in. In the
  activation fixture, `confirmation` records the follow-up `source`, `request`,
  and `acknowledgement_status`. The fixture `body` is the read response. Use
  `request_media_type` for a mutation that requires a specific JSON media type.
  An activation `get_challenge` names the nonce `header`, a separate
  `auth_header` carrying the pending registration secret, and the JSON
  `reply_field`. Call `answerActivationGetChallenge` only for the current
  pending registration and pass `{ verifyActivationGet: true }` for discovery.
  The `verification` fixture has the request `headers`, `source`, and reply `body`.
  A `deactivate` rule describes a mutation before removal and the exact
  `response_id` and receipt conditions. Pass `{ deactivateBeforeRemoval: true }`
  for discovery. Send `deactivateRequest` and pass the result of `readDeactivation`
  to `unsubscribeRequest` to remove that same registration. The `deactivation`
  fixture gives the source, exact request, and successful response body.
  Set an input's `body_type` to `integer` when a JSON field expects a number.
  Only an entire body placeholder becomes a number. Paths and interpolated text
  keep the original decimal, and values outside the safe integer range are rejected.
  Set `account_via_signing_key` to `true` for recipes whose vendor issues a
  distinct HMAC key for each registration. The required account input filters
  the signed delivery account. It need not appear in the create request.
  This mode requires a staged create receipt bound to the callback and events,
  key retrieval by the returned registration ID, activation, and removal.
  Install only the key retrieved for that registration and confirm activation
  before accepting deliveries.
  For a vendor that selects the subscription account from the credential,
  `account_check` requires the host to send the credentialed GET from
  `subscriptionAccountRequest` and compare its account to the selected
  `account_input`. Pass that verified account to the create planner and the
  response reader. `response_account` names the field the vendor returns
  in the create receipt. A mismatched or missing account fails the check.
  `account_input` names the required non-secret input carrying the same
  identifier as the verified `event_account`. It appears as an entire create
  request path segment or JSON value unless account verification uses one of
  the modes above. `subscriptionSetup` exposes it
  as `accountInput` so the host can require an exact match before dispatch.
  `endpoint_input` names a different required non-secret input that occupies
  an entire create request path segment. `subscriptionSetup` exposes it as
  `endpointInput` so hosts can derive a stable value from an endpoint ID they own.
  The registration must read an `id` field from its response and use an entire
  `{subscription_id}` segment in the unsubscribe path. Cite provider evidence
  that the receipt identifies the created registration and that unsubscribe uses
  that locator. The pure request builders accept a supplied input value.
  For a cleanup endpoint that takes the receipt ID in JSON, use
  `unsubscribe_body` with `{subscription_id}`. A vendor that removes a
  registration by clearing a field takes `unsubscribe_body` without the ID, as
  Viber's empty `url` and Discord's `null` endpoint do. Declare `unsubscribe_expect`
  when a successful HTTP status still needs confirmation in the response.
  `readUnsubscribe` checks those JSON field paths before confirming removal.
  Declare `unsubscribe_response_id` when the response identifies the deleted
  registration. The caller passes the stored `expectedSubscriptionId`, and a
  missing or different receipt ID makes cleanup unconfirmed.
  Use `activate` for a registration that the vendor creates disabled. The
  create receipt must echo the callback URL and satisfy the `create_expect` fields.
  `activateRequest` plans the next mutation against the stored subscription ID.
  `readActivation` checks its `response_id`, each `expect` field, and the callback
  when `response_callback_url` is declared. A host must keep delivery paused
  while activation is pending, authorize any verification probe in that
  phase, and keep the recorded ID and credential revision available for cleanup.
  When provisioning sends a receipt-bound challenge, `challenge` declares its
  `header`, the matching JSON `value_field`, the recorded receipt's `id_field`,
  and the JSON `reply_field` for the echo. The host can use the same challenge
  check for a registered receipt when the provider periodically verifies reachability.
  Use `{settings.name}` in create, renewal, and removal paths to reuse a
  declared non-secret setting, for example a tenant already used in the API
  hostname. Path substitution validates and encodes the setting once per request.
  `subscriptionSetup` lists only the settings the registration's address,
  headers and paths read; a setting only a reply uses does not hold it up.
  `api_headers` selects named API request headers for creation, renewal, and
  removal. Header names are case-insensitive and templates can reference only
  declared non-secret settings. The transport owns connection and framing
  headers. A selected Content-Type must be a literal `application/json` or
  `application/*+json` media type without parameters. The request still uses the
  JSON encoder. The host attaches the separate credential.
  Set `body_encoding` to `form` when the create endpoint expects URL-encoded fields.
  The shared encoder uses bracketed object keys and indexed array values.
  A create request that addresses the selected account directly can
  declare `response_account` to confirm that same account in its receipt.
  Pass the original public inputs as `expectedInputs` to the receipt reader.
  Set `event_types` when the registration endpoint accepts only some delivery
  events. List the supported delivery event names. The request uses each
  event's `subscribe_as` value when declared.
  Set `require_events` to `true` when registration requires at least one selected event.
  For `types_as: flags`, each selected event sets its dotted `subscribe_as`
  path to `true` in the request body. Declare any false defaults in `body`.
  Set `types_as: single` when the create endpoint accepts exactly one event.
  In that case `{types}` is its name as a string.
  For `types_as: { item_field: event_type }`, `{types}` becomes an array
  of records. Each item's `item_field` carries its event name.
  The `secret` is `held`, generated with `generate`, or read `from_response`.
  Set `max_length` within `generate` when the vendor caps a generated signing
  secret. For example, `generate: { max_length: 40 }` caps the secret at 40
  characters. Accepted caps range from 30 to 512 characters. The host uses the
  cap when creating the secret, and the request builder enforces it.
  A `pattern` can constrain the supplied secret. The optional `expect` maps
  response fields to the scalar values required for a successful registration.
  If the create receipt echoes the callback or selected events, declare their JSON
  field paths with `response_callback_url` and `response_events`. The host passes
  the originally requested URL as `expectedCallbackUrl` and its event names as
  `expectedEvents` to `readSubscription`. The callback must resolve to the exact
  same HTTPS URL. The receipt must contain each requested vendor event once,
  in any order. Event echoes are arrays by default. Set `response_events_format`
  to `comma` for a comma-separated response field, `single` for one event
  name, or `{ item_field: event_type }` to read the name from each item of an
  array of records. For a response object with boolean event flags, use `flags`
  with `types_as: flags` in the request. The response keys match the final segments
  of the request's `subscribe_as` paths, and those names must be distinct. Every
  response value must be boolean, and the enabled keys must match the selection.
  The reader applies the same `subscribe_as` mapping as the request builder. A
  declared field requires its corresponding context.
  Its response `id`, `expires_at`, `lasts_seconds`, `renew`, and `unsubscribe` describe
  the registration lifecycle. When the renewal response includes the subscription
  identity, set `renew.response_id` to its JSON field path. The host passes
  the stored `expectedSubscriptionId` to `readSubscription` for that renewal.
  Missing or mismatched IDs make the receipt invalid. When the vendor reports expiry, `expires_at` reads
  the receipt field and leaves an absent value unknown. `lasts_seconds` also
  supplies `{expires_at}` in outbound request bodies. A `response_example` records the vendor
  `source` and representative response `body` used to qualify the request. Include
  `request_url` for a declared callback receipt field and `request_events` for a
  declared event receipt field. The catalog tests apply this original request context
  to the receipt using the same reader as Checkfu.
- The `poll` surface describes ordered lists. Each poll has an `id`,
  `summary`, credential, `request`, and optional `inputs` and `query`.
  An optional `page_size_parameter` names the numeric `query` value a host
  can lower when requesting and reading a page. Set `minimum_page_size` if
  the vendor rejects requests below a documented size.
  In a vendor `examples` row, `request` can record the exact initial
  HTTPS `url` and optional public `headers` before credential attachment.
  The repository checks that expectation with the supplied fixture inputs,
  settings, and start time through both catalog and custom definitions.
  `items` selects the array by dotted path, with an empty path referring to
  the response array itself. `item_id` and `occurred_at` read each record's
  identity and timestamp. Use an array of literal keys for
  `occurred_at.value` when a key itself contains dots. The numeric `cursor`
  declares the date `parameter`, `page_parameter`, and `precision_ms`.
  An optional `max_pages` rejects continuations beyond the vendor limit and
  full pages at the limit, where an omitted link could hide more results.
  A `watermark` cursor
  also supports a vendor token for pagination within each pass. Its date
  `parameter` uses an ISO string by default, or epoch seconds or milliseconds
  via `unit`. An optional `value_template` contains one `{watermark}`.
  The `next` block uses either `token_field` to read the token directly
  or `link_field` to extract one value for the configured `page_parameter` from a link for the same
  origin and path. The next request retains the configured route, filters, and
  page size. Once a pass finishes it clears the vendor token and advances the
  watermark. Items after the current time, optionally reduced by
  `settle_seconds`, are deferred. A bounded page size is required.
  Use `kind: sequence` when a vendor returns a numeric cursor one position
  past the last record in an ordered page. Declare its query `parameter`,
  first `initial` position, numeric `next_field`, and boolean `more_field`.
  A bounded page size is required. Each item's stable ID is its numeric
  position in the stream. The declared `item_id` remains a required source
  field and can be shared by several records. A first read suppresses older
  items and preserves any new items for the next read. A resumed cursor
  rejects overlapping or missing positions. `hasMore` indicates that the
  caller can read another page from the new checkpoint.
  A vendor-issued cursor that also serves as the next pass's checkpoint
  uses `kind: opaque` and declares its query `parameter` and an
  `initial_parameter`. Read the checkpoint from the dotted `token_field`,
  or set `token_link_field` to take just the query token from a link for the
  same origin and path. For an open stream that supplies a next link even
  on an empty page, set `stream_link_header` to `link` and declare a
  bounded page size. Every response must provide one next link on the configured
  origin and path. The planner takes only the opaque token and retains
  the configured query. A nonempty page must advance the token. Empty
  pages still save the returned token but signal the caller to wait.
  The start uses epoch seconds with a positive `initial_delay_seconds` by default. Set
  `initial_unit` to `iso` to send UTC ISO 8601 with optional delay.
  If declared, `end_field` must read a boolean. A false value requires
  the next checkpoint to advance. When `token_from_item_id` is true, the
  list must contain string IDs in ascending lexical order. The checkpoint is the
  last item ID, and a supplied response token must agree with it.
  An empty page in this mode preserves the checkpoint. An undelayed ISO
  recipe can declare `initial_range` with an `end_parameter`, a
  `max_seconds` window, and a `lag_seconds` allowance. If the poll
  has no token and the start reaches the window limit, the request adds
  an explicit range end behind that limit. A successful empty page with
  no continuation advances the start to just before the old end, preserving
  the activation. While a recipe with `initial_range` has no vendor token,
  capture `nowMs` once per page and pass that explicit value to both the
  request planner and response reader. Carry the returned cursor through
  every read to keep the activation for filtering historical
  items. The request uses a vendor token of up to 2,048 visible ASCII characters
  for the next request. A terminal page with no deliverable items can keep
  the preceding token or initial start. Pages with deliverable items require
  a different token. If the first response already
  contains post-activation items, the next read retries the same start so
  those items can be delivered after bootstrap. The request uses its configured
  path throughout pagination. A `window_offset` cursor declares
  the UTC start and end query names as `parameter` and `end_parameter`,
  the offset query name as `page_parameter`, and a fixed
  `page_size_parameter`. Declare the numeric offset and limit receipt fields
  as `offset_field` and `limit_field`, the boolean continuation marker as
  `more_field`, and the sortable positive integer tie breaker as `ordinal_field`.
  Each window lasts at most `max_seconds`, with a `max_records` cap on
  the sum of offset and page size. Supply the same explicit `nowMs` to
  plan and read the first request of a window. Its bounds and page size
  stay fixed until completion. The request overlaps its lower bound by
  `precision_ms` and the next window owns records at the preceding upper
  bound. An example includes the vendor `source`, inputs, optional settings,
  an optional request limit as `max_page_size`, the expected `host`, `body`,
  optional response `headers`, and bootstrap time `start`.
- The `channel` surface describes how to interpret `messages` and build a
  `reply`. The `base` and `route` describe message destination and account.
- A message maps its `event`, `kind`, `space`, `sender`, `id`, `text`,
  and `thread`. `when`, `skip_if`, and `respond` are routing conditions and
  acknowledgements. Boolean `when` conditions compare the actual JSON
  boolean. The signed event account is the default channel account.
  When `events.batch` selects signed items, `body` refers to the selected
  event. A text rule can use `each` to name an array under
  `body` and `item` to read one record in it. Rules for the same event share
  that path. `receiveChannelDeliveries` returns matching nested messages in
  delivery order under their enclosing account. An empty batch returns an
  empty list. `receiveChannel` accepts a single result. A `text` mapping can
  name an `items` array in the body or selected message, a relative `value`
  field in each item, and optional `when` conditions on item fields. Matching
  strings join in array order to form one message.
- A reply request can use `{address.route}` or `{address.space}` as a whole
  path segment under the catalog API base. The caller supplies the bound
  account as `route` and the verified conversation as `space`.
  Setting `route_format` to `digits` restricts the signed route and reply
  segment to decimal digits. The planner leaves credentials for the host to attach. The response ID
  template can read an array element by index, for example
  `{body.messages.0.id}`.
  JSON reply bodies interpolate `{address.space}`, `{address.thread}`, and
  `{text}`. Account-scoped form replies use `{address.route}` for the bound
  reply address instead of a thread. Typing bodies use the conversation and thread,
  and shared conversation checks use the conversation. Validation reports
  unavailable placeholders at their body paths. Put values with literal braces
  in `static_body`.
  A request path can also use `{address.thread}` as a whole segment. A
  placeholder is always a whole segment: `m-{address.thread}` is refused.
  By default each substituted segment must start with a letter or digit and
  contain only letters, digits, dots, underscores, and hyphens. Set
  `encoded_path` to `true` on the request when the vendor's identifiers need more,
  such as an email address or a Message-ID. Each substituted value is then
  percent-encoded as one segment with `encodeURIComponent`, so it cannot add a
  `/`, `?`, `#`, or dot-segment. An empty value, `.`, `..`, a value over 256
  characters, a control character, or an unpaired surrogate is refused. Use it
  only for a vendor that documents these identifiers in the path.
  A reply body can read a declared non-secret setting as `{settings.id}`. Pass
  `settings` in the fifth argument to `channelReplyRequest`. The same values
  select the API address. A missing or invalid setting fails the request.
- A message `id` can be `{delivery.id}` alone. It takes the verified delivery
  ID from `events.event_id`, so a 64-bit number read with
  `field_formats: { id: positive_int64 }` keeps its exact digits. The other
  message fields cannot use it. A delivery without a verified ID yields no
  message.
- A catalog with no private recipient lookup can declare
  `signed_conversation` for a raw-body signed batch. An account-scoped
  credential check uses the selected account as its `identity_setting`
  and reads the returned `response_id`. The host accepts a configured
  recipient only when a signed direct message matches both that account
  and the recipient. The direct sender, message ID, and text come from
  signed fields. The `reply_recipient` path sends to that bound recipient.
  The vendor's `retry_seconds` gives the deduplication window. The host
  keeps its own credential and reply authorization checks.
- A signed direct message can map `admission` for a host that binds the
  conversation to an installation. It requires the signed webhook delivery ID
  and reads the `application`, current `message` coordinate, and optional
  `parent` coordinate from the body. The reply thread uses the parent when
  supplied and otherwise uses the message coordinate. Any present
  `account_fields` must agree with the signed channel route. All `when`
  fields and any present `when_present` fields must match their configured
  scalar values exactly.
  The `installation` mapping reads exactly one record from its `items` array. The record maps
  `team` and `bot_user` and supplies its own `when` and `when_present`
  conditions. Its team must match the route and its bot user must differ from
  the sender. Results without complete admission data retain the regular
  channel message shape.
- A message can map `files` from a signature-verified JSON body. `items`
  is the path to its attachment array. File-relative paths map the required
  opaque `id` and the optional `name`, `media_type`, and `size` in bytes.
  Every `when` field must match. Any match in `skip_when` excludes the file.
  Any match in `skip_delivery_when` excludes files from that delivery using
  body-relative paths. These conditions compare JSON scalar values by type.
  `url` lists one to four file-relative paths in preference order. The first
  non-null value must be a safe absolute URL under the fixed HTTPS
  `base_url` directory. A rejected URL discards that file. A delivery
  containing over 20 file entries skips attachment projection. An eligible
  file can carry a message with no text. Messages without files retain their
  text-only shape.
- A reply describes the `credential`, `request`, and `body`. It can record
  matching response `expect` fields and templates for `id` and `error`.
  The interpreter resolves templates in nested JSON objects and arrays.
  A request can put fixed fields such as a GraphQL document in `static_body`.
  Those fields stay literal and their keys must be distinct from the templated
  `body`.
  A direct reply write can set `idempotency_key` to `true` to require an
  `Idempotency-Key` header. Pass `idempotencyKey` in the fifth argument to
  `channelReplyRequest`. The host supplies the same value for attempts to send
  the same reply. The value must contain 1 to 255 visible ASCII characters.
  It cannot replace an API or credential header.
  Guided custom channels expose the same option as `reply_idempotency_key`
  with the value `required`.
  Set `replyCharacterUnit: utf16` on the channel adapter to count UTF-16
  code units toward `maxReplyCharacters`. Catalog channels count Unicode
  code points by default.
  The optional `typing` request uses the same shape with the destination
  address and no text. The host chooses when to send it and attaches the
  declared credential. A channel without that operation returns null.
  A typing body can use `{message}`, the id of the message being answered,
  which the host passes as `message` in the third argument to
  `channelTypingRequest`. `requires` lists `address.thread` or `message` when
  the vendor's indicator cannot be shown without it; the request is then null
  when the value is missing. `space_starts_with` is fixed text the space id
  must begin with, for a vendor that shows the indicator only in one kind of
  conversation; for another space the request is null. A response is accepted on any 2xx status when the
  rule has neither `expect` nor `id`.
- A channel request can set `json: true` to send its body as JSON when the
  API's other requests are forms, and list the vendor `scopes` it needs for an
  app manifest. A fixed `query` value may also contain a comma.
- A channel can declare `actions`, a message with buttons and the presses
  that come back. `max_actions`, `max_label` (code points), `max_id` (UTF-8
  bytes) and the optional `max_text` are the vendor's limits; where the vendor
  documents none, the definition says the bound is the package's own.
  `channelActionLimits` reports them, and `channelActionRequest` refuses a
  message past any of them instead of shortening it. `post` is a write request
  whose body places the rendered buttons where it says `{actions}`; `button`
  is one button with `{action.id}` and `{action.label}`, `styles` lists the
  fields merged into a button for `default`, `primary` and `danger`, and
  `layout` set to `rows` puts each button in a row of its own. `id_after` keeps what
  follows the last occurrence of fixed text in the receipt id. The optional
  `update` request replaces the buttons with text, naming the message as
  `{message}`, which may also be a whole path segment, or ending its path in
  `/{address.thread}/messages/@original` where the press's token names the
  pressed message; without it
  `channelActionUpdateRequest` returns null. Each `receive` rule reads a press
  from a delivery verified like a message: `event`, `each`, `when` and
  `skip_when` select it as for a message, `decode` names a form field that
  holds the press as JSON, `space_starts_with` is fixed text the space id
  must begin with for the rule to match, and `kind`, `space`, `space_prefix`, `thread`,
  `id`, `sender`, the pressed `action`, the pressed `message` (with
  `message_after`) and an optional `route` are templates. `acknowledge` is the
  JSON body the host returns as its response to the press.
- A message rule can give `manifest`: the vendor's subscription name for its
  event and the scopes reading it needs. A channel's `manifest` lays out the
  vendor's app manifest: the `body` with `{name}` and `{events_url}`, the JSON
  paths where the collected `scopes` and `events` go, and the `actions` path
  and `actions_body` placed when the app takes presses. `create_url` is the
  vendor page that creates an app from a manifest appended to it.
- A channel's `credential_check` uses its reply credential and existing API
  check request. It maps `team` and `bot_user` from the HTTP 200 JSON receipt,
  requires identifier fields listed in `required`, and can match typed
  `when` and `when_present` conditions. The host compares the receipt to
  signed admission and authorizes the specific workspace and installation.
- A channel can be proven by a vendor-signed token (`verify.type: jwt`) only
  when its definition states the whole proof and its admission. The verifier
  gives an HTTPS `keys` address, the `issuer`, `algorithm: RS256`, an
  `audience` credential, `skew_seconds` and `keys_max_age_seconds`. Each
  `direct` message rule has a `when` condition that recognises a one-to-one
  conversation. Each `shared` rule has a `mention`: the list of mentions
  (`items`), the conditions one entry meets (`when`), the entry's field that
  holds the mentioned account (`id`), and the body field that holds the bot's
  own account (`equals`). A shared message that does not mention the bot
  yields no message. `skip_when` lists sets of field conditions, and a
  delivery that meets every condition of one set yields no message. A value
  in braces is another body field, so a rule can drop the bot's own messages.
  The token does not sign the body, so the result has `proof: "jwt"` and no
  `account`, files or admission, as with a shared token.
- A message rule's `space_prefix` is fixed text the rendered space must begin
  with. It is removed, and the rest is the space, so a vendor resource name
  such as `spaces/AAAA` becomes one path segment. A space without the prefix,
  or with nothing after it, yields no message.
- A reply, typing or check request can give fixed `query` parameters. Names
  use letters, digits, `_`, `.`, `~` and `-`, and values may also use `,`; no
  value is templated.
- When `base` is a body field, a reply goes to the service address the
  delivery named. `base_hosts` lists the host names that address may use, and
  the verifier's `address_claims` must bind the same field. The address must
  be HTTPS on a listed host with no credentials, port, query or fragment. The
  receiver returns it as `base` on the message, and `channelReplyRequest`
  refuses an address that fails the same test.
- A `private_conversation_check` prepares two reads using the reply credential.
  The `identity` check uses the declared API credential check. The `conversation`
  check sends the configured address as one query `parameter` on a fixed API
  `path`, or appends it as one path segment when `append_address` is true.
  A fixed `query` can select response fields. Its keys cannot override the address
  parameter or credential.
  Each response must match its scalar `when` conditions before the interpreter
  extracts its `id`. An empty mapping is appropriate when the endpoint itself
  selects the resource type. The host compares both returned identities with
  its stored binding. `proof: signature` requires a signed delivery whose
  account matches the stored identity. The default is `shared_token`.
- A resource-addressed `signed_conversation` uses a GET `request` whose final
  segment is `{address.space}`. Its POST reply is a child path of that same
  resource, using the same credential. The direct message supplies the chat,
  sender, and message ID from the signed JSON body. The read extracts
  `response_id` after matching the required scalar `response_when` conditions.
  The host checks that the returned ID matches the bound chat before admitting
  messages and replying. `retry_seconds` covers automatic redelivery.
- A `shared_conversation` rule requires a signature over the raw JSON body.
  The configured `check` reads a conversation with the same credential used
  to reply. Both requests bind the selected space as a path segment or JSON
  value. The response maps `organization`, `viewer`, and `space`. The host
  checks the organization and space and passes the receipt when planning a
  reply to that conversation.
- The `catalog` channel adapter exposes authenticated message parsing in
  `/channel-messages`. It reads message fields from the body and reports the
  delivery proof separately. Shared-token message fields remain unsigned claims.
  File entries carry a credential-free GET with manual
  redirects and the required `credential` and optional `scopes`. Hosts
  authorize the installation and conversation before using the credential,
  constrain it to the declared origin and path, and bound the bytes read from
  `readChannelFile`. File metadata is descriptive and the byte limit applies
  to the actual response body.

A form webhook with an ambiguous canonical signature can declare
`form_message_lookup`. Its `form_id` is an untrusted locator. After signature
verification, `prepareFormMessageLookup` produces a read-only `request` on
the fixed API origin, bound to the configured account and one resource ID.
The `credential` is the same credential as replies. The `id_pattern`,
`account_pattern` and `address_pattern` bound the ID, account and addresses.
The `response` declares the JSON fields `id`, `account`, `recipient`,
`sender`, `text`, and `occurred_at`, with fixed conditions in `when`.
Set `timestamp_format` to `rfc2822_utc` for RFC 2822 timestamps with a
UTC offset. Send the request through the host's credential and egress policy.
`readFormMessageLookup` checks the observed ID, account, recipient, conditions,
and host-supplied freshness window before projecting any message.
A `transport` may also prove an `installation` with a filtered, complete list
of one matching recipient. Define a `recipient_parameter` and the response
`items`, account, recipient and `next` fields, with fixed capability conditions.
The `acknowledge` block sets the static response body and `content_type`.
The same account and addresses constrain replies, with a
`reply_max_characters` limit. The optional `setup` declares display labels
`account_label` and `secret_label` for the catalog form.

A `resource_notification` uses a registration token in a notification batch
only to obtain a bounded resource locator. The `base_url` and `request`
define a fixed HTTPS origin and GET path. The `inputs` are named coordinate
patterns and must appear as whole path segments alongside the resource ID.
The `resource_template` is compared to the provider's resource identifier
in each item. The declared `credential` is attached by the host. Define
the `notification` block with `items`, `token`, `token_max_length`, `subscription`,
`tenant`, `resource`, and `id`. The row must match the registration's secret,
subscription, tenant, and fixed `when` conditions. No callback fields are
treated as message content or as an outbound URL.

The `response` maps each input to its canonical JSON field, as well as
`id`, `sender`, `text`, `content_format` and `occurred_at`. The host must
send the exact read using the selected credential and pass its response to
`readChannelResourceMessage` with a freshness window. The result preserves
the response's text or HTML format for the host to handle.
After a restart, `channelResourceMessageRequest` reconstructs the same read
from the configured inputs and a previously admitted resource ID.
An optional `reply` declares the delegated `identity` read, fixed reply
`suffix`, and a `body` template containing the text. Prepare the reply
only for the same root that the host read and admitted. The reply receipt
must name its new `id`, the original `parent`, and the pinned `sender`
and `tenant`.

Put documented conformance `examples` alongside the resource rule. Each
example supplies an HTTPS source in `from`, the scoped `inputs`, synthetic
`tenant`, `subscription` and `secret` values, the complete `notification`
envelope and the canonical `response`. The `expected` block fixes the
lookup `url` and normalized `id`, `sender`, `content`, `format` and
`occurred_at`. The same runner checks every resource notification in the
catalog. Examples are omitted from the generated request rules.

The optional `registration` declares the fixed `collection` path, scoped
`resource`, `min_lifetime_seconds`, `max_lifetime_seconds`, and POST
`validation_query`. The
`create` body uses the resource, delivery and lifecycle callbacks, expiry,
and token. The `renew` body uses the new expiry. The `receipt` maps the
provider's `id`, `resource`, `callback`, `lifecycle_callback`, `creator`,
`expires_at`, optional echoed `token`, and fixed `when` conditions.
The host supplies distinct HTTPS paths ending in the same pending
registration nonce, plus a separate notification secret. The `lifecycle`
maps the `event` field to `actions` for renewal, recreation or resync.
Lifecycle rows must match the same subscription, tenant, and secret as
message rows. The host owns authenticated requests and durable scheduling.
The optional `list` defines the `items` path, the top-level `next_link`
key, and allowed `cursor_query` keys for recovering an ambiguous create.
A page returns only a unique matching receipt and a validated continuation
on the exact subscription collection. The host bounds the number of pages
and reconciles an attempt only after checking the full result.
The optional `setup` supplies `tenant_label` and `input_labels`. Setup
hosts use the same coordinate patterns and request plans to render the form
and show the scoped identity, subscription, and message destinations.

## Importing an OpenAPI document

`fromOpenApi(document, { url, id, name })` in `@checkfu/integrations/api` reads
a parsed OpenAPI 3 or Swagger 2 document and returns
`{ definition, unsupported }`, or null. The definition is private: its
`sources` are empty and the host decides its tier. The function reads the
version, `info.title`, `servers` and their `variables`, the security schemes,
and the top-level `security` list. For Swagger 2 it reads `host`, `basePath`,
`schemes`, and `securityDefinitions`. It never reads `paths`. Converting
operations to tools stays with the host.

- The base address is the first server with a public HTTPS address: no port,
  user information, query, fragment, IP address, or non-public name. A relative
  server resolves against `url`, the address the document was fetched from,
  and must stay on that origin. `url` is recorded as the surface's
  `description`. Without `url`, relative servers are skipped and the surface
  has no `description`. A document with no `servers` gives null.
- A server variable with an `enum` becomes a setting with `choices`, and every
  choice must give a public address. A variable in the path without an `enum`
  becomes a free-text setting, encoded as one path segment. A variable without
  an `enum` in the hostname must be the leading label, as in
  `https://{tenant}.vendor.com`. Its setting holds a whole hostname restricted
  by `host.suffixes` to the fixed remainder, which needs two labels or more.
  The first 16 variables are read.
- Security schemes become credentials, named after the scheme in lower snake
  case. HTTP `bearer` and `basic`, and an `apiKey` in a header or a query
  parameter, become `secret` credentials with the matching `send`. An OAuth
  `authorizationCode` flow (`accessCode` in Swagger 2) becomes `oauth`,
  `clientCredentials` (`application`) becomes `client_credentials`, and
  `openIdConnect` becomes `openid_connect`. OAuth addresses must be public
  HTTPS addresses. Up to 200 scopes of at most 256 characters are kept. The
  first 32 schemes are read, and a local `$ref` to another scheme is followed
  once.
- `accepts` follows the top-level `security` list in order. A requirement
  naming one supported scheme is accepted, and an empty requirement is
  ignored. Without a `security` list every supported scheme is accepted.
- `unsupported` lists what the format cannot express, each with a reason: an
  `apiKey` in a cookie or in a header a client cannot set safely, implicit
  and password OAuth flows, other HTTP schemes, mutual TLS, and a requirement
  that combines schemes.

## Providers and runtime records

- A provider's `kind` identifies a direct provider or a gateway.
  `environment` names the customary API-key variable. `key_prefix` gives a
  documented example prefix or is null when the vendor gives none.
  `speaks` lists each inference `format`, `base_url`, and credential `send`.
- `models` describes the provider's documented model list. `modelsRequest`
  builds it and `readModels` reads the response. `request` is `GET` and an
  HTTPS address, which can use settings. `send` places the key in a header;
  leave it out for a public list. `headers` are fixed request headers.
  `items` is the dotted path to the list in the response and defaults to
  `data`. A response that is itself a list needs no `items`.
- `id`, `name`, `context_window`, and `max_output` are templates with one
  `{dotted.path}` placeholder read from each listed model. `id` defaults to
  `{id}`. The two sizes take the placeholder alone and are kept when the
  value is a positive whole number. `only` maps a dotted path to the value a
  model must have to be listed, such as `capabilities.completion_chat: true`.
  A model without a usable `id` is left out, repeated ids keep the first,
  and a list stops at 5,000 models.
- A provider's `format` is `anthropic-messages`, `gemini-generate-content`,
  `openai-responses`, or `openai-completions`.
- The top-level runtime `surfaces` drive the existing adapter exports. Channels give `protocol`, `apiBaseUrl`, and
  `toleranceSeconds`. The runtime `webhook` block gives `protocol` and
  `setup` and, where documented, the accepted endpoint `secretPrefixes`.

## Templates

Braced names describe values supplied by the host or read from a message.
`{settings.region}` reads a setting. `{body.type}` and `{header.X-Event}`
read a protocol message. `{events_url}` and `{redirect_url}` come from the host.
`{host_url}` and `{host_version}` identify the host in the Discord User-Agent.
A template that supplies an address must resolve to the vendor address checked by the host.

## Guided private webhooks

`forms.webhook` exposes common sender fields and a separate credential
descriptor. `fromForm` converts Standard Webhooks, a simple HMAC signature
header, or a shared-token header to the same definition a developer can
write by hand. The HMAC form can include a timestamp in a separate header.
The signature covers the original body bytes. The HMAC form's optional
`key_encoding` uses `text` by default or `hex` for a hexadecimal signing key.
The `encoding` field selects how to read the signature header. Keep the
credential in host storage and provide it only for verification.

## Guided private providers

`forms.provider` exposes the fields for a customer's own model provider:
an HTTPS base address, one inference format, and where the key goes, either
`Authorization: Bearer` or a bare key in a named header. The model list
choice is none or the OpenAI-compatible `GET <base address>/models`.
`fromForm("provider", values)` returns the definition a developer could
write by hand, and `providerRequest`, `modelsRequest`, `readModels`, and
`allowedHosts` accept it unchanged. The key stays in host storage.

Private definitions may leave the `sources` map empty. Catalog generation
and the source checker still require dated provenance for official entries.
