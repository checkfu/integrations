import type { ChannelDefinition } from "./channels.js"
import type { WebhookAdapter, WebhookFieldFormat } from "./webhooks.js"

export type JsonValue = null | boolean | number | string | ReadonlyArray<JsonValue> | JsonObject
export type JsonObject = { readonly [key: string]: JsonValue }

export interface VendorSource {
	readonly from: ReadonlyArray<string>
	readonly read: string
	readonly quote?: string
}

export interface FormField {
	readonly id: string
	readonly label: string
	readonly help?: string
	readonly pattern?: string
	readonly placeholder?: string
	readonly secret?: boolean
}

export interface SettingField extends FormField {
	readonly default?: string
	readonly choices?: ReadonlyArray<{
		readonly value: string
		readonly label: string
		readonly hosts: Readonly<Record<string, string>>
		readonly surfaces?: ReadonlyArray<keyof ServiceSurfaces>
	}>
	readonly host?: { readonly owner_named?: boolean; readonly suffixes?: ReadonlyArray<string> }
}

interface CredentialDescription {
	readonly label: string
	readonly permissions?: string
}

interface OAuthDescription extends CredentialDescription {
	readonly client?: { readonly setup: ReadonlyArray<string> }
}

export type CredentialDefinition =
	| (CredentialDescription & {
			readonly type: "secret"
			readonly fields: ReadonlyArray<FormField>
			readonly two_secrets?: JsonObject
	  })
	| (OAuthDescription & {
			readonly type: "oauth"
			readonly authorization_url: string
			readonly token_url: string
			readonly authorization_params?: Readonly<Record<string, string>>
			readonly client_auth?: string
			readonly scope_separator?: string
			readonly scopes?: ReadonlyArray<string>
			readonly refresh?: {
				readonly default_lifetime_seconds?: number
				readonly include_redirect_uri?: boolean
				readonly rotates?: boolean
				readonly url?: string
			}
	  })
	| (OAuthDescription & {
			readonly type: "oauth_discovered"
			readonly discover: string
			readonly registration?: string
			readonly token_url?: string
	  })
	| (OAuthDescription & {
			/** OpenID Connect: the endpoints are read from the provider's published metadata. */
			readonly type: "openid_connect"
			readonly metadata_url: string
	  })
	| (OAuthDescription & {
			readonly type: "client_credentials"
			readonly client_auth?: string
			readonly scopes?: ReadonlyArray<string>
			readonly token_url: string
	  })
	| (OAuthDescription & {
			/**
			 * A private key the host holds, such as a service account key file. The host signs an
			 * assertion with it and exchanges that at `token_url` for an access token (RFC 7523).
			 */
			readonly type: "jwt_bearer"
			readonly scopes: ReadonlyArray<string>
			readonly token_url: string
	  })

export type CredentialSend =
	| {
			readonly header: string
			readonly value: string
			readonly headers?: Readonly<Record<string, string>>
	  }
	| { readonly basic: { readonly username: string; readonly password: string } }
	| { readonly path: string }
	/** The name of the query parameter that carries the credential's single secret. */
	| { readonly query: string }

export interface CredentialAcceptance {
	readonly credential: string
	readonly send?: CredentialSend
}

interface VendorReference {
	readonly domain: string
	readonly credentials: Readonly<Record<string, CredentialDefinition>>
	readonly settings?: ReadonlyArray<SettingField>
	readonly sources: Readonly<Record<string, VendorSource>>
	readonly gaps?: ReadonlyArray<{
		readonly surface: keyof ServiceSurfaces | "sign-in" | "settings"
		readonly needs: string
		readonly detail: string
	}>
	/** `false` keeps the service out of the weekly credential-free probes. */
	readonly probe?: false
	readonly probe_reason?: string
}

export interface ApiActionExample {
	/** The vendor page the example was copied from. */
	readonly source?: string
	readonly input: JsonObject
	readonly settings?: Readonly<Record<string, string>>
	readonly request: {
		readonly method: string
		readonly url: string
		readonly headers?: Readonly<Record<string, string>>
		readonly body?: JsonObject | string
	}
	readonly rejected_inputs?: ReadonlyArray<JsonObject>
	readonly operation?: { readonly path: string } & (
		| {
				readonly status: 200 | 201
				readonly media_type: "application/json" | `application/${string}+json`
		  }
		| { readonly status: 202 | 204; readonly media_type?: never }
	)
}

export interface ApiAction {
	readonly name: string
	readonly request: string
	readonly summary: string
	readonly request_media_type?: "application/json" | `application/${string}+json`
	readonly response_media_type?: "application/json" | `application/${string}+json`
	readonly success_status?: 200 | 201 | 202 | 204
	readonly examples?: ReadonlyArray<ApiActionExample>
	readonly input?: Readonly<
		Record<
			string,
			{
				readonly type: string
				readonly description?: string
				readonly required?: boolean
				readonly enum?: ReadonlyArray<JsonValue>
				readonly in?: string
			}
		>
	>
}

export interface ApiCheckExample {
	/** The vendor page the example was copied from. */
	readonly source?: string
	readonly credential: string
	readonly settings?: Readonly<Record<string, string>>
	readonly credential_values: Readonly<Record<string, string>>
	readonly request: {
		readonly method: "GET" | "POST"
		readonly url: string
		readonly headers?: Readonly<Record<string, string>>
		readonly body?: JsonObject
	}
	readonly auth_headers: Readonly<Record<string, string>>
	readonly setup_credentials?: ReadonlyArray<string>
	readonly response: {
		readonly body: JsonObject | ReadonlyArray<JsonValue>
		readonly account: string | null
	}
	readonly action?: string
	readonly denied_status?: number
	readonly refused_responses?: ReadonlyArray<JsonObject | ReadonlyArray<JsonValue>>
	readonly rejected_settings?: ReadonlyArray<{ readonly setting: string; readonly value: string }>
}

export interface ApiSurface {
	readonly type: "openapi" | "actions" | "discovery" | "graphql"
	readonly accepts?: ReadonlyArray<CredentialAcceptance>
	readonly actions?: ReadonlyArray<ApiAction>
	readonly base_url?: string
	readonly body?: string
	readonly check?: {
		readonly request: string
		readonly account?: string
		readonly body?: JsonObject
		readonly body_credential?: { readonly credential: string; readonly field: string }
		readonly body_settings?: Readonly<Record<string, string>>
		readonly expect?: JsonObject
		readonly name?: string
		readonly require_anonymous_denial?: true | "include_not_found"
		readonly response_fields?: ReadonlyArray<string>
		readonly response_type?: "array" | "object"
		readonly examples?: ReadonlyArray<ApiCheckExample>
	}
	readonly description?: string
	readonly document_base_url?: string
	readonly document_operations?: ReadonlyArray<string>
	readonly document_path_item?: { readonly path: string; readonly openapi: string }
	readonly document_omit_query_parameters?: ReadonlyArray<string>
	readonly document_response_schemas?: false
	readonly headers?: Readonly<Record<string, string>>
	readonly more_descriptions?: ReadonlyArray<string>
	readonly reads?: ReadonlyArray<string>
	readonly refused?: ReadonlyArray<JsonObject>
	readonly url?: string
	readonly writes?: ReadonlyArray<string>
}

export interface McpEventArgumentHint {
	readonly type: "string" | "boolean" | "integer" | "number"
	readonly description?: string
	readonly required?: boolean
	readonly enum?: ReadonlyArray<string | number | boolean>
}

export interface McpEventEditorHint {
	readonly name: string
	readonly summary?: string
	readonly arguments?: Readonly<Record<string, McpEventArgumentHint>>
}

export interface McpEventProfileDefinition {
	readonly delivery: "webhook"
	readonly capability_advertisement: true
	readonly signing: "standard_webhooks"
	readonly challenge: "signed_body"
	readonly subscription_header?: "x-mcp-subscription-id"
	readonly replay: "unsupported"
	readonly lease: {
		readonly renewable: boolean
		readonly default_ttl_seconds?: number
		readonly max_ttl_seconds?: number
	}
	readonly reconciliation: {
		readonly matching_tuple_resubscribe: boolean
		readonly source?: string
	}
	readonly arguments?: {
		readonly max_bytes?: number
		readonly max_depth?: number
		readonly max_nodes?: number
		readonly editor_hints?: ReadonlyArray<McpEventEditorHint>
	}
}

export interface McpSurface {
	readonly url: string
	readonly accepts?: ReadonlyArray<CredentialAcceptance>
	readonly registration?: "client_id_document" | "dynamic" | "preregistered"
	readonly events?: McpEventProfileDefinition
}

export interface TimestampRule {
	readonly unit: "s" | "ms" | "iso"
	readonly tolerance_seconds: number | "host"
	readonly value?: string
}

export interface EventVerifier {
	readonly type:
		| "hmac_sha1"
		| "hmac_sha256"
		| "hmac_sha512"
		| "ed25519"
		| "token"
		| "standard_webhooks"
		| "jwt"
		| "jws"
	readonly address_claims?: Readonly<Record<string, string>>
	readonly algorithm?: string
	readonly audience?: string
	readonly body_field?: string
	readonly claims?: JsonObject
	readonly credential?: string
	readonly encoding?: string
	readonly endorsement?: string
	readonly header?: string
	readonly header_format?: string
	readonly header_separator?: string
	readonly header_sets?: string
	readonly issuer?: string
	readonly keys?: string
	/** `jwks` (the default) or `x509`, a JSON object of key id to PEM certificate. */
	readonly keys_format?: "jwks" | "x509"
	readonly keys_max_age_seconds?: number
	readonly more_headers?: ReadonlyArray<string>
	readonly more_issuers?: ReadonlyArray<string>
	readonly name?: string
	readonly reject_url_query_parameter?: string
	readonly secret?: { readonly decode?: string; readonly strip_prefix?: string }
	readonly signed_content?: string
	readonly signing_id?: string
	readonly skew_seconds?: number
	readonly timestamp?: TimestampRule
	readonly token_max_length?: number
	readonly tolerance_seconds?: number | "host"
}

interface SubscriptionEventRecords {
	readonly item_field: string
}

interface SubscriptionRequestExample {
	readonly method: string
	readonly url: string
	readonly headers?: Readonly<Record<string, string>>
	readonly body?: JsonObject | string
}

interface SubscriptionInputField extends FormField {
	readonly body_type?: "integer"
}

type SubscriptionReceiptConditions = Readonly<
	Record<string, boolean | number | string | readonly []>
>

export interface WebhookSubscription {
	readonly credential: string
	readonly account_input?: string
	readonly account_check?: true
	readonly account_via_signing_key?: true
	readonly response_account?: string
	readonly response_callback_url?: string
	readonly response_events?: string
	readonly response_events_format?: "comma" | "single" | "flags" | SubscriptionEventRecords
	readonly endpoint_input?: string
	readonly api_headers?: ReadonlyArray<string>
	readonly secret: {
		readonly from_response?: string
		readonly generate?: boolean | { readonly max_length: number }
		readonly held?: boolean
		readonly pattern?: string
		readonly retrieve?: {
			readonly request: string
			readonly field: string
			readonly expect?: SubscriptionReceiptConditions
		}
	}
	readonly request?: string
	readonly body?: JsonObject
	readonly body_encoding?: "form"
	readonly id?: string
	readonly inputs?: ReadonlyArray<SubscriptionInputField>
	readonly lasts_seconds?: number
	readonly expires_at?: string
	readonly expect?: SubscriptionReceiptConditions
	readonly response_example?: {
		readonly source: string
		readonly request_url?: string
		readonly request_events?: ReadonlyArray<string>
		readonly request?: SubscriptionRequestExample & {
			readonly at?: string
			readonly inputs?: Readonly<Record<string, string>>
			readonly settings?: Readonly<Record<string, string>>
			readonly secret?: string
		}
		readonly secret_retrieval?: {
			readonly source: string
			readonly request: SubscriptionRequestExample
			readonly body: JsonObject
			readonly secret: string
		}
		readonly activation?: {
			readonly source: string
			readonly request: SubscriptionRequestExample
			readonly body: JsonObject
			readonly verification?: {
				readonly source: string
				readonly headers: Readonly<Record<string, string>>
				readonly body: JsonObject
			}
			readonly confirmation?: {
				readonly source: string
				readonly request: SubscriptionRequestExample
				readonly acknowledgement_status: number
			}
		}
		readonly renewal?: {
			readonly source: string
			readonly at: string
			readonly request: SubscriptionRequestExample
			readonly body: JsonObject
			readonly expires_at: string | null
		}
		readonly deactivation?: {
			readonly source: string
			readonly request: SubscriptionRequestExample
			readonly body: JsonObject
		}
		readonly cleanup_request?: SubscriptionRequestExample
		readonly cleanup_response?: {
			readonly source: string
			readonly status: number
			readonly body?: JsonObject
		}
		readonly body: JsonObject
	}
	readonly renew?: {
		readonly request: string
		readonly body?: JsonObject
		readonly response_id?: string
	}
	readonly activate?: {
		readonly create_expect: SubscriptionReceiptConditions
		readonly request: string
		readonly body?: JsonObject
		readonly response_id: string
		readonly response_callback_url?: string
		readonly expect: SubscriptionReceiptConditions
		readonly request_media_type?: "application/json" | `application/${string}+json`
		readonly confirm?: { readonly request: string; readonly acknowledgement_status: number }
		readonly get_challenge?: {
			readonly header: string
			readonly auth_header: string
			readonly reply_field: string
		}
		readonly challenge?: {
			readonly header: string
			readonly value_field: string
			readonly id_field: string
			readonly reply_field: string
		}
	}
	readonly event_types?: ReadonlyArray<string>
	readonly require_events?: boolean
	readonly types_as?: string | SubscriptionEventRecords
	readonly deactivate?: {
		readonly request: string
		readonly response_id: string
		readonly expect: SubscriptionReceiptConditions
	}
	readonly unsubscribe?: string
	readonly unsubscribe_body?: JsonObject
	readonly unsubscribe_expect?: SubscriptionReceiptConditions
	readonly unsubscribe_response_id?: string
}

interface WebhookExampleMetadata {
	readonly event: string | null
	readonly id: string | null
	readonly account: string | null
}

export interface EventsSurface {
	readonly verify: EventVerifier
	readonly require_equal?: ReadonlyArray<readonly [string, string]>
	readonly body_formats?: ReadonlyArray<"json" | "form">
	readonly examples?: ReadonlyArray<{
		readonly name: string
		readonly source: string
		readonly at: string
		readonly secret: string
		readonly headers: Readonly<Record<string, string>>
		readonly body: string
		readonly expected:
			| (WebhookExampleMetadata & {
					readonly proof: "signature"
					readonly events?: ReadonlyArray<WebhookExampleMetadata>
					readonly claimed?: { readonly event: string | null; readonly id: string | null }
					readonly payload?: JsonValue
			  })
			| {
					readonly proof: "shared_token"
					readonly event: null
					readonly id: null
					readonly account: null
					readonly events?: never
			  }
	}>
	readonly accepts?: ReadonlyArray<CredentialAcceptance>
	readonly batch?: string
	readonly body?: string
	readonly by_hand?: boolean
	readonly deliveries_repeat?: boolean
	readonly delivery_types?: ReadonlyArray<string>
	readonly event_id?: string
	readonly event_id_from?: "signed_body_without_timestamp" | "authenticated_signature"
	readonly event_account?: string
	readonly field_formats?: Readonly<Partial<Record<"account" | "id", WebhookFieldFormat>>>
	readonly event_type?: string
	readonly event_type_fallback?: string
	readonly event_shapes?: ReadonlyArray<{
		readonly value: string
		readonly objects: ReadonlyArray<string>
		readonly absent?: ReadonlyArray<string>
		readonly when?: Readonly<Record<string, ReadonlyArray<string>>>
	}>
	readonly handshake?: {
		readonly capture?: JsonObject
		readonly respond?: JsonObject
		readonly verify?: boolean
		readonly when: JsonObject
	}
	readonly ignore_types?: ReadonlyArray<string>
	readonly more_verify?: ReadonlyArray<EventVerifier>
	readonly notification_poll?: { readonly poll: string } & (
		| {
				readonly auth: "registration_token"
				readonly catch_up_seconds?: number
				readonly subscription_input?: never
				readonly subscription_field?: never
				readonly input_fields?: never
		  }
		| {
				readonly auth?: never
				readonly catch_up_seconds?: never
				readonly subscription_input: string
				readonly subscription_field: string
				readonly input_fields: Readonly<Record<string, string>>
		  }
	)
	readonly occurred_at?: { readonly unit: "s" | "ms" | "iso"; readonly value: string }
	readonly requires?: string
	readonly setup?: ReadonlyArray<string | { readonly text: string; readonly when: "always" }>
	readonly subscribe?: WebhookSubscription
	readonly type_from_key?: { readonly in: string; readonly keys: ReadonlyArray<string> }
	readonly types?: ReadonlyArray<{
		readonly type: string
		readonly summary?: string
		readonly subscribe_as?: string
	}>
}

export interface ChannelFileRule {
	readonly items: string
	readonly id: string
	readonly name?: string
	readonly media_type?: string
	readonly size?: string
	readonly url: ReadonlyArray<string>
	readonly base_url: string
	readonly credential: string
	readonly scopes?: ReadonlyArray<string>
	readonly when?: JsonObject
	readonly skip_when?: JsonObject
	readonly skip_delivery_when?: JsonObject
}

export interface ChannelInstallationFields {
	readonly team: string
	readonly bot_user: string
	readonly when?: JsonObject
	readonly when_present?: JsonObject
}

export interface ChannelPrivateConversationCheck {
	readonly proof?: "shared_token" | "signature"
	readonly identity: { readonly id: string; readonly when: JsonObject }
	readonly conversation: {
		readonly path: string
		readonly id: string
		readonly when: JsonObject
		readonly query?: Readonly<Record<string, string>>
	} & (
		| { readonly parameter: string; readonly append_address?: never }
		| { readonly append_address: true; readonly parameter?: never }
	)
}

/** How a delivery shows that the bot itself was addressed in a shared conversation. */
export interface ChannelMentionRule {
	/** The list of mentions in the delivery, such as `body.entities`. */
	readonly items: string
	readonly when: JsonObject
	/** The field of one mention that holds the mentioned account. */
	readonly id: string
	/** The bot's own account as the delivery names it, such as `{body.recipient.id}`. */
	readonly equals: string
}

export interface ChannelAdmissionRule {
	readonly application: string
	readonly message: string
	readonly parent: string
	readonly account_fields?: ReadonlyArray<string>
	readonly when?: JsonObject
	readonly when_present?: JsonObject
	readonly installation: ChannelInstallationFields & { readonly items: string }
}

export interface ChannelRequest {
	readonly body: JsonObject
	readonly static_body?: JsonObject
	readonly credential: string
	readonly encoded_path?: true
	readonly error?: string
	readonly expect?: JsonObject
	readonly id?: string
	/** Fixed query parameters, sent with every request. */
	readonly query?: Readonly<Record<string, string>>
	readonly request: string
	/** Send the body as JSON even when the API's other requests are forms. */
	readonly json?: true
	/** Values the request cannot be sent without. Without one of them there is no request. */
	readonly requires?: ReadonlyArray<"address.thread" | "message">
	/** Fixed text the space id begins with; for another space there is no request. */
	readonly space_starts_with?: string
	/** Scopes the vendor's app needs for this request, for an app manifest. */
	readonly scopes?: ReadonlyArray<string>
}

/** One message rule's part in a vendor app manifest. */
export interface ChannelManifestEvent {
	/** The vendor's subscription name for the event this rule reads. */
	readonly event: string
	readonly scopes: ReadonlyArray<string>
}

/** How a vendor's app manifest is laid out, filled from the rules of the channel. */
export interface ChannelManifestRule {
	readonly format: "json"
	/** The vendor page that creates an app from a manifest; the manifest is appended encoded. */
	readonly create_url?: string
	/** The manifest, with `{name}` and `{events_url}`. */
	readonly body: JsonObject
	/** Where the collected scopes go, as a JSON path in the body. */
	readonly scopes: string
	/** Where the collected event subscriptions go. */
	readonly events: string
	/** Where `actions_body` goes when the app takes button presses. */
	readonly actions?: string
	readonly actions_body?: JsonObject
}

/** A button press, read from a verified delivery like a message. */
export interface ChannelActionReceiveRule {
	/** The event the press arrives as. Omitted when the delivery has no event type. */
	readonly event?: string
	readonly each?: string
	/** A form field that holds the press as JSON text, read after the signature is checked. */
	readonly decode?: string
	readonly when?: JsonObject
	readonly skip_when?: ReadonlyArray<JsonObject>
	readonly kind: "direct" | "shared"
	readonly space: string
	readonly space_prefix?: string
	/** Fixed text the space id begins with; a press in a space without it does not match. */
	readonly space_starts_with?: string
	readonly thread?: ReadonlyArray<string>
	readonly id: string
	readonly sender: string
	/** The action id that was sent with the button. */
	readonly action: string
	/** The id of the message whose button was pressed. */
	readonly message?: string
	/** Fixed text the message value ends a prefix with; only what follows its last occurrence is kept. */
	readonly message_after?: string
	/** The account the press is for, when it is not where the channel's route reads it. */
	readonly route?: string
	/** The JSON body the host returns to the vendor as its response to this press. */
	readonly acknowledge?: JsonObject
}

export interface ChannelActionsRule {
	readonly max_actions: number
	/** Unicode code points. */
	readonly max_label: number
	/** UTF-8 bytes. */
	readonly max_id: number
	/** The most text a message with buttons can carry, when lower than the reply limit. */
	readonly max_text?: number
	readonly post: ChannelRequest & {
		/** One button, with `{action.id}` and `{action.label}`. */
		readonly button: JsonObject
		/** Fields merged into a button by its style. */
		readonly styles?: Partial<Record<"default" | "primary" | "danger", JsonObject>>
		/** `rows` puts each button in a list of its own, for vendors that lay buttons out in rows. */
		readonly layout?: "rows"
		/** Fixed text the receipt id ends a prefix with; only what follows its last occurrence is kept. */
		readonly id_after?: string
		readonly idempotency_key?: true
	}
	readonly update?: ChannelRequest
	readonly receive: ReadonlyArray<ChannelActionReceiveRule>
}

export interface FormMessageLookup {
	readonly transport?: {
		readonly setup?: {
			readonly account_label: string
			readonly secret_label: string
		}
		readonly installation: {
			readonly request: string
			readonly recipient_parameter: string
			readonly items: string
			readonly next: string
			readonly account: string
			readonly recipient: string
			readonly when: JsonObject
		}
		readonly acknowledge: {
			readonly content_type: string
			readonly body: string
		}
		readonly reply_max_characters: number
	}
	readonly request: string
	readonly credential: string
	readonly form_id: string
	readonly id_pattern: string
	readonly account_pattern: string
	readonly address_pattern: string
	readonly response: {
		readonly id: string
		readonly account: string
		readonly recipient: string
		readonly sender: string
		readonly text: string
		readonly occurred_at: string
		readonly timestamp_format: "rfc2822_utc"
		readonly when: JsonObject
	}
}

export interface ChannelResourceRegistration {
	readonly collection: string
	readonly resource: string
	readonly min_lifetime_seconds: number
	readonly max_lifetime_seconds: number
	readonly validation_query: string
	readonly setup?: {
		readonly tenant_label: string
		readonly input_labels: Readonly<Record<string, string>>
	}
	readonly list?: {
		readonly items: string
		readonly next_link: string
		readonly cursor_query: ReadonlyArray<string>
	}
	readonly create: JsonObject
	readonly renew: JsonObject
	readonly receipt: {
		readonly id: string
		readonly resource: string
		readonly callback: string
		readonly lifecycle_callback: string
		readonly creator: string
		readonly expires_at: string
		readonly token: string
		readonly when: JsonObject
	}
	readonly lifecycle: {
		readonly event: string
		readonly actions: Readonly<Record<string, "renew" | "recreate" | "resync">>
	}
}

export interface ChannelResourceExample {
	readonly from: string
	readonly inputs: Readonly<Record<string, string>>
	readonly tenant: string
	readonly subscription: string
	readonly secret: string
	readonly notification: JsonObject
	readonly response: JsonObject
	readonly expected: {
		readonly url: string
		readonly id: string
		readonly sender: string
		readonly content: string
		readonly format: "text" | "html"
		readonly occurred_at: string
	}
}

export interface ChannelResourceNotification {
	readonly examples?: ReadonlyArray<ChannelResourceExample>
	readonly base_url: string
	readonly credential: string
	readonly inputs: Readonly<Record<string, string>>
	readonly id_pattern: string
	readonly request: string
	readonly resource_template: string
	readonly registration?: ChannelResourceRegistration
	readonly notification: {
		readonly items: string
		readonly token: string
		readonly token_max_length: number
		readonly subscription: string
		readonly tenant: string
		readonly resource: string
		readonly id: string
		readonly when: JsonObject
	}
	readonly response: {
		readonly inputs: Readonly<Record<string, string>>
		readonly id: string
		readonly sender: string
		readonly text: string
		readonly content_format: string
		readonly occurred_at: string
		readonly when: JsonObject
	}
	readonly reply?: {
		readonly suffix: string
		readonly body: JsonObject
		readonly id: string
		readonly parent: string
		readonly sender: string
		readonly tenant: string
		readonly identity: {
			readonly request: string
			readonly id: string
		}
	}
}

export interface ChannelSurface {
	readonly resource_notification?: ChannelResourceNotification
	readonly form_message_lookup?: FormMessageLookup
	readonly base?: string
	readonly base_hosts?: ReadonlyArray<string>
	readonly credential_check?: ChannelInstallationFields & {
		readonly required: ReadonlyArray<string>
	}
	readonly private_conversation_check?: ChannelPrivateConversationCheck
	readonly shared_conversation?: {
		readonly check: ChannelRequest
		readonly organization: string
		readonly viewer: string
		readonly space: string
	}
	readonly signed_conversation?: {
		readonly response_id: string
		readonly retry_seconds: number
	} & (
		| {
				readonly identity_setting: string
				readonly reply_recipient: string
				readonly request?: never
				readonly response_when?: never
		  }
		| {
				readonly request: string
				readonly response_when: JsonObject
				readonly identity_setting?: never
				readonly reply_recipient?: never
		  }
	)
	readonly messages: ReadonlyArray<{
		readonly admission?: ChannelAdmissionRule
		readonly each?: string
		readonly event: string
		readonly files?: ChannelFileRule
		readonly id: string
		readonly kind: "direct" | "shared"
		readonly mention?: ChannelMentionRule
		readonly manifest?: ChannelManifestEvent
		readonly respond?: JsonObject
		readonly sender: string
		readonly skip_if?: ReadonlyArray<string>
		readonly skip_when?: ReadonlyArray<JsonObject>
		readonly space: string
		/** Text the space value must begin with. It is removed, and the rest is the space. */
		readonly space_prefix?: string
		readonly text:
			| string
			| {
					readonly items: string
					readonly value: string
					readonly when?: JsonObject
			  }
		readonly thread?: ReadonlyArray<string>
		readonly when?: JsonObject
	}>
	readonly reply: ChannelRequest & { readonly idempotency_key?: true }
	readonly route?: string
	readonly route_format?: "digits"
	readonly typing?: ChannelRequest
	readonly actions?: ChannelActionsRule
	readonly manifest?: ChannelManifestRule
}

export interface CliSurface {
	readonly command?: string
	readonly credential?: string
	readonly env?: string
	readonly hosts?: ReadonlyArray<string>
	readonly install?: ReadonlyArray<{
		readonly manager: string
		readonly package: string
		readonly version: string
	}>
	readonly name: string
}

export interface PollDefinition {
	readonly id: string
	readonly summary: string
	readonly credential: string
	readonly request: string
	readonly inputs?: ReadonlyArray<FormField>
	readonly query?: Readonly<Record<string, string | number | boolean>>
	readonly page_size_parameter?: string
	readonly minimum_page_size?: number
	readonly items: string
	readonly item_id: string
	readonly occurred_at: {
		readonly unit: "iso" | "s" | "ms"
		readonly value: string | ReadonlyArray<string>
	}
	readonly cursor:
		| {
				readonly kind?: never
				readonly parameter: string
				readonly page_parameter: string
				readonly precision_ms: number
				readonly max_pages?: number
		  }
		| {
				readonly kind: "watermark"
				readonly parameter: string
				readonly page_parameter: string
				readonly precision_ms: number
				readonly unit?: "iso" | "s" | "ms"
				readonly settle_seconds?: number
				readonly next:
					| { readonly link_field: string; readonly token_field?: never }
					| { readonly token_field: string; readonly link_field?: never }
				readonly value_template?: string
		  }
		| ({
				readonly kind: "opaque"
				readonly parameter: string
				readonly initial_parameter: string
				readonly initial_unit?: "s" | "iso"
				readonly initial_delay_seconds?: number
				readonly initial_range?: {
					readonly end_parameter: string
					readonly max_seconds: number
					readonly lag_seconds: number
				}
				readonly end_field?: string
		  } & (
				| {
						readonly token_field: string
						readonly token_from_item_id?: true
						readonly token_link_field?: never
						readonly stream_link_header?: never
				  }
				| {
						readonly token_link_field: string
						readonly token_field?: never
						readonly token_from_item_id?: never
						readonly stream_link_header?: never
				  }
				| {
						readonly stream_link_header: "link"
						readonly token_field?: never
						readonly token_from_item_id?: never
						readonly token_link_field?: never
						readonly initial_range?: never
						readonly end_field?: never
				  }
		  ))
		| {
				readonly kind: "sequence"
				readonly parameter: string
				readonly initial: number
				readonly next_field: string
				readonly more_field: string
		  }
		| {
				readonly kind: "window_offset"
				readonly parameter: string
				readonly end_parameter: string
				readonly page_parameter: string
				readonly precision_ms: number
				readonly max_seconds: number
				readonly max_records: number
				readonly offset_field: string
				readonly limit_field: string
				readonly more_field: string
				readonly ordinal_field: string
		  }
	readonly examples: ReadonlyArray<{
		readonly source: string
		readonly inputs: Readonly<Record<string, string>>
		readonly settings?: Readonly<Record<string, string>>
		readonly host: string
		readonly request?: {
			readonly url: string
			readonly headers?: Readonly<Record<string, string>>
		}
		readonly max_page_size?: number
		readonly headers?: Readonly<Record<string, string>>
		readonly body: JsonValue
		readonly start: string
	}>
}

export interface ServiceSurfaces {
	readonly api?: ApiSurface
	readonly mcp?: McpSurface
	readonly poll?: ReadonlyArray<PollDefinition>
	readonly events?: EventsSurface
	readonly channel?: ChannelSurface
	readonly cli?: ReadonlyArray<CliSurface>
}

interface DefinitionIdentity {
	readonly format: 1
	readonly id: string
	readonly name: string
}

export interface ServiceDefinition extends DefinitionIdentity {
	readonly reference: VendorReference & {
		readonly categories: ReadonlyArray<string>
		readonly surfaces: ServiceSurfaces
	}
	readonly surfaces?: {
		readonly channel?: ChannelDefinition["channel"]
		readonly webhook?: WebhookAdapter
	}
}

export type ProviderFormat =
	| "anthropic-messages"
	| "gemini-generate-content"
	| "openai-responses"
	| "openai-completions"

export interface ProviderRoute {
	readonly base_url: string
	readonly send: Exclude<CredentialSend, { readonly path: string } | { readonly query: string }>
}

export interface ProviderModels {
	readonly request?: string
	readonly send?: ProviderRoute["send"]
	readonly headers?: Readonly<Record<string, string>>
	readonly items?: string
	readonly id?: string
	readonly name?: string
	readonly context_window?: string
	readonly max_output?: string
	readonly only?: JsonObject
}

export interface ProviderDefinition extends DefinitionIdentity {
	readonly reference: VendorReference & {
		readonly kind: "direct" | "gateway"
		readonly environment?: string
		readonly key_prefix?: string | null
		readonly speaks: ReadonlyArray<ProviderRoute & { readonly format: ProviderFormat }>
		readonly models?: ProviderModels
	}
}

export type Definition = ServiceDefinition | ProviderDefinition
