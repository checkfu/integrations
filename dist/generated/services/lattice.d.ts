declare const _default: {
    readonly format: 1;
    readonly id: "lattice";
    readonly name: "Lattice";
    readonly reference: {
        readonly domain: "lattice.com";
        readonly categories: readonly ["hr"];
        readonly settings: readonly [{
            readonly id: "department_id";
            readonly label: "Lattice department ID";
            readonly placeholder: "fixture-department";
            readonly help: "Use the API ID of one department in the organization whose administrator created the credential.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Lattice API key";
                readonly permissions: "A key carries the same privileges as its creator. Use one dedicated to the intended integration and protect it as an administrator credential.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Generate the key in the intended organization's Lattice admin dashboard.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.latticehq.com/v1";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /department/{department_id}";
                    readonly response_fields: readonly ["id", "name"];
                };
                readonly actions: readonly [{
                    readonly name: "get_department";
                    readonly request: "GET /department/{department_id}";
                    readonly summary: "Read one department's ID, name, description, URL, and recorded creation time.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.lattice.com/reference/api_department.md"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.lattice.com/docs/authentication-1.md"];
                readonly quote: "Provide your API key as the bearer auth value.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.lattice_owner_department";
            readonly detail: "Verify an administrator-issued key against a real department in the intended organization.";
        }];
    };
};
export default _default;
