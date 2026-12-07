import type { CredentialSend, SettingField } from "./definition.js";
export type Values = Readonly<Record<string, string>>;
export declare const settingNames: (template: string) => Set<string | undefined>;
export declare function fillCredential(template: string, values: Values): string;
export declare function checkedSetting(field: SettingField, value: string | undefined, maxLength?: number): string;
/** Expand a declared HTTPS address template. The host decides where to send requests. */
export declare function integrationUrl(template: string, fields?: readonly SettingField[], values?: Values): URL;
export declare function headersForCredential(send: CredentialSend | undefined, values: Values): Headers;
