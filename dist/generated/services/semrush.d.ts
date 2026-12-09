declare const _default: {
    readonly format: 1;
    readonly id: "semrush";
    readonly name: "Semrush";
    readonly reference: {
        readonly domain: "semrush.com";
        readonly categories: readonly ["analytics", "marketing"];
        readonly settings: readonly [{
            readonly id: "campaign_id";
            readonly label: "Position Tracking campaign ID";
            readonly placeholder: "2132421_3214";
            readonly pattern: "^[0-9]{1,20}_[0-9]{1,20}$";
            readonly help: "Copy the numeric-underscore campaign ID of an existing Position Tracking campaign from Semrush List Project Campaigns.";
        }];
        readonly credentials: {
            readonly v4_key: {
                readonly type: "secret";
                readonly label: "Semrush v4 read-only API key";
                readonly permissions: "Create a Read-only v4 key for a plan with Projects API access. Read-only allows GET calls within the account's permissions. The selected campaign lookup costs zero API units. The key can still authorize other GET calls that spend units.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "v4 API key";
                    readonly secret: true;
                    readonly help: "In the Semrush profile, open API keys, create a v4 Read-only key with an expiration, and copy it when shown.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.semrush.com/api/v4/projects/position-tracking/api-reference/#get-management-campaign";
                readonly base_url: "https://api.semrush.com";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "v4_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Apikey {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /apis/v4/position-tracking/v1/seo/campaigns/{campaign_id}";
                    readonly response_fields: readonly ["meta.campaign_id", "data.campaign.campaign_id", "data.campaign.tracking_url"];
                    readonly expect: {
                        readonly "meta.success": true;
                        readonly "meta.status_code": 200;
                    };
                };
                readonly actions: readonly [{
                    readonly name: "get_position_tracking_campaign";
                    readonly request: "GET /apis/v4/position-tracking/v1/seo/campaigns/{campaign_id}";
                    readonly summary: "Read one existing campaign's target, business name, location, device, language, keyword count, notification setting, and dates. This read costs zero API units.";
                    readonly response_media_type: "application/json";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.semrush.com/api/v4/get-started/authorization/", "https://developer.semrush.com/api/v4/get-started/api-access/", "https://developer.semrush.com/api/v4/projects/semrush-api-v4-projects-migration-guide/"];
                readonly quote: "Authorization: Apikey YOUR_API_KEY";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.semrush.com/api/v4/projects/position-tracking/api-reference/#get-management-campaign", "https://developer.semrush.com/api/v4/projects/position-tracking/overview/", "https://developer.semrush.com/api/v4/projects/overview/"];
                readonly quote: "Price: 0 API units per request";
            };
            readonly usage: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.semrush.com/api/v3/get-started/api-units-balance/", "https://developer.semrush.com/api/v4/get-started/api-units-balance/", "https://developer.semrush.com/api/v4/introduction/api-usage-restrictions/"];
                readonly quote: "By using the following free API requests for Standard and Trends API";
            };
            readonly external_apps: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.semrush.com/api/v4/"];
                readonly quote: "For tool with external users, please contact our sales: sales@semrush.com";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.semrush.com/api/v4/semrush-mcp/server-setup/", "https://developer.semrush.com/api/v4/semrush-mcp/access/", "https://www.semrush.com/mcp/"];
                readonly quote: "Each request will be reviewed individually.";
            };
            readonly mcp_oauth: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://mcp.semrush.com/.well-known/oauth-protected-resource/v2/mcp", "https://oauth.semrush.com/.well-known/oauth-authorization-server"];
                readonly quote: "https://api.semrush.com/apis/v4-raw/auth/v1/oauth2/register";
            };
            readonly mcp_usage: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.semrush.com/api/v4/semrush-mcp/api-units/"];
                readonly quote: "Semrush MCP uses the same API units as direct Semrush API requests.";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.semrush.com/kb/893-track-the-progress-of-your-campaigns"];
                readonly quote: "automatic email alerts from Position Tracking";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.semrush_owner_campaign_receipt";
            readonly detail: "The documented v4 campaign request returned HTTP 401 with error.code 401 and meta.success false without a key. The reported campaign ID is a resource identifier. This check confirms access to an existing campaign and supplies no account identifier. Owner verification requires a plan with Projects API access and a read-only key authorized for the selected Position Tracking campaign. Semrush lists SEO Classic Business, a dedicated SEO API subscription, and Semrush One Advanced. Semrush directs external-user applications to Sales.";
        }, {
            readonly surface: "api";
            readonly needs: "api.semrush_legacy_balance_secret_placement";
            readonly detail: "The free v3 Standard balance read at https://www.semrush.com/users/countapiunits.html requires key in the query and documents a scalar CSV response. The free v3 Trends balance read puts the key in the URL path. Anonymous HTTPS requests returned HTTP 400 for each. Both remain discovery evidence. v4's documentation points to the account UI to check API units, and metered reports are outside the named action.";
        }, {
            readonly surface: "api";
            readonly needs: "api.semrush_scoped_openapi";
            readonly detail: "The selected v4 action binds the campaign path to a validated connector setting. The generic OpenAPI action projection cannot express that binding. A standalone vendor OpenAPI export for this same bounded action remains unverified. The full Position Tracking reference also describes mutations and metered reports.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.semrush_custom_client_qualification";
            readonly detail: "Semrush documents the streamable HTTPS endpoint https://mcp.semrush.com/v2/mcp, OAuth account consent, and an Authorization Apikey fallback for custom clients. Anonymous initialize returned HTTP 401 and named the v2 protected-resource document. That document names https://oauth.semrush.com and mcp.access, and lists body as its bearer transport. The matching issuer advertises DCR, authorization code, refresh, S256 PKCE, and public clients without a client secret, and serves the JSON as application/octet-stream. Semrush asks other AI agents to contact Support for review. Client registration, OAuth header transport, actual consent and eligible tools remain unverified. An eligible subscription and API unit allocation are required for metered reports, and one prompt may trigger multiple paid requests.";
        }, {
            readonly surface: "events";
            readonly needs: "events.semrush_native_callback";
            readonly detail: "Semrush documents Position Tracking and Site Audit email notifications and separate Slack alerts for Competitor Monitoring. A native signed HTTP callback, a vendor delivery fixture, and a Semrush webhook registration lifecycle remain unverified.";
        }];
    };
};
export default _default;
