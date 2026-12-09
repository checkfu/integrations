import type { CatalogChannelSource, ChannelMessage } from "./channel-messages.js";
import type { WebhookRequest, WebhookSecrets } from "./webhooks.js";
export type { FormMessageLookup } from "./definition.js";
type Recipient = {
    readonly account: string;
    readonly recipient: string;
};
interface PreparedFormMessageLookup extends Recipient {
    /** Untrusted form value. Use only for the configured resource lookup. */
    readonly resourceId: string;
    readonly credential: string;
    readonly request: Request;
}
/** Verify the callback and prepare a bounded read using only the form's resource locator. */
export declare function prepareFormMessageLookup(source: CatalogChannelSource, delivery: WebhookRequest, secret: WebhookSecrets, { account, recipient, receiverUrl }: Recipient & {
    readonly receiverUrl: string;
}): Promise<PreparedFormMessageLookup | null>;
/** Read the host's response from that request. No message fields come from the callback. */
export declare function readFormMessageLookup(source: CatalogChannelSource, response: Response, lookup: Pick<PreparedFormMessageLookup, "account" | "recipient" | "resourceId">, { account, recipient, nowMs, maxAgeMs }: Recipient & {
    readonly nowMs: number;
    readonly maxAgeMs: number;
}): Promise<ChannelMessage | null>;
