import type { CredentialSend, JsonObject, ServiceDefinition, SettingField, WebhookSubscription } from "./definition.js";
import type { Values } from "./templates.js";
export interface SubscriptionDefinition {
    readonly base: string;
    readonly settings?: readonly SettingField[];
    readonly types?: readonly {
        readonly type: string;
        readonly subscribe_as?: string;
    }[];
    readonly subscribe: WebhookSubscription;
    readonly provisioningAcknowledgement?: true;
    readonly send?: CredentialSend;
    readonly headers?: Readonly<Record<string, string>>;
}
export interface SubscriptionInput {
    readonly url: string;
    readonly inputs?: Values;
    readonly settings?: Values;
    readonly events: readonly string[];
    readonly secret?: string;
    readonly nowMs?: number;
}
export interface SubscriptionReceipt {
    readonly id: string | null;
    readonly secret: string | null;
    readonly expiresAt: string | null;
}
export interface SubscriptionBinding {
    readonly id: string | null;
    readonly inputs?: Values;
    readonly settings?: Values;
    readonly nowMs?: number;
}
export interface SubscriptionSetup {
    readonly credential: string;
    readonly send: CredentialSend | null;
    readonly secret: PreparedSubscription["secret"];
    readonly generatedSecretMaxLength?: number;
    readonly inputs: NonNullable<WebhookSubscription["inputs"]>;
    readonly accountInput?: string;
    readonly requiresAccountCheck?: true;
    readonly endpointInput?: string;
    readonly settings: readonly SettingField[];
    readonly events: readonly string[];
    readonly expires: boolean;
    readonly canRenew: boolean;
    readonly canRemove: boolean;
    readonly canActivate?: true;
    readonly requiresProvisioningAcknowledgement?: true;
    readonly requiresActivationConfirmation?: true;
    readonly requiresActivationGet?: true;
    readonly requiresDeactivation?: true;
}
export interface PreparedSubscription {
    readonly request: Request;
    readonly credential: string;
    readonly secret: "returned" | "retrieved" | "supplied" | "held";
}
type SubscriptionSource = string | ServiceDefinition;
interface SubscriptionSetupOptions {
    readonly confirmActivation?: true;
    readonly deactivateBeforeRemoval?: true;
    readonly verifyActivationGet?: true;
    readonly retrieveSecret?: true;
    readonly acknowledgeProvisioning?: true;
}
export declare function subscriptionSetup(source: SubscriptionSource, { retrieveSecret, confirmActivation, deactivateBeforeRemoval, verifyActivationGet, acknowledgeProvisioning, }?: SubscriptionSetupOptions): SubscriptionSetup | null;
export declare function subscriptionEvent(source: SubscriptionSource, event: string, options?: SubscriptionSetupOptions): string | null;
export declare function subscriptionAccountRequest(source: SubscriptionSource, options: Pick<SubscriptionInput, "inputs" | "settings">): {
    readonly request: Request;
    readonly expectedAccount: string;
} | null;
export declare function subscribeRequest(source: SubscriptionSource, options: SubscriptionInput, verifiedAccount?: string): PreparedSubscription;
export declare function readSubscription(source: SubscriptionSource, response: Response, { nowMs, phase, verifiedAccount, expectedSubscriptionId, expectedCallbackUrl, expectedEvents, expectedInputs }?: {
    readonly nowMs?: number;
    readonly phase?: "create" | "renew";
    readonly verifiedAccount?: string;
    readonly expectedSubscriptionId?: string;
    readonly expectedCallbackUrl?: string;
    readonly expectedEvents?: readonly string[];
    readonly expectedInputs?: Values;
}): Promise<SubscriptionReceipt>;
export declare const renewRequest: (source: SubscriptionSource, binding: SubscriptionBinding) => Request | null;
export declare function unsubscribeRequest(source: SubscriptionSource, binding: SubscriptionBinding, deactivation?: {
    readonly id: string;
}): Request | null;
export declare const activateRequest: (source: SubscriptionSource, binding: SubscriptionBinding) => Request | null;
export declare const deactivateRequest: (source: SubscriptionSource, binding: SubscriptionBinding) => Request | null;
export declare function activationConfirmationRequest(source: SubscriptionSource, binding: SubscriptionBinding): Request | null;
/** An accepted acknowledgement still needs a matching confirmation receipt. */
export declare function readActivationAcknowledgement(source: SubscriptionSource, response: Response): Promise<boolean>;
/** A host authorizes this read with the same account that created the subscription. */
export declare function subscriptionSecretRequest(source: SubscriptionSource, binding: SubscriptionBinding): Request | null;
export declare function readSubscriptionSecret(source: SubscriptionSource, response: Response): Promise<string | null>;
/** The host forwards only the headers declared for this callback method. */
export declare function activationChallengeHeaders(source: SubscriptionSource, method?: "GET" | "POST"): readonly string[];
/** Echo a provisioning nonce. This acknowledgement carries no delivery or authorization. */
export declare function answerActivationChallenge(source: SubscriptionSource, request: {
    readonly headers: Headers;
    readonly body: Uint8Array;
}, storedId: string): JsonObject | null;
/** The host routes this probe only to the current pending registration. */
export declare function answerActivationGetChallenge(source: SubscriptionSource, request: {
    readonly method: string;
    readonly headers: Headers;
    readonly body: Uint8Array;
}, secret: string): Promise<JsonObject | null>;
export declare function readActivation(source: SubscriptionSource, response: Response, { expectedSubscriptionId, expectedCallbackUrl }: {
    readonly expectedSubscriptionId: string;
    readonly expectedCallbackUrl?: string;
}): Promise<boolean>;
export declare function readDeactivation(source: SubscriptionSource, response: Response, expectedSubscriptionId: string): Promise<{
    readonly id: string;
} | null>;
export declare function readUnsubscribe(source: SubscriptionSource, response: Response, { expectedSubscriptionId }?: {
    readonly expectedSubscriptionId?: string;
}): Promise<boolean>;
export {};
