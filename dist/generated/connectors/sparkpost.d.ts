declare const _default: {
    readonly name: "SparkPost";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "mcp_sign_in";
        }];
    };
    readonly credentials: {
        readonly mcp_sign_in: {
            readonly type: "oauth_discovered";
            readonly label: "Sign in to SparkPost MCP";
            readonly discover: "https://{region.mcp}/mcp";
            readonly registration: "dynamic";
            readonly permissions: "Select the permissions to grant during SparkPost consent. The vendor limits those permissions to the capabilities of the signed-in user.";
        };
    };
    readonly settings: readonly [{
        readonly id: "region";
        readonly label: "SparkPost account region";
        readonly default: "us";
        readonly choices: readonly [{
            readonly value: "us";
            readonly label: "United States";
            readonly hosts: {
                readonly api: "api.sparkpost.com";
                readonly mcp: "mcp.sparkpost.com";
            };
        }, {
            readonly value: "eu";
            readonly label: "European Union";
            readonly hosts: {
                readonly api: "api.eu.sparkpost.com";
                readonly mcp: "mcp.eu.sparkpost.com";
            };
        }];
    }];
};
export default _default;
export declare const preset: {
    readonly name: "SparkPost";
    readonly mcp: {
        readonly url: "https://{region.mcp}/mcp";
        readonly auth: readonly ["oauth"];
    };
};
