import { isMapping, validateReference } from "./validation.js"

export type {
  ApiAction,
  ApiSurface,
  ChannelSurface,
  CredentialAcceptance,
  CredentialDefinition,
  CredentialSend,
  Definition,
  EventsSurface,
  EventVerifier,
  FormField,
  McpSurface,
  ProviderDefinition,
  ServiceDefinition,
  SettingField,
  VendorSource,
} from "./definition.js"

/** Check the shape and references of a catalog definition. Throws with the invalid field. */
export function validateDefinition(definition: unknown): void {
  if (!isMapping(definition) || definition.format !== 1 ||
    typeof definition.id !== "string" || !/^[a-z][a-z0-9-]*$/u.test(definition.id) ||
    typeof definition.name !== "string" || definition.name.trim() === "") {
    throw new Error("A definition needs format 1, an id, and a name.")
  }
  const { reference } = definition
  if (!isMapping(reference)) throw new Error("reference: expected vendor facts and sources")
  validateReference(reference, Object.hasOwn(reference, "kind") ? "providers" : "services")
}
