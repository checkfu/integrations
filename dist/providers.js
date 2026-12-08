import { providers } from "./generated/providers.js";
import { headersForCredential, integrationUrl } from "./templates.js";
export { providers };
export { providerNames } from "./generated/provider-names.js";
export function providerRequest(source, format, key, settings = {}) {
    if (typeof source === "string" && !Object.hasOwn(providers, source))
        throw new Error(`Unknown provider: ${source}`);
    const provider = typeof source === "string" ? providers[source] : source;
    const route = "reference" in provider
        ? provider.reference.speaks.find(route => route.format === format)
        : Object.hasOwn(provider.routes, format)
            ? provider.routes[format]
            : undefined;
    if (route === undefined)
        throw new Error(`${provider.name} does not expose the ${format} inference format.`);
    const fields = "reference" in provider ? provider.reference.settings : provider.settings;
    const address = integrationUrl(route.base_url, fields, settings);
    const baseURL = address.pathname === "/" && !route.base_url.endsWith("/") ? address.origin : address.href;
    return { baseURL, headers: headersForCredential(route.send, { key, token: key }) };
}
