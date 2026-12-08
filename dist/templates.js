import { encodeBase64 } from "./signatures.js";
const settingPlaceholder = /\{(?:settings\.)?([a-z][a-z0-9_]*)(?:\.([a-z][a-z0-9_]*))?\}/gu;
const valuePlaceholder = /\{([A-Za-z][A-Za-z0-9_]*)\}/gu;
export const subscriptionRequestPattern = /^(POST|PUT|PATCH|DELETE) (\/[^\s\\]*)$/u;
export const subscriptionResponseFieldPattern = /^\{([A-Za-z0-9_.-]+)\}$/u;
const dnsName = /^(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)*[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/iu;
export const settingNames = (template) => new Set(Array.from(template.matchAll(settingPlaceholder), ([, id]) => id));
export const valueNames = (template) => new Set(Array.from(template.matchAll(valuePlaceholder), ([, name]) => name).filter(name => name !== undefined));
export function fillCredential(template, values) {
    return template.replace(valuePlaceholder, (_, name) => {
        const value = Object.hasOwn(values, name) ? values[name] : undefined;
        if (typeof value !== "string" || value === "")
            throw new Error(`Missing credential field: ${name}`);
        return value;
    });
}
export function checkedSetting(field, value, maxLength = Infinity) {
    const { id } = field;
    if (typeof value !== "string" || value === "")
        throw new Error(`Missing setting: ${id}`);
    if (value.length > maxLength || (field.pattern !== undefined && !new RegExp(field.pattern, "u").test(value))) {
        throw new Error(`Invalid setting: ${id}`);
    }
    if (field.choices !== undefined && !field.choices.some(choice => choice.value === value)) {
        throw new Error(`Invalid choice for setting: ${id}`);
    }
    return value;
}
export function headersForSettings(templates, fields = [], settings = {}, headers = new Headers()) {
    for (const [name, template] of Object.entries(templates ?? {})) {
        const referenced = settingNames(template);
        const values = { ...settings };
        for (const field of fields) {
            if (referenced.has(field.id)) {
                values[field.id] = checkedSetting(field, Object.hasOwn(settings, field.id) ? settings[field.id] : field.default);
            }
        }
        headers.set(name, fillCredential(template, values));
    }
    return headers;
}
function fillSetting(field, input, member, hostname) {
    const { id } = field;
    const value = checkedSetting(field, input, 253);
    if (field.choices !== undefined) {
        const selected = field.choices.find(choice => choice.value === value);
        if (member !== undefined) {
            const host = selected !== undefined && Object.hasOwn(selected.hosts, member) ? selected.hosts[member] : undefined;
            if (host === undefined || !dnsName.test(host))
                throw new Error(`Missing host mapping for setting: ${id}`);
            return host;
        }
    }
    else if (member !== undefined) {
        throw new Error(`Missing host mapping for setting: ${id}`);
    }
    if (hostname) {
        if (!dnsName.test(value))
            throw new Error(`Invalid hostname for setting: ${id}`);
        const host = value.toLowerCase();
        const allowed = field.host?.suffixes;
        if (field.host?.owner_named !== true &&
            allowed !== undefined &&
            !allowed.some(suffix => host === suffix || host.endsWith("." + suffix))) {
            throw new Error(`Hostname outside the allowed suffixes for setting: ${id}`);
        }
        return host;
    }
    if (value === "." || value === "..")
        throw new Error(`Invalid path setting: ${id}`);
    return encodeURIComponent(value);
}
/** Expand a declared HTTPS address template. The host decides where to send requests. */
export function integrationUrl(template, fields = [], values = {}) {
    const parts = /^https:\/\/([^/?#]+)(\/[^?#]*)?$/u.exec(template);
    if (parts === null || /[\s\\]/u.test(template))
        throw new Error("Expected an HTTPS integration address.");
    const fill = (segment, hostname) => segment.replace(settingPlaceholder, (_, id, member) => {
        const field = fields.find(field => field.id === id);
        if (field === undefined)
            throw new Error(`Unknown setting in integration address: ${id}`);
        return fillSetting(field, Object.hasOwn(values, id) ? values[id] : field.default, member, hostname);
    });
    const address = `https://${fill(parts[1] ?? "", true)}${fill(parts[2] ?? "", false)}`;
    if (/[{}]/u.test(address))
        throw new Error("Invalid integration address template.");
    const url = new URL(address);
    if (url.username !== "" || url.password !== "" || url.search !== "" || url.hash !== "") {
        throw new Error("An integration address cannot include credentials, a query, or a fragment.");
    }
    return url;
}
const utf8 = new TextEncoder();
export function headersForCredential(send, values) {
    const headers = new Headers();
    const set = (name, value) => {
        try {
            headers.set(name, value);
        }
        catch {
            throw new Error(`Invalid connector header: ${name}`);
        }
    };
    if (send === undefined || "path" in send)
        return headers;
    if ("basic" in send) {
        const username = fillCredential(send.basic.username, values);
        if (username.includes(":"))
            throw new Error("Basic authentication usernames cannot contain a colon.");
        const password = fillCredential(send.basic.password, values);
        set("authorization", "Basic " + encodeBase64(utf8.encode(username + ":" + password)));
    }
    else {
        set(send.header, fillCredential(send.value, values));
        for (const [name, template] of Object.entries(send.headers ?? {})) {
            set(name, fillCredential(template, values));
        }
    }
    return headers;
}
