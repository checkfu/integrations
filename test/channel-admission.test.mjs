import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { test } from "node:test"
import * as channels from "@checkfu/integrations/channel-messages"
import slack from "@checkfu/integrations/services/slack"
import { defineService } from "@checkfu/integrations/validate"

// Slack's message.im and callback envelope shape with a synthetic bot installation and signing key.
// https://docs.slack.dev/reference/events/message.im/
// https://docs.slack.dev/apis/events-api/#callback-field-overview
const authorization = {
  team_id: "T123ABC456",
  user_id: "W23456789",
  is_bot: true,
  is_enterprise_install: false,
}
const dm = {
  type: "event_callback",
  team_id: "T123ABC456",
  api_app_id: "A0PNCHHK2",
  event_id: "Ev0PV52K21",
  authorizations: [authorization],
  is_ext_shared_channel: false,
  context_team_id: "T123ABC456",
  event: {
    type: "message",
    channel_type: "im",
    user: "U2147483697",
    text: "Hello hello can you hear me?",
    ts: "1355517523.000005",
    channel: "D024BE91L",
  },
}
const secret = "local-slack-admission-fixture"
const seconds = 1780000000
const options = { nowMs: seconds * 1000 }
const receive = (payload, source = "slack") => channels.receiveChannel(source, signed(payload), secret, options)

function signed(payload) {
  const body = Buffer.from(JSON.stringify(payload))
  const signature = createHmac("sha256", secret)
    .update("v0:" + seconds + ":")
    .update(body)
    .digest("hex")
  return {
    body,
    headers: new Headers({
      "X-Slack-Signature": "v0=" + signature,
      "X-Slack-Request-Timestamp": String(seconds),
    }),
  }
}

test("Slack admission derives both the root and the reply address from one signed DM", async () => {
  const delivery = await receive(dm)
  assert.deepEqual(delivery.admission, {
    deliveryId: "Ev0PV52K21",
    appId: "A0PNCHHK2",
    installation: { team: "T123ABC456", botUser: "W23456789" },
    reply: { space: "D024BE91L", thread: "1355517523.000005" },
  })
  assert.equal(delivery.messages[0].thread, null)
  const threaded = await receive({
    ...dm,
    event_id: "Ev0PV52K22",
    event: { ...dm.event, ts: "1355517550.000001", thread_ts: dm.event.ts },
  })
  assert.equal(threaded.admission.deliveryId, "Ev0PV52K22")
  assert.deepEqual(threaded.admission.reply, delivery.admission.reply)
  const { request, credential } = channels.channelReplyRequest("slack", threaded.admission.reply, "Hi")
  assert.equal(credential, "bot_token")
  assert.deepEqual(Object.fromEntries(new URLSearchParams(await request.text())), {
    channel: "D024BE91L",
    thread_ts: "1355517523.000005",
    text: "Hi",
    mrkdwn: "false",
    unfurl_links: "false",
    unfurl_media: "false",
  })
  const withoutContext = await receive({ ...dm, context_team_id: undefined })
  assert.deepEqual(withoutContext.admission, delivery.admission)

  const fileOnly = await receive({
    ...dm,
    event: {
      ...dm.event,
      text: "",
      files: [
        {
          id: "F0RDC39U1",
          mode: "hosted",
          is_external: false,
          mimetype: "image/png",
          url_private: "https://files.slack.com/files-pri/T061EG9R6-F0RDC39U1/ghostrap.png",
        },
      ],
    },
  })
  assert.deepEqual(fileOnly.admission, delivery.admission)
  assert.equal(fileOnly.messages[0].files[0].id, "F0RDC39U1")
})

test("Slack admission requires one local bot installation and stable signed coordinates", async () => {
  const withAuth = (...authorizations) => ({ ...dm, authorizations })
  const withEvent = event => ({ ...dm, event: { ...dm.event, ...event } })
  for (const payload of [
    { ...dm, event_id: undefined },
    { ...dm, event_id: "bad\nid" },
    { ...dm, api_app_id: undefined },
    { ...dm, api_app_id: 123 },
    { ...dm, api_app_id: "A".repeat(257) },
    { ...dm, is_ext_shared_channel: true },
    { ...dm, is_ext_shared_channel: "false" },
    { ...dm, is_ext_shared_channel: undefined },
    { ...dm, is_ext_shared_channel: null },
    { ...dm, context_team_id: "TFOREIGN" },
    { ...dm, context_team_id: null },
    { ...dm, context_enterprise_id: "E123" },
    { ...dm, team_id: 123, authorizations: [{ ...authorization, team_id: "123" }] },
    withAuth(),
    withAuth(authorization, authorization),
    withAuth({ ...authorization, team_id: "TOTHER" }),
    withAuth({ ...authorization, is_bot: false }),
    withAuth({ ...authorization, is_bot: "true" }),
    withAuth({ ...authorization, is_enterprise_install: true }),
    withAuth({ ...authorization, is_enterprise_install: undefined }),
    withAuth({ ...authorization, enterprise_id: "E123" }),
    withAuth({ ...authorization, user_id: undefined }),
    withAuth({ ...authorization, user_id: "U2147483697" }),
    withAuth(null),
    withEvent({ ts: 1355517523 }),
    withEvent({ ts: undefined, thread_ts: "1355517500.000005" }),
    withEvent({ thread_ts: "foreign/path" }),
    withEvent({ thread_ts: null }),
    withEvent({ type: "app_mention" }),
    withEvent({ channel_type: "group" }),
    withEvent({ bot_id: true }),
    withEvent({ bot_id: "B123" }),
    withEvent({ bot_profile: {} }),
    withEvent({ subtype: "message_changed" }),
  ]) {
    const delivery = await receive(payload)
    assert.equal(Object.hasOwn(delivery, "admission"), false)
  }
  const { authorizations, api_app_id, ...legacy } = dm
  const old = await receive(legacy)
  assert.deepEqual(Object.keys(old), ["proof", "account", "messages"])
  assert.equal(old.messages[0].text, dm.event.text)
  const intact = signed(dm)
  for (const payload of [
    withAuth({ ...authorization, user_id: "UBOTFORGED" }),
    withEvent({ thread_ts: "1355517500.000005" }),
    { ...dm, api_app_id: "AOTHER", event_id: "EvOTHER" },
  ]) {
    const forged = { ...intact, body: signed(payload).body }
    assert.equal(await channels.receiveChannel("slack", forged, secret, options), null)
  }
})

test("Custom channels use the same signed admission mapping and reject token-only claims", async () => {
  const custom = structuredClone(slack)
  custom.id = "private-channel"
  const rules = custom.reference.surfaces.channel
  rules.messages[0].admission.application = "custom.application"
  rules.messages[0].admission.installation.items = "custom.installs"
  const payload = {
    ...dm,
    api_app_id: undefined,
    authorizations: undefined,
    custom: { application: "CUSTOM", installs: [authorization] },
  }
  const source = defineService(custom)
  assert.equal((await receive(payload, source)).admission.appId, "CUSTOM")
  const invalid = structuredClone(source)
  invalid.reference.surfaces.channel.messages[0].admission.parent = "{header.X-Thread}"
  assert.throws(() => defineService(invalid), /admission\.parent/u)

  const tokenOnly = structuredClone(source)
  tokenOnly.reference.surfaces.events.verify = { type: "token", header: "X-Receiver-Token" }
  tokenOnly.reference.surfaces.events.body_formats = ["json"]
  delete tokenOnly.reference.surfaces.events.handshake
  delete tokenOnly.reference.surfaces.channel.route
  const verified = await channels.receiveChannel(
    defineService(tokenOnly),
    {
      body: signed(payload).body,
      headers: new Headers({ "X-Receiver-Token": secret }),
    },
    secret,
    options,
  )
  assert.equal(verified.proof, "shared_token")
  assert.equal(Object.hasOwn(verified, "admission"), false)
})

test("Slack bot identity uses its documented auth.test receipt and a credential-free request", async () => {
  // https://docs.slack.dev/reference/methods/auth.test/
  const bot = {
    ok: true,
    url: "https://subarachnoid.slack.com/",
    team: "Subarachnoid Workspace",
    user: "bot",
    team_id: "T0G9PQBBK",
    user_id: "W23456789",
    bot_id: "BZYBOTHED",
  }
  const { credential, request } = channels.channelCredentialCheckRequest("slack")
  assert.equal(credential, "bot_token")
  assert.equal(request.url, "https://slack.com/api/auth.test")
  assert.equal(request.method, "POST")
  assert.equal(request.redirect, "manual")
  assert.equal(request.headers.has("authorization"), false)
  assert.equal(request.body, null)
  assert.deepEqual(await channels.readChannelCredentialCheck("slack", Response.json(bot)), {
    team: "T0G9PQBBK",
    botUser: "W23456789",
  })
  for (const payload of [
    { ...bot, ok: false },
    { ...bot, ok: "true" },
    { ...bot, bot_id: undefined },
    { ...bot, user_id: undefined },
    { ...bot, team_id: 42 },
    { ...bot, enterprise_id: "E123" },
  ])
    assert.equal(await channels.readChannelCredentialCheck("slack", Response.json(payload)), null)
  assert.equal(await channels.readChannelCredentialCheck("slack", Response.json(bot, { status: 302 })), null)
  assert.equal(
    await channels.readChannelCredentialCheck("slack", new Response(" ".repeat(16 * 1024) + JSON.stringify(bot))),
    null,
  )
  assert.equal(channels.channelCredentialCheckRequest("telegram"), null)
})

// https://core.telegram.org/bots/api#getme
// https://core.telegram.org/bots/api#getchat
test("a private conversation check identifies both the bot and the configured chat", async () => {
  const bot = "123456"
  const chat = "900719925474099"
  const prepared = channels.channelPrivateConversationChecks("telegram", chat)
  assert.equal(prepared.credential, "bot_token")
  assert.equal(prepared.identity.url, "https://api.telegram.org/getMe")
  assert.equal(prepared.conversation.url, "https://api.telegram.org/getChat?chat_id=" + chat)
  for (const request of [prepared.identity, prepared.conversation]) {
    assert.equal(request.method, "GET")
    assert.equal(request.redirect, "manual")
    assert.equal(request.headers.has("authorization"), false)
  }
  assert.equal(channels.channelPrivateConversationChecks("telegram", "1&chat_id=2"), null)
  assert.equal(channels.channelPrivateConversationChecks("slack", chat), null)
  assert.equal(
    await channels.readChannelPrivateIdentity(
      "telegram",
      Response.json({
        ok: true,
        result: { id: Number(bot), is_bot: true, username: "fixture_bot" },
      }),
    ),
    bot,
  )
  for (const result of [
    { id: Number(bot), is_bot: false },
    { id: Number.MAX_SAFE_INTEGER + 1, is_bot: true },
  ]) {
    assert.equal(await channels.readChannelPrivateIdentity("telegram", Response.json({ ok: true, result })), null)
  }
  assert.equal(
    await channels.readChannelPrivateConversation(
      "telegram",
      Response.json({
        ok: true,
        result: { id: Number(chat), type: "private" },
      }),
    ),
    chat,
  )
  for (const type of ["group", "supergroup", "channel"]) {
    assert.equal(
      await channels.readChannelPrivateConversation(
        "telegram",
        Response.json({
          ok: true,
          result: { id: Number(chat), type },
        }),
      ),
      null,
    )
  }
  assert.equal(
    await channels.readChannelPrivateConversation(
      "telegram",
      Response.json({
        ok: false,
        result: { id: Number(chat), type: "private" },
      }),
    ),
    null,
  )
})
