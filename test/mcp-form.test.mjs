import assert from "node:assert/strict"
import { test } from "node:test"
import { credentialHeaders, mcpUrl } from "@checkfu/integrations/connectors"
import { mcpSetup, mcpSetupUrl } from "@checkfu/integrations/mcp-setup"
import { allowedHosts, forms, fromForm } from "@checkfu/integrations/validate"

const base = { id: "private-tools", name: "Private tools", url: "https://tools.example.test/rpc" }

test("the MCP form creates the same connector setup and keeps key custody with the host", () => {
  const token = "separate-workspace-fixture"
  const bearer = fromForm("mcp", { ...base, auth: "bearer", token })
  assert.equal(forms.mcp.credentials.bearer.secret, true)
  assert.equal(JSON.stringify(bearer).includes(token), false)
  assert.deepEqual(mcpSetup(bearer), {
    name: "Private tools",
    url: base.url,
    settings: [],
    authentication: [{ kind: "header", header: "Authorization", format: "bearer", label: "Bearer token" }],
  })
  assert.equal(mcpSetupUrl(bearer), base.url)
  assert.equal(mcpUrl(bearer), base.url)
  assert.equal(credentialHeaders(bearer, "token", { token }).get("authorization"), "Bearer " + token)
  assert.deepEqual(allowedHosts(bearer), [{ kind: "host", host: "tools.example.test" }])
})

test("MCP form choices describe anonymous and discovered OAuth without admitting destinations", () => {
  const anonymous = fromForm("mcp", { ...base, auth: "none" })
  assert.deepEqual(anonymous.reference.credentials, {})
  assert.equal(anonymous.reference.surfaces.mcp.accepts, undefined)
  const oauth = fromForm("mcp", { ...base, auth: "oauth" })
  assert.deepEqual(allowedHosts(oauth), [
    { kind: "host", host: "tools.example.test" },
    { kind: "discovery", address: base.url },
  ])
  for (const url of [
    "http://tools.example.test",
    "https://user@tools.example.test",
    "https://tools.example.test/rpc?token=x",
  ]) {
    assert.throws(() => fromForm("mcp", { ...base, url, auth: "none" }), /^Error: url:/u)
  }
})
