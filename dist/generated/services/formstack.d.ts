declare const _default: {
    readonly format: 1;
    readonly id: "formstack";
    readonly name: "Formstack";
    readonly reference: {
        readonly domain: "formstack.com";
        readonly categories: readonly ["forms"];
        readonly credentials: {
            readonly personal_token: {
                readonly type: "secret";
                readonly label: "Formstack Forms V2025 personal access token";
                readonly permissions: "The token inherits the issuing user's Formstack permissions. The named action reads details for a single visible form. Field definitions are omitted by default.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "A Forms API add-on and permission to generate tokens are required. Ask an organization administrator to enable token creation if necessary, then generate a token under Access Tokens.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developers.formstack.com/reference/api-overview";
                readonly base_url: "https://www.formstack.com/api/v2025";
                readonly accepts: readonly [{
                    readonly credential: "personal_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /forms?pageNumber=1&pageSize=10";
                    readonly expect: {
                        readonly "pagination.pageNumber": 1;
                    };
                    readonly response_fields: readonly ["pagination.totalElements"];
                };
                readonly actions: readonly [{
                    readonly name: "get_form";
                    readonly request: "GET /forms/{id}";
                    readonly summary: "Read details for one visible form by numeric ID. Fields are omitted by default.";
                    readonly input: {
                        readonly id: {
                            readonly type: "integer";
                            readonly in: "path";
                            readonly required: true;
                            readonly description: "Numeric Formstack form ID.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.formstack.com/reference/authentication", "https://developers.formstack.com/reference/api-overview", "https://help.formstack.com/hc/en-us/articles/44593278449555-Formstack-Personal-Access-Tokens"];
                readonly quote: "Personal Access Tokens are tied to a Formstack user and follow Formstack (in-app) user permissions.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.formstack.com/reference/getformslist-1.md", "https://developers.formstack.com/reference/getformdetails-1.md"];
                readonly quote: "Number of forms to return per page";
            };
            readonly older_api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.formstack.com/v2.0/reference/api-overview", "https://developers.formstack.com/v2.0/reference/authorization"];
                readonly quote: "The REST API uses OAuth2 access tokens for this purpose.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.formstack.com/reference/createwebhook-1", "https://developers.formstack.com/reference/webhook", "https://help.formstack.com/hc/en-us/articles/44592535914387-WebHook-Submit-Actions"];
                readonly quote: "If left blank, X-FS-Signature will be used as the HMAC header.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.formstack.com/reference/api-overview", "https://developers.formstack.com/llms.txt"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.formstack_v2025_live_token";
            readonly detail: "Anonymous access to the limited Forms list returned 401. A token in an enabled account remains untested. The owner-provisioned V2025 PAT flow is separate from V2 OAuth, and the published per-operation OpenAPI excerpts remain reference evidence.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.formstack_hosted_endpoint";
            readonly detail: "The vendor publishes an AI-readable documentation index. A first-party hosted MCP connection remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.formstack_signed_fixture";
            readonly detail: "V2025 creates webhooks under a form and accepts a named HMAC secret and optional custom header. The default header is X-FS-Signature. A signed vendor delivery, secret lifecycle, and automatic setup remain unqualified.";
        }];
    };
};
export default _default;
