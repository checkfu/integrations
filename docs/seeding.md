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
`bun run verify`. The generic suites exercise declared API requests, MCP
templates, and verified webhook examples with tampered variants. Run
`bun scripts/check-sources.mjs catalog/services/<id>.yaml` with the changed
definitions to check addresses, quotes, and OpenAPI documents. Record any
pages that require manual review. Before enabling an MCP server, probe its
documented address and exercise its expected authentication mode. Check the
public discovery path and record any owner-only route. Run the host importer
on the exact OpenAPI file before advertising its import. Exercise negative
inputs for named reads with a claimed resource bound, including vendor aliases
or wildcard syntax where documented.

Assign matching ranked IDs only after these checks pass. Record duplicates,
retired services, and reserve replacements in [decisions.md](decisions.md).
Have a fresh reviewer recheck five randomly selected definitions field by
field against the sources. Record the findings in the pull request. Redo a
batch if the sample has more than one incorrect field.
