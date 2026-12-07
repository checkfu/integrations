declare const _default: {
    readonly name: "incident.io";
    readonly mcp: {
        readonly url: "https://mcp.incident.io/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "sign_in";
        }, {
            readonly credential: "api_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in with incident.io";
            readonly permissions: "What the signed-in person can see and do in incident.io. Actions are attributed to that person's own user. The connection lasts 28 days, then must be approved again.";
            readonly discover: "https://mcp.incident.io/mcp";
        };
        readonly api_key: {
            readonly type: "secret";
            readonly label: "API key";
            readonly permissions: "What the key was given when it was created in incident.io: permissions are chosen at creation and cannot be changed later. The key acts as a service actor and works until it is deleted.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API key";
                readonly secret: true;
                readonly help: "Create one under Settings, then API keys, in incident.io. The token is shown only once.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "incident.io";
    readonly mcp: {
        readonly url: "https://mcp.incident.io/mcp";
        readonly auth: readonly ["bearer", "oauth"];
    };
};
