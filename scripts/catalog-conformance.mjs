import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import * as api from "@checkfu/integrations/api"
import { catalog } from "@checkfu/integrations/catalog"
import * as channelMessages from "@checkfu/integrations/channel-messages"
import * as mcp from "@checkfu/integrations/connectors"
import { mcpEventProfile } from "@checkfu/integrations/mcp-events"
import { mcpSetup, mcpSetupUrl } from "@checkfu/integrations/mcp-setup"
import { pollRequest, pollSetups } from "@checkfu/integrations/polling"
import { providerRequest } from "@checkfu/integrations/providers"
import { subscriptionSetup } from "@checkfu/integrations/subscriptions"
import { allowedHosts, defineProvider, defineService, validateDefinition } from "@checkfu/integrations/validate"
import { webhookSetup } from "@checkfu/integrations/webhook-setup"
import { webhookHeaders } from "@checkfu/integrations/webhooks"
import { readDefinition } from "./catalog-yaml.mjs"
import { capabilityEvidence, capabilityEvidenceTiers, webhookEvidence } from "./evidence.mjs"

const catalogDirectory = new URL("../catalog/", import.meta.url)

const sampleInputs = {
  string: "fixture",
  integer: 1,
  number: 1,
  boolean: true,
  array: ["fixture"],
  object: { label: "fixture" },
}

function sampleSettings(definition) {
  return Object.fromEntries([
    ["host_url", "https://fixture.example.com"],
    ["host_version", "test"],
    ...(definition.reference?.settings ?? []).map(field => [
      field.id,
      field.default ??
      field.choices?.[0]?.value ??
      (field.pattern === undefined ? undefined : field.placeholder) ??
      (field.host?.suffixes?.[0] === undefined ? undefined : "fixture." + field.host.suffixes[0]) ??
      (field.id === "host" || field.id === "tenant_domain" ? "fixture.example.com" :
        field.id === "region" ? "us" : field.id === "phone_number_id" ? "12345" : "fixture"),
    ]),
  ])
}

function sampleCredentialValues(credential, send) {
  const names = new Set((credential?.fields ?? []).map(field => field.id))
  const templates = []
  if (send !== undefined) {
    if ("value" in send && typeof send.value === "string") templates.push(send.value)
    if ("headers" in send && send.headers !== undefined) {
      for (const value of Object.values(send.headers)) {
        if (typeof value === "string") templates.push(value)
      }
    }
    if ("basic" in send && send.basic !== undefined) {
      if (typeof send.basic.username === "string") templates.push(send.basic.username)
      if (typeof send.basic.password === "string") templates.push(send.basic.password)
    }
  }
  for (const template of templates) {
    for (const [, name] of template.matchAll(/\{([A-Za-z][A-Za-z0-9_]*)\}/gu)) names.add(name)
  }
  if (names.size === 0) names.add("token")
  return Object.fromEntries([...names].map(name => [name, `sample-${name}`]))
}

function sameHeaders(left, right) {
  assert.deepEqual([...left.entries()], [...right.entries()])
}

function sameRequest(left, right) {
  assert.equal(left.method, right.method)
  assert.equal(left.url, right.url)
  assert.equal(left.redirect, right.redirect)
  sameHeaders(left.headers, right.headers)
}

function actionInputFor(tool) {
  const properties = tool.inputSchema?.properties ?? {}
  return Object.fromEntries(
    Object.entries(properties).map(([key, field]) => [
      key,
      field.enum?.[0] ?? sampleInputs[field.type] ?? "fixture",
    ]),
  )
}

function sameActionDocument(customDoc, curatedDoc, customName, curatedId, label) {
  if (curatedDoc === null) {
    assert.equal(customDoc, null, label)
    return
  }
  assert.ok(customDoc !== null, label)
  assert.equal(curatedDoc.info.title, curatedId, `${label}: curated info.title`)
  assert.equal(customDoc.info.title, customName, `${label}: custom info.title`)
  assert.deepEqual(
    { ...customDoc, info: { ...customDoc.info, title: curatedId } },
    curatedDoc,
    label,
  )
}

function tryProjection(source, settings, selection) {
  try {
    return api.actionDocument(source, settings, selection)
  } catch {
    return null
  }
}

function readFolder(folder) {
  const directory = new URL(`${folder}/`, catalogDirectory)
  return readdirSync(directory)
    .filter(file => file.endsWith(".yaml"))
    .sort()
    .map(file => ({
      folder,
      file,
      definition: /** @type {any} */ (readDefinition(file, readFileSync(new URL(file, directory), "utf8"))),
    }))
}

function checkProviderRow(entry, definition, tiers) {
  const custom = defineProvider({ ...definition, id: `custom-${definition.id}` })
  const curatedValid = validateDefinition(definition, { issues: true })
  const customValid = validateDefinition(custom, { issues: true })
  assert.equal(curatedValid.ok, true, `${definition.id}: curated provider validation failed`)
  assert.equal(customValid.ok, true, `${definition.id}: custom provider validation failed`)
  assert.deepEqual(allowedHosts(custom), allowedHosts(definition), `${definition.id}: allowedHosts mismatch`)

  const settings = sampleSettings(definition)
  for (const route of definition.reference.speaks) {
    const curated = providerRequest(definition.id, route.format, "sample-provider-key", settings)
    const privateBuilt = providerRequest(custom, route.format, "sample-provider-key", settings)
    assert.equal(privateBuilt.baseURL, curated.baseURL, `${definition.id}.${route.format}: baseURL mismatch`)
    sameHeaders(privateBuilt.headers, curated.headers)
  }
  return {
    id: definition.id,
    kind: "provider",
    surface: "inference",
    supported: true,
    evidence: entry.capabilities[0].evidence,
    ...tiers,
    curatedOk: true,
    customOk: true,
    gapReason: null,
  }
}

function checkApiRow(id, definition, custom, capability, tiers) {
  const surface = definition.reference.surfaces.api
  if (surface?.base_url === undefined) {
    return {
      id, kind: "connector", surface: "api", supported: false, evidence: capability.evidence, ...tiers,
      curatedOk: true, customOk: true, gapReason: "api_missing_base_url",
    }
  }
  const settings = sampleSettings(definition)
  const curatedSetup = api.apiSetup(id)
  const customSetup = api.apiSetup(custom)
  assert.deepEqual(customSetup, curatedSetup, `${id}: apiSetup parity`)
  sameRequest(
    api.apiRequest(custom, { method: "GET", path: "/conformance-check" }, settings),
    api.apiRequest(id, { method: "GET", path: "/conformance-check" }, settings),
  )

  for (const accepted of surface.accepts ?? []) {
    const credential = definition.reference.credentials[accepted.credential]
    assert.deepEqual(
      api.credentialSend(custom, accepted.credential),
      api.credentialSend(id, accepted.credential),
      `${id}.${accepted.credential}: credentialSend parity`,
    )
    if (accepted.send !== undefined && ("header" in accepted.send || "basic" in accepted.send)) {
      const values = sampleCredentialValues(credential, accepted.send)
      sameHeaders(
        api.credentialHeaders(custom, accepted.credential, values),
        api.credentialHeaders(id, accepted.credential, values),
      )
    }
  }

  let gapReason = null
  if (surface.check !== undefined) {
    const accepted = surface.accepts?.[0]
    assert.ok(accepted, `${id}: check requires an accepted credential`)
    const bodyField = api.bodyCredentialCheckField(id, accepted.credential)
    assert.equal(api.bodyCredentialCheckField(custom, accepted.credential), bodyField, `${id}: bodyCredentialCheckField parity`)
    const bodyToken = bodyField === null ? undefined : "sample-body-token"
    sameRequest(
      api.checkRequest(custom, accepted.credential, settings, bodyToken),
      api.checkRequest(id, accepted.credential, settings, bodyToken),
    )
    assert.deepEqual(
      api.anonymousCheckDenialStatuses(custom),
      api.anonymousCheckDenialStatuses(id),
      `${id}: anonymousCheckDenialStatuses parity`,
    )
  } else if ((surface.accepts?.length ?? 0) > 0) {
    const recorded = (definition.reference.gaps ?? []).find(gap => gap.surface === "api" && gap.needs === "api.credential_check")
    gapReason = recorded ? "api_recorded_check_gap" : "api_missing_credential_check"
  }

  const curatedActions = api.actions(id)
  assert.deepEqual(api.actions(custom), curatedActions, `${id}: actions parity`)
  sameActionDocument(tryProjection(custom, settings), tryProjection(id, settings), custom.name, id, `${id}: actionDocument parity`)
  for (const tool of curatedActions) {
    const input = actionInputFor(tool)
    sameRequest(
      api.actionRequest(custom, tool.name, input, settings),
      api.actionRequest(id, tool.name, input, settings),
    )
    sameActionDocument(
      tryProjection(custom, settings, { action: tool.name }),
      tryProjection(id, settings, { action: tool.name }),
      custom.name,
      id,
      `${id}.${tool.name}: selected actionDocument parity`,
    )
  }
  assert.deepEqual(api.openApi(custom, settings), api.openApi(id, settings), `${id}: openApi parity`)

  return {
    id, kind: "connector", surface: "api", supported: true, evidence: capability.evidence, ...tiers,
    curatedOk: true, customOk: true, gapReason,
  }
}

function checkMcpRow(id, definition, custom, capability, tiers) {
  const settings = sampleSettings(definition)
  assert.deepEqual(mcpSetup(custom), mcpSetup(id), `${id}: mcpSetup parity`)
  assert.equal(mcpSetupUrl(custom, settings), mcpSetupUrl(id, settings), `${id}: mcpSetupUrl parity`)
  assert.equal(mcp.mcpUrl(custom, settings), mcp.mcpUrl(id, settings), `${id}: mcpUrl parity`)
  assert.deepEqual(mcpEventProfile(custom), mcpEventProfile(id), `${id}: mcpEventProfile parity`)
  for (const accepted of definition.reference.surfaces.mcp?.accepts ?? []) {
    assert.deepEqual(
      mcp.credentialSend(custom, accepted.credential),
      mcp.credentialSend(id, accepted.credential),
      `${id}.${accepted.credential}: mcp credentialSend parity`,
    )
    const credential = definition.reference.credentials[accepted.credential]
    if (accepted.send !== undefined && ("header" in accepted.send || "basic" in accepted.send)) {
      const values = sampleCredentialValues(credential, accepted.send)
      sameHeaders(
        mcp.credentialHeaders(custom, accepted.credential, values),
        mcp.credentialHeaders(id, accepted.credential, values),
      )
    }
  }
  return {
    id, kind: "connector", surface: "mcp", supported: true, evidence: capability.evidence, ...tiers,
    curatedOk: true, customOk: true, gapReason: tiers.observedProbe ? null : "mcp_no_confirmed_probe",
  }
}

function checkWebhookRow(id, definition, custom, capability, tiers) {
  if (!capability.supported) {
    const evidence = webhookEvidence(id, definition)
    const gapReason = evidence === "unverified"
      ? "webhook_unverified_vendor_gap"
      : definition.surfaces?.webhook === undefined
        ? "webhook_missing_executable_surface"
        : "webhook_missing_vendor_evidence"
    return {
      id, kind: "trigger", surface: "webhook", supported: false, evidence: capability.evidence, ...tiers,
      curatedOk: true, customOk: true, gapReason,
    }
  }
  assert.deepEqual(webhookSetup(custom), webhookSetup(id), `${id}: webhookSetup parity`)
  assert.deepEqual(webhookHeaders(custom), webhookHeaders(id), `${id}: webhookHeaders parity`)
  if (definition.reference.surfaces.events?.subscribe !== undefined) {
    assert.deepEqual(subscriptionSetup(custom), subscriptionSetup(id), `${id}: subscriptionSetup parity`)
  }
  return {
    id, kind: "trigger", surface: "webhook", supported: true, evidence: capability.evidence, ...tiers,
    curatedOk: true, customOk: true, gapReason: null,
  }
}

function checkPollRow(id, definition, custom, capability, tiers) {
  assert.deepEqual(pollSetups(custom), pollSetups(id), `${id}: pollSetups parity`)
  for (const poll of definition.reference.surfaces.poll ?? []) {
    for (const example of poll.examples ?? []) {
      const options = {
        inputs: example.inputs,
        settings: example.settings,
        cursor: null,
        nowMs: Date.parse(example.start),
        maxPageSize: example.max_page_size,
      }
      sameRequest(pollRequest(custom, poll.id, options), pollRequest(id, poll.id, options))
    }
  }
  return {
    id, kind: "trigger", surface: "poll", supported: true, evidence: capability.evidence, ...tiers,
    curatedOk: true, customOk: true, gapReason: null,
  }
}

function checkChannelRow(id, definition, custom, capability, tiers) {
  const channel = definition.reference.surfaces.channel
  if (channel?.form_message_lookup?.transport?.setup !== undefined) {
    assert.deepEqual(channelMessages.formMessageSetup(custom), channelMessages.formMessageSetup(id), `${id}: formMessageSetup parity`)
  }
  if (channel?.resource_notification?.registration?.setup !== undefined) {
    assert.deepEqual(
      channelMessages.channelResourceSubscriptionSetup(custom),
      channelMessages.channelResourceSubscriptionSetup(id),
      `${id}: channelResourceSubscriptionSetup parity`,
    )
  }
  if (!capability.supported) {
    return {
      id, kind: "channel", surface: "channel", supported: false, evidence: capability.evidence, ...tiers,
      curatedOk: true, customOk: true, gapReason: "channel_awaiting_host_verification",
    }
  }
  if (definition.surfaces?.channel?.protocol === "catalog") {
    assert.deepEqual(channelMessages.splitText(custom, "Conformance check"), channelMessages.splitText(id, "Conformance check"))
    if (channel?.credential_check !== undefined) {
      const customCheck = channelMessages.channelCredentialCheckRequest(custom)
      const curatedCheck = channelMessages.channelCredentialCheckRequest(id)
      assert.ok(customCheck !== null && curatedCheck !== null, `${id}: channelCredentialCheckRequest`)
      assert.equal(customCheck.credential, curatedCheck.credential, `${id}: channel credential parity`)
      sameRequest(customCheck.request, curatedCheck.request)
    }
  }
  return {
    id, kind: "channel", surface: "channel", supported: true, evidence: capability.evidence, ...tiers,
    curatedOk: true, customOk: true, gapReason: null,
  }
}

export function evaluateCatalogConformance() {
  const conformance = JSON.parse(readFileSync(new URL("openapi-conformance.json", catalogDirectory), "utf8"))
  const probes = JSON.parse(readFileSync(new URL("probes.json", catalogDirectory), "utf8"))
  const entriesById = new Map(catalog.map(entry => [entry.id, entry]))
  const providers = readFolder("providers")
  const services = readFolder("services")
  const rows = []

  for (const { definition } of providers) {
    const entry = entriesById.get(definition.id)
    assert.ok(entry, `Missing catalog entry for provider ${definition.id}`)
    const tiers = capabilityEvidenceTiers(definition.id, definition, "inference", { conformance, probes })
    rows.push(checkProviderRow(entry, definition, tiers))
  }

  for (const { definition } of services) {
    const id = definition.id
    const entry = entriesById.get(id)
    assert.ok(entry, `Missing catalog entry for service ${id}`)
    const custom = defineService({ ...definition, id: `custom-${id}` })
    const curatedValid = validateDefinition(definition, { issues: true })
    const customValid = validateDefinition(custom, { issues: true })
    assert.equal(curatedValid.ok, true, `${id}: curated service validation failed`)
    assert.equal(customValid.ok, true, `${id}: custom service validation failed`)
    assert.deepEqual(allowedHosts(custom), allowedHosts(definition), `${id}: allowedHosts parity`)

    for (const capability of entry.capabilities) {
      const expectedEvidence = capabilityEvidence(id, definition, capability.surface, { conformance, probes })
      assert.equal(capability.evidence, expectedEvidence, `${id}.${capability.surface}: evidence mismatch`)
      const tiers = capabilityEvidenceTiers(id, definition, capability.surface, { conformance, probes })
      switch (capability.surface) {
        case "api":
          rows.push(checkApiRow(id, definition, custom, capability, tiers))
          break
        case "mcp":
          rows.push(checkMcpRow(id, definition, custom, capability, tiers))
          break
        case "cli":
          rows.push({
            id, kind: "connector", surface: "cli", supported: false, evidence: capability.evidence, ...tiers,
            curatedOk: true, customOk: true, gapReason: "cli_surface_reference_only",
          })
          break
        case "webhook":
          rows.push(checkWebhookRow(id, definition, custom, capability, tiers))
          break
        case "poll":
          rows.push(checkPollRow(id, definition, custom, capability, tiers))
          break
        case "channel":
          rows.push(checkChannelRow(id, definition, custom, capability, tiers))
          break
        default:
          throw new Error(`Unhandled catalog surface ${capability.surface} on ${id}`)
      }
    }
  }

  // Standard Webhooks built-in entry
  const standardWebhook = entriesById.get("webhook")
  assert.ok(standardWebhook, "Missing built-in standard webhook catalog entry")
  rows.push({
    id: "webhook",
    kind: "trigger",
    surface: "webhook",
    supported: true,
    evidence: "sdk",
    observedProbe: false,
    scriptedContract: "sdk",
    scriptedRuntime: null,
    authorizedLive: false,
    curatedOk: true,
    customOk: true,
    gapReason: null,
  })

  const pollServices = services.filter(({ definition }) => (definition.reference.surfaces.poll?.length ?? 0) > 0)
  const pollRecipes = pollServices.reduce((sum, { definition }) => sum + definition.reference.surfaces.poll.length, 0)
  const vendorCheckedWebhooks = rows.filter(row => row.id !== "webhook" && row.surface === "webhook" && row.supported).length
  const gapsByReason = {}
  for (const row of rows) {
    if (row.gapReason !== null) gapsByReason[row.gapReason] = (gapsByReason[row.gapReason] ?? 0) + 1
  }

  return {
    summary: {
      sourcedDefinitions: services.length,
      providers: providers.length,
      vendorCheckedWebhooks,
      pollRecipes,
      pollServices: pollServices.length,
      rowsTotal: rows.length,
      supportedRows: rows.filter(row => row.supported).length,
      unsupportedRows: rows.filter(row => !row.supported).length,
      curatedPassed: rows.filter(row => row.curatedOk).length,
      customParityPassed: rows.filter(row => row.customOk).length,
      failedRows: rows.filter(row => !row.curatedOk || !row.customOk).length,
      evidenceTiers: {
        observedProbe: rows.filter(row => row.observedProbe).length,
        scriptedContract: {
          sdk: rows.filter(row => row.scriptedContract === "sdk").length,
          example: rows.filter(row => row.scriptedContract === "example").length,
          openapi: rows.filter(row => row.scriptedContract === "openapi").length,
        },
        scriptedRuntime: {
          emulateDev: rows.filter(row => row.scriptedRuntime === "emulate.dev").length,
          localFixture: rows.filter(row => row.scriptedRuntime === "local-fixture").length,
        },
        authorizedLive: rows.filter(row => row.authorizedLive).length,
      },
      gapsByReason,
    },
    rows,
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const report = evaluateCatalogConformance()
  if (process.argv.includes("--json")) {
    console.log(JSON.stringify(report.summary, null, 2))
  } else {
    const { summary } = report
    console.log([
      `Sourced definitions: ${summary.sourcedDefinitions} (providers: ${summary.providers})`,
      `Vendor-checked webhooks: ${summary.vendorCheckedWebhooks}`,
      `Polling recipes: ${summary.pollRecipes} across ${summary.pollServices} services`,
      `Capability rows: ${summary.rowsTotal} (${summary.supportedRows} supported, ${summary.unsupportedRows} unsupported, ${summary.failedRows} failed)`,
      `Curated/custom parity: ${summary.curatedPassed}/${summary.rowsTotal} curated, ${summary.customParityPassed}/${summary.rowsTotal} custom`,
      `Observed probe evidence: ${summary.evidenceTiers.observedProbe}`,
      `Scripted contract evidence: sdk ${summary.evidenceTiers.scriptedContract.sdk}, example ${summary.evidenceTiers.scriptedContract.example}, openapi ${summary.evidenceTiers.scriptedContract.openapi}`,
      `Scripted runtime evidence: emulate.dev ${summary.evidenceTiers.scriptedRuntime.emulateDev}, local-fixture ${summary.evidenceTiers.scriptedRuntime.localFixture}`,
      `Authorized live evidence: ${summary.evidenceTiers.authorizedLive} (reported separately)`,
      `Protocol-level gaps: ${Object.entries(summary.gapsByReason).sort().map(([k, v]) => `${k}=${v}`).join(", ")}`,
    ].join("\n"))
  }
}
