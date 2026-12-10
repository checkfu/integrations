import type { ApiSurface, CredentialDefinition } from "./definition.js";
export declare function singleSecretLabel(credential: CredentialDefinition | undefined): string | undefined;
export declare function apiCredentialOptions(api: ApiSurface, labelOf: (id: string) => string | undefined): {
    id: string;
    label: string;
}[];
