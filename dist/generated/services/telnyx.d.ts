declare const _default: {
    readonly format: 1;
    readonly id: "telnyx";
    readonly name: "Telnyx";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "telnyx.com";
        readonly categories: readonly ["communications", "messaging"];
        readonly settings: readonly [{
            readonly id: "profile_id";
            readonly label: "Messaging profile ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Enter the ID of the messaging profile you manage.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Telnyx API v2 key";
                readonly permissions: "Access depends on the key's organization and grants. The check reads one messaging profile. MCP tools can perform writes within the key's permissions.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Use a Telnyx API v2 key issued for the intended organization.";
                }];
            };
            readonly public_key: {
                readonly type: "secret";
                readonly label: "Telnyx webhook public key";
                readonly permissions: "Verifies signed Telnyx deliveries and grants no API access.";
                readonly fields: readonly [{
                    readonly id: "public_key";
                    readonly label: "Base64 public key";
                    readonly secret: true;
                    readonly help: "Copy the webhook public key from Telnyx Mission Control.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.telnyx.com/v2";
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "api_key";
                        readonly settings: {
                            readonly profile_id: "00000000-0000-4000-8000-000000000000";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.telnyx.com/v2/messaging_profiles/00000000-0000-4000-8000-000000000000";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly data: {
                                    readonly id: "00000000-0000-4000-8000-000000000000";
                                };
                            };
                            readonly account: "00000000-0000-4000-8000-000000000000";
                        };
                    }];
                    readonly request: "GET /messaging_profiles/{profile_id}";
                    readonly account: "{data.id}";
                };
            };
            readonly mcp: {
                readonly url: "https://api.telnyx.com/v2/mcp";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "public_key";
                }];
                readonly by_hand: true;
                readonly requires: "Access to configure the webhook URL on the selected messaging profile and copy its organization's public key.";
                readonly setup: readonly ["Paste this delivery URL into the messaging profile's webhook settings: {events_url}", "Copy the Base64 webhook public key from Mission Control and bind the receiver to the intended messaging profile ID."];
                readonly verify: {
                    readonly type: "ed25519";
                    readonly encoding: "base64";
                    readonly header: "Telnyx-Signature-Ed25519";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{header.Telnyx-Timestamp}|{body}";
                    readonly secret: {
                        readonly decode: "base64";
                    };
                    readonly timestamp: {
                        readonly value: "{header.Telnyx-Timestamp}";
                        readonly unit: "s";
                        readonly tolerance_seconds: 300;
                    };
                };
                readonly event_type: "{body.data.event_type}";
                readonly event_id: "{body.data.id}";
                readonly event_account: "{body.data.payload.messaging_profile_id}";
                readonly field_formats: {
                    readonly id: "uuid";
                    readonly account: "uuid";
                };
                readonly examples: readonly [{
                    readonly name: "Ed25519 message accepted by the vendor SDK";
                    readonly source: "https://github.com/team-telnyx/telnyx-node/blob/0edade9af4ea66603a88b4a54ed315a11f58ee85/tests/webhooks.test.ts";
                    readonly at: "2026-12-09T02:37:34.000Z";
                    readonly secret: "qQ7ekI7QWWbU17z4Ym5qu7cSFFU2StsKalAnPCJGzJc=";
                    readonly headers: {
                        readonly "telnyx-timestamp": "1796783854";
                        readonly "telnyx-signature-ed25519": "x23t1SPEm9KIAjF9mWy+sUECDBUhOsDYnePW/RO4W1J4f+pe3dgkFfNSjT359YbdQ5N8DchycFpXY34uo715DA==";
                    };
                    readonly body: "{\"data\":{\"id\":\"00000000-0000-4000-8000-000000000001\",\"event_type\":\"message.received\",\"payload\":{\"messaging_profile_id\":\"00000000-0000-4000-8000-000000000002\",\"text\":\"café\"}}}\n";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "message.received";
                        readonly id: "00000000-0000-4000-8000-000000000001";
                        readonly account: "00000000-0000-4000-8000-000000000002";
                    };
                }];
                readonly types: readonly [{
                    readonly type: "message.received";
                    readonly summary: "A message arrives on the selected Telnyx messaging profile.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://github.com/team-telnyx/telnyx-node/blob/0edade9af4ea66603a88b4a54ed315a11f58ee85/src/resources/messaging-profiles/messaging-profiles.ts"];
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.telnyx.com/docs/development/mcp/remote-mcp"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://github.com/team-telnyx/telnyx-node/blob/0edade9af4ea66603a88b4a54ed315a11f58ee85/src/lib/webhooks.ts", "https://github.com/team-telnyx/telnyx-node/blob/0edade9af4ea66603a88b4a54ed315a11f58ee85/tests/webhooks.test.ts", "https://github.com/team-telnyx/telnyx-node/blob/0edade9af4ea66603a88b4a54ed315a11f58ee85/src/resources/webhooks.ts", "https://github.com/team-telnyx/telnyx-node/blob/0edade9af4ea66603a88b4a54ed315a11f58ee85/src/resources/messages/messages.ts"];
                readonly quote: "Create the exact signed payload: timestamp|unmodified payload";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.telnyx_owner_profile_receipt";
            readonly detail: "Verify the selected profile using an owner-authorized token.";
        }, {
            readonly surface: "events";
            readonly needs: "events.telnyx_owner_delivery";
            readonly detail: "Verify a real inbound message, replay and removal for an owner-controlled messaging profile.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.telnyx_owner_tool_discovery";
            readonly detail: "Verify the documented Bearer setup and scoped tool discovery with an authorized key. OAuth requires separate consent evidence.";
        }];
    };
};
export default _default;
