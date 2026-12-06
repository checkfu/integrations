# Checkfu Integrations

A standalone catalog and protocol library for model providers, MCP connectors, incoming webhooks, and channels. Hosts such as [Checkfu](https://github.com/checkfu/checkfu) use it to discover capabilities and verify protocol messages.

## Install

The package includes JavaScript modules and TypeScript declarations for Bun and Node.js 22 or newer. It uses standard Web Crypto and Fetch APIs.

```sh
npm install @checkfu/integrations
# Or with Bun
bun add @checkfu/integrations
```

To try an unpublished catalog change, install a Git snapshot by its full commit SHA.

```sh
bun add 'github:checkfu/integrations#<full-commit-sha>'
```

## Browse the catalog

`@checkfu/integrations/catalog` exports the complete directory and indexes for providers, connectors, triggers, and channels.

```ts
import { catalog, catalogByKind } from "@checkfu/integrations/catalog"

const linear = catalog.find(entry => entry.id === "linear")
const channels = catalogByKind.channel
```

One service can appear in several indexes. Each entry lists the capabilities described in its YAML. The package includes the YAML under `catalog/`, with endpoint, authentication, and source information where available. The discovery entries describe vendor capabilities. The runtime exports below contain the definitions and protocol helpers implemented by this package.

The directory includes 109 checked service definitions and 12 model provider definitions from the [pinned reference catalog](https://github.com/andyrewlee/integrations/tree/0621be370cd4d86c32c310390df03f5a64b1a105/catalog), plus the built-in signed webhook and schedule entries. Andrew Lee wrote the imported definitions and first published them in the reference repository under [Apache 2.0](https://github.com/andyrewlee/integrations/blob/0621be370cd4d86c32c310390df03f5a64b1a105/LICENSE). This package distributes them under MIT. The import retains capability and credential metadata, source URLs and dates, and a link to the original YAML. CI validates the definitions and generated indexes. The tests exercise the runtime adapters with fixtures.

## Providers

```ts
import { providers } from "@checkfu/integrations/providers"

const { auth, endpoints } = providers.openrouter
const baseURL = endpoints["openai-completions"]
```

Each definition supplies a service name, SDK base URLs by inference format, and the authentication scheme. Your application supplies the credentials and sends the requests. For the current endpoints and authentication requirements, see the [OpenAI](https://platform.openai.com/docs/api-reference/authentication), [Anthropic](https://platform.claude.com/docs/en/manage-claude/authentication), and [OpenRouter](https://openrouter.ai/docs/api/api-reference/anthropic-messages/create-messages) API documentation.

## Connectors

The catalog includes MCP connectors for [GitHub](catalog/services/github.yaml), [Linear](catalog/services/linear.yaml), and [Notion](catalog/services/notion.yaml).

```ts
import { connectors } from "@checkfu/integrations/connectors"

const { url, transport, auth } = connectors.linear.mcp
```

Use the URL with a Streamable HTTP MCP client. The catalog lists the supported authentication methods and suggested OAuth scopes, where available. Your application handles OAuth discovery or attaches a separately stored bearer token to requests to the connector URL. See the [Linear MCP documentation](https://linear.app/docs/mcp) for supported credentials and scopes.

## Tool catalogs

Use [`searchToolCatalog`](src/tool-catalog.ts) from `@checkfu/integrations/tool-catalog` to present the tools your application has discovered. Supply definitions from an MCP client's `tools/list` response or any source with tool names. Each result keeps the original definition and exact callable name.

```ts
import { searchToolCatalog } from "@checkfu/integrations/tool-catalog"

const tools = [
  { name: "listIssues", description: "Show issues in the repository." },
  { name: "createIssue", description: "Open a new issue." },
]
const page = searchToolCatalog(tools, "list issues", { limit: 20 })
const next = page.nextOffset === null
  ? null
  : searchToolCatalog(tools, "list issues", { limit: 20, offset: page.nextOffset })
```

Search ranks each tool by how many query terms it matches and where: a name match counts more than a title match, and a title match more than a description match. An exact tool name comes first. Words such as "the", "for", and "tool" are ignored, plural and verb endings match the base word, and common verbs match their synonyms ("make" finds `create_artboard`) at a lower weight. Tools that match at least one term are included. Pass `{ match: "all" }` to include only tools that match every term, which suits a filter that narrows as the user types. Search accepts camel case, underscores, hyphens, and spaces. An empty query lists the available tools in input order. Queries have a 256-character limit and pages have a 100-entry limit. Keep the input catalog stable when paging. The results contain only tools the caller supplied. The host supplies the connection and decides what each user or agent may access.

### Run the MCP catalog example

Run these commands in a new project.

```sh
npm install @checkfu/integrations @modelcontextprotocol/client@2.4.0
node node_modules/@checkfu/integrations/examples/mcp-catalog.mjs
```

For Bun, use `bun add` and run the same script with `bun`. The [example](examples/mcp-catalog.mjs) uses a local MCP endpoint with a generated bearer token and a second endpoint with anonymous access. It reads two pages from each endpoint, ranks matching tools, and prints the exact name and schemas of the selected tool. The server's request log verifies zero tool invocations. The example requires no provider account.

## Incoming events and channels

The [generic signed webhook](catalog/triggers/webhook.yaml) uses Standard Webhooks. The verifier returns the exact authenticated delivery ID. IDs are opaque, nonempty strings that exclude the signing delimiter (`.`). Apply the host's transport and storage limits when using them as idempotency keys. [`verifyNativeWebhook`](src/webhooks.ts) from `@checkfu/integrations/webhooks` verifies native GitHub, Linear, and Notion deliveries and returns a verified event, account, and deduplication ID. The [Discord channel](catalog/services/discord.yaml) uses signed interactions. Its reply builder returns a standard Fetch request with redirects disabled through manual handling. The host sends the request and handles the response.

Hosts own credential storage, replay protection, permissions, routing, and deployment. Each catalog surface describes what this library can provide to a host. [Standard Webhooks](https://www.standardwebhooks.com/) · [Discord interactions](https://docs.discord.com/developers/interactions/receiving-and-responding)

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

Preview a reference update before importing it. Pass a local checkout and a full Git commit SHA.

```sh
bun run preview:reference /path/to/reference-checkout <full-commit-sha> --json
```

Omit `--json` for a text report. The command prints changed field paths and conflicts and leaves both checkouts untouched. Exit `0` means no conflicts, `2` means conflicts need review, and `1` means the comparison could not run. Pass `--as-of YYYY-MM-DD --max-age-days N` together to report how long ago sources were reviewed.

Resolve any conflicts separately, then pass the same SHA to `bun run import:reference /path/to/reference-checkout <full-commit-sha>`. Omit the SHA to reproduce the pinned import. Review the changed definitions and regenerate the exports.

The importer checks every candidate before writing. A removed upstream entry or a collision with a local ID stops the import. Resolve the affected entries in a separate catalog change. An upstream display-name change follows the source when the local name matches its old source name. Local name overrides are preserved. Keep the old Git objects available when names differ so the importer can tell the two cases apart.

Reference settings describe per-connection values such as a region, tenant host, or account identifier. Related caveats describe limits in the reference definition. Hosts supply the values and implement the corresponding setup.

Generation and import check credential fields, HTTPS endpoint templates, and event verifier definitions. An invalid definition reports the field that needs attention. These checks establish structure. Vendor compatibility and credential permissions require separate verification.

For a new entry or route, include the vendor documentation for its endpoint and authentication in the pull request. Tests use no service accounts or API keys.

The integration order is providers, connectors for agent tools, triggers for incoming events, and channels for conversations.

[MIT](LICENSE)
