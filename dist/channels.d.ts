import { channels } from "./generated/channels.js";
import type { ChannelSurface } from "./definition.js";
export { channels };
type ChannelAdapter = {
    readonly protocol: "catalog";
    readonly maxReplyCharacters: number;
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
export declare function discordReplyRequest(applicationId: string, token: string, reply: string): Request;
