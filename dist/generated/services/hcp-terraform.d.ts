declare const _default: {
    readonly format: 1;
    readonly id: "hcp-terraform";
    readonly name: "HCP Terraform";
    readonly reference: {
        readonly domain: "terraform.io";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "HCP Terraform API token";
                readonly permissions: "The API uses the user, team or organization associated with the token. A team or organization token resolves to a synthetic service user and a separate authenticated-resource identity.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://app.terraform.io";
                readonly headers: {
                    readonly "Content-Type": "application/vnd.api+json";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /api/v2/account/details";
                    readonly expect: {
                        readonly "data.type": "users";
                    };
                    readonly account: "{data.relationships.authenticated-resource.data.id}";
                };
                readonly actions: readonly [{
                    readonly name: "get_account_details";
                    readonly request: "GET /api/v2/account/details";
                    readonly summary: "Read the authenticated account record, including its email, permissions and token relationship links.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.hashicorp.com/terraform/cloud-docs/api-docs/account", "https://developer.hashicorp.com/terraform/cloud-docs/api-docs"];
                readonly quote: "authenticated-resource";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.hashicorp.com/terraform/cloud-docs/users-teams-organizations/api-tokens"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.hashicorp.com/terraform/cloud-docs/integrations/mcp-server", "https://developer.hashicorp.com/terraform/mcp-server/deploy/remote-mcp"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.terraform_owner_read";
            readonly detail: "Verify live identity receipts with user, team, and organization tokens.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.terraform_remote_beta";
            readonly detail: "The remote bearer-token server is a US-only beta and needs an authorized tenant test. The vendor advises against production use while it is in beta.";
        }];
    };
};
export default _default;
