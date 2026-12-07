declare const _default: {
    readonly format: 1;
    readonly id: "better-stack";
    readonly name: "Better Stack";
    readonly reference: {
        readonly domain: "betterstack.com";
        readonly categories: readonly ["monitoring", "incident-management", "infrastructure"];
        readonly settings: readonly [{
            readonly id: "monitor_id";
            readonly label: "Better Stack monitor ID";
            readonly placeholder: "12345";
            readonly pattern: "^[0-9]+$";
            readonly help: "Use the numeric monitor ID from the selected Incidents team.";
        }];
        readonly credentials: {
            readonly incidents_team_key: {
                readonly type: "secret";
                readonly label: "Better Stack Incidents team API token";
                readonly permissions: "Use a team-scoped Incidents token, with read-only access where available. This request reads the selected monitor's availability; the token may authorize other resources in the same team.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Incidents team API token";
                    readonly secret: true;
                    readonly help: "Open API tokens, select Team-based tokens, choose the monitor's team, and create a dedicated Incidents token.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://betterstack.com/docs/uptime/api/get-a-monitors-availability-summary/";
                readonly base_url: "https://incidents.betterstack.com/api/v4";
                readonly accepts: readonly [{
                    readonly credential: "incidents_team_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /monitors/{monitor_id}/sla?from=now-7d&to=now";
                    readonly expect: {
                        readonly "data.type": "monitor_sla";
                    };
                    readonly response_fields: readonly ["data.attributes.availability"];
                };
                readonly actions: readonly [{
                    readonly name: "get_monitor_availability";
                    readonly request: "GET /monitors/{monitor_id}/sla?from=now-7d&to=now";
                    readonly summary: "Read the selected monitor's availability, downtime, and incident-duration aggregates from the start of the UTC day seven days ago through the current UTC day.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://betterstack.com/docs/uptime/api/getting-started-with-uptime-api/", "https://betterstack.com/docs/uptime/api/team-maintenance/end/"];
                readonly quote: "An Incidents API token is a team-scoped token for managing your Incidents resources.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://betterstack.com/docs/uptime/api/get-a-monitors-availability-summary/"];
                readonly quote: "Get a monitor's availability and SLA summary for a date range.";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://betterstack.com/docs/getting-started/integrations/mcp/", "https://betterstack.com/docs/getting-started/integrations/mcp/tools/", "https://mcp.betterstack.com/.well-known/oauth-protected-resource"];
                readonly quote: "Get a collector's settings and the secret it authenticates with.";
            };
            readonly incident_events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://betterstack.com/docs/uptime/webhooks/", "https://betterstack.com/docs/uptime/api/create-outgoing-webhook-integration/", "https://betterstack.com/docs/uptime/status-pages/subscribing-to-status-updates/subscribing-with-webhooks/"];
                readonly quote: "Not require authentication headers. Use URL-based auth if needed";
            };
            readonly cloud_events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://betterstack.com/docs/cloud/integrations/webhooks/", "https://betterstack.com/docs/cloud/api/webhooks/create-webhook/"];
                readonly quote: "the HMAC-SHA256 of the raw request body";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.better_stack_owner_team_sla_receipt";
            readonly detail: "An anonymous V4 availability read for a synthetic monitor returned 401 with an invalid Team API token message. The credential check requires the documented monitor_sla receipt with availability data. The receipt ID does not identify the team or token owner. An owner-authorized team token and monitor receipt remain unverified. The named request relies on a selected monitor and a fixed date query, which the generated OpenAPI action cannot represent.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.better_stack_narrow_read_and_oauth_discovery";
            readonly detail: "The hosted read-only address https://mcp.betterstack.com/readonly returned 401 and advertised resource metadata for the base server rather than the /readonly address. The tool reference includes reads of collector secrets and source tokens. Better Stack documents that documentation and file-upload helpers remain available after tool selection. A narrower tool selection, matching OAuth resource, and owner-authorized tool access remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.better_stack_incidents_authenticated_delivery";
            readonly detail: "Incidents outgoing integration creation supports custom request templates and headers. The separate status page webhook documents event headers and URL-based authentication. A vendor signature fixture and receiver-owned registration lifecycle for those surfaces remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.better_stack_cloud_signed_fixture";
            readonly detail: "Better Stack Cloud documents X-Signature with a sha256= prefix over the exact request body and a dedicated signing secret. Cloud uses zone-specific hosts and separate registration. A complete signed vendor vector and owner-authorized lifecycle remain unverified.";
        }];
    };
};
export default _default;
