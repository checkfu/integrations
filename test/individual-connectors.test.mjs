import assert from "node:assert/strict"
import { test } from "node:test"
import { connectors } from "@checkfu/integrations/connectors"

test("each connector import has the same data as the full connector catalog", async () => {
  for (const [id, connector] of Object.entries(connectors)) {
    const { default: individual } = await import(`@checkfu/integrations/connectors/${id}`)
    assert.deepEqual(individual, connector)
  }
})
