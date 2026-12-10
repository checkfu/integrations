import { fields } from "./api-document.js";
export function singleSecretLabel(credential) {
    return credential?.type === "secret" && credential.fields.length === 1 && credential.fields[0]?.secret !== false
        ? credential.label : undefined;
}
function singleSecret(send) {
    if (send === undefined || "path" in send)
        return false;
    const templates = "basic" in send ? [send.basic.username, send.basic.password]
        : send.headers === undefined ? [send.value] : [];
    return templates.flatMap(template => [...template.matchAll(fields)]).length === 1;
}
export function apiCredentialOptions(api, labelOf) {
    if (api.check === undefined)
        return [];
    return (api.accepts ?? []).flatMap(({ credential: id, send }) => {
        const label = labelOf(id);
        const eligible = singleSecret(send) || api.check?.body_credential?.credential === id;
        return typeof label !== "string" || !eligible ? [] : [{ id, label }];
    });
}
