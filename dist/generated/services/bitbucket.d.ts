declare const _default: {
    readonly format: 1;
    readonly id: "bitbucket";
    readonly name: "Bitbucket Cloud";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "bitbucket.org";
        readonly categories: readonly ["code-hosting"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.atlassian.com/v2/mcp";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly basic: {
                            readonly username: "{email}";
                            readonly password: "{token}";
                        };
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://api.bitbucket.org/swagger.json";
                readonly document_base_url: "https://api.bitbucket.org/2.0";
                readonly document_operations: readonly ["get_user"];
                readonly base_url: "https://api.bitbucket.org";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "consumer";
                }];
                readonly check: {
                    readonly request: "GET /2.0/user";
                    readonly account: "{display_name}";
                };
            };
            readonly poll: readonly [{
                readonly id: "updated_pull_requests";
                readonly summary: "Read changed pull request IDs, titles, states and timestamps from one Bitbucket Cloud repository.";
                readonly credential: "api_token";
                readonly request: "GET /2.0/repositories/{workspace}/{repo_slug}/pullrequests";
                readonly inputs: readonly [{
                    readonly id: "workspace";
                    readonly label: "Workspace slug";
                    readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$";
                }, {
                    readonly id: "repo_slug";
                    readonly label: "Repository slug";
                    readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_.-]*$";
                }];
                readonly query: {
                    readonly sort: "updated_on";
                    readonly pagelen: 10;
                    readonly fields: "next,values.id,values.updated_on,values.title,values.state";
                };
                readonly page_size_parameter: "pagelen";
                readonly minimum_page_size: 10;
                readonly items: "values";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "updated_on";
                };
                readonly cursor: {
                    readonly kind: "watermark";
                    readonly parameter: "q";
                    readonly page_parameter: "page";
                    readonly precision_ms: 1;
                    readonly value_template: "updated_on >= {watermark}";
                    readonly next: {
                        readonly link_field: "next";
                    };
                };
                readonly examples: readonly [{
                    readonly source: "https://api.bitbucket.org/2.0/repositories/atlassian/aui/pullrequests?q=updated_on%20%3E%3D%202014-01-01T00%3A00%3A00.000Z&sort=updated_on&pagelen=10&fields=next%2Cvalues.id%2Cvalues.updated_on%2Cvalues.title%2Cvalues.state";
                    readonly inputs: {
                        readonly workspace: "atlassian";
                        readonly repo_slug: "aui";
                    };
                    readonly host: "api.bitbucket.org";
                    readonly request: {
                        readonly url: "https://api.bitbucket.org/2.0/repositories/atlassian/aui/pullrequests?sort=updated_on&pagelen=10&fields=next%2Cvalues.id%2Cvalues.updated_on%2Cvalues.title%2Cvalues.state&q=updated_on+%3E%3D+2014-01-03T03%3A18%3A10.970Z";
                    };
                    readonly start: "2014-01-03T03:18:10.971Z";
                    readonly body: {
                        readonly values: readonly [{
                            readonly id: 552;
                            readonly state: "MERGED";
                            readonly updated_on: "2014-01-03T03:18:10.969589+00:00";
                        }];
                        readonly next: "https://api.bitbucket.org/2.0/repositories/atlassian/aui/pullrequests?page=2";
                    };
                }];
            }];
            readonly events: {
                readonly examples: readonly [{
                    readonly name: "Documented HMAC and unsigned delivery headers";
                    readonly source: "https://support.atlassian.com/bitbucket-cloud/docs/manage-webhooks/#Validating-webhook-deliveries";
                    readonly at: "2026-12-09T00:00:00Z";
                    readonly secret: "It's a Secret to Everybody";
                    readonly headers: {
                        readonly "x-hub-signature": "sha256=c48e50b1d349b665dd7bf48bd243f22d5a22758c3f86714f0774aac3cab8fc5e";
                        readonly "x-event-key": "repo:push";
                        readonly "x-request-uuid": "00000000-0000-4000-8000-000000000001";
                    };
                    readonly body: "{\"hello\":\"world\",\"webhook\":\"secret\"}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: null;
                        readonly id: null;
                        readonly account: null;
                        readonly claimed: {
                            readonly event: "repo:push";
                            readonly id: "00000000-0000-4000-8000-000000000001";
                        };
                        readonly payload: {
                            readonly hello: "world";
                            readonly webhook: "secret";
                        };
                    };
                }];
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "Repository administrator, the only users who can create a webhook on a repository. A repository allows up to 50 webhooks.";
                readonly setup: readonly ["In the repository, open Repository settings, then Webhooks under Workflow, and choose Add webhook.", "Enter a title.", "URL: {events_url}", "Enter the secret. Bitbucket cannot show it again once the webhook is saved.", "Choose the triggers to send (the default is Repository push) and save."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Hub-Signature";
                    readonly header_format: "sha256={signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{header.X-Event-Key}";
                readonly event_id: "{header.X-Request-UUID}";
                readonly subscribe: {
                    readonly credential: "api_token";
                    readonly request: "POST /2.0/repositories/{workspace}/{repo_slug}/hooks";
                    readonly inputs: readonly [{
                        readonly id: "workspace";
                        readonly label: "Workspace";
                        readonly help: "The workspace ID (slug), as in bitbucket.org/WORKSPACE/repository.";
                    }, {
                        readonly id: "repo_slug";
                        readonly label: "Repository slug";
                        readonly help: "The repository's slug, as in bitbucket.org/workspace/REPOSITORY.";
                    }];
                    readonly body: {
                        readonly url: "{events_url}";
                        readonly active: true;
                        readonly secret: "{secret}";
                        readonly events: "{types}";
                    };
                    readonly secret: {
                        readonly generate: true;
                    };
                    readonly id: "{uuid}";
                    readonly unsubscribe: "DELETE /2.0/repositories/{workspace}/{repo_slug}/hooks/{subscription_id}";
                    readonly response_callback_url: "url";
                    readonly response_events: "events";
                    readonly expect: {
                        readonly active: true;
                        readonly secret_set: true;
                        readonly subject_type: "repository";
                    };
                    readonly response_example: {
                        readonly source: "https://developer.atlassian.com/cloud/bitbucket/rest/api-group-repositories/#api-repositories-workspace-repo-slug-hooks-post";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["issue:comment_created"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.bitbucket.org/2.0/repositories/example-workspace/sample/hooks";
                            readonly inputs: {
                                readonly workspace: "example-workspace";
                                readonly repo_slug: "sample";
                            };
                            readonly secret: "fixture-signing-secret";
                            readonly body: {
                                readonly url: "https://example.com/webhooks";
                                readonly active: true;
                                readonly secret: "fixture-signing-secret";
                                readonly events: readonly ["issue:comment_created"];
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.bitbucket.org/2.0/repositories/example-workspace/sample/hooks/%7B696f7f3c-109a-45cf-9e61-8a4c3ca0b2cb%7D";
                        };
                        readonly body: {
                            readonly uuid: "{696f7f3c-109a-45cf-9e61-8a4c3ca0b2cb}";
                            readonly url: "https://example.com/webhooks";
                            readonly subject_type: "repository";
                            readonly active: true;
                            readonly events: readonly ["issue:comment_created"];
                            readonly secret_set: true;
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "repo:push";
                    readonly summary: "Commits are pushed to a repository.";
                }, {
                    readonly type: "repo:fork";
                    readonly summary: "A repository is forked.";
                }, {
                    readonly type: "repo:updated";
                    readonly summary: "The name, description, website, or language is changed in repository settings.";
                }, {
                    readonly type: "repo:transfer";
                    readonly summary: "A repository transfer is accepted.";
                }, {
                    readonly type: "repo:commit_comment_created";
                    readonly summary: "Someone comments on a commit.";
                }, {
                    readonly type: "repo:commit_status_created";
                    readonly summary: "A build or CI system attaches a new status to a pushed commit.";
                }, {
                    readonly type: "repo:commit_status_updated";
                    readonly summary: "A build or CI system changes an existing commit status.";
                }, {
                    readonly type: "repo:deleted";
                    readonly summary: "A repository is hard deleted, which can take up to 30 days after the deletion.";
                }, {
                    readonly type: "issue:created";
                    readonly summary: "An issue is created in a repository.";
                }, {
                    readonly type: "issue:updated";
                    readonly summary: "An issue is updated.";
                }, {
                    readonly type: "issue:comment_created";
                    readonly summary: "Someone comments on an issue.";
                }, {
                    readonly type: "pullrequest:created";
                    readonly summary: "A pull request is created.";
                }, {
                    readonly type: "pullrequest:updated";
                    readonly summary: "A pull request is updated.";
                }, {
                    readonly type: "pullrequest:changes_request_created";
                    readonly summary: "A change request is added to a pull request.";
                }, {
                    readonly type: "pullrequest:changes_request_removed";
                    readonly summary: "A change request is removed from a pull request.";
                }, {
                    readonly type: "pullrequest:approved";
                    readonly summary: "A pull request is approved.";
                }, {
                    readonly type: "pullrequest:unapproved";
                    readonly summary: "An approval is removed from a pull request.";
                }, {
                    readonly type: "pullrequest:fulfilled";
                    readonly summary: "A pull request is merged.";
                }, {
                    readonly type: "pullrequest:rejected";
                    readonly summary: "A pull request is declined.";
                }, {
                    readonly type: "pullrequest:comment_created";
                    readonly summary: "Someone comments on a pull request.";
                }, {
                    readonly type: "pullrequest:comment_updated";
                    readonly summary: "A pull request comment is edited; repeated edits in a short window may send only one event.";
                }, {
                    readonly type: "pullrequest:comment_deleted";
                    readonly summary: "A pull request comment is deleted.";
                }, {
                    readonly type: "pullrequest:comment_resolved";
                    readonly summary: "A pull request comment is resolved.";
                }, {
                    readonly type: "pullrequest:comment_reopened";
                    readonly summary: "A pull request comment is reopened.";
                }, {
                    readonly type: "pipeline:span_created";
                    readonly summary: "A pipeline run completes and an OpenTelemetry trace is created.";
                }];
            };
        };
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Atlassian API token";
                readonly permissions: "Set when the token is created: Bitbucket API tokens must have scopes. It acts as the Atlassian account that created it.";
                readonly fields: readonly [{
                    readonly id: "email";
                    readonly label: "Atlassian account email";
                    readonly placeholder: "you@example.com";
                    readonly help: "The email address of the Atlassian account that owns the token.";
                }, {
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Create an API token with the scopes the agent needs, including the webhook scopes to create webhooks.";
                }];
            };
            readonly consumer: {
                readonly type: "oauth";
                readonly label: "Sign in with your OAuth consumer";
                readonly permissions: "Set on the OAuth consumer itself: Bitbucket ignores the scope requested at sign-in and uses the permissions chosen on the consumer.";
                readonly authorization_url: "https://bitbucket.org/site/oauth2/authorize";
                readonly token_url: "https://bitbucket.org/site/oauth2/access_token";
                readonly scopes: readonly [];
                readonly client_auth: "client_secret_basic";
                readonly client: {
                    readonly setup: readonly ["In Bitbucket, open your profile avatar, choose the workspace, then Settings, then Workspace settings.", "Under Apps and features, select OAuth consumers, then Add consumer.", "Enter a name. Set the callback URL to {redirect_url}", "Choose the permissions the agent should have, including Webhooks if it will create webhooks, and save.", "Expand the consumer, then copy its key and secret into the boxes below."];
                };
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret";
                readonly permissions: "Proves an event came from Bitbucket. Grants no access to Bitbucket.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                    readonly help: "A random string of text with high entropy. Enter the same value in Bitbucket's webhook form. Bitbucket cannot show it again once the webhook is saved.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://bitbucket.org/product", "https://www.atlassian.com/legal/trademark", "https://atlassian.design/foundations/logos", "https://developer.atlassian.com/cloud/bitbucket/index.md", "https://www.atlassian.com/software/bitbucket/pricing", "https://support.atlassian.com/bitbucket-cloud/"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://support.atlassian.com/bitbucket-cloud/docs/manage-webhooks/", "https://support.atlassian.com/bitbucket-cloud/docs/event-payloads/", "https://api.bitbucket.org/swagger.json"];
                readonly quote: "The signature will be the HMAC of the body using the hash specified in method.";
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://api.bitbucket.org/swagger.json", "https://support.atlassian.com/bitbucket-cloud/docs/using-api-tokens/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://support.atlassian.com/atlassian-ai-gateway/docs/supported-tools/", "https://support.atlassian.com/atlassian-ai-gateway/docs/configure-authentication-via-api-token/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://support.atlassian.com/bitbucket-cloud/docs/use-oauth-on-bitbucket-cloud/", "https://support.atlassian.com/bitbucket-cloud/docs/using-api-tokens/"];
            };
            readonly poll: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developer.atlassian.com/cloud/bitbucket/rest/api-group-pullrequests/#api-repositories-workspace-repo-slug-pullrequests-get", "https://developer.atlassian.com/cloud/bitbucket/rest/intro/#filtering", "https://developer.atlassian.com/cloud/bitbucket/rest/intro/#pagination", "https://developer.atlassian.com/cloud/bitbucket/changelog/#added-bearer-authentication-support-for-api-tokens"];
                readonly quote: "read:pullrequest:bitbucket";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "poll";
            readonly needs: "poll.bitbucket_private_repository_receipt";
            readonly detail: "Two ascending pages of Atlassian's public AUI pull requests were observed with the documented filter and projection. A private repository receipt using a scoped API token remains pending.";
        }];
    };
};
export default _default;
