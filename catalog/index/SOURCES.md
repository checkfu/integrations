# Registry sources

## Official MCP Registry

The [registry announcement](https://blog.modelcontextprotocol.io/posts/2025-09-08-mcp-registry-preview/)
describes downstream registries ingesting and extending its open metadata.
The [official API reference](https://github.com/modelcontextprotocol/registry/blob/main/docs/reference/api/official-registry-api.md)
describes incremental synchronization and DNS or HTTP verification for
domain-based namespaces. The importer reads active latest versions with
fixed HTTPS remote addresses on the namespace's own domain or its
subdomains. GitHub-authenticated namespaces do not prove control of an
arbitrary remote domain and are excluded.

The importer keeps a server identifier, display name, address, transport,
registry provenance and a minimal authentication hint. It drops descriptions,
README content, packages, header values, and publisher extensions. A namespace
match records provenance. It does not certify the service or its tools.

## GitHub MCP Registry

GitHub's [documentation](https://docs.github.com/en/copilot/concepts/customizations/mcp#about-the-github-mcp-registry)
describes using its curated list in Copilot. The import does not include the
list because we found no express redistribution permission for that dataset.
Hosts can still use the same pure conversion function for individual entries
that they are authorized to read.

## models.dev

[models.dev](https://models.dev) is a community-maintained registry of model
providers. Its [repository](https://github.com/anomalyco/models.dev) is
published under the MIT licence, and the importer reads the public feed at
`https://models.dev/api.json`. An entry is imported when it names a fixed
public HTTPS base address and a client package whose wire format is known:
OpenAI-compatible chat completions, OpenAI Responses, or Anthropic Messages.
An address with a placeholder, a port, or a local host is excluded, and so is
an entry that needs a vendor's own client package.

The importer keeps the provider identifier, display name, base address, wire
format, key header, key variable name and documentation address. It drops
model data, prices and logos. A host that wants model metadata reads it from
a feed entry at run time with `providerEntryModels`.

Anyone can propose an entry to the registry. An entry does not prove that the
address belongs to the company it names, and it is not reviewed here. The
index never reuses a curated provider's identifier, and never lists an address
on a curated provider's route host, its domain, or their subdomains. A host
must label these providers as unreviewed and send a key only to the listed
base address.

The probe sends one credential-free `GET` to each entry's model list address
(`/models`, or `/v1/models` for Anthropic Messages) with the same safeguards
as the MCP probe. A 200, 401 or 403 shows a live API that lists publicly or
asks for a key, and the entry is active. Any other answer is an unsuccessful
week: a new entry is left out until it answers, and a listed entry is stale,
then gone after four unsuccessful weeks. An entry removed from the registry
leaves the index at the next import.

## Probe and refresh

The probe contacts each candidate's MCP endpoint once per run, with TLS
verification, an identifiable User-Agent, a bounded body and deadline, and
no credentials. It resolves and verifies every DNS answer before pinning
the connection to a public address. It follows no redirects. A 401 can
lead to unauthenticated requests for resource-bound OAuth metadata. After a
public handshake, the probe checks the same-origin protected-resource metadata
at the [RFC 9728](https://www.rfc-editor.org/rfc/rfc9728.html#section-3) address.
An empty discovery result describes the observed handshake. Individual tools
can still require authentication.
A failed probe preserves previously observed registration and records an
unsuccessful week. Four unsuccessful weeks mark the address gone.

The weekly workflow verifies a refreshed snapshot and attaches the data and
diff for review. Applying the diff follows the repository's regular review
and CI process.
