import { mcp_setup as generated } from "./generated/mcp-setup.js";
import { configuredMcpSetup } from "./mcp-setup-plan.js";
import { integrationUrl } from "./templates.js";
const setups = generated;
export function mcpSetup(source) {
    if (typeof source === "string")
        return Object.hasOwn(setups, source) ? setups[source] : undefined;
    return configuredMcpSetup(source);
}
export function mcpSetupUrl(source, settings = {}) {
    const setup = mcpSetup(source);
    if (setup === undefined)
        throw new Error("Unknown curated MCP connector.");
    return integrationUrl(setup.url, setup.settings, settings).href;
}
