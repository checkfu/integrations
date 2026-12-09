declare const _default: {
    readonly format: 1;
    readonly id: "onedrive";
    readonly name: "Microsoft OneDrive";
    readonly reference: {
        readonly domain: "microsoft.com";
        readonly categories: readonly ["storage"];
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://graph.microsoft.com";
                readonly accepts: readonly [{
                    readonly credential: "entra_app";
                }];
                readonly check: {
                    readonly request: "GET /v1.0/me";
                    readonly account: "{userPrincipalName}";
                };
                readonly actions: readonly [{
                    readonly name: "list_root_children";
                    readonly request: "GET /v1.0/me/drive/root/children";
                    readonly summary: "List the files and folders in the root of the signed-in person's OneDrive (200 per page; follow @odata.nextLink).";
                }, {
                    readonly name: "list_children";
                    readonly request: "GET /v1.0/me/drive/items/{item-id}/children";
                    readonly summary: "List the children of a folder, given its item id. Only items with a folder or package facet have children.";
                }, {
                    readonly name: "get_item";
                    readonly request: "GET /v1.0/me/drive/items/{item-id}";
                    readonly summary: "Get the metadata of a file or folder by item id.";
                }, {
                    readonly name: "search";
                    readonly request: "GET /v1.0/me/drive/root/search(q='{search-text}')";
                    readonly summary: "Search the signed-in person's drive by file name, metadata or content.";
                }, {
                    readonly name: "create_folder_in_root";
                    readonly request: "POST /v1.0/me/drive/root/children";
                    readonly summary: "Create a folder in the root of the drive. The body is a driveItem such as name, an empty folder object and @microsoft.graph.conflictBehavior.";
                    readonly input: {
                        readonly name: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The name of the new folder.";
                        };
                        readonly folder: {
                            readonly type: "object";
                            readonly required: true;
                            readonly description: "An empty folder object, which makes the item a folder.";
                        };
                        readonly "@microsoft.graph.conflictBehavior": {
                            readonly type: "string";
                            readonly description: "What to do when an item with the same name exists.";
                        };
                    };
                }, {
                    readonly name: "create_folder";
                    readonly request: "POST /v1.0/me/drive/items/{parent-item-id}/children";
                    readonly summary: "Create a folder under a parent item. The body is a driveItem such as name, an empty folder object and @microsoft.graph.conflictBehavior.";
                    readonly input: {
                        readonly name: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The name of the new folder.";
                        };
                        readonly folder: {
                            readonly type: "object";
                            readonly required: true;
                            readonly description: "An empty folder object, which makes the item a folder.";
                        };
                        readonly "@microsoft.graph.conflictBehavior": {
                            readonly type: "string";
                            readonly description: "What to do when an item with the same name exists.";
                        };
                    };
                }, {
                    readonly name: "delete_item";
                    readonly request: "DELETE /v1.0/me/drive/items/{item-id}";
                    readonly summary: "Delete an item. It goes to the recycle bin; the answer is 204 with no body.";
                    readonly input: {};
                }, {
                    readonly name: "create_sharing_link";
                    readonly request: "POST /v1.0/me/drive/items/{item-id}/createLink";
                    readonly summary: "Create a sharing link. The body holds type (view, edit or embed) and optionally scope (anonymous, organization or users).";
                    readonly input: {
                        readonly type: {
                            readonly type: "string";
                            readonly required: true;
                            readonly description: "The kind of link.";
                            readonly enum: readonly ["view", "edit", "embed"];
                        };
                        readonly scope: {
                            readonly type: "string";
                            readonly description: "Who the link works for.";
                            readonly enum: readonly ["anonymous", "organization", "users"];
                        };
                    };
                }];
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "change_secret";
                }];
                readonly requires: "The subscribing app needs Files.Read (personal OneDrive) or Files.Read.All (OneDrive for Business) for the folder. The endpoint must be HTTPS.";
                readonly setup: readonly ["Create the subscription with POST https://graph.microsoft.com/v1.0/subscriptions, with resource me/drive/root (or drives/{drive-id}/root), changeType updated, and expirationDateTime no more than 42,300 minutes ahead.", "Set notificationUrl to: {events_url}", "Set clientState to a secret text of your choice, up to 128 characters, and enter the same text as the client state below.", "Subscribe to a folder, never to a single file. OneDrive for Business allows only the root folder; personal OneDrive allows the root or a subfolder.", "Microsoft Graph first sends a validation request carrying a validationToken query value; it is answered automatically with that token as plain text.", "A notification does not say what changed. Read the changes with Graph, for example the drive's delta request."];
                readonly subscribe: {
                    readonly credential: "entra_app";
                    readonly request: "POST /v1.0/subscriptions";
                    readonly body: {
                        readonly changeType: "{types}";
                        readonly notificationUrl: "{events_url}";
                        readonly resource: "me/drive/root";
                        readonly expirationDateTime: "{expires_at}";
                        readonly clientState: "{secret}";
                    };
                    readonly types_as: "comma";
                    readonly secret: {
                        readonly generate: {
                            readonly max_length: 128;
                        };
                    };
                    readonly id: "{id}";
                    readonly expires_at: "{expirationDateTime}";
                    readonly lasts_seconds: 2538000;
                    readonly renew: {
                        readonly request: "PATCH /v1.0/subscriptions/{subscription_id}";
                        readonly response_id: "id";
                        readonly body: {
                            readonly expirationDateTime: "{expires_at}";
                        };
                    };
                    readonly unsubscribe: "DELETE /v1.0/subscriptions/{subscription_id}";
                    readonly response_callback_url: "notificationUrl";
                    readonly response_events: "changeType";
                    readonly response_events_format: "comma";
                    readonly response_example: {
                        readonly source: "https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["updated"];
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://graph.microsoft.com/v1.0/subscriptions/7f105c7d-2dc5-4530-97cd-4e7ae6534c07";
                        };
                        readonly cleanup_response: {
                            readonly source: "https://learn.microsoft.com/en-us/graph/api/subscription-delete?view=graph-rest-1.0";
                            readonly status: 204;
                        };
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://graph.microsoft.com/v1.0/subscriptions";
                            readonly at: "2026-12-07T12:00:00.000Z";
                            readonly secret: "fixture-client-state";
                            readonly body: {
                                readonly changeType: "updated";
                                readonly notificationUrl: "https://example.com/webhooks";
                                readonly resource: "me/drive/root";
                                readonly expirationDateTime: "2027-01-05T21:00:00.000Z";
                                readonly clientState: "fixture-client-state";
                            };
                        };
                        readonly renewal: {
                            readonly source: "https://learn.microsoft.com/en-us/graph/api/subscription-update?view=graph-rest-1.0";
                            readonly at: "2026-12-07T17:00:00.000Z";
                            readonly request: {
                                readonly method: "PATCH";
                                readonly url: "https://graph.microsoft.com/v1.0/subscriptions/7f105c7d-2dc5-4530-97cd-4e7ae6534c07";
                                readonly body: {
                                    readonly expirationDateTime: "2027-01-06T02:00:00.000Z";
                                };
                            };
                            readonly body: {
                                readonly id: "7f105c7d-2dc5-4530-97cd-4e7ae6534c07";
                                readonly expirationDateTime: "2026-12-12T10:00:00.9825275+00:00";
                            };
                            readonly expires_at: "2026-12-12T10:00:00.982Z";
                        };
                        readonly body: {
                            readonly id: "7f105c7d-2dc5-4530-97cd-4e7ae6534c07";
                            readonly resource: "me/drive/root";
                            readonly changeType: "updated";
                            readonly notificationUrl: "https://example.com/webhooks";
                            readonly expirationDateTime: "2026-12-07T17:30:00.9825275+00:00";
                        };
                    };
                };
                readonly handshake: {
                    readonly when: {
                        readonly query: "validationToken";
                    };
                    readonly respond: {
                        readonly status: 200;
                        readonly headers: {
                            readonly "Content-Type": "text/plain";
                        };
                        readonly body: "{query.validationToken}";
                    };
                };
                readonly verify: {
                    readonly type: "token";
                    readonly body_field: "value.0.clientState";
                };
                readonly batch: "body.value";
                readonly event_type: "{event.changeType}";
                readonly event_id: "{event.id}";
                readonly types: readonly [{
                    readonly type: "updated";
                    readonly summary: "Something changed in the subscribed folder or in any item in its hierarchy.";
                }];
            };
        };
        readonly credentials: {
            readonly entra_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your own Microsoft Entra app";
                readonly permissions: "As the person who signs in, through Microsoft Graph: list, read and search the files and folders in their OneDrive, create folders, delete items (Microsoft says deleted items go to the recycle bin), and create sharing links. It asks for Files.ReadWrite, User.Read and offline_access (to keep the connection without signing in again). It does not reach SharePoint sites the person has no OneDrive access to through these scopes.";
                readonly authorization_url: "https://login.microsoftonline.com/common/oauth2/v2.0/authorize";
                readonly token_url: "https://login.microsoftonline.com/common/oauth2/v2.0/token";
                readonly scopes: readonly ["Files.ReadWrite", "User.Read", "offline_access"];
                readonly client: {
                    readonly setup: readonly ["In the Microsoft Entra admin center, open Entra ID, then App registrations, and choose New registration.", "Enter a name, choose the supported account types (for personal OneDrive accounts, include personal Microsoft accounts), and select Register.", "Copy the Application (client) ID from the Overview page into the box below.", "Under Authentication, add a Web redirect URI: {redirect_url}", "Under Certificates and secrets, create a client secret and copy its value into the box below.", "Under API permissions, add the delegated Microsoft Graph permissions Files.ReadWrite and User.Read. Work or school accounts that use admin-restricted permissions need an administrator's consent."];
                };
            };
            readonly change_secret: {
                readonly type: "secret";
                readonly label: "Change notification client state";
                readonly permissions: "Proves a change notification came from Microsoft Graph. Grants no access to OneDrive.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Client state";
                    readonly secret: true;
                    readonly help: "A secret text of up to 128 characters that you choose and send as clientState when you create the subscription.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.microsoft.com/en-us/microsoft-365/onedrive/online-cloud-storage", "https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks", "https://learn.microsoft.com/en-us/onedrive/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow", "https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app", "https://learn.microsoft.com/en-us/graph/api/driveitem-list-children?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/driveitem-post-children?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-onedrive-tools"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/api/driveitem-list-children?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/driveitem-get?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/driveitem-search?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/driveitem-post-children?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/driveitem-delete?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/driveitem-createlink?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/driveitem-put-content?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://learn.microsoft.com/en-us/graph/change-notifications-delivery-webhooks", "https://learn.microsoft.com/en-us/graph/api/subscription-post-subscriptions?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/resources/subscription?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/subscription-update?view=graph-rest-1.0", "https://learn.microsoft.com/en-us/graph/api/subscription-delete?view=graph-rest-1.0"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "events";
            readonly needs: "events.onedrive_owner_subscription_lifecycle";
            readonly detail: "Verify callback validation, credential scope, subscription creation, actual renewal expiry, accepted delivery, and removal on the selected tenant resource.";
        }];
    };
};
export default _default;
