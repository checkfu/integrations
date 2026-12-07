declare const _default: {
    readonly format: 1;
    readonly id: "notion";
    readonly name: "Notion";
    readonly surfaces: {
        readonly webhook: {
            readonly protocol: "notion-hmac";
            readonly setup: "challenge";
        };
    };
    readonly reference: {
        readonly domain: "notion.com";
        readonly categories: readonly ["documents"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.notion.com/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/makenotion/notion-mcp-server/9a8a94cdfaaaac98fa5a7023ad76257bbd26ed3e/scripts/notion-openapi.json";
                readonly base_url: "https://api.notion.com";
                readonly headers: {
                    readonly "Notion-Version": "2025-09-03";
                };
                readonly reads: readonly ["post-search", "query-data-source"];
                readonly accepts: readonly [{
                    readonly credential: "integration_secret";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/users/me";
                    readonly account: "{name}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "verification_token";
                }];
                readonly requires: "The integration must have access to the pages that change. Comment events also need the comment read capability.";
                readonly setup: readonly ["Open your integration at app.notion.com/developers/connections and go to the Webhooks tab.", "Choose Create a subscription and enter this URL: {events_url}", "Select the event types and create the subscription.", "Notion sends a one-time verification token here. Copy it from this page.", "Back in Notion, choose Verify, paste the token, and confirm."];
                readonly handshake: {
                    readonly when: {
                        readonly method: "POST";
                        readonly body_field: "verification_token";
                        readonly exact_body: true;
                    };
                    readonly capture: {
                        readonly value: "{body.verification_token}";
                        readonly credential: "verification_token";
                        readonly field: "token";
                    };
                };
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Notion-Signature";
                    readonly header_format: "sha256={signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.type}";
                readonly event_id: "{body.id}";
                readonly event_account: "{body.workspace_id}";
                readonly field_formats: {
                    readonly id: "uuid";
                    readonly account: "uuid";
                };
                readonly types: readonly [{
                    readonly type: "page.content_updated";
                    readonly summary: "Triggered when the content of a page changes, for example adding or removing a block on the page.";
                }, {
                    readonly type: "page.created";
                    readonly summary: "Triggered when a new page is created.";
                }, {
                    readonly type: "page.deleted";
                    readonly summary: "Triggered when a page is moved to the trash.";
                }, {
                    readonly type: "page.locked";
                    readonly summary: "Triggered when a page is locked from editing.";
                }, {
                    readonly type: "page.moved";
                    readonly summary: "Triggered when a page is moved to another location.";
                }, {
                    readonly type: "page.properties_updated";
                    readonly summary: "Triggered when a page's property is updated.";
                }, {
                    readonly type: "page.undeleted";
                    readonly summary: "Triggered when a page is restored from the trash.";
                }, {
                    readonly type: "page.unlocked";
                    readonly summary: "Triggered when a page is unlocked.";
                }, {
                    readonly type: "page.permissions_updated";
                    readonly summary: "Triggered when a page's sharing or access settings change, such as sharing it to the web. Only sent to subscriptions that select it.";
                }, {
                    readonly type: "page.transcription_block.transcript_deleted";
                    readonly summary: "Triggered when a transcript is deleted from a page's transcription block.";
                }, {
                    readonly type: "database.content_updated";
                    readonly summary: "Triggered when a database's content is updated, for example adding or removing a child page. Deprecated in the 2025-09-03 API version.";
                }, {
                    readonly type: "database.created";
                    readonly summary: "Triggered when a new database is created.";
                }, {
                    readonly type: "database.deleted";
                    readonly summary: "Triggered when a database is moved to the trash.";
                }, {
                    readonly type: "database.moved";
                    readonly summary: "Triggered when a database is moved to another location.";
                }, {
                    readonly type: "database.schema_updated";
                    readonly summary: "Triggered when a database's schema is updated, for example adding or removing a database property. Deprecated in the 2025-09-03 API version.";
                }, {
                    readonly type: "database.undeleted";
                    readonly summary: "Triggered when a database is restored from the trash.";
                }, {
                    readonly type: "data_source.content_updated";
                    readonly summary: "Triggered when a data source's content is updated, for example adding or removing a child page. New in the 2025-09-03 API version.";
                }, {
                    readonly type: "data_source.created";
                    readonly summary: "Triggered when a new data source is created within an existing database. New in the 2025-09-03 API version.";
                }, {
                    readonly type: "data_source.deleted";
                    readonly summary: "Triggered when a data source is moved to the trash. New in the 2025-09-03 API version.";
                }, {
                    readonly type: "data_source.moved";
                    readonly summary: "Triggered when a data source is moved to another database. New in the 2025-09-03 API version.";
                }, {
                    readonly type: "data_source.schema_updated";
                    readonly summary: "Triggered when a data source's schema is updated, for example adding or removing a database property. New in the 2025-09-03 API version.";
                }, {
                    readonly type: "data_source.undeleted";
                    readonly summary: "Triggered when a data source is restored from the trash. New in the 2025-09-03 API version.";
                }, {
                    readonly type: "comment.created";
                    readonly summary: "Triggered when a new comment or suggested edit is added to a page or block.";
                }, {
                    readonly type: "comment.deleted";
                    readonly summary: "Triggered when a comment is deleted.";
                }, {
                    readonly type: "comment.updated";
                    readonly summary: "Triggered when a comment is edited, or when a file attached to the comment in the Notion app finishes uploading.";
                }, {
                    readonly type: "view.created";
                    readonly summary: "Triggered when a database view is created. New in the 2025-09-03 API version.";
                }, {
                    readonly type: "view.updated";
                    readonly summary: "Triggered when a database view is updated. New in the 2025-09-03 API version.";
                }, {
                    readonly type: "view.deleted";
                    readonly summary: "Triggered when a database view is deleted. New in the 2025-09-03 API version.";
                }, {
                    readonly type: "file_upload.created";
                    readonly summary: "Triggered when a file upload is created.";
                }, {
                    readonly type: "file_upload.completed";
                    readonly summary: "Triggered when a file upload completes.";
                }, {
                    readonly type: "file_upload.expired";
                    readonly summary: "Triggered when a file upload expires.";
                }, {
                    readonly type: "file_upload.upload_failed";
                    readonly summary: "Triggered when a file upload fails.";
                }];
            };
            readonly cli: readonly [{
                readonly name: "Notion CLI";
                readonly command: "ntn";
                readonly install: readonly [{
                    readonly manager: "npm";
                    readonly package: "ntn";
                    readonly version: "0.23.31";
                }];
                readonly credential: "integration_secret";
                readonly env: "NOTION_API_TOKEN";
                readonly hosts: readonly ["api.notion.com"];
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Notion";
                readonly permissions: "The pages and databases the signed-in person chooses to share. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.notion.com/mcp";
            };
            readonly integration_secret: {
                readonly type: "secret";
                readonly label: "Internal integration secret";
                readonly permissions: "Only the pages and databases shared with the integration, and only the capabilities (read, update, insert, comments) switched on for it in Notion.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Internal integration secret";
                    readonly secret: true;
                    readonly placeholder: "ntn_...";
                    readonly help: "Create an internal integration at notion.so/profile/integrations and copy its secret.";
                }];
            };
            readonly verification_token: {
                readonly type: "secret";
                readonly label: "Webhook verification token";
                readonly permissions: "Proves an event came from Notion. Grants no access to Notion.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Verification token";
                    readonly secret: true;
                    readonly help: "Notion sends this once when the subscription is created. It is captured for you.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.notion.com/", "https://www.notion.com/about", "https://www.notion.com/help", "https://www.notion.com/pricing", "https://developers.notion.com/guides/notion-api/quick-start.md", "https://developers.notion.com/reference/intro.md", "https://developers.notion.com/page/changelog", "https://www.notion-status.com", "https://notion.notion.site/Notion-s-brand-usage-guidelines-How-to-use-Notion-s-brand-in-your-marketing-689045e1761348f887a3c5c80295e00f"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.notion.com/guides/mcp/get-started-with-mcp"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.notion.com/reference/versioning", "https://developers.notion.com/reference/get-self", "https://developers.notion.com/reference/authentication", "https://developers.notion.com/reference/post-search.md", "https://developers.notion.com/reference/query-a-data-source.md", "https://raw.githubusercontent.com/makenotion/notion-mcp-server/9a8a94cdfaaaac98fa5a7023ad76257bbd26ed3e/scripts/notion-openapi.json"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.notion.com/reference/webhooks", "https://developers.notion.com/reference/webhooks-events-delivery"];
            };
            readonly cli: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.notion.com/cli/get-started/overview", "https://developers.notion.com/cli/get-started/installation", "https://developers.notion.com/cli/get-started/authentication", "https://developers.notion.com/cli/guides/api-requests", "https://developers.notion.com/cli/reference/commands.md", "https://developers.notion.com/guides/connections-and-tokens/personal-access-tokens.md"];
            };
        };
    };
};
export default _default;
