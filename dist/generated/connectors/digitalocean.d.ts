declare const _default: {
    readonly name: "DigitalOcean";
    readonly mcp: {
        readonly url: "https://mcp.digitalocean.com/mcp";
        readonly registration: "dynamic";
        readonly accepts: readonly [{
            readonly credential: "token";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {token}";
            };
        }];
    };
    readonly credentials: {
        readonly token: {
            readonly type: "secret";
            readonly label: "Personal access token";
            readonly permissions: "Lets the holder do what the token's scopes allow on the account or team it was made for, up to full read and write access to every team resource. The token page says tokens function like passwords.";
            readonly fields: readonly [{
                readonly id: "token";
                readonly label: "Personal access token";
                readonly secret: true;
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "DigitalOcean";
    readonly mcp: {
        readonly url: "https://mcp.digitalocean.com/mcp";
        readonly auth: readonly ["bearer"];
    };
};
