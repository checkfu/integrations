import { catalog } from "./generated/catalog.js"

export { catalog }

export type CatalogKind = "provider" | "connector" | "trigger" | "channel"

/** The strongest evidence behind a capability: a vendor SDK, a documented example, the vendor's OpenAPI document, a probe, or none. */
export type CatalogEvidence = "sdk" | "example" | "openapi" | "probe" | "none"

export type CatalogCapability = { readonly supported: boolean; readonly evidence: CatalogEvidence } & (
  | { readonly kind: "provider"; readonly surface: "inference" }
  | { readonly kind: "connector"; readonly surface: "api" | "mcp" | "cli" }
  | {
      readonly kind: "trigger"
      readonly surface: "webhook"
      readonly manualSetup?: true
      readonly manualSetupWithHostTimestamp?: true
      readonly manualSetupWithProvisioning?: true
      readonly managedSetup?: true
    }
  | { readonly kind: "trigger"; readonly surface: "poll" }
  | { readonly kind: "channel"; readonly surface: "channel"; readonly formMessageSetup?: true; readonly resourceSubscriptionSetup?: true }
)

export interface CatalogEntry {
  readonly id: string
  readonly name: string
  readonly domain?: string
  readonly categories?: readonly string[]
  readonly apiTools?: true
  readonly namedApiActions?: true
  readonly standaloneApiCheck?: true
  readonly configuredApiActions?: readonly { readonly name: string; readonly settings: readonly string[] }[]
  readonly capabilities: readonly CatalogCapability[]
}

export const catalogByKind: Readonly<Record<CatalogKind, readonly CatalogEntry[]>> = {
  provider: entriesFor("provider"),
  connector: entriesFor("connector"),
  trigger: entriesFor("trigger"),
  channel: entriesFor("channel"),
}

function entriesFor(kind: CatalogKind): readonly CatalogEntry[] {
  return catalog.filter(entry => entry.capabilities.some(capability => capability.kind === kind))
}
