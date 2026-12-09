declare const _default: {
    readonly format: 1;
    readonly id: "onesignal";
    readonly name: "OneSignal";
    readonly reference: {
        readonly domain: "onesignal.com";
        readonly categories: readonly ["messaging", "marketing"];
        readonly settings: readonly [{
            readonly id: "app_id";
            readonly label: "OneSignal App ID";
            readonly help: "Copy the App ID from Settings, then Keys & IDs in the same app as the key.";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-4[A-Fa-f0-9]{3}-[89AaBb][A-Fa-f0-9]{3}-[A-Fa-f0-9]{12}$";
        }];
        readonly credentials: {
            readonly app_key: {
                readonly type: "secret";
                readonly label: "OneSignal App API key";
                readonly permissions: "Use the App API key for the selected app.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "App API key";
                    readonly secret: true;
                    readonly help: "Create the app API key in Settings, then Keys & IDs, and copy the value when OneSignal displays it.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://documentation.onesignal.com/reference/view-templates";
                readonly base_url: "https://api.onesignal.com";
                readonly headers: {
                    readonly "Content-Type": "application/json; charset=utf-8";
                };
                readonly accepts: readonly [{
                    readonly credential: "app_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Key {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /templates?app_id={app_id}&limit=1";
                    readonly response_fields: readonly ["templates", "limit", "offset", "total_count"];
                    readonly examples: readonly [{
                        readonly credential: "app_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.onesignal.com/templates?app_id=00000000-0000-4000-8000-000000000000&limit=1";
                            readonly headers: {
                                readonly "content-type": "application/json; charset=utf-8";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Key fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly templates: readonly [];
                                readonly limit: 1;
                                readonly offset: 0;
                                readonly total_count: 0;
                            };
                            readonly account: null;
                        };
                        readonly settings: {
                            readonly app_id: "00000000-0000-4000-8000-000000000000";
                        };
                        readonly action: "list_first_template";
                        readonly rejected_settings: readonly [{
                            readonly setting: "app_id";
                            readonly value: "00000000-0000-4000-8000-000000000000&limit=100";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_template";
                    readonly request: "GET /templates?app_id={app_id}&limit=1";
                    readonly summary: "Read the first template's ID, name and timestamps for the selected app.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://documentation.onesignal.com/reference/view-templates", "https://documentation.onesignal.com/reference/view-templates.md"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://documentation.onesignal.com/reference/view-templates.md", "https://documentation.onesignal.com/docs/en/keys-and-ids"];
                readonly quote: "Key YOUR_APP_API_KEY";
            };
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://documentation.onesignal.com/docs/en/model-context-protocol", "https://api.onesignal.com/.well-known/oauth-protected-resource/mcp/oauth"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://documentation.onesignal.com/docs/en/event-streams"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "mcp";
            readonly needs: "mcp.onesignal_exact_resource_discovery";
            readonly detail: "Anonymous initialization at the documented OAuth endpoint returned an API key error without a bearer challenge. The independently discovered metadata names the API origin as the protected resource. Secure discovery for the exact MCP endpoint, workspace consent and a scoped tool call remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.onesignal_owner_event_stream";
            readonly detail: "Verify a configured Event Stream sender, payload template, event identity and delivery lifecycle with an app owner.";
        }, {
            readonly surface: "api";
            readonly needs: "api.onesignal_owner_template_page";
            readonly detail: "Verify the one-item metadata response with the owner's App API key. The template endpoint returns summaries. The app details endpoint can return push platform credentials and is outside this recipe.";
        }];
    };
};
export default _default;
