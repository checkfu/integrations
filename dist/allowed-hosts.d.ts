import type { Definition, SettingField } from "./definition.js";
import type { Values } from "./templates.js";
export type OutboundHost = {
    readonly kind: "host";
    readonly host: string;
} | {
    readonly kind: "setting";
    readonly authority: string;
    readonly fields: readonly SettingField[];
} | {
    readonly kind: "discovery";
    readonly address: string;
} | {
    readonly kind: "delivery";
    readonly field: string;
};
/** Read the destination facts before a host admits a private integration. */
export declare function allowedHosts(definition: Definition, settings?: Values): readonly OutboundHost[];
