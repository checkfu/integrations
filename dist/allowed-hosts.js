import { integrationUrl, settingNames } from "./templates.js";
function authorityOf(address, fields, values) {
    const authority = /^https:\/\/([^/?#]+)/u.exec(address)?.[1];
    if (authority === undefined || /[\\\s@]/u.test(authority)) {
        throw new Error("Expected an HTTPS address without user information.");
    }
    const names = settingNames(authority);
    const authorityFields = fields.filter(({ id }) => names.has(id));
    if (authorityFields.length !== names.size)
        throw new Error("An outbound address uses an undeclared hostname setting.");
    if (authorityFields.some(({ id, default: fallback }) => (Object.hasOwn(values, id) ? values[id] : fallback) === undefined)) {
        return { kind: "setting", authority, fields: authorityFields };
    }
    return { kind: "host", host: integrationUrl("https://" + authority, authorityFields, values).host };
}
function credentialAddresses(credential) {
    switch (credential.type) {
        case "secret":
            return [];
        case "client_credentials":
            return [credential.token_url];
        case "oauth":
            return [credential.authorization_url, credential.token_url, credential.refresh?.url];
        case "oauth_discovered":
            return [credential.discover, credential.token_url];
    }
}
const keyAddress = (spec) => (spec?.type === "jwt" ? spec.keys : undefined);
/** Read the destination facts before a host admits a private integration. */
export function allowedHosts(definition, settings = {}) {
    const { reference } = definition;
    const credentials = Object.values(reference.credentials);
    const addresses = credentials.flatMap(credentialAddresses);
    const discoveries = new Set(credentials.flatMap(credential => (credential.type === "oauth_discovered" ? [credential.discover] : [])));
    const deliveryFields = new Set();
    if ("speaks" in reference) {
        for (const protocol of reference.speaks)
            addresses.push(protocol.base_url);
    }
    else {
        const { api, mcp, events, channel } = reference.surfaces;
        addresses.push(api?.base_url, mcp?.url, keyAddress(events?.verify));
        for (const verifier of events?.more_verify ?? [])
            addresses.push(keyAddress(verifier));
        if (api?.type === "openapi")
            addresses.push(api.description, api.document_base_url, ...(api.more_descriptions ?? []));
        if (channel?.base !== undefined) {
            const field = /^\{body\.([A-Za-z][A-Za-z0-9_.-]*)\}$/u.exec(channel.base)?.[1];
            if (field === undefined)
                addresses.push(channel.base);
            else
                deliveryFields.add(field);
        }
        for (const rule of channel?.messages ?? [])
            addresses.push(rule.files?.base_url);
    }
    const targets = new Map();
    for (const address of addresses) {
        if (address === undefined)
            continue;
        const destination = authorityOf(address, reference.settings ?? [], settings);
        if (destination.kind === "host")
            targets.set(destination.host, destination);
        else if (destination.kind === "setting")
            targets.set(destination.authority, destination);
    }
    return [
        ...[...targets].sort(([left], [right]) => left.localeCompare(right, "en")).map(([, target]) => target),
        ...[...discoveries].sort().map(address => ({ kind: "discovery", address })),
        ...[...deliveryFields].sort().map(field => ({ kind: "delivery", field })),
    ];
}
