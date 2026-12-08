declare const _default: {
    readonly format: 1;
    readonly id: "chatwoot";
    readonly name: "Chatwoot";
    readonly reference: {
        readonly domain: "chatwoot.com";
        readonly categories: readonly ["customer-support"];
        readonly settings: readonly [{
            readonly id: "account_id";
            readonly label: "Chatwoot account ID";
            readonly placeholder: "123";
            readonly pattern: "^[1-9][0-9]{0,15}$";
            readonly help: "Copy the numeric account ID from the Chatwoot Cloud workspace URL.";
        }];
        readonly credentials: {
            readonly user_token: {
                readonly type: "secret";
                readonly label: "Chatwoot account user's personal access token";
                readonly permissions: "The token acts as its Chatwoot user. These calls read label metadata for the configured account.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "Copy the Personal Access Token from your Chatwoot Profile Settings in an account with API access.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://github.com/chatwoot/chatwoot/blob/develop/swagger/paths/application/labels/show.yml";
                readonly base_url: "https://app.chatwoot.com/api/v1";
                readonly accepts: readonly [{
                    readonly credential: "user_token";
                    readonly send: {
                        readonly header: "api_access_token";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /accounts/{account_id}/labels";
                    readonly response_fields: readonly ["payload"];
                };
                readonly actions: readonly [{
                    readonly name: "get_label";
                    readonly request: "GET /accounts/{account_id}/labels/{label_id}";
                    readonly summary: "Read one label's metadata from the configured Chatwoot Cloud account.";
                    readonly input: {
                        readonly label_id: {
                            readonly type: "integer";
                            readonly description: "Numeric ID of the label in the selected account.";
                            readonly required: true;
                        };
                    };
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://app.chatwoot.com/hc/user-guide/articles/1757445004-how-to-find-your-personal-access-token-in-chatwoot", "https://chatwoot.help/hc/user-guide/articles/1677839703-how-to-create-an-api-channel-inbox"];
                readonly quote: "api_access_token";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://github.com/chatwoot/chatwoot/blob/develop/swagger/paths/index.yml", "https://github.com/chatwoot/chatwoot/blob/develop/swagger/paths/application/labels/index.yml", "https://github.com/chatwoot/chatwoot/blob/develop/swagger/paths/application/labels/show.yml"];
                readonly quote: "Get the details of a label in the account";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.chatwoot_owner_labels_receipt";
            readonly detail: "The check qualifies the user's access to labels in the configured account. An owner-issued token, a positive label response and self-hosted domains remain pending. The profile endpoint can return the user's access token, so this definition uses label responses.";
        }];
    };
};
export default _default;
