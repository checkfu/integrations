import type { FormField, ServiceDefinition } from "./definition.js";
export interface GuidedField extends FormField {
    readonly required?: boolean;
    readonly options?: readonly {
        readonly value: string;
        readonly label: string;
    }[];
}
export declare const forms: {
    webhook: {
        standard_webhooks: {
            fields: GuidedField[];
            credential: {
                readonly id: "secret";
                readonly label: "Signing secret";
                readonly secret: true;
            };
        };
        hmac_header: {
            fields: GuidedField[];
            credential: {
                readonly id: "secret";
                readonly label: "Signing secret";
                readonly secret: true;
            };
        };
        shared_token: {
            fields: GuidedField[];
            credential: {
                id: string;
                label: string;
                secret: true;
            };
        };
    };
};
export type WebhookFormKind = keyof typeof forms.webhook;
export type WebhookFormValues = Readonly<Partial<Record<string, string>>>;
export declare function webhookFromForm(kind: WebhookFormKind, input: WebhookFormValues): ServiceDefinition;
