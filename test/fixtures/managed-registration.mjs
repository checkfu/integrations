import assert from "node:assert/strict"

/**
 * A stateful transport for documented create, renew, and cleanup examples.
 * The first renewal commits before its response is lost. Repeating it cannot
 * create another registration or advance the recorded expiration again.
 */
export function managedRegistration(example, authorization) {
  const { request: create, renewal, cleanup_request: cleanup, cleanup_response: removed } = example
  const calls = []
  let registered = false
  let expiration = null
  let lostRenewal = false
  let renewals = 0
  const routes = [
    ["create", create],
    ["renew", renewal.request],
    ["remove", cleanup],
  ]

  return {
    calls,
    snapshot: () => ({ registered, expiration, renewals }),
    fetch: async request => {
      if (request.headers.get("authorization") !== authorization) {
        return new Response(null, { status: 401 })
      }
      const route = routes.find(([, expected]) =>
        request.method === expected.method && request.url === expected.url)
      assert.ok(route, `Unexpected fixture request: ${request.method} ${request.url}`)
      const [phase, expected] = route
      assert.equal(request.redirect, "manual")
      if (expected.body === undefined) assert.equal(request.body, null)
      else assert.deepEqual(await request.json(), expected.body)
      calls.push(phase)

      switch (phase) {
        case "create":
          assert.equal(registered, false)
          registered = true
          return Response.json(example.body, { status: 201 })
        case "renew":
          if (!registered) return new Response(null, { status: 404 })
          if (expiration !== renewal.expires_at) {
            expiration = renewal.expires_at
            renewals += 1
          }
          if (!lostRenewal) {
            lostRenewal = true
            throw new Error("Fixture dropped the response after renewal")
          }
          return Response.json(renewal.body)
        case "remove":
          if (!registered) return new Response(null, { status: 404 })
          registered = false
          expiration = null
          return removed.body === undefined ? new Response(null, { status: removed.status }) :
            Response.json(removed.body, { status: removed.status })
        default:
          throw new Error("Unknown fixture phase")
      }
    },
  }
}
