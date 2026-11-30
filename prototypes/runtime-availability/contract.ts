type ReferenceOnly = { readonly type: "reference-only" }
type Definition<Name extends "providers" | "connectors"> = {
  readonly type: "definition"
  readonly export: Name
  readonly key: string
}
type ProtocolHelper<Name extends "triggers" | "webhooks" | "channels"> = {
  readonly type: "protocol-helper"
  readonly export: Name
  readonly key: string
  readonly helpers: readonly string[]
} & (Name extends "webhooks" ? { readonly events: readonly string[] } : { readonly events?: never })

export type CapabilityRuntime =
  | { readonly kind: "provider"; readonly surface: "inference"; readonly runtime: ReferenceOnly | Definition<"providers"> }
  | { readonly kind: "connector"; readonly surface: "mcp"; readonly runtime: ReferenceOnly | Definition<"connectors"> }
  | { readonly kind: "connector"; readonly surface: "api" | "cli"; readonly runtime: ReferenceOnly }
  | { readonly kind: "trigger"; readonly surface: "schedule"; readonly runtime: ReferenceOnly }
  | { readonly kind: "trigger"; readonly surface: "webhook"; readonly runtime: ReferenceOnly | ProtocolHelper<"triggers"> | ProtocolHelper<"webhooks"> }
  | { readonly kind: "channel"; readonly surface: "channel"; readonly runtime: ReferenceOnly | ProtocolHelper<"channels"> }

export type EntryRuntime = {
  readonly id: string
  readonly capabilities: readonly CapabilityRuntime[]
}

export const examples = {
  id: "linear",
  capabilities: [
    { kind: "connector", surface: "mcp", runtime: { type: "definition", export: "connectors", key: "linear" } },
    { kind: "connector", surface: "api", runtime: { type: "reference-only" } },
    { kind: "trigger", surface: "webhook", runtime: {
      type: "protocol-helper", export: "webhooks", key: "linear", helpers: ["verifyNativeWebhook"],
      events: ["Issue.create", "Issue.update"],
    } },
  ],
} as const satisfies EntryRuntime
