import type { CatalogChannelSource } from "./channel-messages.js";
export type { ChannelResourceNotification } from "./definition.js";
type Values = Readonly<Record<string, string>>;
interface NotificationBinding {
    readonly inputs: Values;
    readonly subscription: string;
    readonly tenant: string;
    readonly secret: string;
}
/** The ID is a lookup locator until the host reads the exact request through its credential. */
interface ResourceRequest {
    readonly id: string;
    readonly credential: string;
    readonly request: Request;
}
/** Authenticate each notification item separately and emit only credential-free, fixed-origin GETs. */
export declare function channelResourceRequests(source: CatalogChannelSource, raw: Uint8Array, binding: NotificationBinding): Promise<readonly ResourceRequest[] | null>;
/** The host supplies the response from the exact governed read. Callback data never supplies content. */
export declare function readChannelResourceMessage(source: CatalogChannelSource, response: Response, lookup: ResourceRequest, inputs: Values, { nowMs, maxAgeMs, ignoreSender }: {
    readonly nowMs: number;
    readonly maxAgeMs: number;
    readonly ignoreSender?: string;
}): Promise<{
    id: string;
    sender: string;
    content: string;
    format: string;
    occurredAt: number;
} | null>;
/** Prepare the identity read used to pin the delegated reply author. */
export declare function channelResourceIdentityRequest(source: CatalogChannelSource): {
    credential: string;
    request: Request;
} | null;
export declare function readChannelResourceIdentity(source: CatalogChannelSource, response: Response): Promise<string | null>;
/** Prepare a plain-text reply to the root that the host read and admitted. */
export declare function channelResourceReplyRequest(source: CatalogChannelSource, lookup: ResourceRequest, inputs: Values, text: string): {
    credential: string;
    request: Request;
} | null;
/** Confirm the reply belongs to the root and the pinned delegated identity. */
export declare function readChannelResourceReply(source: CatalogChannelSource, response: Response, { parent, sender, tenant }: {
    readonly parent: string;
    readonly sender: string;
    readonly tenant: string;
}): Promise<string | null>;
