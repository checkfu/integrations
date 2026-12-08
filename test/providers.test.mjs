import assert from "node:assert/strict"
import { test } from "node:test"
import { providers, providerRequest } from "@checkfu/integrations/providers"

test("provider endpoints are HTTPS base URLs without credentials or query parameters", () => {
  for (const [id, provider] of Object.entries(providers)) {
    const routes = /** @type {Array<import("@checkfu/integrations/providers").ProviderFormat>} */ (Object.keys(provider.routes))
    assert.ok(routes.length > 0)
    for (const format of routes) {
      const { baseURL } = providerRequest(id, format, "example-key", { account_id: "sample", gateway_id: "sample" })
      const url = new URL(baseURL)
      assert.equal(url.protocol, "https:")
      assert.equal(url.username + url.password + url.search + url.hash, "")
      assert.ok(!baseURL.endsWith("/"))
    }
  }
})

test("OpenRouter's native Messages and OpenAI-compatible routes use the same origin", () => {
  const { routes } = providers.openrouter
  assert.equal(
    new URL(routes["anthropic-messages"].base_url + "/v1/messages").href,
    new URL(routes["openai-completions"].base_url + "/messages").href,
  )
})
