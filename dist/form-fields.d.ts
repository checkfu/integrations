import type { FormField } from "./definition.js";
export interface GuidedField extends FormField {
    readonly required?: boolean;
    readonly options?: readonly {
        readonly value: string;
        readonly label: string;
    }[];
}
export type FormValues = Readonly<Partial<Record<string, string>>>;
export declare function readFields(fields: readonly GuidedField[], values: FormValues): Record<string, string>;
