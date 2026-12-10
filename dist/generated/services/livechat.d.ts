declare const _default: {
    readonly format: 1;
    readonly id: "livechat";
    readonly name: "LiveChat";
    readonly reference: {
        readonly domain: "livechat.com";
        readonly categories: readonly ["customer-support"];
        readonly settings: readonly [{
            readonly id: "agent_id";
            readonly label: "Agent ID";
            readonly placeholder: "agent@example.com";
            readonly pattern: "^[^\\s\\x00-\\x1f\\x7f]{1,320}$";
            readonly help: "Enter the agent ID for the token holder.";
        }];
        readonly credentials: {
            readonly agent_pat: {
                readonly type: "secret";
                readonly label: "LiveChat agent personal access token";
                readonly permissions: "Use agents--my:ro for an internal workflow that runs as the token holder. Apps that act on behalf of multiple users need OAuth.";
                readonly fields: readonly [{
                    readonly id: "account_id";
                    readonly label: "Account ID";
                    readonly secret: true;
                    readonly help: "Copy the Account ID shown with the personal access token in the Text Developer Console.";
                }, {
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "Copy the raw personal access token for the intended agent and account.";
                }];
            };
            readonly encoded_agent_pat: {
                readonly type: "secret";
                readonly label: "Base64-encoded LiveChat personal access token";
                readonly permissions: "Use agents--my:ro to read the token holder's agent record.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Base64-encoded token";
                    readonly secret: true;
                    readonly help: "Copy the Base64 encoded token from the Text Developer Console.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://api.livechatinc.com/v3.5/configuration/action";
                readonly accepts: readonly [{
                    readonly credential: "agent_pat";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{account_id}";
                            readonly password: "{token}";
                        };
                    };
                }, {
                    readonly credential: "encoded_agent_pat";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Basic {token}";
                    };
                }];
                readonly check: {
                    readonly request: "POST /get_agent";
                    readonly body_settings: {
                        readonly id: "agent_id";
                    };
                    readonly response_type: "object";
                    readonly response_fields: readonly ["account_id"];
                    readonly account: "{id}";
                    readonly examples: readonly [{
                        readonly credential: "encoded_agent_pat";
                        readonly settings: {
                            readonly agent_id: "smith@example.com";
                        };
                        readonly credential_values: {
                            readonly token: "Zml4dHVyZS1hY2NvdW50OmZpeHR1cmUtcGF0";
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.livechatinc.com/v3.5/configuration/action/get_agent";
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                            };
                            readonly body: {
                                readonly id: "smith@example.com";
                            };
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Basic Zml4dHVyZS1hY2NvdW50OmZpeHR1cmUtcGF0";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: "smith@example.com";
                                readonly account_id: "d24fa41e-bc16-41b8-a15b-9ca45ff7e0cf";
                            };
                            readonly account: "smith@example.com";
                        };
                        readonly refused_responses: readonly [{
                            readonly id: "smith@example.com";
                        }];
                        readonly rejected_settings: readonly [{
                            readonly setting: "agent_id";
                            readonly value: "two words";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_agent";
                    readonly request: "POST /get_agent";
                    readonly summary: "Read one agent's ID, account ID, name, avatar, role, and configured status after login.";
                    readonly input: {
                        readonly id: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "Enter the agent ID for the token holder.";
                        };
                    };
                    readonly examples: readonly [{
                        readonly input: {
                            readonly id: "agent@example.com";
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.livechatinc.com/v3.5/configuration/action/get_agent";
                            readonly headers: {
                                readonly "Content-Type": "application/json";
                            };
                            readonly body: {
                                readonly id: "agent@example.com";
                            };
                        };
                        readonly rejected_inputs: readonly [{
                            readonly id: "agent@example.com";
                            readonly fields: readonly ["mobile"];
                        }];
                    }];
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-10";
                readonly from: readonly ["https://platform.text.com/docs/management/configuration-api/v3.5#get-agent"];
                readonly quote: "It returns the info about an agent specified by";
            };
            readonly credentials: {
                readonly read: "2026-12-10";
                readonly from: readonly ["https://platform.text.com/docs/authorization/personal-access-tokens"];
                readonly quote: "Personal Access Tokens use the Basic authentication scheme.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "A live Get Agent receipt with an owner-issued agents--my:ro credential remains pending.";
        }];
    };
};
export default _default;
