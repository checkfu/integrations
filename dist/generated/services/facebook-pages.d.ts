declare const _default: {
    readonly format: 1;
    readonly id: "facebook-pages";
    readonly name: "Facebook Pages";
    readonly reference: {
        readonly domain: "facebook.com";
        readonly categories: readonly ["social"];
        readonly settings: readonly [{
            readonly id: "page_id";
            readonly label: "Facebook Page ID";
            readonly placeholder: "123456789";
            readonly pattern: "^[1-9][0-9]{0,28}$";
            readonly help: "In Graph API Explorer, obtain a Page access token and use the Page ID returned for that Page.";
        }];
        readonly credentials: {
            readonly page_token: {
                readonly type: "secret";
                readonly label: "Facebook Page access token";
                readonly permissions: "The Feed endpoint requires pages_read_engagement and pages_read_user_content. Meta lists pages_show_list as a dependency when granting pages_read_user_content. The person obtaining the token needs the CREATE_CONTENT, MANAGE, or MODERATE task on the Page.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Page access token";
                    readonly secret: true;
                    readonly help: "In Graph API Explorer choose your app and Page, grant pages_show_list along with pages_read_engagement and pages_read_user_content, then generate a Page access token for the selected Page.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://graph.facebook.com/v27.0";
                readonly accepts: readonly [{
                    readonly credential: "page_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /{page_id}/feed?fields=id&limit=1";
                    readonly response_fields: readonly ["data"];
                };
                readonly actions: readonly [{
                    readonly name: "list_one_feed_post";
                    readonly request: "GET /{page_id}/feed?fields=id,created_time&limit=1";
                    readonly summary: "Read the ID and creation time of at most one post visible to the Page token.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.facebook.com/docs/insights/get-started", "https://developers.facebook.com/documentation/development/permissions", "https://developers.facebook.com/docs/workplace/reference/account-management-api/graph-api"];
                readonly quote: "Authorization: Bearer {your access token}";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.facebook.com/docs/graph-api/reference/page/", "https://developers.facebook.com/docs/graph-api/reference/page/feed/", "https://developers.facebook.com/docs/graph-api/guides/field-expansion", "https://developers.facebook.com/docs/graph-api/guides/secure-requests"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.facebook.com/docs/graph-api/webhooks/getting-started/webhooks-for-pages/", "https://developers.facebook.com/docs/graph-api/webhooks/getting-started"];
                readonly quote: "include the signature in the request's X-Hub-Signature-256 header, preceded with sha256=.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.facebook.com/docs/", "https://secure.facebook.com/business/tools/ads-mcp-server"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.meta_appsecret_proof";
            readonly detail: "Meta can require appsecret_proof for server calls. The catalog request uses a Page bearer token and still needs a host credential mode for the additional proof when required by the app.";
        }, {
            readonly surface: "api";
            readonly needs: "api.vendor_openapi";
            readonly detail: "Meta publishes an interactive Graph API reference. A first-party OpenAPI document for these Page reads remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.facebook_page_setup";
            readonly detail: "Page deliveries use the app's signed Webhooks product, which requires callback verification and separate installation of the app on the Page before feed notifications arrive. Meta documents pages_manage_metadata and pages_show_list for the feed webhook setup.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.facebook_pages_endpoint";
            readonly detail: "Meta documents an official MCP for ad accounts. A first-party MCP endpoint for organic Page feed reads remains unverified.";
        }];
    };
};
export default _default;
