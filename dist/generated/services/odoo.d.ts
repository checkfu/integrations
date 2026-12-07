declare const _default: {
    readonly format: 1;
    readonly id: "odoo";
    readonly name: "Odoo";
    readonly reference: {
        readonly domain: "odoo.com";
        readonly categories: readonly ["commerce", "crm"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Odoo deployment hostname";
            readonly placeholder: "company.odoo.com";
            readonly help: "Enter the hostname of your Odoo HTTPS deployment without the scheme, port, or path.";
            readonly host: {
                readonly owner_named: true;
            };
        }, {
            readonly id: "database";
            readonly label: "Odoo database name";
            readonly placeholder: "company-db";
            readonly help: "Enter the exact database name on the configured deployment. Requests use it for X-Odoo-Database routing.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Odoo External JSON-2 API key";
                readonly permissions: "The credential inherits the Odoo user's access rights, record rules, and field access in the selected database. JSON-2 uses the rpc scope for scoped keys. Use a dedicated bot user with only the permissions needed for the integration.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Odoo API key";
                    readonly secret: true;
                    readonly help: "In Odoo, open Preferences → Account Security → New API Key. Choose an expiration and save the key when it is first displayed. Use a database with External JSON-2 API access, available from Odoo 19 and on the Custom pricing plan for Odoo Online.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}";
                readonly headers: {
                    readonly "Content-Type": "application/json";
                    readonly "X-Odoo-Database": "{database}";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "POST /json/2/res.users/context_get";
                    readonly account: "{uid}";
                };
                readonly actions: readonly [{
                    readonly name: "find_one_contact_by_name";
                    readonly request: "POST /json/2/res.partner/name_search";
                    readonly summary: "Find up to one matching contact by display name and return its database-local ID and display name.";
                    readonly input: {
                        readonly name: {
                            readonly type: "string";
                            readonly in: "body";
                            readonly description: "Contact display name to search for.";
                            readonly required: true;
                        };
                        readonly limit: {
                            readonly type: "integer";
                            readonly in: "body";
                            readonly description: "Maximum number of contacts to return.";
                            readonly required: true;
                            readonly enum: readonly [1];
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.odoo.com/documentation/20.0/developer/reference/external_api.html", "https://raw.githubusercontent.com/odoo/odoo/20.0/addons/rpc/controllers/json2.py"];
                readonly quote: "An API key must be set in the Authorization request header, as a bearer token.";
            };
            readonly settings: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.odoo.com/documentation/19.0/developer/reference/external_api.html", "https://raw.githubusercontent.com/odoo/odoo/20.0/odoo/http/router.py"];
                readonly quote: "The X-Odoo-Database header is required when a single Odoo server hosts multiple databases and the dbfilter wasn’t configured to use the Host header.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.odoo.com/documentation/20.0/developer/reference/external_api.html", "https://www.odoo.com/documentation/20.0/developer/reference/external_rpc_api.html", "https://www.odoo.com/documentation/20.0/developer/reference/backend/orm.html", "https://raw.githubusercontent.com/odoo/odoo/19.0/odoo/http.py", "https://raw.githubusercontent.com/odoo/odoo/20.0/odoo/http/dispatcher.py", "https://raw.githubusercontent.com/odoo/odoo/20.0/odoo/addons/base/models/res_users.py", "https://raw.githubusercontent.com/odoo/odoo/20.0/addons/api_doc/controllers/api_doc.py"];
                readonly quote: "the current user is extracted from the API key";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.odoo.com/documentation/20.0/applications/productivity/ai/mcp_server.html"];
                readonly quote: "OAuth is only available to internal users. Portal users must authenticate using an API key.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.odoo.com/documentation/20.0/applications/studio/automated_actions.html", "https://raw.githubusercontent.com/odoo/odoo/20.0/odoo/addons/base/models/ir_actions.py"];
                readonly quote: "headers={'Content-Type': 'application/json'}";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.odoo_database_spec";
            readonly detail: "The authenticated /doc interface presents database-specific model and method metadata. The check identifies the key's user within the database supplied by the connection.";
        }, {
            readonly surface: "api";
            readonly needs: "api.odoo_legacy_rpc";
            readonly detail: "JSON-2 starts with Odoo 19. Legacy RPC uses a database, login and password or API key. Odoo 20 and Online 19.1 removed the database service. Odoo 22 and Online 21.1 are scheduled to remove the common and object services.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.odoo_database_endpoint";
            readonly detail: "Odoo 20 documents /mcp on each database's deployment. OAuth clients need owner approval through client metadata or an owner-enabled registration policy. API-key sign-in is also documented.";
        }, {
            readonly surface: "events";
            readonly needs: "events.odoo_unsigned_delivery";
            readonly detail: "An owner configures outbound Webhook Notification actions in Odoo Studio. The standard sender posts JSON with a Content-Type header. Vendor evidence does not establish a body signature or a signed delivery fixture.";
        }];
    };
};
export default _default;
