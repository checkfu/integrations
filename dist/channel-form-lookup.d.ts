import type { CatalogChannelSource, ChannelMessage } from "./channel-messages.js";
import type { ChannelRequest, FormMessageLookup } from "./definition.js";
import type { WebhookRequest, WebhookSecrets } from "./webhooks.js";
export interface FormMessageChannel {
    readonly lookup: FormMessageLookup;
    readonly reply: ChannelRequest;
}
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
export declare function formMessageTransport(source: CatalogChannelSource): {
    acknowledgement: {
        status: number;
        text: string;
        headers: {
            "content-type": string;
        };
    };
    maxReplyCharacters: number;
} | null;
export declare function formMessageSetup(source: CatalogChannelSource): {
    accountLabel: string;
    secretLabel: string;
} | null;
/** Plan the URLs a scoped host credential must cover to install and use the channel. */
export declare function formMessageSetupDestinations(source: CatalogChannelSource, address: Recipient, sender: string): {
    installation: string;
    lookupPrefix: string;
    reply: string;
} | null;
export declare function formMessageInstallationRequest(source: CatalogChannelSource, { account, recipient }: Recipient): Request | null;
export declare function readFormMessageInstallation(source: CatalogChannelSource, response: Response, { account, recipient }: Recipient): Promise<boolean>;
export declare function formMessageReplyRequest(source: CatalogChannelSource, { account, recipient }: Recipient, sender: string, text: string): Request | null;
export declare function readFormMessageReply(source: CatalogChannelSource, response: Response, { account, recipient }: Recipient, sender: string): Promise<boolean>;
export {};
