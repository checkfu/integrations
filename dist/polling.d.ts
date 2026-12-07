import type { ApiInput } from "./api.js";
import type { PollDefinition } from "./definition.js";
import type { Values } from "./templates.js";
type PollSource = ApiInput;
export interface PollService {
    readonly polls: readonly PollDefinition[];
}
export interface PollOptions {
    readonly inputs?: Values;
    readonly settings?: Values;
    readonly cursor: string | null;
    readonly nowMs?: number;
}
export interface PollItem {
    readonly id: string;
    readonly occurredAt: string;
    readonly payload: unknown;
}
export interface PollPage {
    readonly items: readonly PollItem[];
    readonly cursor: string;
}
export declare function pollRequest(source: PollSource, id: string, options: PollOptions): Request;
export declare function readPollPage(source: PollSource, id: string, payload: unknown, headers: Headers, options: PollOptions): PollPage;
export declare function readPoll(source: PollSource, id: string, response: Response, options: PollOptions): Promise<PollPage>;
export {};
