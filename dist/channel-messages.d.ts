import type { ChannelAdmission, ChannelInstallation } from "./channel-admission.js";
import type { ChannelFile } from "./channel-files.js";
import type { ServiceDefinition } from "./definition.js";
import type { SignedWebhookOptions, WebhookRequest, WebhookSecrets } from "./webhooks.js";
export { formMessageInstallationRequest, formMessageReplyRequest, formMessageSetup, formMessageSetupDestinations, formMessageTransport, prepareFormMessageLookup, readFormMessageInstallation, readFormMessageLookup, readFormMessageReply, } from "./channel-form-lookup.js";
export { channelResourceIdentityRequest, channelResourceLifecycle, channelResourceMessageRequest, channelResourceReplyRequest, channelResourceRequests, channelResourceSubscriptionDestinations, channelResourceSubscriptionLifetime, channelResourceSubscriptionListRequest, channelResourceSubscriptionSetup, channelResourceValidation, createChannelResourceSubscription, maintainChannelResourceSubscription, readChannelResourceIdentity, readChannelResourceMessage, readChannelResourceReply, readChannelResourceSubscription, readChannelResourceSubscriptionPage, } from "./channel-resource-notifications.js";
export type { ChannelResourceSubscriptionInput } from "./channel-resource-notifications.js";
export type { ChannelFile } from "./channel-files.js";
export type { ChannelAdmission, ChannelInstallation } from "./channel-admission.js";
export interface ChannelAddress {
    readonly space: string;
    readonly thread: string | null;
    readonly route?: string;
}
export interface ChannelMessage extends ChannelAddress {
    readonly id: string;
    readonly kind: "direct" | "shared";
    readonly sender: string;
    readonly text: string;
    readonly files?: readonly ChannelFile[];
}
export interface SharedChannelConversation extends ChannelInstallation {
    readonly space: string;
}
export interface ChannelDelivery {
    readonly proof: "signature" | "shared_token";
    readonly account?: string;
    readonly messages: readonly ChannelMessage[];
    readonly admission?: ChannelAdmission;
}
export type CatalogChannelSource = string | ServiceDefinition;
export declare const CHANNEL_REPLY_IDEMPOTENCY_HEADER = "idempotency-key";
/** Authenticate once and interpret each delivery with its own message and account metadata. */
export declare function receiveChannelDeliveries(source: CatalogChannelSource, request: WebhookRequest, secrets: WebhookSecrets, options?: SignedWebhookOptions): Promise<readonly ChannelDelivery[] | null>;
/** Authenticate and interpret a single channel delivery. */
export declare function receiveChannel(source: CatalogChannelSource, request: WebhookRequest, secrets: WebhookSecrets, options?: SignedWebhookOptions): Promise<ChannelDelivery | null>;
/** Prepare the configured credential check for the channel's reply credential. */
export declare function channelCredentialCheckRequest(source: CatalogChannelSource): {
    credential: string;
    request: Request;
} | null;
/** Read the credential identity from the host's direct response to its configured check. */
export declare function readChannelCredentialCheck(source: CatalogChannelSource, response: Response): Promise<ChannelInstallation | null>;
/** Prepare the bot identity read and a read of the configured private conversation. */
export declare function channelPrivateConversationChecks(source: CatalogChannelSource, space: string): {
    credential: string;
    identity: Request;
    conversation: Request;
} | null;
/** Plan the account check for a private recipient proven by a later signed delivery. */
export declare function channelSignedConversationCheck(source: CatalogChannelSource, identity: string, space?: string): {
    credential: string;
    identity: Request;
} | null;
/** Read the vendor-issued identity bound to the credential. */
export declare function readChannelPrivateIdentity(source: CatalogChannelSource, response: Response): Promise<string | null>;
/** Read the identity from a successful credential check. The host compares it to the binding. */
export declare function readChannelSignedConversationIdentity(source: CatalogChannelSource, response: Response): Promise<string | null>;
/** Read the address from a successful private conversation check. */
export declare function readChannelPrivateConversation(source: CatalogChannelSource, response: Response): Promise<string | null>;
/** Prepare a read of the shared conversation with its configured reply credential. */
export declare function channelSharedConversationCheck(source: CatalogChannelSource, space: string): {
    credential: string;
    request: Request;
} | null;
/** Read the exact checked organization, space and reply author. */
export declare function readChannelSharedConversation(source: CatalogChannelSource, response: Response, organization: string, space: string): Promise<SharedChannelConversation | null>;
/** Accept a direct file response. The host decides how many bytes to consume. */
export declare function readChannelFile(response: Response): Promise<ReadableStream<Uint8Array> | null>;
/** Split a reply at the channel's length limit, preferring paragraph and line breaks. */
export declare function splitText(source: CatalogChannelSource, text: string): readonly string[];
/** Prepare a reply and report the credential that the host must attach when sending it. */
export declare function channelReplyRequest(source: CatalogChannelSource, address: ChannelAddress, text: string, verified?: SharedChannelConversation, { idempotencyKey }?: {
    readonly idempotencyKey?: string;
}): {
    credential: string;
    request: Request;
};
/** Prepare a typing indication for the authorized conversation when the channel defines one. */
export declare function channelTypingRequest(source: CatalogChannelSource, address: ChannelAddress): {
    credential: string;
    request: Request;
} | null;
export declare function readChannelReply(source: CatalogChannelSource, response: Response): Promise<{
    ok: boolean;
    id: string | null;
}>;
export declare function readChannelTyping(source: CatalogChannelSource, response: Response): Promise<boolean>;
