declare const _default: {
    readonly format: 1;
    readonly id: "box";
    readonly name: "Box";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "box.com";
        readonly categories: readonly ["files"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.box.com";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "mcp_app";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/box/box-openapi/main/openapi.json";
                readonly document_base_url: "https://api.box.com/2.0";
                readonly document_operations: readonly ["get_users_me"];
                readonly base_url: "https://api.box.com";
                readonly accepts: readonly [{
                    readonly credential: "dev_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "oauth_app";
                }];
                readonly check: {
                    readonly request: "GET /2.0/users/me";
                    readonly account: "{login}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_key";
                }];
                readonly requires: "A Box app with webhooks enabled in the Developer Console and a signature key generated there. Use the ID of the existing webhook for account matching. Creating a webhook through the API needs the manage_webhook scope.";
                readonly setup: readonly ["In the Box Developer Console, open your app, then the Webhooks tab, choose Manage signature keys and generate a key. Copy the primary key into the box below.", "For manual setup, use the ID of an existing Box webhook as the account field. Box includes that ID in its signed delivery body.", "Update that webhook’s address to: {events_url}"];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "BOX-SIGNATURE-PRIMARY";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}{timestamp}";
                    readonly timestamp: {
                        readonly value: "{header.BOX-DELIVERY-TIMESTAMP}";
                        readonly unit: "iso";
                        readonly tolerance_seconds: 600;
                    };
                };
                readonly event_type: "{body.trigger}";
                readonly event_id: "{body.id}";
                readonly event_account: "{body.webhook.id}";
                readonly occurred_at: {
                    readonly value: "{body.created_at}";
                    readonly unit: "iso";
                };
                readonly examples: readonly [{
                    readonly name: "File upload signed with the published primary-key verifier";
                    readonly source: "https://developer.box.com/guides/webhooks/v2/signatures-v2";
                    readonly at: "2016-07-11T10:10:33-07:00";
                    readonly secret: "fixture-box-primary-key";
                    readonly headers: {
                        readonly "BOX-DELIVERY-TIMESTAMP": "2016-07-11T10:10:33-07:00";
                        readonly "BOX-SIGNATURE-PRIMARY": "u0Ph6cwN9L+0K0TP0+QoM1Fi/p62Jjd09++tns2/lKk=";
                    };
                    readonly body: "{\"type\":\"webhook_event\",\"id\":\"fixture-box-event\",\"created_at\":\"2016-07-11T10:10:32-07:00\",\"trigger\":\"FILE.UPLOADED\",\"webhook\":{\"id\":\"53\",\"type\":\"webhook\"},\"created_by\":{\"type\":\"user\",\"id\":\"226067247\"},\"source\":{\"type\":\"file\",\"id\":\"73835521473\"}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "FILE.UPLOADED";
                        readonly id: "fixture-box-event";
                        readonly account: "53";
                    };
                }];
                readonly types: readonly [{
                    readonly type: "COLLABORATION.CREATED";
                    readonly summary: "A collaboration is created.";
                }, {
                    readonly type: "COLLABORATION.ACCEPTED";
                    readonly summary: "A collaboration is accepted.";
                }, {
                    readonly type: "COLLABORATION.REJECTED";
                    readonly summary: "A collaboration is rejected.";
                }, {
                    readonly type: "COLLABORATION.REMOVED";
                    readonly summary: "A collaboration is removed.";
                }, {
                    readonly type: "COLLABORATION.UPDATED";
                    readonly summary: "A collaboration is updated.";
                }, {
                    readonly type: "FILE.UPLOADED";
                    readonly summary: "A file is uploaded or moved to this folder.";
                }, {
                    readonly type: "FOLDER.CREATED";
                    readonly summary: "A folder is created.";
                }, {
                    readonly type: "FOLDER.RENAMED";
                    readonly summary: "A folder is renamed.";
                }, {
                    readonly type: "FOLDER.DOWNLOADED";
                    readonly summary: "A folder is downloaded.";
                }, {
                    readonly type: "FOLDER.RESTORED";
                    readonly summary: "A folder is restored from trash.";
                }, {
                    readonly type: "FOLDER.DELETED";
                    readonly summary: "A folder is permanently removed.";
                }, {
                    readonly type: "FOLDER.COPIED";
                    readonly summary: "A folder is copied.";
                }, {
                    readonly type: "FOLDER.MOVED";
                    readonly summary: "A folder is moved to a different folder.";
                }, {
                    readonly type: "FOLDER.TRASHED";
                    readonly summary: "A folder is moved to trash.";
                }, {
                    readonly type: "DOCGEN_DOCUMENT_GENERATION_FAILED";
                    readonly summary: "Doc Gen failed to generate a document.";
                }, {
                    readonly type: "DOCGEN_DOCUMENT_GENERATION_STARTED";
                    readonly summary: "Doc Gen started to create a document.";
                }, {
                    readonly type: "DOCGEN_DOCUMENT_GENERATION_SUCCEEDED";
                    readonly summary: "Doc Gen succeeded to create a document.";
                }, {
                    readonly type: "COMMENT.CREATED";
                    readonly summary: "A comment object is created.";
                }, {
                    readonly type: "COMMENT.UPDATED";
                    readonly summary: "A comment object is edited.";
                }, {
                    readonly type: "COMMENT.DELETED";
                    readonly summary: "A comment object is removed.";
                }, {
                    readonly type: "FILE.PREVIEWED";
                    readonly summary: "A file is previewed.";
                }, {
                    readonly type: "FILE.DOWNLOADED";
                    readonly summary: "A file is downloaded.";
                }, {
                    readonly type: "FILE.TRASHED";
                    readonly summary: "A file is moved to trash.";
                }, {
                    readonly type: "FILE.DELETED";
                    readonly summary: "A file is permanently deleted.";
                }, {
                    readonly type: "FILE.RESTORED";
                    readonly summary: "A file is restored from trash.";
                }, {
                    readonly type: "FILE.COPIED";
                    readonly summary: "A file is copied.";
                }, {
                    readonly type: "FILE.MOVED";
                    readonly summary: "A file is moved from one folder to another.";
                }, {
                    readonly type: "FILE.LOCKED";
                    readonly summary: "A file is locked.";
                }, {
                    readonly type: "FILE.UNLOCKED";
                    readonly summary: "A file is unlocked.";
                }, {
                    readonly type: "FILE.RENAMED";
                    readonly summary: "A file is renamed.";
                }, {
                    readonly type: "METADATA_INSTANCE.CREATED";
                    readonly summary: "A new metadata template instance is associated with a file or folder.";
                }, {
                    readonly type: "METADATA_INSTANCE.UPDATED";
                    readonly summary: "An attribute (value) is updated/deleted for an existing metadata template instance associated with a file or folder.";
                }, {
                    readonly type: "METADATA_INSTANCE.DELETED";
                    readonly summary: "An existing metadata template instance associated with a file or folder is deleted.";
                }, {
                    readonly type: "SHARED_LINK.DELETED";
                    readonly summary: "A shared link is deleted.";
                }, {
                    readonly type: "SHARED_LINK.CREATED";
                    readonly summary: "A shared link is created.";
                }, {
                    readonly type: "SHARED_LINK.UPDATED";
                    readonly summary: "A shared link is updated.";
                }, {
                    readonly type: "TASK_ASSIGNMENT.CREATED";
                    readonly summary: "A task is created.";
                }, {
                    readonly type: "TASK_ASSIGNMENT.UPDATED";
                    readonly summary: "A task assignment is changed.";
                }, {
                    readonly type: "SIGN_REQUEST.COMPLETED";
                    readonly summary: "A sign request is completed.";
                }, {
                    readonly type: "SIGN_REQUEST.DECLINED";
                    readonly summary: "A sign request is declined.";
                }, {
                    readonly type: "SIGN_REQUEST.EXPIRED";
                    readonly summary: "A sign request is expired.";
                }, {
                    readonly type: "SIGN_REQUEST.SIGNER_EMAIL_BOUNCED";
                    readonly summary: "A signer's email is bounced.";
                }, {
                    readonly type: "SIGN_REQUEST.SIGNER_SIGNED";
                    readonly summary: "A sign request is signed by a particular signer.";
                }, {
                    readonly type: "SIGN_REQUEST.SIGNATURE_REQUESTED";
                    readonly summary: "A signature is requested from a signer.";
                }, {
                    readonly type: "SIGN_REQUEST.ERROR_FINALIZING";
                    readonly summary: "An error occurred while finalizing a sign request.";
                }, {
                    readonly type: "WEBHOOK.DELETED";
                    readonly summary: "A webhook is deleted.";
                }];
                readonly subscribe: {
                    readonly credential: "oauth_app";
                    readonly request: "POST /2.0/webhooks";
                    readonly inputs: readonly [{
                        readonly id: "target_id";
                        readonly label: "File or folder ID";
                        readonly pattern: "^[1-9][0-9]*$";
                        readonly help: "The ID of the file or folder to watch; Box does not allow a webhook on the root folder (ID 0). Webhooks on a folder also cover its sub-folders.";
                    }, {
                        readonly id: "target_type";
                        readonly label: "Item type";
                        readonly placeholder: "folder";
                        readonly pattern: "^(file|folder)$";
                        readonly help: "Enter file or folder.";
                    }];
                    readonly body: {
                        readonly target: {
                            readonly id: "{target_id}";
                            readonly type: "{target_type}";
                        };
                        readonly address: "{events_url}";
                        readonly triggers: "{types}";
                    };
                    readonly secret: {
                        readonly held: true;
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /2.0/webhooks/{subscription_id}";
                    readonly response_callback_url: "address";
                    readonly response_events: "triggers";
                    readonly response_example: {
                        readonly source: "https://developer.box.com/reference/post-webhooks";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["FILE.UPLOADED"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.box.com/2.0/webhooks";
                            readonly inputs: {
                                readonly target_id: "1231232";
                                readonly target_type: "file";
                            };
                            readonly body: {
                                readonly target: {
                                    readonly id: "1231232";
                                    readonly type: "file";
                                };
                                readonly address: "https://example.com/webhooks";
                                readonly triggers: readonly ["FILE.UPLOADED"];
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.box.com/2.0/webhooks/11446498";
                        };
                        readonly body: {
                            readonly id: "11446498";
                            readonly type: "webhook";
                            readonly target: {
                                readonly id: "1231232";
                                readonly type: "file";
                            };
                            readonly address: "https://example.com/webhooks";
                            readonly triggers: readonly ["FILE.UPLOADED"];
                        };
                    };
                    readonly expect: {
                        readonly type: "webhook";
                    };
                };
            };
        };
        readonly credentials: {
            readonly mcp_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your own Box MCP integration";
                readonly permissions: "The Box files and folders the signed-in person can already view or edit, read and changed through the MCP tools, limited to the access scopes the administrator chose when creating the integration credentials. Box says users can only reach content they already have permission to view or edit. This sign-in is for the MCP server; the docgen scope needs an Enterprise Advanced license.";
                readonly authorization_url: "https://account.box.com/api/oauth2/authorize";
                readonly token_url: "https://api.box.com/oauth2/token";
                readonly scopes: readonly ["root_readwrite", "ai.readwrite", "docgen.readwrite"];
                readonly client: {
                    readonly setup: readonly ["A Box administrator turns on MCP in the Admin Console.", "In the Admin Console, open Integrations, search for Box MCP server and click Configure.", "Under Additional Configuration, click Add Integration Credentials and save the integration.", "Copy the generated Client ID and Client Secret into the boxes below.", "Enter this as the Redirect URI: {redirect_url}", "Select the access scopes root_readwrite, ai.readwrite and docgen.readwrite (docgen needs an Enterprise Advanced license). Box says the scopes define the maximum set of actions."];
                };
            };
            readonly dev_token: {
                readonly type: "secret";
                readonly label: "Developer token";
                readonly permissions: "Access to Box through the API as the person who was signed in to the Developer Console when the token was generated. It lapses 60 minutes after it is issued and cannot be refreshed, and Box says it is meant only for development and testing. Explicitly revoking it in the Developer Console deletes all webhooks the app created.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Developer token";
                    readonly secret: true;
                    readonly help: "In the Box Developer Console, select your app, open the Configuration tab and choose Generate Developer Token.";
                }];
            };
            readonly oauth_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your own Box OAuth 2.0 app";
                readonly permissions: "Access to Box through the API as the person who signs in, within the application scopes enabled for the app in the Developer Console. Creating webhooks needs the manage_webhook scope (Box describes it as creating webhooks programmatically through the API).";
                readonly authorization_url: "https://account.box.com/api/oauth2/authorize";
                readonly token_url: "https://api.box.com/oauth2/token";
                readonly scopes: readonly [];
                readonly client: {
                    readonly setup: readonly ["In the Box Developer Console, create a Custom App that uses User Authentication (OAuth 2.0).", "Copy the Client ID and Client Secret into the boxes below.", "Add this as a redirect URI in the app's configuration: {redirect_url}", "Enable the application scopes you need, including manage_webhook if webhooks are to be created through the API."];
                };
                readonly refresh: {
                    readonly rotates: true;
                };
            };
            readonly webhook_key: {
                readonly type: "secret";
                readonly label: "Webhook signature key";
                readonly permissions: "Shows that an event came from a Box webhook of your app. Grants no access to Box. Anyone who holds the key can send events that are accepted.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Primary signature key";
                    readonly secret: true;
                    readonly help: "In the Box Developer Console, open your app, then the Webhooks tab, choose Manage signature keys and then Generate Key. Box keeps two keys, a primary and a secondary; enter the primary one.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.box.com/", "https://www.box.com/about-us/press", "https://www.box.com/pricing", "https://www.box.com/legal/termsofservice", "https://developer.box.com/", "https://developer.box.com/reference/", "https://status.box.com"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.box.com/guides/authentication/tokens/developer-tokens", "https://developer.box.com/guides/authentication/oauth2/without-sdk", "https://developer.box.com/guides/authentication/oauth2/without-sdk.md", "https://developer.box.com/guides/authentication/tokens/refresh", "https://developer.box.com/reference/post-oauth2-token"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.box.com/guides/box-mcp", "https://developer.box.com/guides/box-mcp/setup"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/box/box-openapi/main/openapi.json", "https://developer.box.com/reference/get-users-me"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly quote: "append the bytes of the payload body first";
                readonly from: readonly ["https://developer.box.com/guides/webhooks/v2", "https://developer.box.com/guides/webhooks/v2/signatures-v2", "https://developer.box.com/guides/webhooks/triggers", "https://developer.box.com/reference/post-webhooks.md", "https://developer.box.com/reference/delete-webhooks-id.md", "https://developer.box.com/guides/webhooks/v2/create-v2.md", "https://developer.box.com/guides/webhooks.md", "https://developer.box.com/guides/box-sign/webhooks.md", "https://developer.box.com/guides/docgen/docgen-getting-started.md"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.box_primary_rotation";
            readonly detail: "Verify live delivery and primary key rotation on a scoped Box app. Manual setup binds an existing webhook ID. Managed creation needs a safe way to bind the new ID from the registration receipt. Box restricts triggers by item type, and its API reference and product guides disagree on some Sign event names.";
        }];
    };
};
export default _default;
