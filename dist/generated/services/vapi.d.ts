declare const _default: {
    readonly format: 1;
    readonly id: "vapi";
    readonly name: "Vapi";
    readonly reference: {
        readonly domain: "vapi.ai";
        readonly categories: readonly ["communications"];
        readonly settings: readonly [{
            readonly id: "assistant_id";
            readonly label: "Vapi assistant ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly help: "Copy the assistant ID from the Vapi Dashboard.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Vapi private API key";
                readonly permissions: "Use a server-side key for the selected assistant's organization. The action reads that assistant's configuration.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Private API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.vapi.ai/api-reference/assistants/get";
                readonly base_url: "https://api.vapi.ai";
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
                            readonly assistant_id: "00000000-0000-4000-8000-000000000000";
                        };
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.vapi.ai/assistant/00000000-0000-4000-8000-000000000000";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: "00000000-0000-4000-8000-000000000000";
                                readonly orgId: "fixture-organization";
                            };
                            readonly account: "fixture-organization";
                        };
                        readonly action: "get_assistant";
                    }];
                    readonly request: "GET /assistant/{assistant_id}";
                    readonly response_fields: readonly ["id"];
                    readonly account: "{orgId}";
                };
                readonly actions: readonly [{
                    readonly name: "get_assistant";
                    readonly request: "GET /assistant/{assistant_id}";
                    readonly response_media_type: "application/json";
                    readonly summary: "Read the configuration of the selected assistant.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.vapi.ai/api-reference/assistants/get"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.vapi_owner_assistant_receipt";
            readonly detail: "Verify the assistant and organization IDs with a private API key for the authorized organization.";
        }];
    };
};
export default _default;
