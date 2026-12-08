import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { parse } from "yaml"
import { checkRequest, credentialHeaders, readCheck } from "@checkfu/integrations/api"
import { pollRequest, pollSetups, readPoll, readPollPage } from "@checkfu/integrations/polling"
import { validateDefinition } from "@checkfu/integrations/validate"

const source = "workos"
const poll = "directory_user_changes"
const events = "dsync.user.created,dsync.user.updated"
const at = "2026-12-07T12:00:00.125Z"
const nowMs = Date.parse(at)
const initial = { cursor: null, nowMs, maxPageSize: 2 }
const old = "2026-12-07T11:59:00Z"
const recent = "2026-12-07T12:00:01.283Z"
const event = (suffix, created_at = recent) => ({
  object: "event",
  id: "event_" + suffix,
  event: "dsync.user.updated",
  created_at,
  data: { id: "directory_user_fixture", created_at: old },
})
const page = (data, after) => ({
  object: "list",
  data,
  list_metadata: { after },
  next: "https://outside.example/events?after=wrong",
})
const read = (body, options = initial) =>
  readPoll(
    source,
    poll,
    Response.json(body, {
      headers: { link: '<https://outside.example/events?after=wrong>; rel="next"' },
    }),
    options,
  )
const planned = (options = initial) => new URL(pollRequest(source, poll, options).url)

test("WorkOS bootstraps its documented directory event filter at an exact UTC timestamp", async () => {
  const setup = pollSetups(source)[0]
  assert.equal(setup?.id, poll)
  assert.equal(setup.credential, "environment_key")
  assert.deepEqual(setup.inputs, [])
  assert.deepEqual(setup.settings, [])
  assert.equal(planned().origin + planned().pathname, "https://api.workos.com/events")
  assert.deepEqual(Object.fromEntries(planned().searchParams), { events, limit: "2", range_start: at })
  assert.equal(planned({ ...initial, maxPageSize: undefined }).searchParams.get("limit"), "10")
  assert.equal(planned({ ...initial, inputs: { events: "user.created" } }).searchParams.get("events"), events)
  assert.equal(pollRequest(source, poll, initial).headers.has("authorization"), false)
  assert.equal(pollRequest(source, poll, initial).redirect, "manual")
  assert.equal(planned({ ...initial, nowMs: 0 }).searchParams.get("range_start"), "1970-01-01T00:00:00.000Z")

  const workos = parse(readFileSync(new URL("../catalog/services/workos.yaml", import.meta.url), "utf8"))
  validateDefinition(workos)
  const published = workos.reference.surfaces.poll[0].examples[0]
  const boot = await read(published.body)
  assert.deepEqual(boot.items, [])
  assert.deepEqual(JSON.parse(boot.cursor), { activation: nowMs, token: "event_01EHZNVPK3SFK441A1RGBFSHRT" })
  const next = planned({ ...initial, cursor: boot.cursor })
  assert.equal(planned().origin + planned().pathname, next.origin + next.pathname)
  assert.deepEqual(Object.fromEntries(next.searchParams), {
    events,
    limit: "2",
    after: "event_01EHZNVPK3SFK441A1RGBFSHRT",
  })
})

test("WorkOS preserves an empty bootstrap range and checkpoints the last event on terminal pages", async () => {
  const boot = await read(page([], null))
  assert.deepEqual(JSON.parse(boot.cursor), { activation: nowMs, token: null })
  const inProgress = { ...initial, cursor: boot.cursor, nowMs: nowMs + 60_000 }
  assert.equal(planned(inProgress).href, planned().href)
  assert.deepEqual(await read(page([], undefined), inProgress), boot)
  const batch = await read(page([event("A", at), event("B")], null), inProgress)
  assert.deepEqual(
    batch.items.map(({ id, occurredAt }) => [id, occurredAt]),
    [["event_B", recent]],
  )
  const continued = { ...inProgress, cursor: batch.cursor }
  assert.equal(planned(continued).searchParams.get("after"), "event_B")
  assert.deepEqual(await read(page([], null), continued), { items: [], cursor: batch.cursor })
  assert.deepEqual(await read(page([], undefined), continued), { items: [], cursor: batch.cursor })
  assert.deepEqual(await read(page([], "event_C"), continued), { items: [], cursor: batch.cursor })
  const tail = await read(page([event("C")], undefined), continued)
  assert.deepEqual(
    tail.items.map(({ id }) => id),
    ["event_C"],
  )
  assert.equal(planned({ ...continued, cursor: tail.cursor }).searchParams.get("after"), "event_C")
})

test("WorkOS neither advances past a late bootstrap delivery nor follows response links", async () => {
  const pending = page([event("B")], "event_B")
  const boot = await read(pending)
  assert.deepEqual(boot, { items: [], cursor: JSON.stringify({ activation: nowMs, token: null }) })
  const afterBoot = { ...initial, cursor: boot.cursor }
  const delivered = await read(pending, afterBoot)
  assert.deepEqual(
    delivered.items.map(({ id }) => id),
    ["event_B"],
  )
  const next = planned({ ...afterBoot, cursor: delivered.cursor })
  assert.equal(next.host, "api.workos.com")
  assert.deepEqual([...next.searchParams.keys()], ["events", "limit", "after"])
})

test("WorkOS checks an expired bootstrap range before advancing its empty window", async () => {
  const first = await read(page([], null))
  const day = 86_400_000
  const end = nowMs + 30 * day - 5000
  const overdue = { ...initial, cursor: first.cursor, nowMs: nowMs + 31 * day }
  const query = planned(overdue).searchParams
  assert.equal(query.get("range_start"), at)
  assert.equal(query.get("range_end"), new Date(end).toISOString())
  assert.equal(query.get("after"), null)
  await assert.rejects(read({ object: "list", data: "invalid" }, overdue), /page/u)
  assert.equal(planned(overdue).searchParams.get("range_start"), at)

  const advanced = await read(page([], null), overdue)
  assert.deepEqual(advanced.items, [])
  assert.deepEqual(JSON.parse(advanced.cursor), { activation: nowMs, token: null, start: end - 1 })
  const continued = { ...overdue, cursor: advanced.cursor }
  assert.equal(planned(continued).searchParams.get("range_start"), new Date(end - 1).toISOString())
  assert.equal(planned(continued).searchParams.get("range_end"), null)

  const delivery = event("C", new Date(end).toISOString())
  const caught = await read(page([event("A", old), delivery], null), continued)
  assert.deepEqual(
    caught.items.map(({ id }) => id),
    ["event_C"],
  )
  assert.deepEqual(JSON.parse(caught.cursor), { activation: nowMs, token: "event_C" })
  const next = planned({ ...continued, cursor: caught.cursor }).searchParams
  assert.equal(next.get("after"), "event_C")
  assert.equal(next.get("range_start"), null)
  assert.equal(next.get("range_end"), null)
})

test("WorkOS requires an explicit clock while scanning from a range start", () => {
  const boundary = nowMs + 30 * 86_400_000
  const options = { cursor: JSON.stringify({ activation: nowMs, token: null }) }
  const clock = Date.now
  try {
    Date.now = () => boundary - 1
    assert.throws(() => planned(options), /explicit poll time/u)
    Date.now = () => boundary + 1
    assert.throws(() => readPollPage(source, poll, page([], null), new Headers(), options), /explicit poll time/u)
  } finally {
    Date.now = clock
  }
})

test("WorkOS can resume a vendor event ID without a clock", () => {
  const options = { cursor: JSON.stringify({ activation: nowMs, token: "event_B" }) }
  assert.equal(planned(options).searchParams.get("after"), "event_B")
  const result = readPollPage(source, poll, page([event("C")], null), new Headers(), options)
  assert.deepEqual(
    result.items.map(item => item.id),
    ["event_C"],
  )
  assert.deepEqual(JSON.parse(result.cursor), { activation: nowMs, token: "event_C" })
})

test("WorkOS refuses invalid, inconsistent or backwards event checkpoints", async () => {
  const started = await read(page([event("B", old)], "event_B"))
  const active = { ...initial, cursor: started.cursor }
  for (const bad of [
    page([event("B")], null),
    page([event("A")], null),
    page([event("D"), event("C")], null),
    page([event("C")], "event_D"),
    page([event("C")], "a".repeat(2049)),
    page([{ ...event("C"), id: "unsafe id" }], null),
    page([{ ...event("C"), id: 123 }], null),
    page([{ ...event("C"), id: undefined }], undefined),
  ]) {
    await assert.rejects(read(bad, active), /cursor|item/u)
  }
  await assert.rejects(read(page([event("C"), event("D"), event("E")], null), active), /page/u)
})

test("WorkOS checks its environment key with the same fixed event filter and a one-item response", async () => {
  const request = checkRequest(source, "environment_key")
  assert.equal(request.method, "GET")
  assert.deepEqual(Object.fromEntries(new URL(request.url).searchParams), { events, limit: "1" })
  assert.equal(
    credentialHeaders(source, "environment_key", { api_key: "sk_fixture" }).get("authorization"),
    "Bearer sk_fixture",
  )
  const allowed = await readCheck(source, Response.json(page([], null)))
  assert.deepEqual(allowed, { ok: true, account: null })
  for (const response of [
    Response.json({ object: "error", data: [] }),
    Response.json({ object: "list" }),
    Response.json({ message: "Unauthorized" }, { status: 401 }),
  ]) {
    assert.deepEqual(await readCheck(source, response), { ok: false, account: null })
  }
})
