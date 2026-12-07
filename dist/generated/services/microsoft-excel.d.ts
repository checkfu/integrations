declare const _default: {
    readonly format: 1;
    readonly id: "microsoft-excel";
    readonly name: "Microsoft Excel";
    readonly reference: {
        readonly domain: "microsoft.com";
        readonly categories: readonly ["spreadsheets"];
        readonly settings: readonly [{
            readonly id: "workbook_item_id";
            readonly label: "Workbook drive item ID";
            readonly help: "Use an .xlsx workbook in your OneDrive for Business.";
        }];
        readonly credentials: {
            readonly entra_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Microsoft Entra app";
                readonly permissions: "Microsoft Graph grants read, create, update, and delete access to the signed-in person's files. The catalog action reads worksheet metadata.";
                readonly authorization_url: "https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize";
                readonly token_url: "https://login.microsoftonline.com/organizations/oauth2/v2.0/token";
                readonly client_auth: "client_secret_post";
                readonly scopes: readonly ["Files.ReadWrite", "offline_access"];
                readonly client: {
                    readonly setup: readonly ["Register an organizational web app in Microsoft Entra.", "Register this web redirect URI: {redirect_url}", "Create a client secret and add the delegated Microsoft Graph Files.ReadWrite permission."];
                };
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://graph.microsoft.com/v1.0";
                readonly accepts: readonly [{
                    readonly credential: "entra_app";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly headers: {
                    readonly Accept: "application/json";
                };
                readonly check: {
                    readonly request: "GET /me/drive/items/{workbook_item_id}/workbook/worksheets?$select=id&$top=1";
                };
                readonly actions: readonly [{
                    readonly name: "list_worksheets";
                    readonly request: "GET /me/drive/items/{workbook_item_id}/workbook/worksheets?$select=id,name";
                    readonly summary: "List worksheet IDs and names in the selected workbook.";
                }];
            };
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/permissions-reference#filesreadwrite", "https://learn.microsoft.com/en-us/graph/auth-v2-user"];
                readonly quote: "Allows the app to read, create, update and delete the signed-in user's files.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/api/worksheet-list?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/resources/excel?view=graph-rest-1.0"];
                readonly quote: "Bearer {token}. Required.";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.excel_openapi_subset";
            readonly detail: "The Microsoft Graph OpenAPI document describes the whole Graph API. Importing it as Excel requires an operation filter.";
        }];
    };
};
export default _default;
