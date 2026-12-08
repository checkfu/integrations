declare const _default: {
    readonly format: 1;
    readonly id: "photon";
    readonly name: "Photon";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
            readonly secretPrefixes: readonly ["whsec_"];
        };
    };
    readonly reference: {
        readonly domain: "photon.codes";
        readonly categories: readonly ["messaging"];
        readonly credentials: {
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Photon App webhook signing secret";
                readonly permissions: "Verifies event deliveries from the registered Photon App without granting API access.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Copy the registered App's whsec_ signing secret from Photon.";
                }];
            };
        };
        readonly surfaces: {
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly by_hand: true;
                readonly requires: "A Photon Beta App installed in the target organization and approved for the event and project.";
                readonly setup: readonly ["Set the registered App's Event webhook URL to {events_url} and subscribe to incoming messages.", "Copy the App's signing secret including its whsec_ prefix.", "Bind the receiver to the approved installation ID and organization ID, joined with a colon."];
                readonly verify: {
                    readonly type: "standard_webhooks";
                    readonly tolerance_seconds: 300;
                };
                readonly require_equal: readonly [readonly ["{header.webhook-id}", "{body.id}"], readonly ["{body.data.projectId}", "{body.data.object.projectId}"]];
                readonly event_type: "{body.type}";
                readonly event_id: "{body.id}";
                readonly event_account: "{body.app_installation_id}:{body.data.organizationId}";
                readonly examples: readonly [{
                    readonly name: "App message envelope signed with Standard Webhooks";
                    readonly source: "https://photon.codes/docs/beta/apps/webhooks";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "whsec_CQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQk=";
                    readonly headers: {
                        readonly "webhook-id": "pho_evt_fixture";
                        readonly "webhook-timestamp": "1796601600";
                        readonly "webhook-signature": "v1,NqqLFyQnEUCNGgBwx3/3TgBjVhKVm8V82Lou5qJhabU=";
                    };
                    readonly body: "{\"id\":\"pho_evt_fixture\",\"type\":\"message.received\",\"app_installation_id\":\"pho_ain_fixture\",\"data\":{\"organizationId\":\"pho_org_fixture\",\"projectId\":\"pho_prj_fixture\",\"object\":{\"id\":\"pho_msg_fixture\",\"projectId\":\"pho_prj_fixture\"}}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "message.received";
                        readonly id: "pho_evt_fixture";
                        readonly account: "pho_ain_fixture:pho_org_fixture";
                    };
                }];
                readonly types: readonly [{
                    readonly type: "message.received";
                    readonly summary: "An approved installation's project received a message.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://photon.codes/docs/beta/apps/webhooks"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://photon.codes/docs/beta/apps/webhooks"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.live_delivery";
            readonly detail: "A live delivery requires an approved Photon Beta App installation with project permissions.";
        }, {
            readonly surface: "channel";
            readonly needs: "channel.replies";
            readonly detail: "The message mapping and reply depend on the project-scoped App credential.";
        }];
    };
};
export default _default;
