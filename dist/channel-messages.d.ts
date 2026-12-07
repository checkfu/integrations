import type { ChannelFile } from "./channel-files.js";
import type { ServiceDefinition } from "./definition.js";
import type { SignedWebhookOptions, WebhookRequest, WebhookSecrets } from "./webhooks.js";
export type { ChannelFile } from "./channel-files.js";
export interface ChannelAddress {
    readonly space: string;
    readonly thread: string | null;
}
export interface ChannelMessage extends ChannelAddress {
    readonly id: string;
    readonly kind: "direct" | "shared";
    readonly sender: string;
    readonly text: string;
    readonly files?: readonly ChannelFile[];
}
export interface ChannelDelivery {
    readonly proof: "signature" | "shared_token";
    readonly account?: string;
    readonly messages: readonly ChannelMessage[];
}
export type CatalogChannelSource = string | ServiceDefinition;
/** Authenticate the delivery before interpreting the configured message. */
export declare function receiveChannel(source: CatalogChannelSource, request: WebhookRequest, secrets: WebhookSecrets, options?: SignedWebhookOptions): Promise<ChannelDelivery | null>;
/** Accept a direct file response. The host decides how many bytes to consume. */
export declare function readChannelFile(response: Response): Promise<ReadableStream<Uint8Array> | null>;
/** Prepare a reply and report the credential that the host must attach when sending it. */
export declare function channelReplyRequest(source: CatalogChannelSource, address: ChannelAddress, text: string): {
    credential: string;
    request: Request;
};
export declare function readChannelReply(source: CatalogChannelSource, response: Response): Promise<{
    ok: boolean;
    id: string | null;
}>;
