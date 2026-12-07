declare const _default: {
    readonly name: "Wrike";
    readonly mcp: {
        readonly url: "https://mcp.wrike.com/v2";
        readonly accepts: readonly [{
            readonly credential: "permanent_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly permanent_token: {
            readonly type: "secret";
            readonly label: "Wrike Permanent Access Token";
            readonly permissions: "The token inherits the permissions of the user who creates it. The REST credential check and account action use read endpoints.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Permanent Access Token";
                readonly secret: true;
                readonly help: "Create the token in the API tab under Apps & Integrations in your Wrike profile.";
            }];
        };
    };
    readonly settings: readonly [{
        readonly id: "api_host";
        readonly label: "Wrike account hostname";
        readonly help: "Copy the hostname from your Wrike account URL. Use the hostname where the token's account is hosted.";
        readonly placeholder: "www.wrike.com";
        readonly pattern: "^(?:www|app-(?:eu|us2|ap))\\.wrike\\.com$";
        readonly host: {
            readonly suffixes: readonly ["wrike.com"];
        };
    }];
};
export default _default;
export declare const preset: {
    readonly name: "Wrike";
    readonly mcp: {
        readonly url: "https://mcp.wrike.com/v2";
        readonly auth: readonly ["bearer"];
    };
};
