import type { Definition, ProviderDefinition, ServiceDefinition } from "./definition.js";
import type { FormValues } from "./form-fields.js";
import type { WebhookFormKind } from "./webhook-forms.js";
export declare const forms: {
    webhook: {
        standard_webhooks: {
            fields: import("./form-fields.js").GuidedField[];
            credential: {
                readonly id: "secret";
                readonly label: "Signing secret";
                readonly secret: true;
            };
        };
        hmac_header: {
            fields: import("./form-fields.js").GuidedField[];
            credential: {
                readonly id: "secret";
                readonly label: "Signing secret";
                readonly secret: true;
            };
        };
        shared_token: {
            fields: import("./form-fields.js").GuidedField[];
            credential: {
                id: string;
                label: string;
                secret: true;
            };
        };
    };
    mcp: {
        readonly fields: readonly import("./form-fields.js").GuidedField[];
        readonly credentials: {
            readonly bearer: {
                readonly id: "token";
                readonly label: "Bearer token";
                readonly secret: true;
            };
        };
    };
    poll: {
        readonly fields: readonly import("./form-fields.js").GuidedField[];
        readonly credential: {
            readonly id: "token";
            readonly label: "Bearer token";
            readonly secret: true;
        };
    };
    channel: {
        readonly fields: readonly import("./form-fields.js").GuidedField[];
        readonly verifiers: {
            standard_webhooks: {
                fields: import("./form-fields.js").GuidedField[];
                credential: {
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                };
            };
            hmac_header: {
                fields: import("./form-fields.js").GuidedField[];
                credential: {
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                };
            };
            shared_token: {
                fields: import("./form-fields.js").GuidedField[];
                credential: {
                    id: string;
                    label: string;
                    secret: true;
                };
            };
        };
        readonly replyCredential: {
            readonly id: "token";
            readonly label: "Reply bearer token";
            readonly secret: true;
        };
    };
};
export { allowedHosts } from "./allowed-hosts.js";
export type { OutboundHost } from "./allowed-hosts.js";
export type { FormValues, GuidedField } from "./form-fields.js";
export type { WebhookFormKind, WebhookFormValues } from "./webhook-forms.js";
export type { ApiAction, ApiSurface, ChannelAdmissionRule, ChannelFileRule, ChannelInstallationFields, ChannelSurface, CredentialAcceptance, CredentialDefinition, CredentialSend, Definition, EventsSurface, EventVerifier, FormField, McpSurface, ProviderDefinition, ServiceDefinition, SettingField, VendorSource, } from "./definition.js";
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
export type GuidedFormKind = WebhookFormKind | "mcp" | "poll" | "channel";
/** Create a private service. The host collects and holds the credential separately. */
export declare function fromForm(kind: GuidedFormKind, values: FormValues): ServiceDefinition;
