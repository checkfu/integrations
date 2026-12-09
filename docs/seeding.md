# Curating a service

Take the next unattended rank in `catalog/targets.csv`. Read the vendor's API
reference, credential setup, webhook reference, MCP guide, and OpenAPI document
where each exists. Search version migration and developer guides for
deployment-specific endpoints and role changes. Compare the current plan table
with the credential setup guide before claiming plan restrictions. Record
conflicting vendor guidance and mark owner-only checks as pending. The target
list only provides service names and their order.

Write one definition in `catalog/services/` or `catalog/providers/` using the
[format](format.md). Record vendor URLs and the date reviewed in `sources`.
Quote the short line that establishes any security-sensitive detail, including
the token endpoint, signature header, algorithm, and signed input. Record
missing facts or unsupported protocols in `gaps`. Use public vendor signature
examples and their exact bytes when available. Omit real or realistic secrets.

Run `bun run generate`, `bun run build`, `bun run stats --write`, and
`bun run verify`. Shared suites exercise declared API requests, MCP
templates, webhook examples and their tampered variants, and the initial
and replay behavior of polling recipes. Official and custom definitions use
the same request planners and response readers. Add a Checkfu journey when
the integration introduces a different transport, credential flow, or
lifecycle. A representative journey covers the shared behavior. Use native
emulate.dev support where it covers that journey.

Run
`bun scripts/check-sources.mjs catalog/services/<id>.yaml` with the changed
definitions to check addresses, quotes, and OpenAPI documents. Record any
pages that require manual review. Before enabling MCP setup, check the
documented public discovery path and record any owner-only route. Run the host importer
on the exact OpenAPI file before advertising its import. Exercise negative
inputs for named reads with a claimed resource bound, including vendor aliases
or wildcard syntax where documented.

The weekly MCP refresh reports aging citations and the HTTP HEAD status of
vendor links in Git-tracked curated definitions. Use the authoring source
check to validate document contents, exact quotes, and OpenAPI files.

For a credential check, verify that the operation requires the intended
credential. When public access is possible, check an appropriate public
example without the credential. For a protected API base without a qualified
check, add a gap under `reference.gaps` with `surface: api` and
`needs: api.credential_check`. Describe the missing permission, protected
resource, or non-billable read needed to qualify the check. Return an account
identity only if the vendor defines the response field as that identity. Record
the exact fields or resources a named read can expose, including personalization
when a request carries the user's credential.

For MCP, verify the authorization server and resource metadata together.
Read the general-client setup guide and record plan eligibility, who can
approve a client, and callback or consent restrictions in the setup. Track
client registration, real consent, and tool access as separate evidence.
The weekly curated MCP discovery artifact compares package declarations with
anonymous observations from fixed public addresses and public MCP hosts named
in catalog choices. Address templates with tenant inputs stay unprobed. The
report keeps uncertain metadata checks separate from observed registration.
If an issuer advertises several registration methods, the report checks the
declaration against all of them. The index records its preferred method.
Checkfu tests each protocol and credential family once. Use the dated package
artifact for per-connector discovery evidence.

Assign matching ranked IDs after these checks pass. The scoreboard reports an
unassigned target when exactly one unused catalog definition has its name.
Record duplicates,
retired services, and reserve replacements in [decisions.md](decisions.md).
Have a fresh reviewer recheck five randomly selected definitions field by
field against the sources. Record the findings in the pull request. Redo a
batch if the sample has more than one incorrect field.

## Promoting an indexed MCP server

Find the exact registry ID and address in `catalog/index/official.jsonl`.
Run `node scripts/probe-index.mjs --id '<registry-id>' --sample` to refresh
the anonymous handshake and discovery observations for that ID alone. The
sample prints one result per address and leaves the index files untouched.
A handshake can identify a registration mode. A key, registered client, or
owner consent still needs its own check before the corresponding setup is
qualified.

Look up the vendor's setup guide, confirm the address and intended clients,
and record the reviewed URL, accepted authentication, scopes, and outstanding
checks in the curated definition. For a new service, start with
`bun run new service <service-id>`. Regenerate the catalog and run the
verification above. The generated index suppresses the duplicate of an
address covered by the curated definition while the registry record retains
its provenance.
