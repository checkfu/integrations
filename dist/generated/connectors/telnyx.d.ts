declare const _default: {
    readonly name: "Telnyx";
    readonly mcp: {
        readonly url: "https://api.telnyx.com/v2/mcp";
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
            readonly label: "Telnyx API v2 key";
            readonly permissions: "Access depends on the key's organization and grants. The check reads one messaging profile. MCP tools can perform writes within the key's permissions.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API key";
                readonly secret: true;
                readonly help: "Use a Telnyx API v2 key issued for the intended organization.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "profile_id";
        readonly label: "Messaging profile ID";
        readonly placeholder: "00000000-0000-4000-8000-000000000000";
        readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
        readonly help: "Enter the ID of the messaging profile you manage.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Telnyx";
    readonly mcp: {
        readonly url: "https://api.telnyx.com/v2/mcp";
        readonly auth: readonly ["bearer"];
    };
};
