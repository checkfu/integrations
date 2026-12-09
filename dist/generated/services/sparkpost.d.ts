declare const _default: {
    readonly format: 1;
    readonly id: "sparkpost";
    readonly name: "SparkPost";
    readonly reference: {
        readonly domain: "sparkpost.com";
        readonly categories: readonly ["email", "communications"];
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
        readonly credentials: {
            readonly account_key: {
                readonly type: "secret";
                readonly label: "SparkPost API key";
                readonly permissions: "Use a key from the selected region with permission to read the account. Additional access depends on the key's grants.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create or select the key in API Keys on the SparkPost account.";
                }];
            };
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to SparkPost MCP";
                readonly discover: "https://{region.mcp}/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Select the permissions to grant during SparkPost consent. The vendor limits those permissions to the capabilities of the signed-in user.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.sparkpost.com/api/account/";
                readonly base_url: "https://{region.api}/api/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "account_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "account_key";
                        readonly settings: {
                            readonly region: "eu";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.eu.sparkpost.com/api/v1/account";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly results: {
                                    readonly customer_id: 123;
                                    readonly status: "active";
                                };
                            };
                            readonly account: "123";
                        };
                        readonly action: "get_account";
                    }];
                    readonly request: "GET /account";
                    readonly account: "{results.customer_id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_account";
                    readonly request: "GET /account";
                    readonly summary: "Read the selected SparkPost account without requesting quota usage.";
                    readonly response_media_type: "application/json";
                }];
            };
            readonly mcp: {
                readonly url: "https://{region.mcp}/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_sign_in";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.sparkpost.com/api/", "https://developers.sparkpost.com/api/account/"];
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.sparkpost.com/mcp-server/", "https://mcp.sparkpost.com/.well-known/oauth-protected-resource/mcp", "https://api.sparkpost.com/.well-known/oauth-authorization-server", "https://mcp.eu.sparkpost.com/.well-known/oauth-protected-resource/mcp", "https://api.eu.sparkpost.com/.well-known/oauth-authorization-server"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.sparkpost.com/api/webhooks/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.sparkpost_regional_owner_receipt";
            readonly detail: "Verify the authenticated account receipt with a permitted key in its own region. Enterprise accounts can require a tenant-specific endpoint.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.sparkpost_owner_consent";
            readonly detail: "Both standard regions advertised dynamic client registration with S256. Check consent, a scoped account read and revocation. Enterprise tenants have separate URLs.";
        }, {
            readonly surface: "events";
            readonly needs: "events.sparkpost_batch_authentication";
            readonly detail: "The event hook can carry a shared token and each event carries its own ID under one of several event wrappers. Verify all supported wrappers, the chosen authentication mode, replay behavior and owner-account removal.";
        }];
    };
};
export default _default;
