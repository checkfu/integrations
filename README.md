# Checkfu Integrations

A shared catalog for the services that [Checkfu](https://github.com/checkfu/checkfu) and other software connect to. The first release contains model provider definitions for OpenAI, Anthropic, and OpenRouter.

## Install

With Node.js 22 or later, install the package from its GitHub release.

```sh
npm install https://github.com/checkfu/integrations/releases/download/v0.1.0/checkfu-integrations-0.1.0.tgz
```

```ts
import { providers } from "@checkfu/integrations/providers"

const { auth, endpoints } = providers.openrouter
const baseURL = endpoints["openai-completions"]
```

Each definition supplies a service name, SDK base URLs by inference format, and the authentication scheme. Your application supplies the credentials and sends the requests. For the current endpoints and authentication requirements, see the [OpenAI](https://platform.openai.com/docs/api-reference/authentication), [Anthropic](https://platform.claude.com/docs/en/manage-claude/authentication), and [OpenRouter](https://openrouter.ai/docs/api/api-reference/anthropic-messages/create-messages) API documentation.

## Contribute

```sh
git clone https://github.com/checkfu/integrations.git
cd integrations
npm ci
npm test
npm pack
```

Provider definitions live in [src/providers.ts](src/providers.ts). For a new provider or route, include the vendor documentation for its endpoint and authentication in the pull request. Tests use no provider accounts or API keys. `npm pack` builds a tarball with JavaScript and TypeScript declarations for testing in another app.

The integration order is providers, connectors for agent tools, triggers for incoming events, and channels for conversations.

[Apache 2.0](LICENSE)
