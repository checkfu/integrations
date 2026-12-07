import { channels } from "./generated/channels.js";
export { channels };
export interface ChannelDefinition {
    readonly name: string;
    readonly channel: {
        readonly protocol: "discord-interactions";
        readonly apiBaseUrl: string;
        readonly toleranceSeconds: number;
    };
}
export declare const isDiscordId: (value: unknown) => value is string;
export declare const isDiscordPublicKey: (value: string) => boolean;
export declare const interactionVerificationHeaders: readonly string[];
/** Verifies the exact request bytes. Decode JSON and authorize the source only after this passes. */
export declare function verifyDiscordInteraction(body: Uint8Array, headers: Headers, publicKey: string, nowMs?: number): Promise<boolean>;
export declare function discordReplyRequest(applicationId: string, token: string, reply: string): Request;
