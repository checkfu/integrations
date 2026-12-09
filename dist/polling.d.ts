import type { ApiInput } from "./api.js";
import type { FormField, PollDefinition, SettingField } from "./definition.js";
import type { Values } from "./templates.js";
type PollSource = ApiInput;
export interface PollService {
    readonly polls: readonly PollDefinition[];
    readonly settings?: readonly SettingField[];
}
export interface PollSetup {
    readonly id: string;
    readonly summary: string;
    readonly credential: string;
    readonly inputs: readonly FormField[];
    readonly settings: readonly SettingField[];
}
export interface PollOptions {
    readonly inputs?: Values;
    readonly settings?: Values;
    readonly cursor: string | null;
    /** Share this time between planning and reading a tokenless poll with an initial range. */
    readonly nowMs?: number;
    readonly maxPageSize?: number;
}
export interface PollItem {
    readonly id: string;
    readonly occurredAt: string;
    readonly payload: unknown;
}
export interface PollPage {
    readonly items: readonly PollItem[];
    readonly cursor: string;
    readonly hasMore?: boolean;
}
export declare function pollSetups(source: PollSource): readonly PollSetup[];
export declare function pollRequest(source: PollSource, id: string, options: PollOptions): Request;
export declare function readPollPage(source: PollSource, id: string, payload: unknown, headers: Headers, options: PollOptions): PollPage;
export declare function readPoll(source: PollSource, id: string, response: Response, options: PollOptions): Promise<PollPage>;
export {};
