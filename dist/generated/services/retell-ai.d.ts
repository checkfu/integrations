declare const _default: {
    readonly format: 1;
    readonly id: "retell-ai";
    readonly name: "Retell AI";
    readonly reference: {
        readonly domain: "retellai.com";
        readonly categories: readonly ["communications", "messaging"];
        readonly settings: readonly [{
            readonly id: "voice_id";
            readonly label: "Retell voice ID";
            readonly help: "Enter the identifier of a voice available in your Retell account, such as retell-Cimo.";
            readonly placeholder: "retell-Cimo";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$";
        }];
        readonly credentials: {
            readonly private_key: {
                readonly type: "secret";
                readonly label: "Retell private API key";
                readonly permissions: "Use the private API key for the workspace with access to the selected voice.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create or copy the key from the API Keys tab in the Retell dashboard.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://docs.retellai.com/api-references/get-voice";
                readonly base_url: "https://api.retellai.com";
                readonly accepts: readonly [{
                    readonly credential: "private_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /get-voice/{voice_id}";
                    readonly response_fields: readonly ["voice_id", "voice_name", "provider", "gender"];
                    readonly examples: readonly [{
                        readonly credential: "private_key";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://api.retellai.com/get-voice/retell-Cimo";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly voice_id: "retell-Cimo";
                                readonly voice_name: "Fixture";
                                readonly provider: "openai";
                                readonly gender: "male";
                            };
                            readonly account: null;
                        };
                        readonly settings: {
                            readonly voice_id: "retell-Cimo";
                        };
                        readonly action: "get_voice";
                        readonly rejected_settings: readonly [{
                            readonly setting: "voice_id";
                            readonly value: "voice/../list-voices";
                        }];
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_voice";
                    readonly request: "GET /get-voice/{voice_id}";
                    readonly summary: "Read metadata for one selected Retell voice, including its provider and any preview URL.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.retellai.com/api-references/get-voice", "https://docs.retellai.com/api-references/get-voice.md"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.retellai.com/api-references/overview.md", "https://docs.retellai.com/accounts/manage-api-keys.md"];
                readonly quote: "Authorization: Bearer YOUR_API_KEY";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.retell_owner_voice_metadata";
            readonly detail: "Verify a successful metadata receipt with the owner-issued key. A voice identifier names a resource and does not identify the key owner. This route reads metadata without creating calls or synthesizing audio.";
        }];
    };
};
export default _default;
