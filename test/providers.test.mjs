import assert from "node:assert/strict"
import { test } from "node:test"
import { providers } from "@checkfu/integrations/providers"

test("provider endpoints are HTTPS base URLs without credentials or query parameters", () => {
  for (const provider of Object.values(providers)) {
    const endpoints = Object.values(provider.endpoints)
    assert.ok(endpoints.length > 0)
    for (const value of endpoints) {
      const url = new URL(value)
      assert.equal(url.protocol, "https:")
      assert.equal(url.username + url.password + url.search + url.hash, "")
      assert.ok(!value.endsWith("/"))
    }
  }
})

test("OpenRouter's native Messages and OpenAI-compatible routes use the same origin", () => {
  const { endpoints } = providers.openrouter
  assert.equal(
    new URL(endpoints["anthropic-messages"] + "/v1/messages").href,
    new URL(endpoints["openai-completions"] + "/messages").href,
  )
})
