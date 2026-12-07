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
