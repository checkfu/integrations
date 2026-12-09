declare const _default: {
    readonly format: 1;
    readonly id: "opsgenie";
    readonly name: "Opsgenie";
    readonly reference: {
        readonly domain: "opsgenie.com";
        readonly categories: readonly ["incident-management"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.opsgenie.com/v2";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "GenieKey {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /account";
                    readonly response_fields: readonly ["data.name", "data.userCount"];
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.opsgenie.com/v2/account";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "GenieKey fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: {
                                    readonly name: "Example Opsgenie account";
                                    readonly userCount: 10;
                                };
                            };
                            readonly account: null;
                        };
                        readonly action: "read_account";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "read_account";
                    readonly request: "GET /account";
                    readonly summary: "Read account and plan information for the current Opsgenie API key.";
                }];
            };
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "API key";
                readonly permissions: "Use an Opsgenie API key from an existing US site with permission to read account information. Atlassian schedules end of support for December 15, 2027.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.opsgenie.com/docs/account-api", "https://support.atlassian.com/jira-service-management-cloud/docs/merge-opsgenie-with-jira-service-management/"];
                readonly quote: "Get Account Info";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The documented request and response pass the shared conformance checks. A live receipt needs an owner-issued credential.";
        }];
    };
};
export default _default;
