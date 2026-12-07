declare const _default: {
    readonly format: 1;
    readonly id: "gotify";
    readonly name: "Gotify";
    readonly reference: {
        readonly domain: "gotify.net";
        readonly categories: readonly ["communications", "messaging"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Gotify hostname";
            readonly help: "Use the public HTTPS hostname of your Gotify instance on port 443.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentials: {
            readonly client: {
                readonly type: "secret";
                readonly label: "Gotify client token";
                readonly permissions: "A client token can receive and manage messages belonging to the same user. On Gotify 3 it can also send as that user’s application. Sensitive client or application changes require elevation. Use a dedicated non-admin account.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Client token";
                    readonly secret: true;
                    readonly help: "Sign in to your Gotify server and create a client. Use its token for reads.";
                }];
            };
            readonly application: {
                readonly type: "secret";
                readonly label: "Gotify application token";
                readonly permissions: "The MCP endpoint permits the application to send messages. It grants no read or management permissions.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Application token";
                    readonly secret: true;
                    readonly help: "Create an application in the target Gotify instance and save the token shown at creation.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://gotify.net/api-docs";
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "client";
                    readonly send: {
                        readonly header: "X-Gotify-Key";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /message?limit=1";
                    readonly response_fields: readonly ["messages", "paging"];
                };
                readonly actions: readonly [{
                    readonly name: "read_latest_message";
                    readonly request: "GET /message?limit=1";
                    readonly summary: "Read at most one recent message visible to the authenticated Gotify client.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://raw.githubusercontent.com/gotify/server/master/docs/spec.json", "https://gotify.net/docs/", "https://gotify.net/docs/migrate-to-3"];
                readonly quote: "The token can be transmitted in a header named `X-Gotify-Key`";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://gotify.net/api-docs", "https://raw.githubusercontent.com/gotify/server/master/docs/spec.json"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://gotify.net/docs/", "https://raw.githubusercontent.com/gotify/server/master/docs/spec.json"];
                readonly quote: "Websocket, return newly created messages.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://gotify.net/docs/mcp"];
                readonly quote: "The endpoint only accepts application tokens.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.swagger_import";
            readonly detail: "Gotify publishes Swagger 2.0. An OpenAPI 3 description remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.gotify_websocket";
            readonly detail: "Gotify delivers live messages to a client over GET /stream over a persistent socket. A documented signed inbound webhook remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.gotify_instance";
            readonly detail: "Gotify provides Streamable HTTP at the deployment-specific /mcp path. It offers a send_message action using a Gotify application token. A working owner deployment remains to be verified.";
        }];
    };
};
export default _default;
