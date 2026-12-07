# Changelog

Each release increments the patch number by one. List removed or renamed ids,
fields, and functions under **Breaking**, along with migration instructions.

## Unreleased

### Breaking

- Catalog entries no longer include a repository `source` URL. Read the vendor
  pages and dates in a definition's `reference.sources`.

## 0.0.6

### Breaking

- Removed the tool catalog search entry point. Use the catalog and apply any
  search or ranking in the host.

[GitHub release](https://github.com/checkfu/integrations/releases/tag/v0.0.6)
