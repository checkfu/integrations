import { channels } from "./generated/channels.js";
import type { ChannelSurface } from "./definition.js";
import type { WebhookRequest } from "./webhooks.js";
export { channels };
type ChannelAdapter = {
    readonly protocol: "catalog";
    readonly maxReplyCharacters: number;
    readonly replyCharacterUnit?: "utf16";
} | {
    readonly protocol: "discord-interactions";
    readonly apiBaseUrl: string;
    readonly toleranceSeconds: number;
    readonly maxReplyCharacters?: number;
};
export interface ChannelDefinition {
    readonly name: string;
    readonly channel: ChannelAdapter;
    readonly surface?: ChannelSurface;
}
export declare const isDiscordId: (value: unknown) => value is string;
export declare const isDiscordPublicKey: (value: string) => boolean;
export declare const interactionVerificationHeaders: readonly string[];
/** Verifies the exact request bytes. Decode JSON and authorize the source only after this passes. */
export declare function verifyDiscordInteraction(body: Uint8Array, headers: Headers, publicKey: string, nowMs?: number): Promise<boolean>;
export type DiscordInteraction = {
    readonly kind: "ping";
} | {
    readonly kind: "ignored";
} | {
    readonly kind: "command";
    readonly id: string;
    readonly applicationId: string;
    readonly guildId: string;
    readonly channelId: string;
    readonly name: string;
    readonly token: string;
    readonly sentAt: number;
};
/** Authenticates the delivery and projects only the fields needed to route a guild slash command. */
export declare function receiveDiscordInteraction(request: WebhookRequest, publicKey: string, nowMs?: number): Promise<DiscordInteraction | null>;
export declare const discordInteractionResponses: Readonly<{
    pong: Readonly<{
        type: 1;
    }>;
    deferredPrivate: Readonly<{
        type: 5;
        data: Readonly<{
            flags: 64;
        }>;
    }>;
}>;
export declare function discordPrivateResponse(content: string): {
    type: number;
    data: {
        content: string;
        flags: number;
        allowed_mentions: {
            parse: never[];
        };
    };
};
export declare function discordReplyRequest(applicationId: string, token: string, reply: string): Request;
