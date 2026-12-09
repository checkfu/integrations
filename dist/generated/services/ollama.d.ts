declare const _default: {
    readonly format: 1;
    readonly id: "ollama";
    readonly name: "Ollama";
    readonly reference: {
        readonly domain: "ollama.com";
        readonly categories: readonly ["infrastructure"];
        readonly credentials: {
            readonly cloud_key: {
                readonly type: "secret";
                readonly label: "Ollama Cloud API key";
                readonly permissions: "An account API key can run cloud inference and access account data. The credential check reads the current credit balance without spending credits and returns only whether the key works.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Ollama Cloud API key";
                    readonly secret: true;
                    readonly help: "Sign in to Ollama, open API keys in settings, and create a dedicated key. Revoke it from the same page when it is no longer needed.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.ollama.com/api/balance";
                readonly base_url: "https://ollama.com/api";
                readonly accepts: readonly [{
                    readonly credential: "cloud_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /balance";
                    readonly response_fields: readonly ["included", "purchased.balance_usd"];
                    readonly examples: readonly [{
                        readonly credential: "cloud_key";
                        readonly credential_values: {
                            readonly key: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://ollama.com/api/balance";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly included: {
                                    readonly balance_usd: 0;
                                    readonly allowance_usd: 100;
                                    readonly period: {
                                        readonly from: "2026-09-15T09:30:00Z";
                                        readonly until: "2026-10-15T09:30:00Z";
                                    };
                                };
                                readonly purchased: {
                                    readonly balance_usd: 0;
                                };
                            };
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly models: readonly [{
                                readonly name: "public-model";
                            }];
                        }];
                    }, {
                        readonly credential: "cloud_key";
                        readonly credential_values: {
                            readonly key: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://ollama.com/api/balance";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly included: {
                                    readonly session: {
                                        readonly remaining_percent: 75;
                                        readonly resets_at: "2026-10-01T07:00:00Z";
                                    };
                                    readonly weekly: {
                                        readonly remaining_percent: 40;
                                        readonly resets_at: "2026-10-05T00:00:00Z";
                                    };
                                };
                                readonly purchased: {
                                    readonly balance_usd: 25;
                                };
                            };
                            readonly account: null;
                        };
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_cloud_balance";
                    readonly request: "GET /balance";
                    readonly summary: "Read the current cloud credit balances for the authorized account or team.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.ollama.com/cloud/api", "https://docs.ollama.com/api/authentication.md"];
                readonly quote: "API keys do not expire.";
            };
            readonly balance: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.ollama.com/api/balance", "https://docs.ollama.com/openapi.yaml"];
                readonly quote: "Current included and purchased balances.";
            };
            readonly public_models: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.ollama.com/cloud/models", "https://docs.ollama.com/api/tags"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.ollama_cloud_owner_balance_receipt";
            readonly detail: "Cloud balance returned 401 both anonymously and with a known invalid key. The public model list returned 200 anonymously, so it cannot verify a credential. Official positive balance examples cover current and legacy plans. A real key and revoked-key receipt remain pending. The official OpenAPI document mixes a local base server, network and write APIs, and cloud-specific operation servers. Only the bounded cloud balance operation is exposed.";
        }];
    };
};
export default _default;
