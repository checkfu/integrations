declare const _default: {
    readonly format: 1;
    readonly id: "autotask";
    readonly name: "Autotask";
    readonly reference: {
        readonly domain: "autotask.net";
        readonly categories: readonly ["customer-support"];
        readonly settings: readonly [{
            readonly id: "zone_host";
            readonly label: "Autotask REST zone host";
            readonly placeholder: "webservices3.autotask.net";
            readonly pattern: "^webservices[1-9][0-9]?\\.autotask\\.net$";
            readonly host: {
                readonly suffixes: readonly ["autotask.net"];
            };
            readonly help: "Copy the numbered webservices host for your account from Autotask's zone table. Enter only the host.";
        }];
        readonly credentials: {
            readonly api_user: {
                readonly type: "secret";
                readonly label: "Autotask API user credentials";
                readonly permissions: "Create a dedicated API-only user with a custom security level limited to the necessary module and read access. The default API User (system) level has broad administrator access through the API. The check reads currency entity capabilities and the API user's access levels without listing currency records.";
                readonly fields: readonly [{
                    readonly id: "username";
                    readonly label: "API username";
                    readonly secret: true;
                }, {
                    readonly id: "secret";
                    readonly label: "API secret";
                    readonly secret: true;
                }, {
                    readonly id: "integration_code";
                    readonly label: "API integration code";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://www.autotask.net/help/Developerhelp/Content/APIs/REST/API_Calls/REST_EntityInformationCall.htm";
                readonly base_url: "https://{zone_host}/ATServicesRest/V1.0";
                readonly accepts: readonly [{
                    readonly credential: "api_user";
                    readonly send: {
                        readonly header: "UserName";
                        readonly value: "{username}";
                        readonly headers: {
                            readonly Secret: "{secret}";
                            readonly ApiIntegrationCode: "{integration_code}";
                        };
                    };
                }];
                readonly check: {
                    readonly request: "GET /Currencies/entityInformation";
                    readonly response_fields: readonly ["info.name", "info.canQuery", "info.userAccessForQuery"];
                };
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.autotask.net/help/DeveloperHelp/Content/APIs/REST/General_Topics/REST_Security_Auth.htm", "https://www.autotask.net/help/DeveloperHelp/Content/APIs/REST/General_Topics/REST_BestPractices.htm"];
                readonly quote: "the user name, password, and integration key combination";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.autotask.net/help/Developerhelp/Content/APIs/REST/API_Calls/REST_EntityInformationCall.htm", "https://webservices.autotask.net/help/developerhelp/Content/APIs/REST/API_Calls/REST_ZoneInformation.htm", "https://ww14.autotask.net/help/developerhelp/content/apis/REST/Entities/CurrenciesEntity.htm", "https://webservices3.autotask.net/ATServicesRest/swagger/docs/v1"];
                readonly quote: "/V1.0/Currencies/entityInformation";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.autotask.net/help/developerhelp/content/apis/Webhooks/SecretKeyPayloadVerification.htm", "https://www.autotask.net/help/Developerhelp/Content/APIs/Webhooks/REST_WebhooksEntity.htm", "https://autotask.net/help/Developerhelp/Content/APIs/Webhooks/WEBHOOKS.htm"];
                readonly quote: "X-Hook-Signature: sha1=";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://www.kaseya.com/platform/innovations/autotask-mcp-server-and-skills/", "https://github.com/kaseya/mcp-servers", "https://raw.githubusercontent.com/kaseya/mcp-servers/main/GENERATING-API-KEYS.md"];
                readonly quote: "https://mcpX.autotask.net/mcp";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.autotask_zone_owner_receipt";
            readonly detail: "The live regional Swagger uses Currencies. The older entity-information example uses Currency, which returned 404. Currencies returned 401 without credentials on three documented numbered zones. The receiver expects a currency-entity capability document and returns no account identity. The request planner supports the three headers, while guided API setup requires a single secret. An owner receipt, non-numbered zones and broader Swagger import remain unqualified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.autotask_signed_delivery_and_owner_lifecycle";
            readonly detail: "Autotask documents a Base64 HMAC-SHA1 over the request body with a pre-shared per-webhook key and the sha1= prefix in X-Hook-Signature. The published signature lacks the key and exact body needed for a reproducible fixture. Entity webhooks are managed through REST by an API-only user with the explicit permission enabled. An authenticated registration, signed receipt and removal remain unqualified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.autotask_zone_api_user_and_tool_access";
            readonly detail: "The early-access MCP server takes zone-specific API user credentials and the Autotask - MCP tracking identifier. Kaseya officially supports Claude Desktop and Claude Code. The US and UK examples returned 401 anonymously. Supported operations can expose customer data and change or delete selected records. Host credential setup and owner-authorized tool access remain unverified.";
        }];
    };
};
export default _default;
