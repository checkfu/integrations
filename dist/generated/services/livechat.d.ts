declare const _default: {
    readonly format: 1;
    readonly id: "livechat";
    readonly name: "LiveChat";
    readonly reference: {
        readonly domain: "livechat.com";
        readonly categories: readonly ["customer-support"];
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
                }];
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
                readonly read: "2026-12-08";
                readonly from: readonly ["https://platform.text.com/docs/management/configuration-api/v3.5#get-agent"];
                readonly quote: "It returns the info about an agent specified by";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://platform.text.com/docs/authorization/personal-access-tokens"];
                readonly quote: "Personal Access Tokens use the Basic authentication scheme.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.livechat_owner_agent_token";
            readonly detail: "Verify the selected agent with an owner-issued agents--my:ro credential. The documented read uses POST with an agent ID. It remains an explicit action pending a qualified automatic credential check.";
        }];
    };
};
export default _default;
