declare const _default: {
    readonly format: 1;
    readonly id: "action-network";
    readonly name: "Action Network";
    readonly reference: {
        readonly domain: "actionnetwork.org";
        readonly categories: readonly ["crm", "email"];
        readonly credentials: {
            readonly group_api_key: {
                readonly type: "secret";
                readonly label: "Action Network group API key";
                readonly permissions: "Use the intended group's key from a paid Action Network partnership. The API & Sync administrator permission is required to manage keys. A group key can access the group's supporter data and can write to the group through other endpoints. The catalog read requests only the metadata resource and its links.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Group API key";
                    readonly secret: true;
                    readonly help: "Open Start Organizing, then API & Sync. Select the intended group and generate or copy its API key.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://actionnetwork.org";
                readonly url: "https://actionnetwork.org/docs/v2/metadata";
                readonly headers: {
                    readonly Accept: "application/hal+json";
                };
                readonly accepts: readonly [{
                    readonly credential: "group_api_key";
                    readonly send: {
                        readonly header: "OSDI-API-Token";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v2/metadata/";
                    readonly expect: {
                        readonly name: "Action Network";
                    };
                    readonly response_fields: readonly ["_links.self.href"];
                };
                readonly actions: readonly [{
                    readonly name: "get_group_metadata_links";
                    readonly request: "GET /api/v2/metadata/";
                    readonly summary: "Read the metadata resource for this group key, including the service name, documentation links, and the link to the group's custom-field definitions.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://actionnetwork.org/docs/v2/", "https://help.actionnetwork.org/api/v2/help_center/en-us/articles/203853205.json"];
                readonly quote: "OSDI-API-Token: your_api_key_here";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://actionnetwork.org/docs/v2/metadata", "https://actionnetwork.org/docs/v2/aep", "https://actionnetwork.org/docs", "https://actionnetwork.org/developers"];
                readonly quote: "Calling the metadata endpoint will reveal the endpoint where custom fields are available.";
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://actionnetwork.org/docs/webhooks", "https://help.actionnetwork.org/api/v2/help_center/en-us/articles/360020032791.json"];
                readonly quote: "Webhook payloads also include an `idempotency_key`";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.action_network_owner_group_metadata_receipt";
            readonly detail: "The production metadata route returned 404 anonymously with an error requiring a group API key. The separately documented API entry point returned 200 anonymously. The metadata check uses the service name and self link from the documented HAL response. The service name supplies no group identity. A group-issued key and a successful receipt remain unverified.";
        }, {
            readonly surface: "api";
            readonly needs: "api.action_network_bounded_hal_projection";
            readonly detail: "The fixed read uses HAL+JSON and does not follow the response links. The vendor API also exposes supporter records, action data, and write operations. A bounded OpenAPI import remains unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.action_network_authenticated_delivery";
            readonly detail: "Partners can configure group HTTPS webhooks in API & Sync. Deliveries can contain batches and supporter data. The payload's idempotency_key identifies a message for deduplication. A vendor signature or other authenticated delivery contract, a signed fixture, and API-based registration remain unverified.";
        }];
    };
};
export default _default;
