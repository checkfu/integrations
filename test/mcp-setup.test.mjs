import assert from "node:assert/strict"
import { test } from "node:test"
import { connectors, mcpUrl } from "@checkfu/integrations/connectors"
import { mcpSetup, mcpSetupUrl } from "@checkfu/integrations/mcp-setup"
import freshservice from "@checkfu/integrations/services/freshservice"
import workable from "@checkfu/integrations/services/workable"

test("the setup catalog resolves the same curated addresses and settings", () => {
  for (const [id, connector] of Object.entries(connectors)) {
    const setup = mcpSetup(id)
    assert.ok(setup, id)
    assert.equal(setup.name, connector.name)
    const names = new Set(
      (connector.mcp.url.match(/\{[^{}]+\}/gu) ?? []).map(
        reference =>
          reference
            .slice(1, -1)
            .replace(/^settings\./u, "")
            .split(".")[0],
      ),
    )
    assert.deepEqual(setup.settings.map(setting => setting.id).sort(), [...names].sort(), id)
    let expected
    try {
      expected = mcpUrl(id)
    } catch {
      assert.throws(() => mcpSetupUrl(id), undefined, id)
      continue
    }
    assert.equal(mcpSetupUrl(id), expected, id)
  }
  assert.equal(mcpSetup("toString"), undefined)
  assert.equal(mcpSetupUrl("gitlab", { host: "gitlab.example.org" }), "https://gitlab.example.org/api/v4/mcp")
})

test("MCP setup describes the documented authentication mode and safe credential placement", () => {
  const clockify = mcpSetup("clockify")
  assert.deepEqual(
    clockify.authentication.map(({ kind, header, format }) => ({ kind, header, format })),
    [{ kind: "header", header: "X-Api-Key", format: "raw" }],
  )
  assert.ok(mcpSetup("deepl").authentication.some(({ kind }) => kind === "oauth"))
  assert.deepEqual(mcpSetup("mailjet").authentication, [])
})

test("MCP setup projects curated prerequisites for each authentication option", () => {
  const workableSetup = mcpSetup("workable")
  assert.deepEqual(workableSetup, mcpSetup(workable))
  assert.deepEqual(workableSetup.authentication, [
    {
      kind: "oauth",
      label: "Sign in to Workable",
      permissions: workable.reference.credentials.mcp_sign_in.permissions,
    },
  ])
  assert.match(workableSetup.authentication[0].permissions, /callback URI.*Workable Support/u)

  const freshserviceSetup = mcpSetup("freshservice")
  assert.deepEqual(freshserviceSetup, mcpSetup(freshservice))
  const { mcp_sign_in: signIn, mcp_agent_key: agentKey } = freshservice.reference.credentials
  assert.deepEqual(freshserviceSetup.authentication, [
    { kind: "oauth", label: signIn.label, permissions: signIn.permissions, clientSetup: signIn.client.setup },
    {
      kind: "header",
      label: agentKey.label,
      header: "Authorization",
      format: "raw",
      permissions: agentKey.permissions,
    },
  ])
  assert.match(freshserviceSetup.authentication[0].permissions, /Growth.*signed-in role/u)
  assert.ok(freshserviceSetup.authentication[0].clientSetup.some(step => step.includes("Freshworks Developer account")))
})

test("custom OAuth setup projects only its documented public prerequisites", () => {
  const permissions = "An administrator must approve tool access."
  const clientSetup = ["Register the callback.", "Ask an administrator to approve the client."]
  const privateSecret = "private-oauth-secret-in-config"
  const definition = {
    format: 1,
    id: "private-server",
    name: "Private",
    reference: {
      domain: "example.test",
      categories: [],
      sources: {},
      credentials: {
        oauth: {
          type: "oauth",
          label: "Account OAuth",
          permissions,
          authorization_url: "https://mcp.example.test/authorize",
          token_url: "https://mcp.example.test/token",
          client: { setup: clientSetup, secret: privateSecret },
        },
      },
      surfaces: {
        mcp: {
          url: "https://mcp.example.test/server",
          accepts: [{ credential: "oauth" }],
        },
      },
    },
  }
  assert.deepEqual(mcpSetup(definition).authentication, [
    { kind: "oauth", label: "Account OAuth", permissions, clientSetup },
  ])
  assert.equal(JSON.stringify(mcpSetup(definition)).includes(privateSecret), false)

  const custom = definition.reference.credentials.oauth
  custom.permissions = { secret: privateSecret }
  custom.client.setup = [{ secret: privateSecret }]
  assert.deepEqual(mcpSetup(definition).authentication, [{ kind: "oauth", label: "Account OAuth" }])
})

test("setup projects static credential metadata without copying secret values", () => {
  const privateSecret = "private-secret-supplied-in-config"
  const definition = {
    format: 1,
    id: "private-server",
    name: "Private",
    reference: {
      domain: "example.test",
      categories: [],
      sources: {},
      credentials: {
        token: { type: "secret", label: "API key", fields: [{ id: "token", label: "Key", secret: true }] },
      },
      surfaces: {
        mcp: {
          url: "https://mcp.example.test/server",
          accepts: [{ credential: "token", send: { header: "X-Key", value: privateSecret } }],
        },
      },
    },
  }
  assert.deepEqual(mcpSetup(definition).authentication, [{ kind: "manual", label: "API key" }])
  assert.equal(JSON.stringify(mcpSetup(definition)).includes(privateSecret), false)
})
