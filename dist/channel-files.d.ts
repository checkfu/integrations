import type { ChannelFileRule } from "./definition.js";
export interface ChannelFile {
    readonly id: string;
    readonly name: string | null;
    readonly mediaType: string | null;
    readonly size: number | null;
    readonly credential: string;
    readonly scopes?: readonly string[];
    readonly request: Request;
}
/** The caller supplies the payload of a signature-verified delivery. */
export declare function channelFiles(rule: ChannelFileRule, payload: unknown): readonly ChannelFile[];
