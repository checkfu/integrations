declare const _default: {
    readonly format: 1;
    readonly id: "cloudconvert";
    readonly name: "CloudConvert";
    readonly reference: {
        readonly domain: "cloudconvert.com";
        readonly categories: readonly ["files"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "CloudConvert API key";
                readonly permissions: "Use a key with the user.read scope to read account details and remaining credits.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create an API key in the CloudConvert dashboard and select user.read.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://cloudconvert.com/docs/api-reference/users";
                readonly base_url: "https://api.cloudconvert.com/v2";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /users/me";
                    readonly account: "{data.username}";
                    readonly response_fields: readonly ["data.username"];
                };
                readonly actions: readonly [{
                    readonly name: "get_current_user";
                    readonly request: "GET /users/me";
                    readonly summary: "Read the current user's account and remaining credits.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://cloudconvert.com/docs/getting-started/introduction", "https://cloudconvert.com/docs/api-reference/users"];
                readonly quote: "Bearer API_KEY";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://cloudconvert.com/docs/api-reference/users"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.cloudconvert_owner_read_receipt";
            readonly detail: "An authorized account key and a positive live read receipt remain pending.";
        }];
    };
};
export default _default;
