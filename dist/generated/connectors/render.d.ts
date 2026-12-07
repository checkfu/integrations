declare const _default: {
    readonly name: "Render";
    readonly mcp: {
        readonly url: "https://mcp.render.com/mcp";
        readonly registration: "preregistered";
        readonly accepts: readonly [{
            readonly credential: "api_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly api_key: {
            readonly type: "secret";
            readonly label: "Render API key";
            readonly permissions: "Lets the holder call the Render API and its MCP server within the one workspace the key was created for, with the permissions chosen when it was created (a classic key carries the creator's full member-role permissions in every workspace they belong to).";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API key";
                readonly secret: true;
                readonly help: "In the Render Dashboard open Account Settings and choose Create API key; the full key is shown only once.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Render";
    readonly mcp: {
        readonly url: "https://mcp.render.com/mcp";
        readonly auth: readonly ["bearer"];
    };
};
