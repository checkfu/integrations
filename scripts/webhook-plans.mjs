const references = /\{([^{}]+)\}/gu

function inputs(template) {
  return Array.from(template?.matchAll(references) ?? [], ([, value]) => value.toLowerCase())
}

function signedInputs(spec) {
  const signed = spec.type === "standard_webhooks"
    ? ["header.webhook-id", "header.webhook-timestamp", "body"]
    : inputs(spec.signed_content)
  return new Set(signed)
}

function isCovered(value, proof) {
  return proof.has(value) || (value.startsWith("body.") && proof.has("body"))
}

function validateSignedTemplate(spec) {
  if (spec.type === "standard_webhooks") return
  if (!["hmac_sha256", "hmac_sha1"].includes(spec.type)) {
    throw new Error(`Unsupported verifier: ${spec.type}`)
  }
  const format = inputs(spec.header_format)
  if (typeof spec.header !== "string" || format.filter(value => value === "signature").length !== 1 ||
    format.filter(value => value === "timestamp").length > 1 ||
    format.some(value => value !== "timestamp" && value !== "signature")) {
    throw new Error("HMAC needs a signature header and format")
  }
  if (!["hex", "base64"].includes(spec.encoding)) throw new Error("Unsupported HMAC signature encoding")
  const signed = inputs(spec.signed_content)
  if (signed.filter(value => value === "body").length !== 1 || !spec.signed_content.endsWith("{body}")) {
    throw new Error("HMAC signed content must end in the exact body bytes")
  }
  const proof = signedInputs(spec)
  const hasTimestamp = spec.header_format.includes("{timestamp}")
  if (signed.some(value => value !== "body" &&
    !(value === "timestamp" && (hasTimestamp || spec.timestamp?.value !== undefined)) &&
    !/^header\.[a-z0-9_-]+$/u.test(value))) {
    throw new Error("Unsupported HMAC signed input")
  }
  if (spec.timestamp !== undefined) {
    const [timestamp] = inputs(spec.timestamp.value)
    if (spec.timestamp.value !== undefined && !/^\{(?:header|body)\.[a-z0-9_.-]+\}$/iu.test(spec.timestamp.value)) {
      throw new Error("Timestamp must read one value")
    }
    const fixedTolerance = Number.isFinite(spec.timestamp.tolerance_seconds) && spec.timestamp.tolerance_seconds >= 0
    const signed = timestamp === undefined ? hasTimestamp && proof.has("timestamp")
      : isCovered(timestamp, proof) || proof.has("timestamp")
    if (!fixedTolerance || !signed) throw new Error("Timestamp must be covered by the proof and have a fixed tolerance")
  }
}

function handshakePlan(spec) {
  if (spec === undefined) return undefined
  const { when, capture, respond, verify } = spec
  const field = when?.body_field
  if (when?.method !== "POST" || typeof field !== "string" || !/^[a-z][a-z0-9_]*$/u.test(field) ||
    (when.values !== undefined && Object.entries(when.values).some(([key, value]) =>
      !/^\{body\.[a-z0-9_.-]+\}$/iu.test(key) || typeof value !== "string"))) {
    throw new Error("Expected a POST webhook challenge with JSON body conditions")
  }
  if (capture !== undefined && respond === undefined && when.exact_body === true && verify !== true &&
    capture.value === `{body.${field}}`) {
    return { kind: "capture", field }
  }
  if (capture === undefined && respond !== undefined && verify === true &&
    respond.status === 200 && respond.body === `{body.${field}}` &&
    Object.entries(respond.headers ?? {}).every(([key, value]) =>
      key.toLowerCase() === "content-type" && value === "text/plain")) {
    return { kind: "response", field, values: when.values ?? {}, response: { status: 200, headers: respond.headers ?? {} } }
  }
  throw new Error("An unsigned challenge can only capture a single field. An echo requires a signature.")
}

function sharedTokenPlan(spec) {
  const { header, body_field, token_max_length = 512 } = spec
  const headerType = typeof header === "string" && /^[a-z0-9_-]+$/iu.test(header)
  const bodyType = typeof body_field === "string" && /^[a-z][a-z0-9_]*$/u.test(body_field)
  if (!(headerType && body_field === undefined || bodyType && header === undefined) ||
    !Number.isInteger(token_max_length) || token_max_length < 1 || token_max_length > 512) {
    throw new Error("Expected one shared-token header or JSON field and a supported length")
  }
  return { header, bodyField: body_field, maxLength: token_max_length }
}

export function webhookPlan(id, { name, reference, surfaces }) {
  const adapter = surfaces?.webhook
  if (adapter === undefined) return null
  try {
    const {
      verify: primary, more_verify = [], event_type, event_id, event_account, field_formats, body_formats,
      handshake, setup, type_from_key,
    } = reference.surfaces.events
    const sharedToken = primary.type === "token" ? sharedTokenPlan(primary) : undefined
    if (sharedToken !== undefined && (more_verify.length > 0 || handshake !== undefined ||
      (body_formats ?? []).some(format => format !== "json"))) {
      throw new Error("Shared tokens require one JSON delivery proof with no challenge")
    }
    const verify = sharedToken === undefined ? [primary, ...more_verify] : []
    for (const spec of verify) validateSignedTemplate(spec)
    const fields = {}
    const claimed = []
    const coverage = verify.map(signedInputs)
    for (const [field, value] of [["event", event_type], ["id", event_id], ["account", event_account]]) {
      if (value === undefined) continue
      const tokens = inputs(value)
      if (tokens.length === 0 || tokens.some(token => !/^(body|header)\.[a-z0-9_.-]+$/u.test(token))) {
        throw new Error(`Invalid ${field} extraction template`)
      }
      if (sharedToken !== undefined && tokens.some(token =>
        token === `header.${sharedToken.header?.toLowerCase()}` || token === `body.${sharedToken.bodyField}`)) {
        throw new Error("Webhook metadata must exclude the token")
      }
      if (sharedToken === undefined && coverage.every(proof => tokens.every(token => isCovered(token, proof)))) {
        fields[field] = value
      } else {
        claimed.push(`${field} ${value}`)
        if (field === "event") fields.claimedEvent = value
        if (field === "id") fields.claimedId = value
      }
    }
    const claimedEventKeys = sharedToken === undefined ? undefined : type_from_key?.keys
    if (sharedToken !== undefined && type_from_key !== undefined &&
      (event_type !== undefined || type_from_key.in !== "body" || !Array.isArray(claimedEventKeys) ||
        claimedEventKeys.some(key => typeof key !== "string" ||
          !/^[A-Za-z][A-Za-z0-9_-]*$/u.test(key) || key === sharedToken.bodyField))) {
      throw new Error("Token-authenticated event keys must come from the JSON body and exclude the token")
    }
    for (const spec of verify) {
      if (spec.type === "standard_webhooks") continue
      const definedId = fields.id?.toLowerCase()
      const allowedId = field_formats?.id === "opaque_id" && /^\{header\.[a-z0-9_-]+\}$/u.test(definedId ?? "")
        ? definedId
        : undefined
      const time = spec.timestamp?.value?.toLowerCase()
      const allowed = [allowedId, time].filter(Boolean)
      const template = spec.signed_content.toLowerCase()
      const headers = inputs(template).filter(name => name.startsWith("header."))
      if (headers.some(name => !allowed.includes(`{${name}}`))) {
        throw new Error("A signed header needs a constrained delivery ID or timestamp format")
      }
      if (allowedId !== undefined && headers.includes(allowedId.slice(1, -1)) && !template.includes(allowedId + ".")) {
        throw new Error("A signed delivery ID must use a delimiter outside its allowed character set")
      }
    }
    if (claimed.length) console.log(`Claimed webhook metadata for ${id}: ${claimed.join(", ")}`)
    return {
      name, ...adapter, verify, fields, fieldFormats: field_formats, bodyFormats: body_formats,
      handshake: handshakePlan(handshake), instructions: setup, sharedToken, claimedEventKeys,
    }
  } catch (error) {
    throw new Error(`Invalid executable webhook plan for ${id}: ${error.message}`, { cause: error })
  }
}
