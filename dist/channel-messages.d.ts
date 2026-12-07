import type { WebhookRequest, WebhookSecrets } from "./webhooks.js";
export interface ChannelAddress {
    readonly space: string;
    readonly thread: string | null;
}
export interface ChannelMessage extends ChannelAddress {
    readonly id: string;
    readonly kind: "direct" | "shared";
    readonly sender: string;
    readonly text: string;
}
export interface ChannelDelivery {
    readonly proof: "signature" | "shared_token";
    readonly account?: string;
    readonly messages: readonly ChannelMessage[];
}
/** Authenticate the delivery before interpreting the configured text message. */
export declare function receiveChannel(source: string, request: WebhookRequest, secrets: WebhookSecrets, { nowMs }?: {
    nowMs?: number | undefined;
}): Promise<ChannelDelivery | null>;
/** Prepare a reply and report the credential that the host must attach when sending it. */
export declare function channelReplyRequest(source: string, address: ChannelAddress, text: string): {
    credential: string;
    request: Request;
};
export declare function readChannelReply(source: string, response: Response): Promise<{
    ok: boolean;
    id: string | null;
}>;
