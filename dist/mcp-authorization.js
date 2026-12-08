import { mcpAuthorization } from "./generated/mcp-authorization.js";
const options = mcpAuthorization;
/** Additive browser authorization parameters for the exact curated MCP and discovered OAuth addresses. */
export function mcpAuthorizationOptions(server, issuer, authorizationUrl) {
    const serverUrl = URL.parse(server)?.href;
    const issuerUrl = URL.parse(issuer)?.href;
    const endpoint = URL.parse(authorizationUrl)?.href;
    const match = options.find(option => option.issuer === issuerUrl &&
        option.authorizationUrl === endpoint &&
        serverUrl !== undefined &&
        option.servers.includes(serverUrl));
    return match === undefined ? undefined : { ...match.params };
}
