import type { CredentialAcceptance, CredentialDefinition, ServiceDefinition, SettingField } from "./definition.js"
import { settingNames } from "./templates.js"

export type McpSetupAuthentication =
  | { readonly kind: "oauth" | "basic" | "manual"; readonly label: string }
  | { readonly kind: "header"; readonly label: string; readonly header: string; readonly format: "raw" | "bearer" }

export interface McpSetup {
  readonly name: string
  readonly url: string
  readonly settings: readonly SettingField[]
  readonly authentication: readonly McpSetupAuthentication[]
}

function authentication(
  { send }: CredentialAcceptance,
  credential: CredentialDefinition,
): McpSetupAuthentication {
  const { label } = credential
  if (credential.type === "oauth" || credential.type === "oauth_discovered") return { kind: "oauth", label }
  if (send === undefined || "path" in send) return { kind: "manual", label }
  if ("basic" in send) return { kind: "basic", label }
  const template = /^(Bearer )?\{([A-Za-z][A-Za-z0-9_-]*)\}$/u.exec(send.value)
  if (credential.type !== "secret" || credential.fields.length !== 1 ||
      template === null || credential.fields[0]?.id !== template[2] ||
      !/^[A-Za-z0-9_-]+$/u.test(send.header) || Object.keys(send.headers ?? {}).length > 0) {
    return { kind: "manual", label }
  }
  return { kind: "header", label, header: send.header, format: template[1] === undefined ? "raw" : "bearer" }
}

export function configuredMcpSetup({ name, reference }: ServiceDefinition): McpSetup | undefined {
  const mcp = reference.surfaces.mcp
  if (mcp === undefined) return undefined
  const names = settingNames(mcp.url)
  return {
    name,
    url: mcp.url,
    settings: reference.settings?.filter(({ id }) => names.has(id)) ?? [],
    authentication: (mcp.accepts ?? []).flatMap(acceptance => {
      const credential = Object.hasOwn(reference.credentials, acceptance.credential)
        ? reference.credentials[acceptance.credential] : undefined
      return credential === undefined ? [] : [authentication(acceptance, credential)]
    }),
  }
}
