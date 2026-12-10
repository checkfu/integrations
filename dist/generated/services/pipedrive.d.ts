declare const _default: {
    readonly format: 1;
    readonly id: "pipedrive";
    readonly name: "Pipedrive";
    readonly reference: {
        readonly domain: "pipedrive.com";
        readonly categories: readonly ["crm"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.pipedrive.ai/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://developers.pipedrive.com/docs/api/v1/openapi.yaml";
                readonly document_base_url: "https://{company}.pipedrive.com/api/v1";
                readonly document_operations: readonly ["getCurrentUser"];
                readonly base_url: "https://{company}.pipedrive.com";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "x-api-token";
                        readonly value: "{token}";
                    };
                }, {
                    readonly credential: "app";
                }];
                readonly check: {
                    readonly request: "GET /api/v1/users/me";
                };
            };
            readonly poll: readonly [{
                readonly id: "updated_deals";
                readonly summary: "Read changed, non-deleted deals visible to the Pipedrive token. Deal records can contain customer and custom field data.";
                readonly credential: "api_token";
                readonly request: "GET /api/v2/deals";
                readonly query: {
                    readonly sort_by: "update_time";
                    readonly sort_direction: "asc";
                    readonly limit: 10;
                };
                readonly page_size_parameter: "limit";
                readonly items: "data";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "update_time";
                };
                readonly cursor: {
                    readonly kind: "watermark";
                    readonly parameter: "updated_since";
                    readonly page_parameter: "cursor";
                    readonly precision_ms: 1;
                    readonly next: {
                        readonly token_field: "additional_data.next_cursor";
                    };
                };
                readonly examples: readonly [{
                    readonly source: "https://developers.pipedrive.com/docs/api/v1/openapi-v2.yaml";
                    readonly inputs: {};
                    readonly settings: {
                        readonly company: "mycompany";
                    };
                    readonly host: "mycompany.pipedrive.com";
                    readonly request: {
                        readonly url: "https://mycompany.pipedrive.com/api/v2/deals?sort_by=update_time&sort_direction=asc&limit=10&updated_since=2021-01-01T00%3A00%3A00.999Z";
                    };
                    readonly start: "2021-01-01T00:00:01Z";
                    readonly body: {
                        readonly success: true;
                        readonly data: readonly [{
                            readonly id: 1;
                            readonly title: "Deal Title";
                            readonly update_time: "2021-01-01T00:00:00Z";
                            readonly status: "open";
                        }];
                        readonly additional_data: {
                            readonly next_cursor: "eyJmaWVsZCI6ImlkIiwiZmllbGRWYWx1ZSI6Nywic29ydERpcmVjdGlvbiI6ImFzYyIsImlkIjo3fQ";
                        };
                    };
                }];
            }];
        };
        readonly settings: readonly [{
            readonly id: "company";
            readonly label: "Pipedrive company domain";
            readonly placeholder: "mycompany";
            readonly help: "The first part of your Pipedrive address. If the address is https://mycompany.pipedrive.com, enter mycompany.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Pipedrive";
                readonly discover: "https://mcp.pipedrive.ai/mcp";
                readonly permissions: "Whatever the Pipedrive user who signs in is allowed to do: the support page says access follows the user's existing permissions in Pipedrive.";
            };
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Pipedrive API token";
                readonly permissions: "Full access to everything the Pipedrive user who owns the token can reach, in one company. The token belongs to one user, only one is active at a time, and changing it breaks every integration using the old one.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                }];
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Pipedrive app";
                readonly permissions: "The scopes listed, as the Pipedrive user who signs in; users accept or deny all of an app's scopes together. Access tokens last 60 minutes and are renewed for you; the renewal key expires if unused for 60 days, after which the user signs in again.";
                readonly authorization_url: "https://oauth.pipedrive.com/oauth/authorize";
                readonly token_url: "https://oauth.pipedrive.com/oauth/token";
                readonly client_auth: "client_secret_basic";
                readonly scopes: readonly ["base", "deals:full", "contacts:full", "activities:full", "leads:full", "products:full", "users:read", "search:read", "webhooks:full"];
                readonly client: {
                    readonly setup: readonly ["In Pipedrive, open Settings from your profile name, choose your company name and then Developer Hub, click Create an app, then Create public app. Enter an app name and, as the callback URL, {redirect_url}.", "On the OAuth & access scopes tab, select the scopes the app needs, then copy the client ID and client secret."];
                };
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.pipedrive.com/", "https://www.pipedrive.com/en/newsroom", "https://www.pipedrive.com/en/newsroom/press-kit", "https://www.pipedrive.com/en/pricing", "https://developers.pipedrive.com", "https://developers.pipedrive.com/docs/api/v1", "https://status.pipedrive.com/", "https://support.pipedrive.com/en"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://pipedrive.readme.io/docs/core-api-concepts-authentication", "https://pipedrive.readme.io/docs/marketplace-oauth-authorization", "https://pipedrive.readme.io/docs/marketplace-scopes-and-permissions-explanations", "https://pipedrive.readme.io/docs/marketplace-registering-the-app", "https://support.pipedrive.com/en/article/mcp-chatgpt"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://support.pipedrive.com/en/article/mcp-chatgpt", "https://www.pipedrive.com/en/features/mcp-server"];
            };
            readonly api: {
                readonly read: "2026-12-09";
                readonly from: readonly ["https://developers.pipedrive.com/docs/api/v1/openapi.yaml", "https://developers.pipedrive.com/docs/api/v1/Users", "https://pipedrive.readme.io/docs/core-api-concepts-authentication"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.pipedrive.com/docs/api/v1/Webhooks", "https://pipedrive.readme.io/docs/guide-for-webhooks-v2"];
            };
            readonly poll: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.pipedrive.com/docs/api/v1/Deals#getDeals", "https://developers.pipedrive.com/docs/api/v1/openapi-v2.yaml"];
                readonly quote: "The value of the `next_cursor` field will be `null` if you have reached the end of the dataset";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "poll";
            readonly needs: "poll.pipedrive_owner_deals_receipt";
            readonly detail: "The vendor's v2 OpenAPI deal and cursor example is covered. An authenticated account with a nonempty second page remains pending.";
        }];
    };
};
export default _default;
