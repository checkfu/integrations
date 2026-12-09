import type { CatalogChannelSource } from "./channel-messages.js";
export type { ChannelResourceNotification, ChannelResourceRegistration } from "./definition.js";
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
/** Rebuild the canonical read for a previously admitted resource ID after host recovery. */
export declare function channelResourceMessageRequest(source: CatalogChannelSource, inputs: Values, id: string): ResourceRequest | null;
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
interface ResourceCallbacks {
    readonly callback: string;
    readonly lifecycleCallback: string;
    readonly nonce: string;
}
export interface ChannelResourceSubscriptionInput extends ResourceCallbacks {
    readonly inputs: Values;
    readonly token: string;
    readonly sender: string;
    readonly nowMs: number;
    readonly expiresAt: string;
}
/** Compose the display fields from the same coordinates used by the interpreter. */
export declare function channelResourceSubscriptionSetup(source: CatalogChannelSource): {
    credential: string;
    tenantLabel: string;
    fields: {
        id: string;
        label: string;
        pattern: string;
    }[];
} | null;
/** A setup credential needs the fixed identity read and two bounded path prefixes. */
export declare function channelResourceSubscriptionDestinations(source: CatalogChannelSource, inputs: Values): {
    exact: string[];
    prefixes: string[];
} | null;
/** The host selects a lifetime within the vendor's registration limits. */
export declare function channelResourceSubscriptionLifetime(source: CatalogChannelSource): {
    minSeconds: number;
    maxSeconds: number;
} | null;
export declare function createChannelResourceSubscription(source: CatalogChannelSource, input: ChannelResourceSubscriptionInput): {
    credential: string;
    request: Request;
} | null;
/** A follow-up receipt must retain the already claimed ID and all immutable registration coordinates. */
export declare function readChannelResourceSubscription(source: CatalogChannelSource, response: Response, input: ChannelResourceSubscriptionInput, expectedId?: string): Promise<{
    id: string;
    expiresAt: string;
} | null>;
/** Reconcile an ambiguous create against the original governed subscription collection. */
export declare function channelResourceSubscriptionListRequest(source: CatalogChannelSource, input: ChannelResourceSubscriptionInput, next?: string): {
    credential: string;
    request: Request;
} | null;
/** Returns only the scoped receipt and the validated continuation for this collection. */
export declare function readChannelResourceSubscriptionPage(source: CatalogChannelSource, response: Response, input: ChannelResourceSubscriptionInput): Promise<{
    match: {
        id: string;
        expiresAt: string;
    } | null;
    next: string | null;
} | null>;
export declare function maintainChannelResourceSubscription(source: CatalogChannelSource, subscription: string, input: ChannelResourceSubscriptionInput): {
    credential: string;
    confirm: Request;
    renew: Request;
    remove: Request;
} | null;
/** Call only for a pending registration whose callback URLs contain the host's fresh nonce. */
export declare function channelResourceValidation(source: CatalogChannelSource, request: {
    readonly url: string;
    readonly method: string;
    readonly body: Uint8Array;
}, pending: ResourceCallbacks): {
    readonly status: 200;
    readonly headers: {
        readonly "content-type": "text/plain; charset=utf-8";
        readonly "cache-control": "no-store";
        readonly "x-content-type-options": "nosniff";
    };
    readonly body: string;
} | null;
/** Translate authenticated lifecycle rows into actions. The host owns scheduling and side effects. */
export declare function channelResourceLifecycle(source: CatalogChannelSource, raw: Uint8Array, binding: NotificationBinding): Promise<("recreate" | "renew" | "resync")[]>;
