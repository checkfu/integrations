declare const _default: {
    readonly format: 1;
    readonly id: "figma";
    readonly name: "Figma";
    readonly reference: {
        readonly domain: "figma.com";
        readonly categories: readonly ["design"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://{version.mcp}/mcp";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/figma/rest-api-spec/refs/heads/main/openapi/openapi.yaml";
                readonly document_operations: readonly ["getMe"];
                readonly base_url: "https://{version.api}";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "X-Figma-Token";
                        readonly value: "{token}";
                    };
                }, {
                    readonly credential: "oauth_app";
                }];
                readonly check: {
                    readonly request: "GET /v1/me";
                    readonly account: "{handle}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_passcode";
                }];
                readonly requires: "A personal access token or OAuth sign-in with the webhooks:write scope, held by someone Figma lets create a webhook where the events come from: a team admin for a team, or anyone with Can edit permission on the folder or file. Figma allows 20 webhooks for each team, 5 for each folder and 3 for each file.";
                readonly setup: readonly ["Choose a passcode of up to 100 characters and enter it in the box below.", "Figma has no interface for webhooks. Create one through its API: send POST https://api.figma.com/v2/webhooks with a JSON body, using a personal access token or OAuth sign-in that has the webhooks:write scope.", "In the body set event_type to one of FILE_UPDATE, FILE_DELETE, FILE_VERSION_UPDATE, LIBRARY_PUBLISH, FILE_COMMENT or DEV_MODE_STATUS_UPDATE; context to team, project (Figma's word here for a folder) or file; context_id to the id of that team, folder or file; and passcode to the passcode you chose.", "Set endpoint in the same body to: {events_url}", "A webhook triggers on one event type, so create one for each type you want. A FILE_UPDATE webhook also receives FILE_DELETE.", "Figma sends a PING to the address as soon as a webhook is created. If nothing arrives, the webhook requests operation (GET /v2/webhooks/:webhook_id/requests) lists the deliveries of the last week and the answers they got."];
                readonly subscribe: {
                    readonly credential: "token";
                    readonly request: "POST /v2/webhooks";
                    readonly types_as: "single";
                    readonly require_events: true;
                    readonly inputs: readonly [{
                        readonly id: "context";
                        readonly label: "Where the webhook is attached";
                        readonly help: "One of team, project (Figma's word for a folder) or file.";
                        readonly placeholder: "team";
                        readonly pattern: "^(team|project|file)$";
                    }, {
                        readonly id: "context_id";
                        readonly label: "Id of that team, folder or file";
                    }];
                    readonly secret: {
                        readonly generate: {
                            readonly max_length: 100;
                        };
                    };
                    readonly body: {
                        readonly context: "{context}";
                        readonly context_id: "{context_id}";
                        readonly endpoint: "{events_url}";
                        readonly event_type: "{types}";
                        readonly passcode: "{secret}";
                        readonly status: "PAUSED";
                    };
                    readonly id: "{id}";
                    readonly response_callback_url: "endpoint";
                    readonly response_events: "event_type";
                    readonly response_events_format: "single";
                    readonly activate: {
                        readonly request: "PUT /v2/webhooks/{subscription_id}";
                        readonly body: {
                            readonly status: "ACTIVE";
                        };
                        readonly create_expect: {
                            readonly status: "PAUSED";
                        };
                        readonly expect: {
                            readonly status: "ACTIVE";
                        };
                        readonly response_id: "id";
                        readonly response_callback_url: "endpoint";
                    };
                    readonly unsubscribe: "DELETE /v2/webhooks/{subscription_id}";
                    readonly unsubscribe_response_id: "id";
                    readonly response_example: {
                        readonly source: "https://raw.githubusercontent.com/figma/rest-api-spec/refs/heads/main/openapi/openapi.yaml";
                        readonly request_url: "https://example.com/incoming";
                        readonly request_events: readonly ["FILE_UPDATE"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.figma.com/v2/webhooks";
                            readonly settings: {
                                readonly version: "common";
                            };
                            readonly inputs: {
                                readonly context: "file";
                                readonly context_id: "file-fixture";
                            };
                            readonly secret: "fixture-passcode";
                            readonly body: {
                                readonly context: "file";
                                readonly context_id: "file-fixture";
                                readonly endpoint: "https://example.com/incoming";
                                readonly event_type: "FILE_UPDATE";
                                readonly passcode: "fixture-passcode";
                                readonly status: "PAUSED";
                            };
                        };
                        readonly activation: {
                            readonly source: "https://developers.figma.com/docs/rest-api/webhooks-endpoints/#put-webhook";
                            readonly request: {
                                readonly method: "PUT";
                                readonly url: "https://api.figma.com/v2/webhooks/22";
                                readonly body: {
                                    readonly status: "ACTIVE";
                                };
                            };
                            readonly body: {
                                readonly id: "22";
                                readonly status: "ACTIVE";
                                readonly endpoint: "https://example.com/incoming";
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.figma.com/v2/webhooks/22";
                        };
                        readonly cleanup_response: {
                            readonly source: "https://developers.figma.com/docs/rest-api/webhooks-endpoints/#delete-webhook";
                            readonly status: 200;
                            readonly body: {
                                readonly id: "22";
                            };
                        };
                        readonly body: {
                            readonly id: "22";
                            readonly event_type: "FILE_UPDATE";
                            readonly context: "FILE";
                            readonly context_id: "file-fixture";
                            readonly team_id: "";
                            readonly plan_api_id: "organization-fixture";
                            readonly status: "PAUSED";
                            readonly client_id: null;
                            readonly passcode: "fixture-passcode";
                            readonly endpoint: "https://example.com/incoming";
                            readonly description: null;
                        };
                    };
                };
                readonly verify: {
                    readonly type: "token";
                    readonly body_field: "passcode";
                };
                readonly event_type: "{body.event_type}";
                readonly ignore_types: readonly ["PING"];
                readonly types: readonly [{
                    readonly type: "FILE_UPDATE";
                    readonly summary: "Triggers within 30 minutes of editing inactivity in a file.";
                }, {
                    readonly type: "FILE_DELETE";
                    readonly summary: "Triggers whenever a file has been deleted. A FILE_UPDATE webhook receives it too. It does not trigger on all files within a folder, if the folder is deleted.";
                }, {
                    readonly type: "FILE_VERSION_UPDATE";
                    readonly summary: "Triggers whenever a user creates a named version in the version history of a file.";
                }, {
                    readonly type: "LIBRARY_PUBLISH";
                    readonly summary: "Triggers whenever a library file is published. One publication may arrive as several events, one for each type of published library asset.";
                }, {
                    readonly type: "FILE_COMMENT";
                    readonly summary: "Triggers whenever a user comments on a file.";
                }, {
                    readonly type: "DEV_MODE_STATUS_UPDATE";
                    readonly summary: "Triggers whenever the Dev Mode status changes for a layer in a file.";
                }];
            };
            readonly cli: readonly [{
                readonly name: "Figma Code Connect CLI";
                readonly command: "figma";
                readonly install: readonly [{
                    readonly manager: "npm";
                    readonly package: "@figma/code-connect";
                    readonly version: "2.1.1";
                }];
                readonly credential: "token";
                readonly env: "FIGMA_ACCESS_TOKEN";
                readonly hosts: readonly ["api.figma.com"];
            }];
        };
        readonly settings: readonly [{
            readonly id: "version";
            readonly label: "Version";
            readonly choices: readonly [{
                readonly value: "common";
                readonly label: "Figma";
                readonly hosts: {
                    readonly api: "api.figma.com";
                    readonly mcp: "mcp.figma.com";
                };
            }, {
                readonly value: "government";
                readonly label: "Figma for Government";
                readonly hosts: {
                    readonly api: "api.figma-gov.com";
                    readonly mcp: "mcp.figma-gov.com";
                };
            }];
        }];
        readonly gaps: readonly [{
            readonly surface: "settings";
            readonly needs: "settings.choices";
            readonly detail: "Figma for Government gives no sign-in page address for an OAuth app, only the API and MCP addresses, so with that version chosen the own-app sign-in still sends people to www.figma.com/oauth. The event setup steps and the Code Connect command-line tool also still name api.figma.com.";
        }, {
            readonly surface: "events";
            readonly needs: "webhook.activation_delivery";
            readonly detail: "Managed delivery needs the vendor PING and retry contract and a credential-scoped test of activating a paused registration.";
        }];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Figma";
                readonly permissions: "The Figma files the signed-in person can already open, read and, where their seat and file access allow, changed through the MCP tools. This sign-in works on the MCP server only, not on the API. Figma says only clients listed in its MCP catalog can connect to the server, so Figma may refuse this sign-in for a client it has not listed.";
                readonly discover: "https://{version.mcp}/mcp";
                readonly client: {
                    readonly setup: readonly ["Figma's MCP server accepts only apps listed in the Figma MCP catalog. Enter the client ID of an app Figma has listed."];
                };
            };
            readonly token: {
                readonly type: "secret";
                readonly label: "Personal access token";
                readonly permissions: "Access to Figma through the API as the person who generated the token, limited to the scopes chosen when it was created. Scopes never add to what that person can open in Figma. This token works on the API only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "In Figma, open Settings from the account menu in the file browser, select the Security tab and choose Generate new token under Personal access tokens. Set the expiration and scopes, and include current_user:read so the connection can be checked. Figma shows the token once.";
                }];
            };
            readonly oauth_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your own Figma OAuth app";
                readonly permissions: "Access to Figma through the API as the person who signs in: reading files, their metadata, versions, comments, dev resources, published components and styles, folders and webhooks, and writing comments, reactions, dev resources and webhooks. Scopes never add to what that person can open in Figma. A draft app signs in only its creator and the plan's admins, and a private app only people in the team or organization it belongs to. This sign-in works on the API only.";
                readonly authorization_url: "https://www.figma.com/oauth";
                readonly token_url: "https://{version.api}/v1/oauth/token";
                readonly refresh: {
                    readonly url: "https://{version.api}/v1/oauth/refresh";
                };
                readonly client_auth: "client_secret_basic";
                readonly scopes: readonly ["current_user:read", "file_comments:read", "file_comments:write", "file_content:read", "file_dev_resources:read", "file_dev_resources:write", "file_metadata:read", "file_versions:read", "folder_metadata:read", "folders:read", "library_assets:read", "library_content:read", "team_library_content:read", "webhooks:read", "webhooks:write"];
                readonly client: {
                    readonly setup: readonly ["Go to figma.com/developers/apps and click Create a new app. Enter a name, select the team or organization the app belongs to, and click Create.", "Copy the Client ID and Client Secret into the boxes below. Figma shows the secret only this once.", "In the app's configuration, on the OAuth credentials page, click Add a redirect URL and add: {redirect_url}", "On the OAuth scopes page, select: current_user:read, file_comments:read, file_comments:write, file_content:read, file_dev_resources:read, file_dev_resources:write, file_metadata:read, file_versions:read, folder_metadata:read, folders:read, library_assets:read, library_content:read, team_library_content:read, webhooks:read and webhooks:write.", "On the Publish page keep the app private, which is the default. Figma says the operations that need folders:read cannot be used with public apps, and it reviews a public app before it can sign anyone in.", "Add the logo and description Figma asks for, review the scopes, and click Publish. Until then the app is a draft, and only you and your plan's admins can sign in with it."];
                };
            };
            readonly webhook_passcode: {
                readonly type: "secret";
                readonly label: "Webhook passcode";
                readonly permissions: "Shows that an event came from a Figma webhook created with this passcode. Grants no access to Figma. Figma does not sign its deliveries: it sends the passcode itself inside every one, so anyone who learns the passcode can send events that are accepted.";
                readonly fields: readonly [{
                    readonly id: "passcode";
                    readonly label: "Webhook passcode";
                    readonly secret: true;
                    readonly help: "Any long random text of up to 100 characters, chosen by you. Give the same value as the passcode when you create the webhook. Figma never shows it again: reading a webhook back through the API returns an empty passcode.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.figma.com/", "https://www.figma.com/using-the-figma-brand/"];
            };
            readonly mcp: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/", "https://developers.figma.com/docs/rest-api/scopes/", "https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/figma/rest-api-spec/refs/heads/main/openapi/openapi.yaml", "https://developers.figma.com/docs/rest-api/", "https://developers.figma.com/docs/rest-api/personal-access-tokens/", "https://developers.figma.com/docs/rest-api/oauth-apps/", "https://developers.figma.com/docs/rest-api/users-endpoints/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.figma.com/docs/rest-api/personal-access-tokens/", "https://developers.figma.com/docs/rest-api/authentication/", "https://developers.figma.com/docs/rest-api/scopes/", "https://developers.figma.com/docs/rest-api/oauth-apps/", "https://developers.figma.com/docs/rest-api/folders-endpoints/"];
            };
            readonly events: {
                readonly read: "2026-12-09";
                readonly from: readonly ["https://developers.figma.com/docs/rest-api/webhooks-security/", "https://developers.figma.com/docs/rest-api/webhooks-events/", "https://developers.figma.com/docs/rest-api/webhooks/", "https://developers.figma.com/docs/rest-api/webhooks-endpoints/", "https://developers.figma.com/docs/rest-api/webhooks-types/", "https://raw.githubusercontent.com/figma/rest-api-spec/refs/heads/main/openapi/openapi.yaml"];
            };
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://help.figma.com/hc/en-us/articles/22932461365015-Figma-for-Government", "https://developers.figma.com/docs/rest-api/", "https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/"];
            };
            readonly cli: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.figma.com/docs/code-connect/quickstart-guide/"];
            };
        };
    };
};
export default _default;
