declare const _default: {
    readonly name: "Figma";
    readonly mcp: {
        readonly url: "https://{version.mcp}/mcp";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Figma";
            readonly permissions: "The Figma files the signed-in person can already open, read and, where their seat and file access allow, changed through the MCP tools. This sign-in works on the MCP server only, not on the API. Figma says only clients listed in its MCP catalog can connect to the server, so Figma may refuse this sign-in for a client it has not listed.";
            readonly discover: "https://{version.mcp}/mcp";
            readonly client: {
                readonly setup: readonly ["Figma's MCP server accepts only apps listed in the Figma MCP catalog. Enter the client ID of an app Figma has listed."];
            };
        };
    };
    readonly settings: readonly [{
        readonly id: "version";
        readonly label: "Version";
        readonly choices: readonly [{
            readonly value: "common";
            readonly label: "Figma";
            readonly hosts: {
                readonly api: "api.figma.com";
                readonly mcp: "mcp.figma.com";
            };
        }, {
            readonly value: "government";
            readonly label: "Figma for Government";
            readonly hosts: {
                readonly api: "api.figma-gov.com";
                readonly mcp: "mcp.figma-gov.com";
            };
        }];
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Figma";
    readonly mcp: {
        readonly url: "https://{version.mcp}/mcp";
        readonly auth: readonly ["oauth"];
    };
};
