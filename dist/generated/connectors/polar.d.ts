declare const _default: {
    readonly name: "Polar";
    readonly mcp: {
        readonly url: "https://mcp.polar.sh/mcp/polar-mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "access_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Polar";
            readonly permissions: "What the signed-in person authorizes for one Polar organization, within the scopes the server asks for. This sign-in works on the MCP server only, not on the API.";
            readonly discover: "https://mcp.polar.sh/mcp/polar-mcp";
        };
        readonly access_token: {
            readonly type: "secret";
            readonly label: "Organization access token";
            readonly permissions: "Only the scopes chosen when the token was created, on one organization. Creating or deleting a webhook endpoint needs the webhooks:write scope; the connection check needs organizations:read. A token belongs to either production or the sandbox and works only there.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Organization access token";
                readonly secret: true;
                readonly placeholder: "polar_oat_...";
                readonly help: "Create one in your organization's settings in Polar. A sandbox token is separate from a production token; this entry covers production.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Polar";
    readonly mcp: {
        readonly url: "https://mcp.polar.sh/mcp/polar-mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
