declare const _default: {
    readonly format: 1;
    readonly id: "quickbase";
    readonly name: "Quickbase";
    readonly reference: {
        readonly domain: "quickbase.com";
        readonly categories: readonly ["databases"];
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Quickbase hosting instance";
            readonly choices: readonly [{
                readonly value: "com";
                readonly label: "United States (.com)";
                readonly hosts: {
                    readonly api: "api.quickbase.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "European Union (.eu)";
                readonly hosts: {
                    readonly api: "api.quickbase.eu";
                };
                readonly surfaces: readonly ["api"];
            }];
        }, {
            readonly id: "realm";
            readonly label: "Quickbase realm name";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "For a realm such as example.quickbase.com, enter example and select the United States hosting instance.";
        }, {
            readonly id: "app_id";
            readonly label: "Quickbase app ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_]{0,127}$";
            readonly help: "Enter the app's DBID from the app URL.";
        }, {
            readonly id: "table_id";
            readonly label: "Quickbase table ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_]{0,127}$";
            readonly help: "Enter the table's DBID from the table URL.";
        }];
        readonly credentials: {
            readonly user_token: {
                readonly type: "secret";
                readonly label: "Quickbase user token";
                readonly permissions: "Assign the token to the selected app only. It acts with the issuing user's permissions, so use a user role limited to the intended read access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "User token";
                    readonly secret: true;
                    readonly help: "In My Preferences, go to Manage my user tokens for your realm, then choose New user token and assign it to the selected app. Ask a realm or account administrator for token creation access if that choice is unavailable.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{region.api}/v1";
                readonly headers: {
                    readonly "QB-Realm-Hostname": "{realm}.quickbase.{region}";
                };
                readonly accepts: readonly [{
                    readonly credential: "user_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "QB-USER-TOKEN {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /tables/{table_id}?appId={app_id}";
                    readonly response_fields: readonly ["id", "name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_table_metadata";
                    readonly request: "GET /tables/{table_id}?appId={app_id}";
                    readonly summary: "Read metadata for the configured table in the configured app.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.quickbase.com/auth/operation/exchangeSsoToken", "https://help.quickbase.com/quickbase-extensions/docs/en/image-resizer-rotator-api-and-pipelines"];
                readonly quote: "Authorization: QB-USER-TOKEN <your user token>";
            };
            readonly credential_scope: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.quickbase.com/docs/create-and-use-user-tokens", "https://help.quickbase.com/docs/managing-who-can-create-user-tokens", "https://help.quickbase.com/docs/understand-integrations"];
                readonly quote: "The scope of action is limited to just the apps you've assigned the user token to.";
            };
            readonly realm_header: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.quickbase.com/docs/json-handler-details"];
                readonly quote: "you need to specify this header QB-Realm-Hostname and set your realm hostname.";
            };
            readonly hosting: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.quickbase.com/docs/hosting-instances", "https://developer.quickbase.eu/operation/getTable"];
                readonly quote: "Quickbase EU is completely independent of Quickbase US.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.quickbase.com/operation/getTable", "https://help.quickbase.com/quickbase-extensions/docs/en/find-client-id-table-ids-field-ids", "https://developer.quickbase.com/", "https://ui-features.quickbase.com/api-docs/0.1.722/main.51a5a26eae984afda15e.js"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.quickbase.com/llms.txt", "https://help.quickbase.com/docs/understand-integrations"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://help.quickbase.com/docs/create-and-manage-webhooks", "https://help.quickbase.com/docs/configure-a-webhook", "https://help.quickbase.com/docs/api-webhooks-create", "https://help.quickbase.com/docs/api-webhooks-edit", "https://help.quickbase.com/docs/api-webhooks-activate", "https://help.quickbase.com/docs/api-webhooks-deactivate"];
                readonly quote: "Enter a list of up to 10 name/value pairs";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.quickbase_realm_bound_import";
            readonly detail: "The vendor portal bundles an OpenAPI export with writes. The raw getTable import takes the realm header and table and app identifiers as tool inputs. The named action instead takes those values from connector setup and uses the selected instance's API host.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.quickbase_first_party_endpoint";
            readonly detail: "The vendor integration guide and support documentation index give no first-party Quickbase MCP endpoint or authentication contract.";
        }, {
            readonly surface: "events";
            readonly needs: "events.quickbase_shared_header_delivery";
            readonly detail: "App admins can configure table webhooks with custom HTTP headers and JSON bodies. A configured shared secret header can authenticate the sender but cannot sign event payload bytes. The vendor documentation gives no delivery signature or callback fixture for that setup.";
        }, {
            readonly surface: "events";
            readonly needs: "events.quickbase_legacy_xml_lifecycle";
            readonly detail: "Quickbase documents API_Webhooks_Create, API_Webhooks_Edit, API_Webhooks_Activate, and API_Webhooks_Deactivate on the realm's legacy table XML API. The incoming webhook registration host needs that XML lifecycle before it can offer setup. The table settings UI also supports deletion.";
        }];
    };
};
export default _default;
