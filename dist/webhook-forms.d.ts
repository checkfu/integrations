import type { ServiceDefinition } from "./definition.js";
import type { FormValues, GuidedField } from "./form-fields.js";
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
export type WebhookFormValues = FormValues;
export declare function webhookFromForm(kind: WebhookFormKind, input: WebhookFormValues): ServiceDefinition;
