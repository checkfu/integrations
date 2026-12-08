declare const _default: {
    readonly format: 1;
    readonly id: "hashicorp-vault";
    readonly name: "HashiCorp Vault";
    readonly reference: {
        readonly domain: "hashicorp.com";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Vault hostname";
            readonly placeholder: "vault.example.com";
            readonly host: {
                readonly owner_named: true;
            };
            readonly help: "Enter the dedicated HTTPS hostname of the intended Vault deployment, without a path or port.";
        }];
        readonly credentials: {
            readonly service_token: {
                readonly type: "secret";
                readonly label: "Vault service token";
                readonly permissions: "Use a short-lived non-root service token allowed to read auth/token/lookup-self. Other access depends on the token's policies.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Service token";
                    readonly secret: true;
                    readonly help: "Use the token issued for the dedicated integration by your Vault administrator.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://{host}/v1";
                readonly accepts: readonly [{
                    readonly credential: "service_token";
                    readonly send: {
                        readonly header: "X-Vault-Token";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /auth/token/lookup-self";
                    readonly response_fields: readonly ["data.policies"];
                };
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.hashicorp.com/vault/api-docs", "https://developer.hashicorp.com/vault/api-docs/auth/token#lookup-a-token-self"];
                readonly quote: "X-Vault-Token";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developer.hashicorp.com/vault/docs/commands/token/lookup", "https://developer.hashicorp.com/vault/docs/concepts/tokens"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.hashicorp_vault_owner_token";
            readonly detail: "Verify a restricted service token on the intended deployment. The lookup can echo the submitted token. The credential check confirms the policy field and leaves token policy enforcement with Vault. HCP Vault Dedicated requires namespace admin or another qualified namespace path, outside this root-address setup.";
        }];
    };
};
export default _default;
