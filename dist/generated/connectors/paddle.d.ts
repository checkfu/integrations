declare const _default: {
    readonly name: "Paddle";
    readonly mcp: {
        readonly url: "https://mcp.paddle.com/mcp";
        readonly registration: "client_id_document";
        readonly accepts: readonly [{
            readonly credential: "api_key";
            readonly send: {
                readonly header: "Authorization";
                readonly value: "Bearer {key}";
            };
        }];
    };
    readonly credentials: {
        readonly api_key: {
            readonly type: "secret";
            readonly label: "Paddle API key";
            readonly permissions: "Only the permissions chosen when the key was created; a request without the permission it needs is refused with 403. Paddle recommends the minimum the integration needs. A key belongs to either a live or a sandbox account and works only there. Creating a webhook destination needs notification_setting.write.";
            readonly fields: readonly [{
                readonly id: "key";
                readonly label: "API key";
                readonly secret: true;
                readonly placeholder: "pdl_live_apikey_...";
                readonly help: "In Paddle, open My account > Settings > Authentication, choose the API keys tab and New API key. The key is shown once. A sandbox account has its own keys and its own addresses; this entry covers live.";
            }];
        };
    };
};
export default _default;
export declare const preset: {
    readonly name: "Paddle";
    readonly mcp: {
        readonly url: "https://mcp.paddle.com/mcp";
        readonly auth: readonly [];
    };
};
