import type { ApiSurface, CredentialSend, JsonObject, JsonValue, ServiceDefinition, SettingField } from "./definition.js";
import type { Values } from "./templates.js";
export interface ApiDefinition {
    readonly api: ApiSurface;
    readonly settings?: readonly SettingField[];
    readonly credentialLabels?: Readonly<Record<string, string>>;
}
export type ApiInput = string | ServiceDefinition;
type QueryScalar = string | number | boolean;
export interface ApiRequestOptions {
    readonly method: string;
    readonly path: string;
    readonly query?: Readonly<Record<string, QueryScalar | readonly QueryScalar[]>>;
    readonly body?: JsonValue;
}
export declare function apiRequest(source: ApiInput, options: ApiRequestOptions, settings?: Values): Request;
export declare function credentialSend(source: ApiInput, credential: string): CredentialSend | undefined;
export declare function credentialHeaders(source: ApiInput, credential: string, values: Values): Headers;
export declare function apiSetup(source: ApiInput): {
    settings: readonly SettingField[];
    documentUrl: string | null;
    documentOperations?: readonly string[];
    documentPathItem?: {
        readonly path: string;
        readonly openapi: string;
    };
    documentOmitQueryParameters?: readonly string[];
    documentResponseSchemas?: false;
    credentials: {
        id: string;
        label: string;
    }[];
} | null;
export declare function bodyCredentialCheckField(source: ApiInput, credential: string): string | null;
export declare function checkRequest(source: ApiInput, credential: string, settings?: Values, bodyToken?: string): Request;
export declare function anonymousCheckDenialStatuses(source: ApiInput): readonly number[] | null;
export declare function readCheck(source: ApiInput, response: Response, anonymousStatus?: number): Promise<{
    readonly ok: boolean;
    readonly account: string | null;
}>;
export interface ApiActionTool {
    readonly name: string;
    readonly description: string;
    readonly inputSchema: JsonValue;
}
export declare function actions(source: ApiInput): readonly ApiActionTool[];
export declare function actionRequest(source: ApiInput, name: string, input: Readonly<Record<string, JsonValue>>, settings?: Values): Request;
/** Project compatible reads by default, or one explicitly selected action. */
export declare function actionDocument(source: ApiInput, settings?: Values, selection?: {
    readonly action: string;
}): JsonObject | null;
export declare function openApi(source: ApiInput, settings?: Values): {
    documentUrl: string;
    moreDocuments: string[];
    baseUrl: string | null;
    encoding: "form" | "json";
    reads: readonly string[];
    refused: readonly JsonObject[];
} | null;
export {};
