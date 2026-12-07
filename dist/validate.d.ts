import type { Definition, ProviderDefinition, ServiceDefinition } from "./definition.js";
export type { ApiAction, ApiSurface, ChannelSurface, CredentialAcceptance, CredentialDefinition, CredentialSend, Definition, EventsSurface, EventVerifier, FormField, McpSurface, ProviderDefinition, ServiceDefinition, SettingField, VendorSource, } from "./definition.js";
export interface DefinitionIssue {
    readonly path: string;
    readonly message: string;
}
export type DefinitionValidation = {
    readonly ok: true;
    readonly definition: Definition;
} | {
    readonly ok: false;
    readonly issues: readonly DefinitionIssue[];
};
/** Check the shape and references. Pass issues: true to receive a field-level report. */
export declare function validateDefinition(definition: unknown): void;
export declare function validateDefinition(definition: unknown, options: {
    readonly issues: true;
}): DefinitionValidation;
export declare function defineService<const T extends ServiceDefinition>(definition: T): T;
export declare function defineProvider<const T extends ProviderDefinition>(definition: T): T;
