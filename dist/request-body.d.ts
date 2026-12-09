import type { JsonValue } from "./definition.js";
export declare function formValue(form: URLSearchParams, name: string, value: JsonValue): void;
export declare function requestBody(value: JsonValue, form: boolean, headers: Headers): string | URLSearchParams;
