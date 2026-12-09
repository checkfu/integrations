declare const _default: {
    readonly format: 1;
    readonly id: "sage-intacct";
    readonly name: "Sage Intacct";
    readonly reference: {
        readonly domain: "sage.com";
        readonly categories: readonly ["accounting"];
        readonly settings: readonly [{
            readonly id: "sandbox_key";
            readonly label: "Sandbox key";
            readonly placeholder: "10";
            readonly pattern: "^[0-9]{1,32}$";
            readonly help: "Use the system-assigned key of an existing Intacct sandbox.";
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.intacct.com/ia/api/v1";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /objects/company-config/sandbox/{sandbox_key}";
                    readonly response_fields: readonly ["ia::result.key", "ia::meta.totalSuccess"];
                    readonly expect: {
                        readonly "ia::meta.totalSuccess": 1;
                    };
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly settings: {
                            readonly sandbox_key: "10";
                        };
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.intacct.com/ia/api/v1/objects/company-config/sandbox/10";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly "ia::result": {
                                    readonly key: "10";
                                    readonly name: "example-sandbox";
                                    readonly state: "ready";
                                };
                                readonly "ia::meta": {
                                    readonly totalCount: 1;
                                    readonly totalSuccess: 1;
                                    readonly totalError: 0;
                                };
                            };
                            readonly account: null;
                        };
                        readonly action: "get_sandbox";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_sandbox";
                    readonly request: "GET /objects/company-config/sandbox/{sandbox_key}";
                    readonly summary: "Read the status and details of the configured Intacct sandbox.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Use a Sage Intacct REST access token and a web services developer license with access to the configured sandbox.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.sage.com/intacct/apis/intacct/1/intacct-openapi/groups/company-configuration/tags/company_configuration_sandboxes/paths/get-company-config-sandbox-key", "https://developer.sage.com/intacct"];
                readonly quote: "Get a sandbox";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The documented request and response pass shared conformance. A live receipt requires an owner-issued credential.";
        }];
    };
};
export default _default;
