export type { ApiAction, ApiSurface, ChannelSurface, CredentialAcceptance, CredentialDefinition, CredentialSend, Definition, EventsSurface, EventVerifier, FormField, McpSurface, ProviderDefinition, ServiceDefinition, SettingField, VendorSource, } from "./definition.js";
/** Check the shape and references of a catalog definition. Throws with the invalid field. */
export declare function validateDefinition(definition: unknown): void;
