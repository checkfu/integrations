import type { ChannelAdmissionRule, ChannelInstallationFields, JsonObject } from "./definition.js";
export interface ChannelInstallation {
    readonly team: string;
    readonly botUser: string;
}
export interface ChannelAdmission {
    readonly deliveryId: string;
    readonly appId: string;
    readonly installation: ChannelInstallation;
    readonly reply: {
        readonly space: string;
        readonly thread: string;
    };
}
export declare function channelCoordinate(value: unknown): string | null;
export declare function matchesJsonFields(value: unknown, conditions: JsonObject | undefined, optional: boolean): boolean;
export declare function channelInstallation(fields: ChannelInstallationFields, value: unknown): ChannelInstallation | null;
/** Project routing coordinates from a signature-verified payload and mapped direct message. */
export declare function channelAdmission(rule: ChannelAdmissionRule, payload: unknown, id: string | null, route: {
    readonly account: string | null;
    readonly space: string;
    readonly sender: string;
}): ChannelAdmission | null;
export declare function renderChannelFields(value: JsonObject, read: (name: string) => string | null): JsonObject;
