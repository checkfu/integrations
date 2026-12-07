declare const _default: {
    readonly name: "Sanity";
    readonly mcp: {
        readonly url: "https://mcp.sanity.io";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with Sanity";
            readonly permissions: "What the signed-in person can already do in Sanity. This sign-in works on the MCP server only.";
            readonly discover: "https://mcp.sanity.io";
        };
        readonly token: {
            readonly type: "secret";
            readonly label: "Sanity API token";
            readonly permissions: "What the roles given to the token allow. A robot token acts for one project or, if organization-wide, for several; a personal token has the full access of the person who made it. On the MCP server, tool calls are limited to the token's role and permissions. Creating a webhook needs the token's webhooks create permission, and deleting one the delete permission.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API token";
                readonly secret: true;
                readonly help: "Create a robot token in the project's API settings at sanity.io/manage, with a role that can manage webhooks if you want triggers set up for you.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "project_id";
        readonly label: "Sanity project ID";
        readonly placeholder: "abc123xy";
        readonly help: "The ID of the Sanity project, shown in the project's settings at sanity.io/manage. Webhooks are created per project, at an address that starts with this ID.";
        readonly pattern: "^[A-Za-z0-9-]+$";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Sanity";
    readonly mcp: {
        readonly url: "https://mcp.sanity.io";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
