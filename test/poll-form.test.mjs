import assert from "node:assert/strict"
import { test } from "node:test"
import { credentialSend } from "@checkfu/integrations/api"
import { pollRequest, pollSetups, readPollPage } from "@checkfu/integrations/polling"
import { allowedHosts, forms, fromForm, validateDefinition } from "@checkfu/integrations/validate"

const input = {
  id: "private-tickets",
  name: "Private tickets",
  url: "https://tickets.example.test/v1/items?order=updated_asc",
  items: "data.tickets",
  item_id: "id",
  timestamp: "updated_at",
  timestamp_unit: "iso",
  cursor_parameter: "since",
  page_parameter: "page",
  page_size_parameter: "limit",
}
const nowMs = Date.parse("2026-12-07T12:00:00Z")
const json = (...tickets) => ({ data: { tickets } })
const record = { id: "new-ticket", updated_at: "2026-12-07T12:00:01Z" }

test("private poll forms use the catalog request and cursor rules with separately held credentials", () => {
  const token = "separate-fixture-token"
  const source = fromForm("poll", { ...input, token })
  assert.equal(forms.poll.credential.secret, true)
  assert.deepEqual(validateDefinition(source, { issues: true }), { ok: true, definition: source })
  assert.equal(JSON.stringify(source).includes(token), false)
  assert.deepEqual(allowedHosts(source), [{ kind: "host", host: "tickets.example.test" }])
  assert.deepEqual(credentialSend(source, "token"), { header: "Authorization", value: "Bearer {token}" })
  const [setup] = pollSetups(source)
  assert.equal(setup.credential, "token")
  const request = pollRequest(source, setup.id, { cursor: null, nowMs, maxPageSize: 5 })
  const url = new URL(request.url)
  assert.equal(request.method, "GET")
  assert.equal(url.pathname, "/v1/items")
  assert.equal(request.headers.has("authorization"), false)
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    order: "updated_asc",
    limit: "5",
    since: "2026-12-07T11:59:59Z",
  })
  const initial = readPollPage(
    source,
    setup.id,
    json({ id: "existing", updated_at: "2026-12-07T12:00:00Z" }),
    new Headers(),
    { cursor: null, nowMs },
  )
  assert.deepEqual(initial.items, [])
  const received = readPollPage(
    source,
    setup.id,
    json(record),
    new Headers({ link: '<https://elsewhere.example.test/items?page=2>; rel="next"' }),
    { cursor: initial.cursor, nowMs: nowMs + 1000 },
  )
  assert.deepEqual(received.items, [
    {
      id: "new-ticket",
      occurredAt: "2026-12-07T12:00:01.000Z",
      payload: record,
    },
  ])
  const next = new URL(pollRequest(source, setup.id, { cursor: received.cursor, nowMs }).url)
  assert.equal(next.origin, url.origin)
  assert.equal(next.searchParams.get("page"), "2")
})

test("private polling forms reject conflicting request settings and ambiguous URLs", () => {
  assert.throws(() => fromForm("poll", { ...input, url: "https://tickets.example.test/v1/items?limit=99" }), /url:/u)
  assert.throws(() => fromForm("poll", { ...input, page_size_parameter: "since" }), /page_size_parameter:/u)
  assert.throws(() => fromForm("poll", { ...input, url: "https://tickets.example.test/a/../v1/items" }), /url:/u)
  assert.throws(() => fromForm("poll", { ...input, url: "https:tickets.example.test/v1/items" }), /url:/u)
  assert.throws(
    () => fromForm("poll", { ...input, url: "https://tickets.example.test/v1/items?order=a&order=b" }),
    /url:/u,
  )
})
