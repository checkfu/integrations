declare const _default: {
    readonly name: "Fullstory";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp/fullstory";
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
            readonly label: "Fullstory API key";
            readonly permissions: "Start with a Standard key. Broader roles can retrieve more user data or change privacy rules. MCP is available on every plan when StoryAI and Fullstory MCP are enabled for the organization. Some tools require additional plan features.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API key";
                readonly secret: true;
                readonly help: "In the intended Fullstory organization, open Settings, Integrations, then API Keys. Create a Standard key and save its value.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "region";
        readonly label: "Fullstory MCP data region";
        readonly help: "Select the data region of the organization that issued your API key. The REST API uses its global host for both regions.";
        readonly default: "us";
        readonly choices: readonly [{
            readonly value: "us";
            readonly label: "US";
            readonly hosts: {
                readonly mcp: "api.fullstory.com";
            };
            readonly surfaces: readonly ["mcp"];
        }, {
            readonly value: "eu";
            readonly label: "EU";
            readonly hosts: {
                readonly mcp: "api.eu1.fullstory.com";
            };
            readonly surfaces: readonly ["mcp"];
        }];
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Fullstory";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp/fullstory";
        readonly auth: readonly ["bearer"];
    };
};
