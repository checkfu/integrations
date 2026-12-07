declare const _default: {
    readonly format: 1;
    readonly id: "getresponse";
    readonly name: "GetResponse";
    readonly reference: {
        readonly domain: "getresponse.com";
        readonly categories: readonly ["email", "marketing"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "GetResponse API key";
                readonly permissions: "Create a dedicated key for this integration. The catalog uses it to read the connected account ID and contact-list metadata.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In the GetResponse API tab, select Generate API key, give the key a name, and copy it before closing the dialog. Regenerate a key that expired after 90 days without use.";
                }];
            };
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to GetResponse MCP";
                readonly discover: "https://mcp.getresponse.com/";
                readonly registration: "dynamic";
                readonly permissions: "MCP actions run with the permissions of the GetResponse account you authorize. The server includes tools that can create or update account data.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.getresponse.com/v3";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-Auth-Token";
                        readonly value: "api-key {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /accounts?fields=accountId";
                    readonly account: "{accountId}";
                };
                readonly actions: readonly [{
                    readonly name: "list_one_contact_list";
                    readonly request: "GET /campaigns?perPage=1&fields=campaignId,name";
                    readonly summary: "Read the ID and name of at most one GetResponse contact list.";
                }];
            };
            readonly mcp: {
                readonly url: "https://mcp.getresponse.com/";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apidocs.getresponse.com/v3/quick-start", "https://www.getresponse.com/help/where-do-i-find-the-api-key.html"];
                readonly quote: "X-Auth-Token: api-key YOUR_API_KEY";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apireference.getresponse.com/", "https://apireference.getresponse.com/open-api.json"];
            };
            readonly max: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apidocs.getresponse.com/v3/authentication", "https://apidocs.getresponse.com/v3/case-study/smb-vs-mx"];
                readonly quote: "All requests have to be sent with an X-Domain header that contains the client's domain.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apidocs.getresponse.com/v3/mcp", "https://apidocs.getresponse.com/v3/mcp/configuration", "https://apidocs.getresponse.com/v3/mcp/endpoints", "https://mcp.getresponse.com/.well-known/oauth-protected-resource/sse", "https://mcp.getresponse.com/.well-known/oauth-authorization-server"];
                readonly quote: "The GetResponse MCP server uses Streamable HTTP and OAuth 2.0.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apidocs.getresponse.com/v3/webhooks", "https://apidocs.getresponse.com/v3/payloads", "https://www.getresponse.com/help/how-to-create-a-webhook.html"];
                readonly quote: "you can add your own query string parameter at the end of your webhook URL.";
            };
            readonly callbacks: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://apidocs.getresponse.com/v3/callbacks", "https://apireference.getresponse.com/open-api.json"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.getresponse_bounded_spec_projection";
            readonly detail: "The vendor OpenAPI includes writes and exceeds the host's compiled tool limit when imported as a whole. A two-operation import leaves the field and page size controls to the caller. The named read keeps both fixed.";
        }, {
            readonly surface: "api";
            readonly needs: "api.getresponse_max_routing";
            readonly detail: "GetResponse MAX uses api3.getresponse360.com or api3.getresponse360.pl and requires an additional X-Domain header for the customer's GetResponse domain. This definition uses the standard GetResponse API host.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.getresponse_consent_and_max";
            readonly detail: "Public discovery confirms dynamic OAuth registration for the standard endpoint. Account consent and an authorized tool call remain unverified. MAX has separate account-specific MCP hosts under mcp.getresponse360.com and mcp.getresponse360.pl.";
        }, {
            readonly surface: "events";
            readonly needs: "events.getresponse_query_secret";
            readonly detail: "The Webhooks UI creates, edits and deletes HTTPS JSON POST destinations with optional batching. Reply with HTTP 200 and a JSON object whose status is OK within five seconds. GetResponse retries an unacknowledged 2xx, a timeout, HTTP 429 or 5xx. The configured URL query secret proves possession and does not cover the event bytes. The receiver has no query token verifier.";
        }, {
            readonly surface: "events";
            readonly needs: "events.getresponse_legacy_callback_proof";
            readonly detail: "GET, POST and DELETE /accounts/callbacks manage a separate legacy account callback. The delivery example includes activity data in URL query parameters. The documentation gives no delivery proof for this callback.";
        }];
    };
};
export default _default;
