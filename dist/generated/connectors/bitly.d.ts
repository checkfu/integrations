declare const _default: {
    readonly name: "Bitly";
    readonly mcp: {
        readonly url: "https://api-ssl.bitly.com/v4/mcp";
        readonly accepts: readonly [{
            readonly credential: "access_token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly access_token: {
            readonly type: "secret";
            readonly label: "Bitly access token";
            readonly permissions: "The token acts as the Bitly user who generated it. The credential check and group action use read endpoints.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Access token";
                readonly secret: true;
                readonly help: "Generate a generic access token in your Bitly API settings.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Bitly";
    readonly mcp: {
        readonly url: "https://api-ssl.bitly.com/v4/mcp";
        readonly auth: readonly ["bearer"];
    };
};
