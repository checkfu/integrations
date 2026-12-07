declare const _default: {
    readonly name: "DeepL";
    readonly mcp: {
        readonly url: "https://mcp.deepl.com/v1/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "mcp_oauth";
        }];
    };
    readonly credentials: {
        readonly mcp_oauth: {
            readonly type: "oauth_discovered";
            readonly label: "DeepL account OAuth";
            readonly discover: "https://mcp.deepl.com/v1/mcp";
            readonly registration: "client_id_document";
            readonly permissions: "Signing in connects as the DeepL account user, with that user's individual permissions.";
        };
    };
    readonly settings: readonly [{
        readonly id: "endpoint";
        readonly label: "DeepL API endpoint";
        readonly help: "Use the standard endpoint for ordinary keys and the Free endpoint for keys ending in :fx. Regional endpoints require a participating plan and setup with DeepL.";
        readonly default: "pro";
        readonly choices: readonly [{
            readonly value: "pro";
            readonly label: "Standard API endpoint";
            readonly hosts: {
                readonly api: "api.deepl.com";
            };
        }, {
            readonly value: "free";
            readonly label: "Free API endpoint (:fx keys)";
            readonly hosts: {
                readonly api: "api-free.deepl.com";
            };
        }, {
            readonly value: "united_states";
            readonly label: "United States region";
            readonly hosts: {
                readonly api: "api-us.deepl.com";
            };
        }, {
            readonly value: "japan";
            readonly label: "Japan region";
            readonly hosts: {
                readonly api: "api-jp.deepl.com";
            };
        }];
    }];
};
export default _default;
export declare const preset: {
    readonly name: "DeepL";
    readonly mcp: {
        readonly url: "https://mcp.deepl.com/v1/mcp";
        readonly auth: readonly ["oauth"];
    };
};
