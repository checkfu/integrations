# Checkfu Integrations

A standalone catalog and protocol library for model providers, MCP connectors, incoming webhooks, and channels. Hosts such as [Checkfu](https://github.com/checkfu/checkfu) use it to discover capabilities and verify protocol messages.

## Install

Install the package with Bun. Git snapshots include JavaScript modules and TypeScript declarations. The modules run in Bun and Node.js 22 or newer and use standard Web Crypto and Fetch APIs.

```sh
bun add github:checkfu/integrations
```

Append `#` and a full commit SHA to pin the same catalog across installs.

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

## Incoming events and channels

The [generic signed webhook](catalog/triggers/webhook.yaml) uses Standard Webhooks. The `@checkfu/integrations/webhooks` export verifies native GitHub, Linear, and Notion deliveries and returns a verified event, account, and deduplication ID. The [Discord channel](catalog/services/discord.yaml) uses signed interactions. Its reply builder returns a standard Fetch request with redirects disabled through manual handling. The host sends the request and handles the response.

Hosts own credential storage, replay protection, permissions, routing, and deployment. Each catalog surface describes what this library can provide to a host. [Standard Webhooks](https://www.standardwebhooks.com/) · [Discord interactions](https://docs.discord.com/developers/interactions/receiving-and-responding)

## Contribute

```sh
git clone https://github.com/checkfu/integrations.git
cd integrations
bun install --frozen-lockfile
bun run generate
bun run build
bun run typecheck
bun run test
```

Edit one YAML file per service or provider. Start with [Linear](catalog/services/linear.yaml) for an MCP connector or follow an existing file in [catalog/providers](catalog/providers). Keep the filename and `id` in sync. After editing, run `bun run generate` and `bun run build`, then commit the YAML and generated files together so anyone can install directly from Git. CI checks reproducible output and runs the same protocol tests under Bun and Node.js.

For a new entry or route, include the vendor documentation for its endpoint and authentication in the pull request. Tests use no service accounts or API keys.

The integration order is providers, connectors for agent tools, triggers for incoming events, and channels for conversations.

[Apache 2.0](LICENSE)
