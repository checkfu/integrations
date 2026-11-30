import { realpathSync } from "node:fs"
import { pathToFileURL } from "node:url"
import { catalog } from "@checkfu/integrations/catalog"
import { channels } from "@checkfu/integrations/channels"
import { connectors } from "@checkfu/integrations/connectors"
import { providers } from "@checkfu/integrations/providers"
import { triggers } from "@checkfu/integrations/triggers"
import { webhooks } from "@checkfu/integrations/webhooks"

export const publicMaps = { channels, connectors, providers, triggers, webhooks }

const own = (map, key) => Object.hasOwn(map, key) ? map[key] : undefined
const definition = (name, key) => ({ type: "definition", export: name, key })
const helpers = (name, key, names) => ({ type: "protocol-helper", export: name, key, helpers: names })
const channelHelpers = {
  "discord-interactions": ["verifyDiscordInteraction", "discordReplyRequest"],
}

function runtimeFor(id, { kind, surface }, maps) {
  if (kind === "provider" && surface === "inference" && own(maps.providers, id)) {
    return definition("providers", id)
  }
  if (kind === "connector" && surface === "mcp" && own(maps.connectors, id)) {
    return definition("connectors", id)
  }
  if (kind === "trigger" && surface === "webhook") {
    const native = own(maps.webhooks, id)
    if (native !== undefined) {
      const names = native.setup === "challenge"
        ? ["verifyNativeWebhook", "readNotionChallenge"]
        : ["verifyNativeWebhook"]
      return { ...helpers("webhooks", id, names), events: [...native.events] }
    }
    if (own(maps.triggers, id)) return helpers("triggers", id, ["verifyWebhookDelivery"])
  }
  if (kind === "channel" && surface === "channel") {
    const configured = own(maps.channels, id)
    const names = own(channelHelpers, configured?.channel.protocol)
    if (names !== undefined) return helpers("channels", id, [...names])
  }
  return { type: "reference-only" }
}

export function availabilityFor(entry, runtimeMaps) {
  return {
    id: entry.id,
    capabilities: entry.capabilities.map(capability => ({
      ...capability,
      runtime: runtimeFor(entry.id, capability, runtimeMaps),
    })),
  }
}

if (process.argv[1] && pathToFileURL(realpathSync(process.argv[1])).href === import.meta.url) {
  console.log(JSON.stringify(catalog.map(entry => availabilityFor(entry, publicMaps)), null, 2))
}
