import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import * as api from "@checkfu/integrations/api"
import { catalog } from "@checkfu/integrations/catalog"
import { defineService } from "@checkfu/integrations/validate"
import { parse } from "yaml"

// Exact 86-action intake inventory derived from commit 2632c827.
export const intakeActions = Object.freeze([
  ["airtable", "get_user_info"],
  ["airtable", "list_bases"],
  ["airtable", "list_webhook_payloads"],
  ["ashby", "api_key_info"],
  ["ashby", "create_webhook"],
  ["ashby", "delete_webhook"],
  ["bamboohr", "get_employees_directory"],
  ["bamboohr", "create_webhook"],
  ["bamboohr", "delete_webhook"],
  ["cloudflare", "verify_token"],
  ["facebook-messenger", "send_message"],
  ["gong", "list_users"],
  ["greenhouse", "list_users"],
  ["greenhouse", "list_jobs"],
  ["greenhouse", "list_candidates"],
  ["helpscout", "get_current_user"],
  ["helpscout", "create_webhook"],
  ["helpscout", "delete_webhook"],
  ["lemonsqueezy", "get_user"],
  ["lemonsqueezy", "list_stores"],
  ["lemonsqueezy", "list_orders"],
  ["lemonsqueezy", "list_subscriptions"],
  ["lemonsqueezy", "list_webhooks"],
  ["lemonsqueezy", "create_webhook"],
  ["lemonsqueezy", "delete_webhook"],
  ["line", "push_message"],
  ["mattermost", "GetUser"],
  ["mattermost", "GetTeamsForUser"],
  ["mattermost", "GetChannelsForTeamForUser"],
  ["mattermost", "GetPostsForChannel"],
  ["mattermost", "GetPostThread"],
  ["mattermost", "CreatePost"],
  ["microsoft-teams", "send_to_conversation"],
  ["mux", "whoami"],
  ["mux", "list_webhooks"],
  ["mux", "create_webhook"],
  ["mux", "get_webhook"],
  ["mux", "update_webhook"],
  ["mux", "delete_webhook"],
  ["onedrive", "list_root_children"],
  ["onedrive", "list_children"],
  ["onedrive", "get_item"],
  ["onedrive", "search"],
  ["onedrive", "create_folder_in_root"],
  ["onedrive", "create_folder"],
  ["onedrive", "delete_item"],
  ["onedrive", "create_sharing_link"],
  ["outlook", "list_messages"],
  ["outlook", "get_message"],
  ["outlook", "send_mail"],
  ["outlook", "reply_to_message"],
  ["outlook", "list_events"],
  ["outlook", "list_calendar_view"],
  ["outlook", "create_event"],
  ["outlook", "update_event"],
  ["posthog", "get_current_user"],
  ["postmark", "get_server"],
  ["postmark", "list_webhooks"],
  ["postmark", "get_webhook"],
  ["postmark", "create_webhook"],
  ["postmark", "edit_webhook"],
  ["postmark", "delete_webhook"],
  ["razorpay", "list_payments"],
  ["razorpay", "get_payment"],
  ["razorpay", "list_orders"],
  ["sanity", "list_webhooks"],
  ["sanity", "create_webhook"],
  ["sanity", "get_webhook"],
  ["sanity", "update_webhook"],
  ["sanity", "delete_webhook"],
  ["sanity", "list_webhook_attempts"],
  ["sanity", "list_webhook_messages"],
  ["segment", "get_workspace"],
  ["servicenow", "list_users"],
  ["servicenow", "list_records"],
  ["servicenow", "get_record"],
  ["telegram", "getMe"],
  ["telegram", "sendMessage"],
  ["telegram", "getWebhookInfo"],
  ["trello", "get_me"],
  ["twitch", "list_eventsub_subscriptions"],
  ["twitch", "create_eventsub_subscription"],
  ["twitch", "delete_eventsub_subscription"],
  ["whatsapp", "get_phone_number"],
  ["xero", "list_connections"],
  ["zoho-crm", "get_current_user"],
])

function sampleSettings(definition) {
  return Object.fromEntries(
    (definition.reference.settings ?? []).map(field => [
      field.id,
      field.default ??
      field.choices?.[0]?.value ??
      (field.pattern === undefined ? undefined : field.placeholder) ??
      (field.host?.suffixes?.[0] === undefined ? undefined : "fixture." + field.host.suffixes[0]) ??
      (field.id === "host" || field.id === "tenant_domain" ? "fixture.example.com" :
        field.id === "region" ? "us" : field.id === "phone_number_id" ? "12345" : "fixture"),
    ]),
  )
}

function classifyGap(definition, action) {
  const surface = definition.reference.surfaces.api
  const method = action.request.split(" ")[0]
  const headers = Object.keys(surface.headers ?? {}).map(name => name.toLowerCase())
  if (surface.body === "form" && action.request_media_type === undefined && method !== "GET") {
    return "form_encoded_write"
  }
  if ((method === "GET" || method === "DELETE") && headers.includes("content-type")) {
    return "bodyless_media_header"
  }
  return "unprojected_action_contract"
}

export function evaluateActionIntake() {
  const byId = new Map(catalog.map(entry => [entry.id, entry]))
  const definitions = new Map()
  const rows = []

  for (const [id, name] of intakeActions) {
    let definition = definitions.get(id)
    if (definition === undefined) {
      definition = parse(readFileSync(new URL(`../catalog/services/${id}.yaml`, import.meta.url), "utf8"))
      definitions.set(id, definition)
    }
    const custom = defineService({ ...definition, id: `custom-${id}` })
    const entry = byId.get(id)
    assert.ok(entry, `Missing catalog entry for ${id}`)
    const action = definition.reference.surfaces.api?.actions?.find(item => item.name === name)
    assert.ok(action, `Missing intake action ${id}.${name}`)
    const settings = sampleSettings(definition)
    let document = null
    let customDocument = null
    try { document = api.actionDocument(id, settings, { action: name }) } catch {}
    try { customDocument = api.actionDocument(custom, settings, { action: name }) } catch {}
    const projected = document !== null
    assert.equal(customDocument !== null, projected, `${id}.${name}: custom projection parity`)
    const advertised = projected && (
      entry.apiTools === true ||
      entry.namedApiActions === true ||
      entry.configuredApiActions?.some(item => item.name === name) === true
    )
    rows.push({
      id,
      name,
      method: action.request.split(" ")[0],
      projected,
      advertised,
      gapReason: projected ? null : classifyGap(definition, action),
    })
  }

  const gapsByReason = {}
  for (const row of rows) {
    if (row.gapReason !== null) gapsByReason[row.gapReason] = (gapsByReason[row.gapReason] ?? 0) + 1
  }
  return {
    summary: {
      total: rows.length,
      projected: rows.filter(row => row.projected).length,
      advertised: rows.filter(row => row.advertised).length,
      gaps: rows.filter(row => !row.projected).length,
      gapsByReason,
    },
    rows,
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const { summary, rows } = evaluateActionIntake()
  console.log(JSON.stringify({
    ...summary,
    unprojected: rows.filter(row => !row.projected).map(({ id, name, method, gapReason }) => `${id}.${name} (${method}: ${gapReason})`),
  }, null, 2))
}
