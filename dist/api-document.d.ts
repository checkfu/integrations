import type { ApiAction, ApiSurface, JsonObject, SettingField } from "./definition.js";
import type { Values } from "./templates.js";
export declare const fields: RegExp;
export declare function pathWith(path: string, read: (name: string) => string | undefined): string;
export declare function safePath(path: string): boolean;
export declare function actionInputs(action: ApiAction, settings: readonly SettingField[] | undefined): {
    [x: string]: {
        readonly type: string;
        readonly description?: string;
        readonly required?: boolean;
        readonly enum?: readonly import("./definition.js").JsonValue[];
        readonly in?: string;
    };
};
export declare function apiActionDocument(name: string, api: ApiSurface, settings: readonly SettingField[] | undefined, values: Values, selected?: string): JsonObject | null;
