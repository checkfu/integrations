declare const _default: {
    readonly name: "Clockify";
    readonly mcp: {
        readonly url: "https://api.clockify.me/mcp-server/mcp";
        readonly accepts: readonly [{
            readonly credential: "api_key";
            readonly send: {
                readonly header: "X-Api-Key";
                readonly value: "{token}";
            };
        }];
    };
    readonly credentials: {
        readonly api_key: {
            readonly type: "secret";
            readonly label: "Clockify API key";
            readonly permissions: "The key acts with its owner's Clockify roles and access. The credential check and project action use read endpoints.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "API key";
                readonly secret: true;
                readonly help: "Generate the key in your Clockify profile's API settings. Send it as the value of X-Api-Key.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "region";
        readonly label: "Clockify API data region";
        readonly help: "Select the data region of the workspace for REST API requests.";
        readonly default: "global";
        readonly choices: readonly [{
            readonly value: "global";
            readonly label: "Global";
            readonly hosts: {
                readonly api: "api.clockify.me";
            };
        }, {
            readonly value: "eu";
            readonly label: "EU (Germany)";
            readonly hosts: {
                readonly api: "euc1.clockify.me";
            };
        }, {
            readonly value: "us";
            readonly label: "USA";
            readonly hosts: {
                readonly api: "use2.clockify.me";
            };
        }, {
            readonly value: "uk";
            readonly label: "UK";
            readonly hosts: {
                readonly api: "euw2.clockify.me";
            };
        }, {
            readonly value: "au";
            readonly label: "Australia";
            readonly hosts: {
                readonly api: "apse2.clockify.me";
            };
        }];
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Clockify";
    readonly mcp: {
        readonly url: "https://api.clockify.me/mcp-server/mcp";
        readonly auth: readonly [];
    };
};
