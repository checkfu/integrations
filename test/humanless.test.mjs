import assert from "node:assert/strict"
import { test } from "node:test"
import humanless from "@checkfu/integrations/services/humanless"

void test("Humanless discovers OAuth at its MCP resource, not the REST API", () => {
	const { credentials, surfaces } = humanless.reference
	assert.equal(credentials.sign_in.discover, "https://api.usehumanless.com/mcp")
	assert.equal(surfaces.mcp.url, credentials.sign_in.discover)
	assert.equal(surfaces.mcp.registration, "dynamic")
	assert.deepEqual(surfaces.mcp.accepts, [{ credential: "sign_in" }])
})
