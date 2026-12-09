declare const _default: {
    readonly format: 1;
    readonly id: "microsoft-onenote";
    readonly name: "Microsoft OneNote";
    readonly reference: {
        readonly domain: "onenote.com";
        readonly categories: readonly ["documents", "productivity"];
        readonly credentials: {
            readonly user_token: {
                readonly type: "secret";
                readonly label: "Microsoft Graph delegated OneNote token";
                readonly permissions: "Use a delegated Microsoft Graph token with the read-only Notes.Read permission for the signed-in account.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Delegated access token";
                    readonly secret: true;
                    readonly help: "Use a Microsoft Graph access token issued through user sign-in for a personal or work or school account.";
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly url: "https://learn.microsoft.com/en-us/graph/api/onenote-list-notebooks?view=graph-rest-1.0";
                readonly base_url: "https://graph.microsoft.com/v1.0";
                readonly accepts: readonly [{
                    readonly credential: "user_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly examples: readonly [{
                        readonly credential: "user_token";
                        readonly credential_values: {
                            readonly token: "fixture";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://graph.microsoft.com/v1.0/me/onenote/notebooks?%24top=1&%24select=id%2CdisplayName";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture";
                        };
                        readonly response: {
                            readonly body: {
                                readonly value: readonly [{
                                    readonly id: "fixture-notebook";
                                    readonly displayName: "Fixture notebook";
                                }];
                            };
                            readonly account: null;
                        };
                        readonly action: "list_first_notebook";
                    }];
                    readonly request: "GET /me/onenote/notebooks?$top=1&$select=id,displayName";
                    readonly response_fields: readonly ["value"];
                };
                readonly actions: readonly [{
                    readonly name: "list_first_notebook";
                    readonly request: "GET /me/onenote/notebooks?$top=1&$select=id,displayName";
                    readonly summary: "Read the ID and display name of the first notebook returned for the signed-in user.";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/api/onenote-list-notebooks?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/onenote-get-content", "https://learn.microsoft.com/en-us/graph/api/resources/notebook?view=graph-rest-1.0"];
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/api/onenote-list-notebooks?view=graph-rest-1.0"];
                readonly quote: "Bearer {token}. Required.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.onenote_owner_notebook_metadata";
            readonly detail: "Verify the exact first-page field projection with the owner's delegated Notes.Read token. The credential receipt retains neither notebook data nor a notebook ID.";
        }];
    };
};
export default _default;
