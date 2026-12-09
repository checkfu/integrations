declare const _default: {
    readonly format: 1;
    readonly id: "rollbar";
    readonly name: "Rollbar";
    readonly reference: {
        readonly domain: "rollbar.com";
        readonly categories: readonly ["error-monitoring"];
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Rollbar project ID";
            readonly help: "Enter the numeric ID of the project you want to check under the selected Rollbar account.";
            readonly placeholder: "123456";
            readonly pattern: "^[1-9][0-9]{0,9}$";
        }];
        readonly credentials: {
            readonly account_read: {
                readonly type: "secret";
                readonly label: "Rollbar Account Access Token";
                readonly permissions: "Use a token with the read scope and access to the selected project.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Issue a read-scoped token in Rollbar's account settings or use a personal access token with the necessary project access.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.rollbar.com/reference/get-a-project";
                readonly base_url: "https://api.rollbar.com/api/1";
                readonly accepts: readonly [{
                    readonly credential: "account_read";
                    readonly send: {
                        readonly header: "X-Rollbar-Access-Token";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /project/{project_id}";
                    readonly expect: {
                        readonly err: 0;
                    };
                    readonly response_fields: readonly ["result.id", "result.name"];
                    readonly examples: readonly [{
                        readonly credential: "account_read";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.rollbar.com/api/1/project/123456";
                        };
                        readonly auth_headers: {
                            readonly "X-Rollbar-Access-Token": "fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly err: 0;
                                readonly result: {
                                    readonly id: 123456;
                                    readonly name: "Fixture";
                                };
                            };
                            readonly account: null;
                        };
                        readonly settings: {
                            readonly project_id: "123456";
                        };
                    }];
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.rollbar.com/reference/get-a-project", "https://docs.rollbar.com/reference/get-a-project.md"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.rollbar.com/reference/getting-started-1", "https://docs.rollbar.com/docs/access-tokens"];
                readonly quote: "X-Rollbar-Access-Token";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.rollbar_owner_project";
            readonly detail: "Verify the authorized project result using an account token. The receipt confirms the response shape without projecting the numeric project ID. The raw project response also contains integration settings and has no named action.";
        }];
    };
};
export default _default;
