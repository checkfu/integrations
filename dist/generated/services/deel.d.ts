declare const _default: {
    readonly format: 1;
    readonly id: "deel";
    readonly name: "Deel";
    readonly reference: {
        readonly domain: "deel.com";
        readonly categories: readonly ["hr"];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Deel organization API token";
                readonly permissions: "Use an organization token with the read permissions the organization-structures endpoint requires.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Organization API token";
                    readonly secret: true;
                    readonly help: "Create a Deel API token in the Developer Center for the organization.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://developer.deel.com/api/stable/reference/endpoints/organization-structure/get-organization-structures";
                readonly base_url: "https://api.letsdeel.com/rest";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /hris/organization_structures?limit=1";
                    readonly response_fields: readonly ["data"];
                };
                readonly actions: readonly [{
                    readonly name: "list_organization_structures";
                    readonly request: "GET /hris/organization_structures";
                    readonly summary: "List organization structure records such as departments and teams.";
                    readonly input: {
                        readonly limit: {
                            readonly type: "integer";
                            readonly description: "Requested page size.";
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.deel.com/api/authentication", "https://developer.deel.com/api/stable/reference/endpoints/organization-structure/get-organization-structures"];
                readonly quote: "Token scopes: organizations:read, worker:read";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.deel.com/api/stable/reference/endpoints/organization-structure/get-organization-structures"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.deel_owner_read_receipt";
            readonly detail: "An authorized account key and a positive live read receipt remain pending.";
        }];
    };
};
export default _default;
