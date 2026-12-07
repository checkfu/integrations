import type { ServiceDefinition } from "./definition.js";
import type { FormValues, GuidedField } from "./form-fields.js";
export declare const pollForm: {
    readonly fields: readonly GuidedField[];
    readonly credential: {
        readonly id: "token";
        readonly label: "Bearer token";
        readonly secret: true;
    };
};
export declare function pollFromForm(input: FormValues): ServiceDefinition;
