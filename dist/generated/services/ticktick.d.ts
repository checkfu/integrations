declare const _default: {
    readonly format: 1;
    readonly id: "ticktick";
    readonly name: "TickTick";
    readonly reference: {
        readonly domain: "ticktick.com";
        readonly categories: readonly ["productivity", "project-management"];
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "TickTick project ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$";
            readonly placeholder: "6226ff9877acee87727f6bca";
            readonly help: "Copy the ID of the project the token may read.";
        }];
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "TickTick OAuth access token";
                readonly permissions: "Use a user-authorized token with tasks:read access to the selected project.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "OAuth access token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.ticktick.com/docs/openapi.md";
                readonly base_url: "https://api.ticktick.com/open/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly settings: {
                            readonly project_id: "6226ff9877acee87727f6bca";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.ticktick.com/open/v1/project/6226ff9877acee87727f6bca";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: "6226ff9877acee87727f6bca";
                                readonly name: "Example list";
                                readonly kind: "TASK";
                            };
                            readonly account: "6226ff9877acee87727f6bca";
                        };
                        readonly action: "get_project";
                    }];
                    readonly request: "GET /project/{project_id}";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_project";
                    readonly request: "GET /project/{project_id}";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the configured project's metadata.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.ticktick.com/docs/openapi.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.ticktick_owner_project_receipt";
            readonly detail: "Verify the documented project result with a user-authorized token for a known project.";
        }];
    };
};
export default _default;
