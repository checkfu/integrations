import { isMapping, validateReference } from "./validation.js";
import { webhookPlan } from "./webhook-plan.js";
import { forms as webhookForms, webhookFromForm } from "./webhook-forms.js";
import { channelForm, channelFromForm } from "./channel-form.js";
import { mcpForm, mcpFromForm } from "./mcp-form.js";
import { pollForm, pollFromForm } from "./poll-form.js";
export const forms = { ...webhookForms, mcp: mcpForm, poll: pollForm, channel: channelForm };
export { allowedHosts } from "./allowed-hosts.js";
function assertDefinition(definition) {
    if (!isMapping(definition) ||
        definition.format !== 1 ||
        typeof definition.id !== "string" ||
        !/^[a-z][a-z0-9-]*$/u.test(definition.id) ||
        typeof definition.name !== "string" ||
        definition.name.trim() === "") {
        throw new Error("A definition needs format 1, an id, and a name.");
    }
    const { reference } = definition;
    if (!isMapping(reference))
        throw new Error("reference: expected vendor facts and sources");
    const provider = Object.hasOwn(reference, "kind");
    validateReference(reference, provider ? "providers" : "services", { requireSources: false });
    if (!provider) {
        try {
            webhookPlan(definition.id, definition);
        }
        catch (error) {
            const cause = error instanceof Error ? error.cause : undefined;
            const message = cause instanceof Error ? cause.message : "Invalid executable webhook definition.";
            throw new Error(`reference.surfaces.events: ${message}`, { cause: error });
        }
    }
}
export function validateDefinition(definition, options) {
    if (options === undefined)
        return assertDefinition(definition);
    try {
        assertDefinition(definition);
        return { ok: true, definition };
    }
    catch (error) {
        const details = error instanceof Error ? error.message : "Invalid definition.";
        const field = details.match(/^(reference(?:\.[A-Za-z0-9_-]+)*): (.+)$/su);
        return { ok: false, issues: [{ path: field?.[1] ?? "$", message: field?.[2] ?? details }] };
    }
}
export function defineService(definition) {
    assertDefinition(definition);
    if (Object.hasOwn(definition.reference, "kind"))
        throw new Error("Expected a service definition.");
    return definition;
}
export function defineProvider(definition) {
    assertDefinition(definition);
    if (!Object.hasOwn(definition.reference, "kind"))
        throw new Error("Expected a provider definition.");
    return definition;
}
/** Create a private service. The host collects and holds the credential separately. */
export function fromForm(kind, values) {
    switch (kind) {
        case "mcp":
            return defineService(mcpFromForm(values));
        case "poll":
            return defineService(pollFromForm(values));
        case "channel":
            return defineService(channelFromForm(values));
        default:
            return defineService(webhookFromForm(kind, values));
    }
}
