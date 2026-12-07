import type { ServiceDefinition } from "./definition.js";
import type { FormValues, GuidedField } from "./form-fields.js";
export declare const channelForm: {
    readonly fields: readonly GuidedField[];
    readonly verifiers: {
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
    readonly replyCredential: {
        readonly id: "token";
        readonly label: "Reply bearer token";
        readonly secret: true;
    };
};
export declare function channelFromForm(input: FormValues): ServiceDefinition;
