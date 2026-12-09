declare const _default: {
    readonly format: 1;
    readonly id: "heap";
    readonly name: "Heap";
    readonly reference: {
        readonly domain: "heap.io";
        readonly categories: readonly ["analytics"];
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Heap MCP";
                readonly discover: "https://mcp.heapanalytics.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Heap MCP is in Early Access. A Heap Admin must sign its Beta Agreement, and the user needs MCP Read Access and access to the chosen project. The connection can search event, property, and segment definitions and run analyses within the user's existing Heap permissions.";
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly url: "https://developers.heap.io/reference/server-side-apis-overview";
            };
            readonly mcp: {
                readonly url: "https://mcp.heapanalytics.com/mcp";
                readonly registration: "dynamic";
                readonly accepts: readonly [{
                    readonly credential: "mcp_login";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.heap.io/reference/server-side-apis-overview", "https://developers.heap.io/reference/track-1", "https://developers.heap.io/docs/web", "https://help.heap.io/hc/en-us/articles/37272000762897-What-s-the-difference-between-the-app-ID-and-env-ID-in-Heap", "https://help.heap.io/hc/en-us/articles/37271926900241-Heap-Connect-Overview-Setup"];
                readonly quote: "https://c.eu.heap-api.com/api/track";
            };
            readonly deletion_api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.heap.io/reference/user-deletion"];
                readonly quote: "https://heapanalytics.com/api/public/v0/auth_token";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://help.heap.io/hc/en-us/articles/50560292050321-Heap-MCP-overview", "https://www.heap.io/blog/introducing-heap-mcp", "https://mcp.heapanalytics.com/.well-known/oauth-protected-resource/mcp", "https://mcp.heapanalytics.com/.well-known/oauth-authorization-server"];
                readonly quote: "\"resource\":\"https://mcp.heapanalytics.com/mcp\"";
            };
            readonly mcp_issuer: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://mcp.heapanalytics.com/.well-known/oauth-authorization-server"];
                readonly quote: "\"token_endpoint\":\"https://mcp.heapanalytics.com/auth/token\"";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://help.heap.io/hc/en-us/articles/37271953461393-Event-Webhooks-Integration-beta", "https://help.heap.io/hc/en-us/articles/37271713373713-Set-up-usage-alerting"];
                readonly quote: "Webhooks only support basic header authentication methods.";
            };
            readonly partner_events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.heap.io/docs/creating-a-new-heap-integration-partners", "https://raw.githubusercontent.com/heap/heap-api-reference/main/webhook_spec.yaml", "https://raw.githubusercontent.com/heap/heap-api-reference/main/middleware/validateHeapHeader.ts"];
                readonly quote: "${heapMap.get('ts')}${JSON.stringify(ctx.request.body)}";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.heap_protected_metadata_read";
            readonly detail: "Heap exposes the environment's app ID in the browser snippet. Track writes using this identifier at heapanalytics.com in the US or c.eu.heap-api.com in the EU. The admin User Deletion API uses Basic authentication with the Main Production app ID and API key to issue a temporary deletion token. Its protected status GET requires an existing deletion request ID and returns that request ID and status. An anonymous GET with an all-zero UUID returned 401 on the documented heapanalytics.com host. The deletion guide covers both regions and shows one host. The generic EU guidance points to c.eu.heap-api.com, where the same status path returned 502. Neither a minimal read for a scoped REST credential nor an importable public Heap REST description was established. Heap Connect queries run against the exported warehouse data.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.heap_early_access_registration_and_consent";
            readonly detail: "The anonymous MCP request returned 401, advertised heap.mcp, and identified a resource document matching the /mcp URL exactly. That document points to the same origin's OAuth issuer, which advertises dynamic registration, public clients, and S256. Heap documents EU processing and gives client setup instructions inside the account. Registration, client callback or approved-domain constraints, consent, and an authenticated tools receipt remain pending. A distinct EU client URL was not established.";
        }, {
            readonly surface: "events";
            readonly needs: "events.heap_beta_shared_header_delivery";
            readonly detail: "Heap's account-enabled Event Webhooks beta lets customers manually configure an outbound JSON POST with custom headers and fields and select the Heap events that trigger it. The docs describe header authentication and publish no signed delivery, canonical event identity, or replay contract for this product. A shared-header delivery and removal remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.heap_partner_segment_signature_bytes";
            readonly detail: "Segments Sync is a separate partner-only integration. Its Heap-Hash header uses Base64 HMAC-SHA256 over a timestamp and body. The OpenAPI says to concatenate the timestamp with the request body, and the reference receiver reserializes parsed JSON. A vendor-signed delivery with exact wire bytes and a partner registration receipt are needed before configuring this verifier.";
        }];
    };
};
export default _default;
