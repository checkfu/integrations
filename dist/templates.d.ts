import type { CredentialSend, SettingField } from "./definition.js";
export type Values = Readonly<Record<string, string>>;
export declare const subscriptionRequestPattern: RegExp;
export declare const subscriptionResponseFieldPattern: RegExp;
export declare const settingNames: (template: string) => Set<string | undefined>;
export declare const valueNames: (template: string) => Set<string>;
export declare function fillCredential(template: string, values: Values): string;
export declare function checkedSetting(field: SettingField, value: string | undefined, maxLength?: number): string;
export declare function headersForSettings(templates: Readonly<Record<string, string>> | undefined, fields?: readonly SettingField[], settings?: Values, headers?: Headers): Headers;
/** Expand a declared HTTPS address template. The host decides where to send requests. */
export declare function integrationUrl(template: string, fields?: readonly SettingField[], values?: Values): URL;
export declare function headersForCredential(send: CredentialSend | undefined, values: Values): Headers;
