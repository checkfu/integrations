# Checkfu Integrations

A shared catalog for the services that [Checkfu](https://github.com/checkfu/checkfu) and other software connect to. It contains model provider definitions and hosted MCP connector definitions.

## Install

Install the TypeScript source with Bun.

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

Browse the [Linear service definition](catalog/services/linear.yaml).

```ts
import { connectors } from "@checkfu/integrations/connectors"

const { url, transport, auth } = connectors.linear.mcp
```

Use the URL with a Streamable HTTP MCP client. The catalog lists the supported authentication methods and suggested OAuth scopes, where available. Your application handles OAuth discovery or attaches a separately stored bearer token to requests to the connector URL. See the [Linear MCP documentation](https://linear.app/docs/mcp) for supported credentials and scopes.

## Contribute

For incoming deliveries, use [the signed webhook trigger](catalog/triggers/webhook.yaml) or [the Discord channel](catalog/services/discord.yaml). The `@checkfu/integrations/triggers` and `@checkfu/integrations/channels` imports verify the original request bytes. The host authorizes the configured source, deduplicates delivery IDs, and dispatches the automation. [Standard Webhooks](https://www.standardwebhooks.com/) · [Discord interactions](https://docs.discord.com/developers/interactions/receiving-and-responding)

```sh
git clone https://github.com/checkfu/integrations.git
cd integrations
bun install --frozen-lockfile
bun run generate
bun run typecheck
bun run test
```

Edit one YAML file per service or provider. Start with [Linear](catalog/services/linear.yaml) for an MCP connector or follow an existing file in [catalog/providers](catalog/providers). Keep the filename and `id` in sync and run `bun run generate` after editing the catalog. Commit the YAML and the generated TypeScript together so anyone can install directly from Git. CI checks that the generated files match the catalog.

For a new entry or route, include the vendor documentation for its endpoint and authentication in the pull request. Tests use no service accounts or API keys.

The integration order is providers, connectors for agent tools, triggers for incoming events, and channels for conversations.

[Apache 2.0](LICENSE)
