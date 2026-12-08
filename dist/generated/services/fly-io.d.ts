declare const _default: {
    readonly format: 1;
    readonly id: "fly-io";
    readonly name: "Fly.io";
    readonly reference: {
        readonly domain: "fly.io";
        readonly categories: readonly ["hosting"];
        readonly settings: readonly [{
            readonly id: "organization";
            readonly label: "Fly organization slug";
            readonly placeholder: "personal";
            readonly pattern: "^[a-z0-9][a-z0-9-]{0,62}$";
            readonly help: "Use the slug shown for the Fly.io organization whose Apps this token can read.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Machines API token";
                readonly permissions: "Use a Fly access token with permission to list apps in the configured organization.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Use a Fly access token that can read the selected organization's Apps.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.fly.io/machines/api/apps-resource/";
                readonly base_url: "https://api.machines.dev/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /apps?org_slug={organization}";
                    readonly response_fields: readonly ["apps", "total_apps"];
                };
                readonly actions: readonly [{
                    readonly name: "get_app";
                    readonly request: "GET /apps/{app_name}";
                    readonly summary: "Read the status and organization of a Fly App.";
                    readonly input: {
                        readonly app_name: {
                            readonly type: "string";
                            readonly description: "The name of the Fly App.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.fly.io/machines/api/", "https://docs.fly.io/machines/api/apps-resource/"];
                readonly quote: "Authorization: Bearer";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.fly.io/machines/api/apps-resource/"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.fly_io_owner_read_receipt";
            readonly detail: "An owner-issued credential and a positive live read receipt remain pending.";
        }];
    };
};
export default _default;
