declare const _default: {
    readonly format: 1;
    readonly id: "statuspage";
    readonly name: "Statuspage";
    readonly reference: {
        readonly domain: "statuspage.io";
        readonly categories: readonly ["incident-management"];
        readonly settings: readonly [{
            readonly id: "page_id";
            readonly label: "Statuspage page ID";
            readonly placeholder: "gytm4qzbx9t6";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Copy the page ID from API info in the Statuspage management interface.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Statuspage management API key";
                readonly permissions: "Use an active organization key authorized for the selected management page.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Statuspage API key";
                    readonly secret: true;
                    readonly help: "An account owner can issue a current API key with an expiration in API info.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.statuspage.io/";
                readonly base_url: "https://api.statuspage.io/v1";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "OAuth {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly settings: {
                            readonly page_id: "sample";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.statuspage.io/v1/pages/sample";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "OAuth fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: "sample";
                                readonly name: "Example status page";
                            };
                            readonly account: "sample";
                        };
                        readonly action: "get_page";
                    }];
                    readonly request: "GET /pages/{page_id}";
                    readonly account: "{id}";
                    readonly response_fields: readonly ["name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_page";
                    readonly request: "GET /pages/{page_id}";
                    readonly summary: "Read the selected page's profile through the authorized management API.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.statuspage.io/", "https://support.atlassian.com/statuspage/docs/create-and-manage-api-keys/", "https://support.atlassian.com/statuspage/docs/what-are-the-different-apis-under-statuspage/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.statuspage_owner_page";
            readonly detail: "Verify that a current organization key can read the intended management page. Public status APIs are a separate surface.";
        }];
    };
};
export default _default;
