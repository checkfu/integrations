import assert from "node:assert/strict"
import { createHmac } from "node:crypto"
import { test } from "node:test"
import { readChannelFile, receiveChannel } from "@checkfu/integrations/channel-messages"
import slack from "@checkfu/integrations/services/slack"
import { allowedHosts, defineService } from "@checkfu/integrations/validate"

// Relevant fields from Slack's ordinary message example; the HMAC key is synthetic.
// https://docs.slack.dev/reference/events/message/file_share/
// https://docs.slack.dev/authentication/verifying-requests-from-slack/
const file = {
  id: "F0RDC39U1",
  name: "ghostrap.png",
  mimetype: "image/png",
  filetype: "png",
  size: 196920,
  mode: "hosted",
  is_external: false,
  url_private: "https://files.slack.com/files-pri/T061EG9R6-F0RDC39U1/ghostrap.png",
  url_private_download: "https://files.slack.com/files-pri/T061EG9R6-F0RDC39U1/download/ghostrap.png",
}
const message = {
  type: "event_callback",
  team_id: "T123ABC456",
  api_app_id: "A123ABC456",
  event_id: "Ev123ABC456",
  event: {
    type: "message",
    text: "We got one!",
    files: [file],
    user: "U123ABC456",
    bot_id: null,
    ts: "1529342088.000086",
    channel: "D0L4B9P0Q",
    channel_type: "im",
  },
}
const secret = "local-slack-file-signing-fixture"
const seconds = 1780000000
const options = { nowMs: seconds * 1000 }

function signed(payload) {
  const body = Buffer.from(JSON.stringify(payload))
  const signature = createHmac("sha256", secret)
    .update("v0:" + seconds + ":")
    .update(body)
    .digest("hex")
  return {
    body,
    headers: new Headers({ "X-Slack-Signature": "v0=" + signature, "X-Slack-Request-Timestamp": String(seconds) }),
  }
}

const receive = (payload, source = "slack") => receiveChannel(source, signed(payload), secret, options)
const withFiles = (files, text = "") => ({ ...message, event: { ...message.event, text, files } })

test("Slack's signed hosted file DM yields a download without sending or adding credentials", async () => {
  const delivery = await receive(message)
  assert.equal(delivery.account, message.team_id)
  assert.equal(delivery.proof, "signature")
  const [
    {
      files: [attachment],
      ...fields
    },
  ] = delivery.messages
  assert.deepEqual(fields, {
    kind: "direct",
    id: "D0L4B9P0Q:1529342088.000086",
    space: "D0L4B9P0Q",
    thread: null,
    sender: "U123ABC456",
    text: "We got one!",
  })
  const { request, ...metadata } = attachment
  assert.deepEqual(metadata, {
    id: "F0RDC39U1",
    name: "ghostrap.png",
    mediaType: "image/png",
    size: 196920,
    credential: "bot_token",
    scopes: ["files:read"],
  })
  assert.equal(request.url, file.url_private_download)
  assert.equal(request.method, "GET")
  assert.equal(request.redirect, "manual")
  // Bun does not retain RequestInit.credentials, so also check the actual request headers.
  assert.equal(request.credentials, new Request("https://example.test/", { credentials: "omit" }).credentials)
  assert.deepEqual([...request.headers], [])
  assert.equal(request.body, null)

  const only = await receive(withFiles([{ ...file, url_private_download: undefined }]))
  assert.equal(only.messages[0].text, "")
  assert.equal(only.messages[0].files[0].request.url, file.url_private)
  assert.deepEqual((await receive({ ...message, event: { ...message.event, files: [], text: "" } })).messages, [])
})

test("Slack file metadata stays behind the original signature and ordinary local DM routing", async () => {
  const legitimate = signed(message)
  const modified = withFiles([{ ...file, name: "changed.png" }])
  assert.equal(await receiveChannel("slack", { ...legitimate, body: signed(modified).body }, secret, options), null)
  assert.equal(await receiveChannel("slack", legitimate, "bad fixture key", options), null)
  for (const payload of [
    { ...message, is_ext_shared_channel: true },
    { ...message, event: { ...message.event, type: "app_mention" } },
  ]) {
    assert.equal(Object.hasOwn((await receive(payload)).messages[0], "files"), false)
  }
  for (const event of [
    { ...message.event, subtype: "file_share" },
    { ...message.event, subtype: "message_changed" },
    { ...message.event, bot_id: "B123" },
  ])
    assert.deepEqual((await receive({ ...message, event })).messages, [])
})

test("Slack declines unsafe destinations and remote or incomplete descriptors without losing valid text", async () => {
  const unsafe = [
    "http://files.slack.com/files-pri/F/test.png",
    "https://files.slack.com.evil.test/files-pri/F/test.png",
    "https://evil.files.slack.com/files-pri/F/test.png",
    "https://files.slack.com./files-pri/F/test.png",
    "https://files.slack.com:444/files-pri/F/test.png",
    "https://files.slack.com@evil.test/files-pri/F/test.png",
    "https://evil.test@files.slack.com/files-pri/F/test.png",
    "//files.slack.com/files-pri/F/test.png",
    "https://%66iles.slack.com/files-pri/F/test.png",
    "https://files.slack.com/files-pri-mimic/F/test.png",
    "https://files.slack.com/files-pri/",
    "https://files.slack.com/other/../files-pri/F/test.png",
    "https://files.slack.com/%66iles-pri/F/test.png",
    "https://files.slack.com/files-pri/F/%2e%2e/test.png",
    "https://files.slack.com/files-pri/F/%2fredirect",
    "https://files.slack.com/files-pri/F/%5credirect",
    "https://files.slack.com/files-pri/F/%252fredirect",
    "https://files.slack.com/files-pri/F/%00test.png",
    "https://files.slack.com/files-pri/F/%0D%0Atest.png",
    "https://files.slack.com/files-pri/F/%not-encoded",
    "https://files.slack.com/files-pri/F//test.png",
    "https://files.slack.com/files-pri/F/test.png?redirect=https://evil.test",
    "https://files.slack.com/files-pri/F/test.png#",
    "https://files.slack.com/files-pri/F/" + "a".repeat(2049),
  ]
  for (const url of unsafe) {
    // An unsafe preferred URL cannot silently switch to a different URL.
    const { messages } = await receive(withFiles([{ ...file, url_private_download: url }], message.event.text))
    assert.equal(messages.length, 1)
    assert.equal(Object.hasOwn(messages[0], "files"), false)
  }
  for (const descriptor of [
    { ...file, is_external: true },
    { ...file, is_external: "false" },
    { ...file, is_external: undefined },
    { ...file, mode: "external" },
    { ...file, mode: undefined },
    { ...file, filetype: "remote" },
    { ...file, file_access: "check_file_info" },
    { id: file.id, mode: "file_access", file_access: "check_file_info" },
    { ...file, id: "bad\nfile" },
    null,
  ])
    assert.deepEqual((await receive(withFiles([descriptor]))).messages, [])

  const encodedName = "https://files.slack.com/files-pri/F/download/file%20name.png"
  const good = await receive(withFiles([{ ...file, url_private_download: encodedName }]))
  assert.equal(good.messages[0].files[0].request.url, encodedName)
})

test("File projection limits untrusted collection and metadata sizes", async () => {
  const tooMany = Array.from({ length: 21 }, (_, index) => ({ ...file, id: "F" + index }))
  assert.deepEqual((await receive(withFiles(tooMany))).messages, [])
  const repeated = await receive(
    withFiles([
      file,
      file,
      {
        ...file,
        id: "F2",
        name: "a".repeat(256),
        mimetype: "text/html\r\n",
        size: -1,
      },
    ]),
  )
  assert.deepEqual(
    repeated.messages[0].files.map(({ id, name, mediaType, size }) => ({ id, name, mediaType, size })),
    [
      { id: file.id, name: file.name, mediaType: file.mimetype, size: file.size },
      { id: "F2", name: null, mediaType: null, size: null },
    ],
  )
})

test("The file response reader leaves a direct response streaming and cancels rejected bodies", async () => {
  const response = new Response(new Uint8Array([0, 130, 255]))
  const bytes = await readChannelFile(response)
  assert.equal(bytes, response.body)
  assert.deepEqual([...new Uint8Array(await new Response(bytes).arrayBuffer())], [0, 130, 255])
  for (const status of [206, 302, 403]) {
    let cancelled = false
    const body = new ReadableStream({
      cancel() {
        cancelled = true
      },
    })
    const redirect = new Response(body, { status, headers: { location: "https://other.example.test" } })
    assert.equal(await readChannelFile(redirect), null)
    assert.equal(cancelled, true)
  }
})

test("A custom signed channel uses the same file rules with its own paths, host and credential", async () => {
  const custom = structuredClone(slack)
  custom.id = "private-files"
  const items = custom.reference.surfaces.channel.messages[0].files
  items.items = "event.documents"
  items.url = ["location"]
  items.base_url = "https://documents.example.test/private/"
  items.credential = "token"
  items.scopes = ["documents:read"]
  const source = defineService(custom)
  const payload = {
    ...message,
    event: {
      ...message.event,
      files: [],
      documents: [
        {
          ...file,
          location: "https://documents.example.test/private/item.png",
        },
      ],
    },
  }
  const delivery = await receive(payload, source)
  const [attachment] = delivery.messages[0].files
  assert.equal(attachment.request.url, "https://documents.example.test/private/item.png")
  assert.equal(attachment.credential, "token")
  assert.deepEqual(attachment.scopes, ["documents:read"])
  assert.ok(allowedHosts(source).some(entry => entry.kind === "host" && entry.host === "documents.example.test"))
  assert.ok(allowedHosts(defineService(slack)).some(entry => entry.kind === "host" && entry.host === "files.slack.com"))

  const untrusted = structuredClone(source)
  untrusted.reference.surfaces.events.verify = { type: "token", header: "X-Receiver-Token" }
  untrusted.reference.surfaces.events.body_formats = ["json"]
  delete untrusted.reference.surfaces.events.more_verify
  delete untrusted.reference.surfaces.events.handshake
  delete untrusted.reference.surfaces.channel.route
  const result = await receiveChannel(
    defineService(untrusted),
    {
      body: signed(payload).body,
      headers: new Headers({ "X-Receiver-Token": secret }),
    },
    secret,
    options,
  )
  assert.equal(result.proof, "shared_token")
  assert.equal(Object.hasOwn(result.messages[0], "files"), false)

  for (const base_url of [
    "https://documents.example.test",
    "https://documents.example.test/",
    "https://{settings.host}/private/",
    "https://documents.example.test/%2e/private/",
    "https://documents.example.test@other.test/private/",
  ]) {
    const invalid = structuredClone(source)
    invalid.reference.surfaces.channel.messages[0].files.base_url = base_url
    assert.throws(() => defineService(invalid), /files\.base_url/u)
  }
})
