declare const _default: {
    readonly format: 1;
    readonly id: "microsoft-word";
    readonly name: "Microsoft Word";
    readonly reference: {
        readonly domain: "microsoft.com";
        readonly categories: readonly ["documents"];
        readonly settings: readonly [{
            readonly id: "document_id";
            readonly label: "Word document item ID";
            readonly placeholder: "fixture-document";
            readonly pattern: "^[A-Za-z0-9!_-]{1,180}$";
            readonly help: "Use the Microsoft Graph driveItem ID of a DOCX document in the signed-in user's drive.";
        }];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://graph.microsoft.com/v1.0";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /me/drive/items/{document_id}?$select=id,name,file";
                    readonly response_fields: readonly ["id", "file.mimeType"];
                    readonly expect: {
                        readonly "file.mimeType": "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
                    };
                    readonly examples: readonly [{
                        readonly credential: "access_token";
                        readonly settings: {
                            readonly document_id: "fixture-document";
                        };
                        readonly credential_values: {
                            readonly token: "fixture-token";
                        };
                        readonly request: {
                            readonly method: "GET";
                            readonly url: "https://graph.microsoft.com/v1.0/me/drive/items/fixture-document?%24select=id%2Cname%2Cfile";
                        };
                        readonly auth_headers: {
                            readonly Authorization: "Bearer fixture-token";
                        };
                        readonly response: {
                            readonly body: {
                                readonly id: "fixture-document";
                                readonly name: "Example.docx";
                                readonly file: {
                                    readonly mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
                                };
                            };
                            readonly account: null;
                        };
                        readonly refused_responses: readonly [{
                            readonly id: "fixture-document";
                            readonly name: "Example.pdf";
                            readonly file: {
                                readonly mimeType: "application/pdf";
                            };
                        }];
                        readonly action: "get_word_document_metadata";
                    }];
                };
                readonly actions: readonly [{
                    readonly name: "get_word_document_metadata";
                    readonly request: "GET /me/drive/items/{document_id}?$select=id,name,file";
                    readonly summary: "Read file metadata for the selected Word document in the signed-in user's drive.";
                }];
            };
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Use a delegated Microsoft Graph access token with Files.Read and access to the configured Word document.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/api/driveitem-get?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/resources/file?view=graph-rest-1.0"];
                readonly quote: "Retrieve the metadata for a driveItem";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.owner_read_receipt";
            readonly detail: "The documented request and response pass shared conformance. A live receipt requires an owner-issued credential.";
        }, {
            readonly surface: "api";
            readonly needs: "api.word_content";
            readonly detail: "This recipe checks Word file metadata through Microsoft Graph. Word content editing needs an Office add-in or a separately qualified document workflow.";
        }];
    };
};
export default _default;
