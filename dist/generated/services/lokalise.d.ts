declare const _default: {
    readonly format: 1;
    readonly id: "lokalise";
    readonly name: "Lokalise";
    readonly reference: {
        readonly domain: "lokalise.com";
        readonly categories: readonly ["productivity"];
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Lokalise project ID";
            readonly placeholder: "1234567890.12345678";
            readonly pattern: "^[A-Fa-f0-9]{1,64}\\.[0-9]{1,32}$";
            readonly help: "Enter the identifier of one existing Lokalise project that this account can administer.";
        }];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Lokalise personal API token";
                readonly permissions: "Use a read-only token. Access follows the caller's permissions in the selected project. The vendor requires an admin role in that project when using a personal API token.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Read-only API token";
                    readonly secret: true;
                    readonly help: "Generate a read-only token in Personal Profile, then API tokens.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.lokalise.com/api2";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "X-Api-Token";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /projects/{project_id}";
                    readonly response_fields: readonly ["project_id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_project";
                    readonly request: "GET /projects/{project_id}";
                    readonly summary: "Read the selected project's name, settings, base language, statistics, team identifiers, and creator ID and email.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.lokalise.com/reference/retrieve-a-project", "https://developers.lokalise.com/reference/workflows", "https://raw.githubusercontent.com/lokalise/node-lokalise-api/master/src/interfaces/project.ts"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.lokalise.com/reference/api-authentication"];
                readonly quote: "read-only or read/write";
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.lokalise.com/reference/webhooks", "https://developers.lokalise.com/docs/webhooks-guide", "https://developers.lokalise.com/docs/webhook-events"];
                readonly quote: "X-Secret";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.lokalise_owner_project";
            readonly detail: "Verify a real read-only token against an administered project. Hosted OAuth app registration and requested scopes remain unverified.";
        }, {
            readonly surface: "events";
            readonly needs: "events.lokalise_delivery_proof";
            readonly detail: "The vendor publishes delivery payloads that authenticate with a shared endpoint token. Replay those examples and verify the selected project's endpoint binding and registration lifecycle before enabling routing.";
        }];
    };
};
export default _default;
