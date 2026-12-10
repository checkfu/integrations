import type { ChannelDefinition } from "./channels.js";
import type { WebhookAdapter, WebhookFieldFormat } from "./webhooks.js";
export type JsonValue = null | boolean | number | string | readonly JsonValue[] | JsonObject;
export type JsonObject = {
    readonly [key: string]: JsonValue;
};
export interface VendorSource {
    readonly from: readonly string[];
    readonly read: string;
    readonly quote?: string;
}
export interface FormField {
    readonly id: string;
    readonly label: string;
    readonly help?: string;
    readonly pattern?: string;
    readonly placeholder?: string;
    readonly secret?: boolean;
}
export interface SettingField extends FormField {
    readonly default?: string;
    readonly choices?: readonly {
        readonly value: string;
        readonly label: string;
        readonly hosts: Readonly<Record<string, string>>;
        readonly surfaces?: readonly (keyof ServiceSurfaces)[];
    }[];
    readonly host?: {
        readonly owner_named?: boolean;
        readonly suffixes?: readonly string[];
    };
}
interface CredentialDescription {
    readonly label: string;
    readonly permissions?: string;
}
interface OAuthDescription extends CredentialDescription {
    readonly client?: {
        readonly setup: readonly string[];
    };
}
export type CredentialDefinition = (CredentialDescription & {
    readonly type: "secret";
    readonly fields: readonly FormField[];
    readonly two_secrets?: JsonObject;
}) | (OAuthDescription & {
    readonly type: "oauth";
    readonly authorization_url: string;
    readonly token_url: string;
    readonly authorization_params?: Readonly<Record<string, string>>;
    readonly client_auth?: string;
    readonly scope_separator?: string;
    readonly scopes?: readonly string[];
    readonly refresh?: {
        readonly default_lifetime_seconds?: number;
        readonly include_redirect_uri?: boolean;
        readonly rotates?: boolean;
        readonly url?: string;
    };
}) | (OAuthDescription & {
    readonly type: "oauth_discovered";
    readonly discover: string;
    readonly registration?: string;
    readonly token_url?: string;
}) | (OAuthDescription & {
    readonly type: "client_credentials";
    readonly client_auth?: string;
    readonly scopes?: readonly string[];
    readonly token_url: string;
});
export type CredentialSend = {
    readonly header: string;
    readonly value: string;
    readonly headers?: Readonly<Record<string, string>>;
} | {
    readonly basic: {
        readonly username: string;
        readonly password: string;
    };
} | {
    readonly path: string;
};
export interface CredentialAcceptance {
    readonly credential: string;
    readonly send?: CredentialSend;
}
interface VendorReference {
    readonly domain: string;
    readonly credentials: Readonly<Record<string, CredentialDefinition>>;
    readonly settings?: readonly SettingField[];
    readonly sources: Readonly<Record<string, VendorSource>>;
    readonly gaps?: readonly {
        readonly surface: keyof ServiceSurfaces | "sign-in" | "settings";
        readonly needs: string;
        readonly detail: string;
    }[];
}
export interface ApiActionExample {
    readonly input: JsonObject;
    readonly settings?: Readonly<Record<string, string>>;
    readonly request: {
        readonly method: string;
        readonly url: string;
        readonly headers?: Readonly<Record<string, string>>;
        readonly body?: JsonObject | string;
    };
    readonly rejected_inputs?: readonly JsonObject[];
    readonly operation?: {
        readonly path: string;
        readonly status: 200 | 201;
        readonly media_type: "application/json" | `application/${string}+json`;
    };
}
export interface ApiAction {
    readonly name: string;
    readonly request: string;
    readonly summary: string;
    readonly request_media_type?: "application/json";
    readonly response_media_type?: "application/json" | `application/${string}+json`;
    readonly success_status?: 200 | 201;
    readonly examples?: readonly ApiActionExample[];
    readonly input?: Readonly<Record<string, {
        readonly type: string;
        readonly description?: string;
        readonly required?: boolean;
        readonly enum?: readonly JsonValue[];
        readonly in?: string;
    }>>;
}
export interface ApiCheckExample {
    readonly credential: string;
    readonly settings?: Readonly<Record<string, string>>;
    readonly credential_values: Readonly<Record<string, string>>;
    readonly request: {
        readonly method: "GET" | "POST";
        readonly url: string;
        readonly headers?: Readonly<Record<string, string>>;
        readonly body?: JsonObject;
    };
    readonly auth_headers: Readonly<Record<string, string>>;
    readonly setup_credentials?: readonly string[];
    readonly response: {
        readonly body: JsonObject | readonly JsonValue[];
        readonly account: string | null;
    };
    readonly action?: string;
    readonly denied_status?: number;
    readonly refused_responses?: readonly (JsonObject | readonly JsonValue[])[];
    readonly rejected_settings?: readonly {
        readonly setting: string;
        readonly value: string;
    }[];
}
export interface ApiSurface {
    readonly type: "openapi" | "actions" | "discovery" | "graphql";
    readonly accepts?: readonly CredentialAcceptance[];
    readonly actions?: readonly ApiAction[];
    readonly base_url?: string;
    readonly body?: string;
    readonly check?: {
        readonly request: string;
        readonly account?: string;
        readonly body?: JsonObject;
        readonly body_credential?: {
            readonly credential: string;
            readonly field: string;
        };
        readonly body_settings?: Readonly<Record<string, string>>;
        readonly expect?: JsonObject;
        readonly name?: string;
        readonly require_anonymous_denial?: true | "include_not_found";
        readonly response_fields?: readonly string[];
        readonly response_type?: "array" | "object";
        readonly examples?: readonly ApiCheckExample[];
    };
    readonly description?: string;
    readonly document_base_url?: string;
    readonly document_operations?: readonly string[];
    readonly document_path_item?: {
        readonly path: string;
        readonly openapi: string;
    };
    readonly document_omit_query_parameters?: readonly string[];
    readonly document_response_schemas?: false;
    readonly headers?: Readonly<Record<string, string>>;
    readonly more_descriptions?: readonly string[];
    readonly reads?: readonly string[];
    readonly refused?: readonly JsonObject[];
    readonly url?: string;
    readonly writes?: readonly string[];
}
export interface McpSurface {
    readonly url: string;
    readonly accepts?: readonly CredentialAcceptance[];
    readonly registration?: "client_id_document" | "dynamic" | "preregistered";
}
export interface TimestampRule {
    readonly unit: "s" | "ms" | "iso";
    readonly tolerance_seconds: number | "host";
    readonly value?: string;
}
export interface EventVerifier {
    readonly type: "hmac_sha1" | "hmac_sha256" | "hmac_sha512" | "ed25519" | "token" | "standard_webhooks" | "jwt" | "jws";
    readonly algorithm?: string;
    readonly body_field?: string;
    readonly claims?: JsonObject;
    readonly credential?: string;
    readonly encoding?: string;
    readonly endorsement?: string;
    readonly header?: string;
    readonly header_format?: string;
    readonly header_separator?: string;
    readonly header_sets?: string;
    readonly issuer?: string;
    readonly keys?: string;
    readonly keys_max_age_seconds?: number;
    readonly more_headers?: readonly string[];
    readonly more_issuers?: readonly string[];
    readonly name?: string;
    readonly reject_url_query_parameter?: string;
    readonly secret?: {
        readonly decode?: string;
        readonly strip_prefix?: string;
    };
    readonly signed_content?: string;
    readonly signing_id?: string;
    readonly skew_seconds?: number;
    readonly timestamp?: TimestampRule;
    readonly token_max_length?: number;
    readonly tolerance_seconds?: number | "host";
}
interface SubscriptionEventRecords {
    readonly item_field: string;
}
interface SubscriptionRequestExample {
    readonly method: string;
    readonly url: string;
    readonly headers?: Readonly<Record<string, string>>;
    readonly body?: JsonObject | string;
}
interface SubscriptionInputField extends FormField {
    readonly body_type?: "integer";
}
type SubscriptionReceiptConditions = Readonly<Record<string, boolean | number | string | readonly []>>;
export interface WebhookSubscription {
    readonly credential: string;
    readonly account_input?: string;
    readonly account_check?: true;
    readonly account_via_signing_key?: true;
    readonly response_account?: string;
    readonly response_callback_url?: string;
    readonly response_events?: string;
    readonly response_events_format?: "comma" | "single" | "flags" | SubscriptionEventRecords;
    readonly endpoint_input?: string;
    readonly api_headers?: readonly string[];
    readonly secret: {
        readonly from_response?: string;
        readonly generate?: boolean | {
            readonly max_length: number;
        };
        readonly held?: boolean;
        readonly pattern?: string;
        readonly retrieve?: {
            readonly request: string;
            readonly field: string;
            readonly expect?: SubscriptionReceiptConditions;
        };
    };
    readonly request?: string;
    readonly body?: JsonObject;
    readonly body_encoding?: "form";
    readonly id?: string;
    readonly inputs?: readonly SubscriptionInputField[];
    readonly lasts_seconds?: number;
    readonly expires_at?: string;
    readonly expect?: SubscriptionReceiptConditions;
    readonly response_example?: {
        readonly source: string;
        readonly request_url?: string;
        readonly request_events?: readonly string[];
        readonly request?: SubscriptionRequestExample & {
            readonly at?: string;
            readonly inputs?: Readonly<Record<string, string>>;
            readonly settings?: Readonly<Record<string, string>>;
            readonly secret?: string;
        };
        readonly secret_retrieval?: {
            readonly source: string;
            readonly request: SubscriptionRequestExample;
            readonly body: JsonObject;
            readonly secret: string;
        };
        readonly activation?: {
            readonly source: string;
            readonly request: SubscriptionRequestExample;
            readonly body: JsonObject;
            readonly verification?: {
                readonly source: string;
                readonly headers: Readonly<Record<string, string>>;
                readonly body: JsonObject;
            };
            readonly confirmation?: {
                readonly source: string;
                readonly request: SubscriptionRequestExample;
                readonly acknowledgement_status: number;
            };
        };
        readonly renewal?: {
            readonly source: string;
            readonly at: string;
            readonly request: SubscriptionRequestExample;
            readonly body: JsonObject;
            readonly expires_at: string | null;
        };
        readonly deactivation?: {
            readonly source: string;
            readonly request: SubscriptionRequestExample;
            readonly body: JsonObject;
        };
        readonly cleanup_request?: SubscriptionRequestExample;
        readonly cleanup_response?: {
            readonly source: string;
            readonly status: number;
            readonly body?: JsonObject;
        };
        readonly body: JsonObject;
    };
    readonly renew?: {
        readonly request: string;
        readonly body?: JsonObject;
        readonly response_id?: string;
    };
    readonly activate?: {
        readonly create_expect: SubscriptionReceiptConditions;
        readonly request: string;
        readonly body?: JsonObject;
        readonly response_id: string;
        readonly response_callback_url?: string;
        readonly expect: SubscriptionReceiptConditions;
        readonly request_media_type?: "application/json" | `application/${string}+json`;
        readonly confirm?: {
            readonly request: string;
            readonly acknowledgement_status: number;
        };
        readonly get_challenge?: {
            readonly header: string;
            readonly auth_header: string;
            readonly reply_field: string;
        };
        readonly challenge?: {
            readonly header: string;
            readonly value_field: string;
            readonly id_field: string;
            readonly reply_field: string;
        };
    };
    readonly event_types?: readonly string[];
    readonly require_events?: boolean;
    readonly types_as?: string | SubscriptionEventRecords;
    readonly deactivate?: {
        readonly request: string;
        readonly response_id: string;
        readonly expect: SubscriptionReceiptConditions;
    };
    readonly unsubscribe?: string;
    readonly unsubscribe_body?: JsonObject;
    readonly unsubscribe_expect?: SubscriptionReceiptConditions;
    readonly unsubscribe_response_id?: string;
}
interface WebhookExampleMetadata {
    readonly event: string | null;
    readonly id: string | null;
    readonly account: string | null;
}
export interface EventsSurface {
    readonly verify: EventVerifier;
    readonly require_equal?: readonly (readonly [string, string])[];
    readonly body_formats?: readonly ("json" | "form")[];
    readonly examples?: readonly {
        readonly name: string;
        readonly source: string;
        readonly at: string;
        readonly secret: string;
        readonly headers: Readonly<Record<string, string>>;
        readonly body: string;
        readonly expected: (WebhookExampleMetadata & {
            readonly proof: "signature";
            readonly events?: readonly WebhookExampleMetadata[];
            readonly claimed?: {
                readonly event: string | null;
                readonly id: string | null;
            };
            readonly payload?: JsonValue;
        }) | {
            readonly proof: "shared_token";
            readonly event: null;
            readonly id: null;
            readonly account: null;
            readonly events?: never;
        };
    }[];
    readonly accepts?: readonly CredentialAcceptance[];
    readonly batch?: string;
    readonly body?: string;
    readonly by_hand?: boolean;
    readonly deliveries_repeat?: boolean;
    readonly delivery_types?: readonly string[];
    readonly event_id?: string;
    readonly event_id_from?: "signed_body_without_timestamp" | "authenticated_signature";
    readonly event_account?: string;
    readonly field_formats?: Readonly<Partial<Record<"account" | "id", WebhookFieldFormat>>>;
    readonly event_type?: string;
    readonly event_type_fallback?: string;
    readonly event_shapes?: readonly {
        readonly value: string;
        readonly objects: readonly string[];
        readonly absent?: readonly string[];
        readonly when?: Readonly<Record<string, readonly string[]>>;
    }[];
    readonly handshake?: {
        readonly capture?: JsonObject;
        readonly respond?: JsonObject;
        readonly verify?: boolean;
        readonly when: JsonObject;
    };
    readonly ignore_types?: readonly string[];
    readonly more_verify?: readonly EventVerifier[];
    readonly notification_poll?: {
        readonly poll: string;
    } & ({
        readonly auth: "registration_token";
        readonly catch_up_seconds?: number;
        readonly subscription_input?: never;
        readonly subscription_field?: never;
        readonly input_fields?: never;
    } | {
        readonly auth?: never;
        readonly catch_up_seconds?: never;
        readonly subscription_input: string;
        readonly subscription_field: string;
        readonly input_fields: Readonly<Record<string, string>>;
    });
    readonly occurred_at?: {
        readonly unit: "s" | "ms" | "iso";
        readonly value: string;
    };
    readonly requires?: string;
    readonly setup?: readonly string[];
    readonly subscribe?: WebhookSubscription;
    readonly type_from_key?: {
        readonly in: string;
        readonly keys: readonly string[];
    };
    readonly types?: readonly {
        readonly type: string;
        readonly summary?: string;
        readonly subscribe_as?: string;
    }[];
}
export interface ChannelFileRule {
    readonly items: string;
    readonly id: string;
    readonly name?: string;
    readonly media_type?: string;
    readonly size?: string;
    readonly url: readonly string[];
    readonly base_url: string;
    readonly credential: string;
    readonly scopes?: readonly string[];
    readonly when?: JsonObject;
    readonly skip_when?: JsonObject;
    readonly skip_delivery_when?: JsonObject;
}
export interface ChannelInstallationFields {
    readonly team: string;
    readonly bot_user: string;
    readonly when?: JsonObject;
    readonly when_present?: JsonObject;
}
export interface ChannelPrivateConversationCheck {
    readonly proof?: "shared_token" | "signature";
    readonly identity: {
        readonly id: string;
        readonly when: JsonObject;
    };
    readonly conversation: {
        readonly path: string;
        readonly id: string;
        readonly when: JsonObject;
        readonly query?: Readonly<Record<string, string>>;
    } & ({
        readonly parameter: string;
        readonly append_address?: never;
    } | {
        readonly append_address: true;
        readonly parameter?: never;
    });
}
export interface ChannelAdmissionRule {
    readonly application: string;
    readonly message: string;
    readonly parent: string;
    readonly account_fields?: readonly string[];
    readonly when?: JsonObject;
    readonly when_present?: JsonObject;
    readonly installation: ChannelInstallationFields & {
        readonly items: string;
    };
}
export interface ChannelRequest {
    readonly body: JsonObject;
    readonly static_body?: JsonObject;
    readonly credential: string;
    readonly error?: string;
    readonly expect?: JsonObject;
    readonly id?: string;
    readonly request: string;
}
export interface FormMessageLookup {
    readonly transport?: {
        readonly setup?: {
            readonly account_label: string;
            readonly secret_label: string;
        };
        readonly installation: {
            readonly request: string;
            readonly recipient_parameter: string;
            readonly items: string;
            readonly next: string;
            readonly account: string;
            readonly recipient: string;
            readonly when: JsonObject;
        };
        readonly acknowledge: {
            readonly content_type: string;
            readonly body: string;
        };
        readonly reply_max_characters: number;
    };
    readonly request: string;
    readonly credential: string;
    readonly form_id: string;
    readonly id_pattern: string;
    readonly account_pattern: string;
    readonly address_pattern: string;
    readonly response: {
        readonly id: string;
        readonly account: string;
        readonly recipient: string;
        readonly sender: string;
        readonly text: string;
        readonly occurred_at: string;
        readonly timestamp_format: "rfc2822_utc";
        readonly when: JsonObject;
    };
}
export interface ChannelResourceRegistration {
    readonly collection: string;
    readonly resource: string;
    readonly min_lifetime_seconds: number;
    readonly max_lifetime_seconds: number;
    readonly validation_query: string;
    readonly setup?: {
        readonly tenant_label: string;
        readonly input_labels: Readonly<Record<string, string>>;
    };
    readonly list?: {
        readonly items: string;
        readonly next_link: string;
        readonly cursor_query: readonly string[];
    };
    readonly create: JsonObject;
    readonly renew: JsonObject;
    readonly receipt: {
        readonly id: string;
        readonly resource: string;
        readonly callback: string;
        readonly lifecycle_callback: string;
        readonly creator: string;
        readonly expires_at: string;
        readonly token: string;
        readonly when: JsonObject;
    };
    readonly lifecycle: {
        readonly event: string;
        readonly actions: Readonly<Record<string, "renew" | "recreate" | "resync">>;
    };
}
export interface ChannelResourceExample {
    readonly from: string;
    readonly inputs: Readonly<Record<string, string>>;
    readonly tenant: string;
    readonly subscription: string;
    readonly secret: string;
    readonly notification: JsonObject;
    readonly response: JsonObject;
    readonly expected: {
        readonly url: string;
        readonly id: string;
        readonly sender: string;
        readonly content: string;
        readonly format: "text" | "html";
        readonly occurred_at: string;
    };
}
export interface ChannelResourceNotification {
    readonly examples?: readonly ChannelResourceExample[];
    readonly base_url: string;
    readonly credential: string;
    readonly inputs: Readonly<Record<string, string>>;
    readonly id_pattern: string;
    readonly request: string;
    readonly resource_template: string;
    readonly registration?: ChannelResourceRegistration;
    readonly notification: {
        readonly items: string;
        readonly token: string;
        readonly token_max_length: number;
        readonly subscription: string;
        readonly tenant: string;
        readonly resource: string;
        readonly id: string;
        readonly when: JsonObject;
    };
    readonly response: {
        readonly inputs: Readonly<Record<string, string>>;
        readonly id: string;
        readonly sender: string;
        readonly text: string;
        readonly content_format: string;
        readonly occurred_at: string;
        readonly when: JsonObject;
    };
    readonly reply?: {
        readonly suffix: string;
        readonly body: JsonObject;
        readonly id: string;
        readonly parent: string;
        readonly sender: string;
        readonly tenant: string;
        readonly identity: {
            readonly request: string;
            readonly id: string;
        };
    };
}
export interface ChannelSurface {
    readonly resource_notification?: ChannelResourceNotification;
    readonly form_message_lookup?: FormMessageLookup;
    readonly base?: string;
    readonly credential_check?: ChannelInstallationFields & {
        readonly required: readonly string[];
    };
    readonly private_conversation_check?: ChannelPrivateConversationCheck;
    readonly shared_conversation?: {
        readonly check: ChannelRequest;
        readonly organization: string;
        readonly viewer: string;
        readonly space: string;
    };
    readonly signed_conversation?: {
        readonly response_id: string;
        readonly retry_seconds: number;
    } & ({
        readonly identity_setting: string;
        readonly reply_recipient: string;
        readonly request?: never;
        readonly response_when?: never;
    } | {
        readonly request: string;
        readonly response_when: JsonObject;
        readonly identity_setting?: never;
        readonly reply_recipient?: never;
    });
    readonly messages: readonly {
        readonly admission?: ChannelAdmissionRule;
        readonly each?: string;
        readonly event: string;
        readonly files?: ChannelFileRule;
        readonly id: string;
        readonly kind: "direct" | "shared";
        readonly respond?: JsonObject;
        readonly sender: string;
        readonly skip_if?: readonly string[];
        readonly space: string;
        readonly text: string | {
            readonly items: string;
            readonly value: string;
            readonly when?: JsonObject;
        };
        readonly thread?: readonly string[];
        readonly when?: JsonObject;
    }[];
    readonly reply: ChannelRequest & {
        readonly idempotency_key?: true;
    };
    readonly route?: string;
    readonly route_format?: "digits";
    readonly typing?: ChannelRequest;
}
export interface CliSurface {
    readonly command?: string;
    readonly credential?: string;
    readonly env?: string;
    readonly hosts?: readonly string[];
    readonly install?: readonly {
        readonly manager: string;
        readonly package: string;
        readonly version: string;
    }[];
    readonly name: string;
}
export interface PollDefinition {
    readonly id: string;
    readonly summary: string;
    readonly credential: string;
    readonly request: string;
    readonly inputs?: readonly FormField[];
    readonly query?: Readonly<Record<string, string | number | boolean>>;
    readonly page_size_parameter?: string;
    readonly minimum_page_size?: number;
    readonly items: string;
    readonly item_id: string;
    readonly occurred_at: {
        readonly unit: "iso" | "s" | "ms";
        readonly value: string | readonly string[];
    };
    readonly cursor: {
        readonly kind?: never;
        readonly parameter: string;
        readonly page_parameter: string;
        readonly precision_ms: number;
        readonly max_pages?: number;
    } | {
        readonly kind: "watermark";
        readonly parameter: string;
        readonly page_parameter: string;
        readonly precision_ms: number;
        readonly unit?: "iso" | "s" | "ms";
        readonly settle_seconds?: number;
        readonly next: {
            readonly link_field: string;
            readonly token_field?: never;
        } | {
            readonly token_field: string;
            readonly link_field?: never;
        };
        readonly value_template?: string;
    } | ({
        readonly kind: "opaque";
        readonly parameter: string;
        readonly initial_parameter: string;
        readonly initial_unit?: "s" | "iso";
        readonly initial_delay_seconds?: number;
        readonly initial_range?: {
            readonly end_parameter: string;
            readonly max_seconds: number;
            readonly lag_seconds: number;
        };
        readonly end_field?: string;
    } & ({
        readonly token_field: string;
        readonly token_from_item_id?: true;
        readonly token_link_field?: never;
        readonly stream_link_header?: never;
    } | {
        readonly token_link_field: string;
        readonly token_field?: never;
        readonly token_from_item_id?: never;
        readonly stream_link_header?: never;
    } | {
        readonly stream_link_header: "link";
        readonly token_field?: never;
        readonly token_from_item_id?: never;
        readonly token_link_field?: never;
        readonly initial_range?: never;
        readonly end_field?: never;
    })) | {
        readonly kind: "sequence";
        readonly parameter: string;
        readonly initial: number;
        readonly next_field: string;
        readonly more_field: string;
    } | {
        readonly kind: "window_offset";
        readonly parameter: string;
        readonly end_parameter: string;
        readonly page_parameter: string;
        readonly precision_ms: number;
        readonly max_seconds: number;
        readonly max_records: number;
        readonly offset_field: string;
        readonly limit_field: string;
        readonly more_field: string;
        readonly ordinal_field: string;
    };
    readonly examples: readonly {
        readonly source: string;
        readonly inputs: Readonly<Record<string, string>>;
        readonly settings?: Readonly<Record<string, string>>;
        readonly host: string;
        readonly request?: {
            readonly url: string;
            readonly headers?: Readonly<Record<string, string>>;
        };
        readonly max_page_size?: number;
        readonly headers?: Readonly<Record<string, string>>;
        readonly body: JsonValue;
        readonly start: string;
    }[];
}
export interface ServiceSurfaces {
    readonly api?: ApiSurface;
    readonly mcp?: McpSurface;
    readonly poll?: readonly PollDefinition[];
    readonly events?: EventsSurface;
    readonly channel?: ChannelSurface;
    readonly cli?: readonly CliSurface[];
}
interface DefinitionIdentity {
    readonly format: 1;
    readonly id: string;
    readonly name: string;
}
export interface ServiceDefinition extends DefinitionIdentity {
    readonly reference: VendorReference & {
        readonly categories: readonly string[];
        readonly surfaces: ServiceSurfaces;
    };
    readonly surfaces?: {
        readonly channel?: ChannelDefinition["channel"];
        readonly webhook?: WebhookAdapter;
    };
}
export type ProviderFormat = "anthropic-messages" | "gemini-generate-content" | "openai-responses" | "openai-completions";
export interface ProviderRoute {
    readonly base_url: string;
    readonly send: Exclude<CredentialSend, {
        readonly path: string;
    }>;
}
export interface ProviderDefinition extends DefinitionIdentity {
    readonly reference: VendorReference & {
        readonly kind: "direct" | "gateway";
        readonly environment?: string;
        readonly key_prefix?: string | null;
        readonly speaks: readonly (ProviderRoute & {
            readonly format: ProviderFormat;
        })[];
        readonly models?: {
            readonly request?: string;
            readonly send?: CredentialSend;
            readonly id?: string;
            readonly name?: string;
            readonly headers?: Readonly<Record<string, string>>;
            readonly max_output?: string;
            readonly only?: JsonObject;
            readonly items?: string;
            readonly context_window?: string;
        };
    };
}
export type Definition = ServiceDefinition | ProviderDefinition;
export {};
