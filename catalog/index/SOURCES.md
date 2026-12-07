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
