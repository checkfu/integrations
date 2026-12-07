declare const _default: {
    readonly format: 1;
    readonly id: "logrocket";
    readonly name: "LogRocket";
    readonly reference: {
        readonly domain: "logrocket.com";
        readonly categories: readonly ["analytics", "monitoring"];
        readonly settings: readonly [{
            readonly id: "organization_id";
            readonly label: "LogRocket organization ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$";
            readonly help: "Use the first segment of the App ID in Settings, then Project Settings.";
        }, {
            readonly id: "project_id";
            readonly label: "LogRocket project ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$";
            readonly help: "Use the second segment of the App ID in Settings, then Project Settings.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "LogRocket project API key";
                readonly permissions: "Use a key for the intended project with audit logging enabled. LogRocket documents Audit Log on the Professional plan and limits dashboard audit-log access and settings to admins. The named read can return an audit actor's email or system ID and a session ID.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Select the intended project in LogRocket and create a key under Settings, then API Keys.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.logrocket.com/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "token {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /orgs/{organization_id}/apps/{project_id}/audit/logs/?limit=10&cursor=1530651654308";
                    readonly expect: {
                        readonly has_next: readonly [true, false];
                    };
                    readonly response_fields: readonly ["logs.0.action", "logs.0.created_date"];
                };
                readonly actions: readonly [{
                    readonly name: "read_audit_log_page";
                    readonly request: "GET /orgs/{organization_id}/apps/{project_id}/audit/logs/?limit=10&cursor=1530651654308";
                    readonly summary: "Read the first audit page using the documented limit of ten and initial cursor for the selected app route. Audit entries can include organization events and return actor information, descriptions, timestamps, and session IDs.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.logrocket.com/docs/audit-log-api.md", "https://docs.logrocket.com/docs/security.md"];
                readonly quote: "Authorization: token";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.logrocket.com/docs/audit-logging.md", "https://docs.logrocket.com/docs/audit-log-api.md", "https://docs.logrocket.com/docs/data-export.md", "https://docs.logrocket.com/docs/streaming-data-export.md"];
                readonly quote: "Only admins can view it or turn it on or off.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.logrocket.com/docs/mcp.md", "https://mcp.logrocket.com/.well-known/oauth-protected-resource/mcp", "https://mcp.logrocket.com/.well-known/oauth-authorization-server"];
                readonly quote: "API keys are project-scoped";
            };
            readonly mcp_token: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://mcp.logrocket.com/.well-known/oauth-authorization-server"];
                readonly quote: "https://mcp.logrocket.com/oauth/token";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.logrocket.com/docs/metrics-alerting.md", "https://docs.logrocket.com/docs/issues-alerts-2026.md", "https://docs.logrocket.com/docs/issues-digests.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.logrocket_owner_audit_receipt";
            readonly detail: "The SaaS audit route rejects an anonymous request with HTTP 403 and Missing request authorization. The response must include the documented pagination flag. The check reports details from the first audit record when present and has no credential owner identity. Owner-issued project key access, enabled audit logging, and other deployment types remain unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.logrocket_document_projection";
            readonly detail: "The vendor documents audit pagination and separate data-export endpoints. The named read requests only the first documented page and never retrieves session replays or exported files. The organization audit feed may contain entries with no project. The live page size and visibility rules are unverified. A first-party OpenAPI document for the audit route and a distinct metadata-only API key remain unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.logrocket_owner_project_tool_scope";
            readonly detail: "Anonymous initialization at https://mcp.logrocket.com/mcp returned 401 with matching protected-resource metadata. The issuer advertises S256, dynamic registration, and client ID metadata documents. The vendor also supports project keys as Authorization Bearer and URL scoping by project and toolsets. Unrestricted tools can return session recordings and HAR data, and the metrics toolset can return example sessions. A metadata-only owner authorization and tool result remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.logrocket_verified_alert_delivery";
            readonly detail: "The dashboard supports Timeseries alert, Issues Alert, and Issues Digest webhook destinations with example payloads. Issues Alerts and Digests require Pro or Enterprise. A published delivery signature, shared credential configuration, and registration API remain unverified.";
        }];
    };
};
export default _default;
