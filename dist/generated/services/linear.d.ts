declare const _default: {
    readonly format: 1;
    readonly id: "linear";
    readonly name: "Linear";
    readonly surfaces: {
        readonly webhook: {
            readonly protocol: "linear-hmac";
            readonly setup: "import";
        };
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 4000;
        };
    };
    readonly reference: {
        readonly domain: "linear.app";
        readonly categories: readonly ["issue-tracking"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.linear.app/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "graphql";
                readonly url: "https://api.linear.app/graphql";
                readonly base_url: "https://api.linear.app";
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "{token}";
                    };
                }];
                readonly check: {
                    readonly request: "POST /graphql";
                    readonly body: {
                        readonly query: "{ viewer { id } }";
                    };
                    readonly account: "{data.viewer.id}";
                };
            };
            readonly channel: {
                readonly shared_conversation: {
                    readonly organization: "data.organization.id";
                    readonly viewer: "data.viewer.id";
                    readonly space: "data.issue.id";
                    readonly check: {
                        readonly credential: "api_key";
                        readonly request: "POST /graphql";
                        readonly static_body: {
                            readonly query: "query($issue: String!) { viewer { id } organization { id } issue(id: $issue) { id } }";
                        };
                        readonly body: {
                            readonly variables: {
                                readonly issue: "{address.space}";
                            };
                        };
                    };
                };
                readonly messages: readonly [{
                    readonly event: "Comment.create";
                    readonly kind: "shared";
                    readonly when: {
                        readonly "{body.actor.type}": "user";
                    };
                    readonly id: "{body.data.id}";
                    readonly space: "{body.data.issueId}";
                    readonly sender: "{body.actor.id}";
                    readonly text: "{body.data.body}";
                }];
                readonly reply: {
                    readonly credential: "api_key";
                    readonly request: "POST /graphql";
                    readonly static_body: {
                        readonly query: "mutation($input: CommentCreateInput!) { commentCreate(input: $input) { success comment { id } } }";
                    };
                    readonly body: {
                        readonly variables: {
                            readonly input: {
                                readonly issueId: "{address.space}";
                                readonly body: "{text}";
                            };
                        };
                    };
                    readonly expect: {
                        readonly "data.commentCreate.success": true;
                    };
                    readonly id: "{body.data.commentCreate.comment.id}";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "signing_secret";
                }];
                readonly requires: "A workspace admin, or an OAuth app with the admin scope.";
                readonly setup: readonly ["In Linear, open Settings, then API, and choose New webhook.", "URL: {events_url}", "Give it a label, choose the teams and the kinds of data to send, and save.", "Open the new webhook and copy its signing secret into the box below."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "Linear-Signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                    readonly timestamp: {
                        readonly value: "{body.webhookTimestamp}";
                        readonly unit: "ms";
                        readonly tolerance_seconds: 60;
                    };
                };
                readonly event_type: "{body.type}.{body.action}";
                readonly event_id: "{header.Linear-Delivery}";
                readonly event_id_from: "signed_body_without_timestamp";
                readonly event_account: "{body.organizationId}";
                readonly field_formats: {
                    readonly account: "uuid";
                };
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Linear";
                readonly permissions: "What the signed-in person can see and do in Linear. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.linear.app/mcp";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Personal API key";
                readonly permissions: "Everything the key's owner can do in Linear, unless the key was created with narrower access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal API key";
                    readonly secret: true;
                    readonly placeholder: "lin_api_...";
                    readonly help: "Create one in Linear's settings.";
                }];
            };
            readonly signing_secret: {
                readonly type: "secret";
                readonly label: "Webhook signing secret";
                readonly permissions: "Proves an event came from Linear. Grants no access to Linear.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Signing secret";
                    readonly secret: true;
                    readonly help: "Shown on the webhook's detail page in Linear after you create it.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://linear.app", "https://linear.app/brand", "https://linear.app/docs", "https://linear.app/developers.md", "https://linear.app/pricing", "https://linear.app/changelog.md", "https://linear.app/contact.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://linear.app/docs/mcp"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://linear.app/developers/graphql"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://linear.app/developers/webhooks"];
            };
            readonly channel: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://linear.app/developers/webhooks", "https://linear.app/developers/graphql"];
            };
        };
    };
};
export default _default;
