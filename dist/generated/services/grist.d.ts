declare const _default: {
    readonly format: 1;
    readonly id: "grist";
    readonly name: "Grist";
    readonly reference: {
        readonly domain: "getgrist.com";
        readonly categories: readonly ["databases", "productivity"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Hosted Grist site hostname";
            readonly default: "docs.getgrist.com";
            readonly help: "Use docs.getgrist.com for your personal site or the hosted hostname shown for your Grist team site.";
            readonly host: {
                readonly suffixes: readonly ["getgrist.com", "getgrist.eu"];
            };
        }, {
            readonly id: "document_id";
            readonly label: "Grist document ID";
            readonly help: "Enter the ID of the document on the configured site.";
        }, {
            readonly id: "table_id";
            readonly label: "Grist table ID";
            readonly help: "Enter the table ID shown in Raw Data.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Grist API key";
                readonly permissions: "The API key has the permissions of its owning Grist user, including write access where the user can edit. The listed requests only read the user's profile and one row from the selected table.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In your Grist Account settings, open Developer and create an API key.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}/api";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly refused: readonly [{
                    readonly status: 200;
                    readonly where: {
                        readonly anonymous: true;
                    };
                }];
                readonly check: {
                    readonly request: "GET /profile/user";
                    readonly account: "{id}";
                };
                readonly actions: readonly [{
                    readonly name: "read_one_record";
                    readonly request: "GET /docs/{document_id}/tables/{table_id}/records?limit=1";
                    readonly summary: "Read at most one accessible record from the configured table.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.getgrist.com/rest-api/"];
                readonly quote: "An API key is owned by a single user, and has the same permissions as that user.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.getgrist.com/api/", "https://docs.getgrist.com/api/profile/user", "https://support.getgrist.com/data-security/", "https://raw.githubusercontent.com/gristlabs/grist-help/master/api/grist.yml", "https://raw.githubusercontent.com/gristlabs/grist-core/main/app/server/lib/DocApiUtils.ts"];
                readonly quote: "The Grist API accepts two credential types in the Authorization: Bearer header";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.getgrist.com/mcp/", "https://support.getgrist.com/oauth-apps/", "https://docs.getgrist.com/.well-known/oauth-protected-resource", "https://login.getgrist.com/.well-known/oauth-authorization-server"];
                readonly quote: "The OAuth token is scoped to the permissions you granted upon connection.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.getgrist.com/webhooks/", "https://support.getgrist.com/api/", "https://raw.githubusercontent.com/gristlabs/grist-core/main/app/server/lib/DocApiTriggers.ts"];
                readonly quote: "Credentials to be supplied to the webhook endpoint in the Authorization HTTP header. Not all endpoints require credentials. This is a static string.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.grist_openapi_import";
            readonly detail: "Grist publishes OpenAPI as YAML with external schema references. The current importer requires JSON and refuses external references. The catalog uses explicit requests.";
        }, {
            readonly surface: "settings";
            readonly needs: "settings.grist_self_hosted";
            readonly detail: "This definition accepts Grist's hosted domains. Self-hosted instances use their own configured address.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.grist_resource_path";
            readonly detail: "The hosted endpoint at https://docs.getgrist.com/api/mcp answered a public initialize request with an OAuth challenge. The advertised resource is https://docs.getgrist.com, which differs from the exact endpoint required by catalog admission. MCP OAuth uses consented scopes including doc:read, doc:write, and user.profile:read.";
        }, {
            readonly surface: "events";
            readonly needs: "events.grist_static_authorization";
            readonly detail: "Document owners can create webhooks with POST /api/docs/{docId}/webhooks and remove them with DELETE /api/docs/{docId}/webhooks/{webhookId}. Deliveries batch added or updated rows as JSON and can send a static Authorization value. The published examples lack a body signature and signed delivery fixture.";
        }];
    };
};
export default _default;
