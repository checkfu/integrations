import type { ServiceDefinition } from "./definition.js";
import type { FormValues, GuidedField } from "./form-fields.js";
export declare const mcpForm: {
    readonly fields: readonly GuidedField[];
    readonly credentials: {
        readonly bearer: {
            readonly id: "token";
            readonly label: "Bearer token";
            readonly secret: true;
        };
    };
};
export declare function mcpFromForm(input: FormValues): ServiceDefinition;
