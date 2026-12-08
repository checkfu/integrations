import assert from "node:assert/strict"
import { test } from "node:test"
import { mcpAuthorizationOptions } from "@checkfu/integrations/mcp-authorization"
import { readAuthorizationOptions } from "../scripts/oauth-authorization.mjs"

const calendar = "https://calendarmcp.googleapis.com/mcp/v1"
const issuer = "https://accounts.google.com"
const authorization = issuer + "/o/oauth2/v2/auth"

test("catalog authorization options apply only to the bound server, issuer and authorization endpoint", () => {
  const match = (server = calendar, actualIssuer = issuer, endpoint = authorization) =>
    mcpAuthorizationOptions(server, actualIssuer, endpoint)
  const options = match()
  assert.deepEqual(options, { access_type: "offline" })
  options.access_type = "online"
  assert.deepEqual(match(), { access_type: "offline" })
  assert.deepEqual(match(calendar, issuer + "/"), { access_type: "offline" })
  assert.deepEqual(match("https://pubsub.googleapis.com/mcp"), { access_type: "offline" })
  assert.equal(match(calendar + "/other"), undefined)
  assert.equal(match("https://other.example/mcp"), undefined)
  assert.equal(match(calendar, issuer + "/other"), undefined)
  assert.equal(match(calendar, "https://other.example"), undefined)
  assert.equal(match(calendar, issuer, authorization + "?other=value"), undefined)
  assert.equal(match(calendar, issuer, issuer + "/other"), undefined)
})

test("authorization option definitions refuse reserved parameters and unknown connectors", () => {
  const service = {
    reference: {
      credentials: { login: { type: "oauth_discovered" } },
      surfaces: { mcp: { url: calendar, accepts: [{ credential: "login" }] } },
    },
  }
  const document = (parameter, supportedService = "example") =>
    "format: 1\noptions:\n" +
    "  - issuer: https://accounts.google.com\n" +
    "    authorization_url: https://accounts.google.com/o/oauth2/v2/auth\n" +
    "    services: [" +
    supportedService +
    "]\n" +
    "    params: { " +
    parameter +
    ": offline }\n" +
    "    source: https://accounts.google.com/docs\n"
  const read = content => readAuthorizationOptions(content, [["example", service]])
  assert.deepEqual(read(document("access_type")), [
    {
      issuer: issuer + "/",
      authorizationUrl: authorization,
      servers: [calendar],
      params: { access_type: "offline" },
    },
  ])
  for (const parameter of [
    "scope",
    "state",
    "redirect_uri",
    "resource",
    "code_challenge",
    "request_uri",
    "client_secret",
    "dpop_jkt",
    "prompt",
    "id_token_hint",
    "max_age",
    "login_hint",
    "unknown_param",
  ]) {
    assert.throws(() => read(document(parameter)), /authorization parameter/u)
  }
  assert.throws(() => read(document("access_type").replace("offline", "online")), /authorization parameter/u)
  assert.throws(() => read(document("access_type", "unknown")), /known discovery connector/u)
  assert.throws(() => read(document("access_type", "example, example")), /duplicate MCP server/u)
})
