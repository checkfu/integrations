declare const _default: {
    readonly format: 1;
    readonly id: "gitlab";
    readonly name: "GitLab";
    readonly reference: {
        readonly domain: "gitlab.com";
        readonly categories: readonly ["code-hosting"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://{host}/api/v4/mcp";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }, {
                    readonly credential: "fine_grained_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/openapi/openapi_v3.yaml";
                readonly base_url: "https://{host}";
                readonly writes: readonly ["getApiV4ProjectsIdMergeRequestsMergeRequestIidMergeRef"];
                readonly accepts: readonly [{
                    readonly credential: "fine_grained_token";
                    readonly send: {
                        readonly header: "PRIVATE-TOKEN";
                        readonly value: "{token}";
                    };
                }, {
                    readonly credential: "legacy_token";
                    readonly send: {
                        readonly header: "PRIVATE-TOKEN";
                        readonly value: "{token}";
                    };
                }, {
                    readonly credential: "app";
                }];
                readonly check: {
                    readonly request: "GET /api/v4/user";
                    readonly account: "{username}";
                };
            };
            readonly poll: readonly [{
                readonly id: "updated_issues";
                readonly summary: "Project issues updated after setup";
                readonly credential: "fine_grained_token";
                readonly request: "GET /api/v4/projects/{project_id}/issues";
                readonly inputs: readonly [{
                    readonly id: "project_id";
                    readonly label: "Numeric project ID";
                    readonly pattern: "^[0-9]+$";
                }];
                readonly page_size_parameter: "per_page";
                readonly query: {
                    readonly order_by: "updated_at";
                    readonly sort: "asc";
                    readonly per_page: 100;
                };
                readonly items: "";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "updated_at";
                };
                readonly cursor: {
                    readonly parameter: "updated_after";
                    readonly page_parameter: "page";
                    readonly precision_ms: 1;
                };
                readonly examples: readonly [{
                    readonly source: "https://docs.gitlab.com/api/issues/#list-project-issues";
                    readonly inputs: {
                        readonly project_id: "4";
                    };
                    readonly settings: {
                        readonly host: "gitlab.com";
                    };
                    readonly host: "gitlab.com";
                    readonly start: "2016-01-04T15:31:47.176Z";
                    readonly body: readonly [{
                        readonly id: 41;
                        readonly updated_at: "2016-01-04T15:31:46.176Z";
                    }];
                }];
            }, {
                readonly id: "updated_merge_requests";
                readonly summary: "Project merge requests updated after setup";
                readonly credential: "legacy_token";
                readonly request: "GET /api/v4/projects/{project_id}/merge_requests";
                readonly inputs: readonly [{
                    readonly id: "project_id";
                    readonly label: "Numeric project ID";
                    readonly pattern: "^[0-9]+$";
                }];
                readonly page_size_parameter: "per_page";
                readonly query: {
                    readonly order_by: "updated_at";
                    readonly sort: "asc";
                    readonly per_page: 100;
                    readonly scope: "all";
                };
                readonly items: "";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "updated_at";
                };
                readonly cursor: {
                    readonly parameter: "updated_after";
                    readonly page_parameter: "page";
                    readonly precision_ms: 1;
                };
                readonly examples: readonly [{
                    readonly source: "https://docs.gitlab.com/api/merge_requests/#list-project-merge-requests";
                    readonly inputs: {
                        readonly project_id: "1";
                    };
                    readonly settings: {
                        readonly host: "gitlab.com";
                    };
                    readonly host: "gitlab.com";
                    readonly start: "2017-04-29T08:46:00.001Z";
                    readonly body: readonly [{
                        readonly id: 1;
                        readonly updated_at: "2017-04-29T08:46:00Z";
                    }];
                }];
            }, {
                readonly id: "updated_pipelines";
                readonly summary: "Project pipelines updated after setup";
                readonly credential: "legacy_token";
                readonly request: "GET /api/v4/projects/{project_id}/pipelines";
                readonly inputs: readonly [{
                    readonly id: "project_id";
                    readonly label: "Numeric project ID";
                    readonly pattern: "^[0-9]+$";
                }];
                readonly page_size_parameter: "per_page";
                readonly query: {
                    readonly order_by: "updated_at";
                    readonly sort: "asc";
                    readonly per_page: 100;
                };
                readonly items: "";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "updated_at";
                };
                readonly cursor: {
                    readonly parameter: "updated_after";
                    readonly page_parameter: "page";
                    readonly precision_ms: 1;
                };
                readonly examples: readonly [{
                    readonly source: "https://docs.gitlab.com/api/pipelines/#list-project-pipelines";
                    readonly inputs: {
                        readonly project_id: "1";
                    };
                    readonly settings: {
                        readonly host: "gitlab.com";
                    };
                    readonly host: "gitlab.com";
                    readonly start: "2016-08-11T11:32:35.170Z";
                    readonly body: readonly [{
                        readonly id: 47;
                        readonly updated_at: "2016-08-11T11:32:35.169Z";
                    }];
                }];
            }, {
                readonly id: "updated_deployments";
                readonly summary: "Project deployments updated after setup";
                readonly credential: "legacy_token";
                readonly request: "GET /api/v4/projects/{project_id}/deployments";
                readonly inputs: readonly [{
                    readonly id: "project_id";
                    readonly label: "Numeric project ID";
                    readonly pattern: "^[0-9]+$";
                }];
                readonly page_size_parameter: "per_page";
                readonly query: {
                    readonly order_by: "updated_at";
                    readonly sort: "asc";
                    readonly per_page: 100;
                };
                readonly items: "";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "updated_at";
                };
                readonly cursor: {
                    readonly parameter: "updated_after";
                    readonly page_parameter: "page";
                    readonly precision_ms: 1;
                };
                readonly examples: readonly [{
                    readonly source: "https://docs.gitlab.com/api/deployments/#list-project-deployments";
                    readonly inputs: {
                        readonly project_id: "1";
                    };
                    readonly settings: {
                        readonly host: "gitlab.com";
                    };
                    readonly host: "gitlab.com";
                    readonly start: "2016-08-11T07:38:12.415Z";
                    readonly body: readonly [{
                        readonly id: 41;
                        readonly updated_at: "2016-08-11T07:38:12.414Z";
                    }];
                }];
            }, {
                readonly id: "updated_group_issues";
                readonly summary: "Group issues updated after setup";
                readonly credential: "legacy_token";
                readonly request: "GET /api/v4/groups/{group_id}/issues";
                readonly inputs: readonly [{
                    readonly id: "group_id";
                    readonly label: "Numeric group ID";
                    readonly pattern: "^[0-9]+$";
                }];
                readonly page_size_parameter: "per_page";
                readonly query: {
                    readonly order_by: "updated_at";
                    readonly sort: "asc";
                    readonly per_page: 100;
                    readonly scope: "all";
                };
                readonly items: "";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "updated_at";
                };
                readonly cursor: {
                    readonly parameter: "updated_after";
                    readonly page_parameter: "page";
                    readonly precision_ms: 1;
                };
                readonly examples: readonly [{
                    readonly source: "https://docs.gitlab.com/api/issues/#list-all-group-issues";
                    readonly inputs: {
                        readonly group_id: "4";
                    };
                    readonly settings: {
                        readonly host: "gitlab.com";
                    };
                    readonly host: "gitlab.com";
                    readonly start: "2016-01-04T15:31:47.176Z";
                    readonly body: readonly [{
                        readonly id: 41;
                        readonly updated_at: "2016-01-04T15:31:46.176Z";
                    }];
                }];
            }, {
                readonly id: "updated_group_milestones";
                readonly summary: "Group milestones updated after setup";
                readonly credential: "legacy_token";
                readonly request: "GET /api/v4/groups/{group_id}/milestones";
                readonly inputs: readonly [{
                    readonly id: "group_id";
                    readonly label: "Numeric group ID";
                    readonly pattern: "^[0-9]+$";
                }];
                readonly page_size_parameter: "per_page";
                readonly query: {
                    readonly sort: "updated_asc";
                    readonly per_page: 100;
                };
                readonly items: "";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "updated_at";
                };
                readonly cursor: {
                    readonly parameter: "updated_after";
                    readonly page_parameter: "page";
                    readonly precision_ms: 1;
                };
                readonly examples: readonly [{
                    readonly source: "https://docs.gitlab.com/api/group_milestones/#list-group-milestones";
                    readonly inputs: {
                        readonly group_id: "5";
                    };
                    readonly settings: {
                        readonly host: "gitlab.com";
                    };
                    readonly host: "gitlab.com";
                    readonly start: "2013-10-02T09:24:19Z";
                    readonly body: readonly [{
                        readonly id: 12;
                        readonly updated_at: "2013-10-02T09:24:18Z";
                    }];
                }];
            }, {
                readonly id: "updated_project_milestones";
                readonly summary: "Project milestones updated after setup";
                readonly credential: "legacy_token";
                readonly request: "GET /api/v4/projects/{project_id}/milestones";
                readonly inputs: readonly [{
                    readonly id: "project_id";
                    readonly label: "Numeric project ID";
                    readonly pattern: "^[0-9]+$";
                }];
                readonly page_size_parameter: "per_page";
                readonly query: {
                    readonly sort: "updated_asc";
                    readonly per_page: 100;
                };
                readonly items: "";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "updated_at";
                };
                readonly cursor: {
                    readonly parameter: "updated_after";
                    readonly page_parameter: "page";
                    readonly precision_ms: 1;
                };
                readonly examples: readonly [{
                    readonly source: "https://docs.gitlab.com/api/milestones/#list-all-project-milestones";
                    readonly inputs: {
                        readonly project_id: "5";
                    };
                    readonly settings: {
                        readonly host: "gitlab.com";
                    };
                    readonly host: "gitlab.com";
                    readonly start: "2013-10-02T09:24:19Z";
                    readonly body: readonly [{
                        readonly id: 12;
                        readonly updated_at: "2013-10-02T09:24:18Z";
                    }];
                }];
            }];
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_signing_token";
                }, {
                    readonly credential: "webhook_secret_token";
                }];
                readonly requires: "For a project webhook, the Maintainer or Owner role for the project. For a group webhook, the Owner role for the group; GitLab offers group webhooks on the Premium and Ultimate tiers. GitLab.com allows 100 webhooks for each project and 50 for each group.";
                readonly setup: readonly ["In GitLab, in the top bar, select Search or go to and find your project or group.", "In the left sidebar, select Settings, then Webhooks, and select Add new webhook.", "In URL, enter: {events_url}", "Configure request authentication. GitLab says to use a signing token for stronger security: select Generate signing token (recommended). Copy the token now, because GitLab displays it only once, and paste it into the signing token box below.", "Or, not recommended, enter a token in the Secret token field and paste the same token into the secret token box below. GitLab sends it as plain text in the X-Gitlab-Token HTTP header. Both tokens may be configured on one webhook.", "In the Trigger section, select the events that should trigger the webhook.", "Select Add webhook."];
                readonly verify: {
                    readonly name: "signing_token";
                    readonly type: "standard_webhooks";
                    readonly tolerance_seconds: "host";
                };
                readonly more_verify: readonly [{
                    readonly name: "secret_token";
                    readonly credential: "webhook_secret_token";
                    readonly type: "token";
                    readonly header: "X-Gitlab-Token";
                }];
                readonly event_type: "{header.X-Gitlab-Event}";
                readonly event_id: "{header.webhook-id}";
                readonly types: readonly [{
                    readonly type: "Push Hook";
                    readonly summary: "A push is made to the repository.";
                }, {
                    readonly type: "Tag Push Hook";
                    readonly summary: "Tags are created or deleted in the repository.";
                }, {
                    readonly type: "Issue Hook";
                    readonly summary: "A new work item is created or an existing one is edited, closed, or reopened.";
                }, {
                    readonly type: "Note Hook";
                    readonly summary: "A new comment is made or edited on commits, merge requests, issues, and code snippets.";
                }, {
                    readonly type: "Merge Request Hook";
                    readonly summary: "A merge request is created, edited, merged, or closed, or a commit is added in the source branch.";
                }, {
                    readonly type: "Wiki Page Hook";
                    readonly summary: "A wiki page is created, edited, or deleted.";
                }, {
                    readonly type: "Pipeline Hook";
                    readonly summary: "A pipeline status changes.";
                }, {
                    readonly type: "Job Hook";
                    readonly summary: "A job status changes.";
                }, {
                    readonly type: "Deployment Hook";
                    readonly summary: "A deployment starts, finishes, fails, is canceled, is awaiting approval, or is awaiting manual action. On Premium and Ultimate, also when a deployment is approved or rejected.";
                }, {
                    readonly type: "Member Hook";
                    readonly summary: "A user is added or removed from a group, or a user's access level or access expiration date changes. Group webhooks only.";
                }, {
                    readonly type: "Project Hook";
                    readonly summary: "A project is created or deleted in a group. Group webhooks only.";
                }, {
                    readonly type: "Subgroup Hook";
                    readonly summary: "A subgroup is created or removed from a group. Group webhooks only.";
                }, {
                    readonly type: "Feature Flag Hook";
                    readonly summary: "A feature flag is turned on or off.";
                }, {
                    readonly type: "Release Hook";
                    readonly summary: "A release is created, edited, or deleted.";
                }, {
                    readonly type: "Milestone Hook";
                    readonly summary: "A milestone is created, closed, reopened, or deleted.";
                }, {
                    readonly type: "Emoji Hook";
                    readonly summary: "An emoji reaction is added or removed.";
                }, {
                    readonly type: "Resource Access Token Hook";
                    readonly summary: "A project or group access token will expire in 7, 30, or 60 days.";
                }, {
                    readonly type: "Resource Deploy Token Hook";
                    readonly summary: "Deploy token expiry events trigger before a deploy token expires. GitLab's page lists it behind a feature flag that is disabled by default.";
                }, {
                    readonly type: "Vulnerability Hook";
                    readonly summary: "A vulnerability is created or updated.";
                }, {
                    readonly type: "Duo Flow Callback";
                    readonly summary: "A GitLab Duo flow that references the webhook starts, finishes, or fails. An experiment behind a feature flag that is disabled by default, and not selected in the webhook's Trigger section.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "GitLab host";
            readonly placeholder: "gitlab.com";
            readonly help: "The host of your GitLab: gitlab.com for GitLab.com, or the host name of your GitLab Self-Managed or GitLab Dedicated instance (your instance URL without https://).";
            readonly host: {
                readonly suffixes: readonly ["gitlab.com"];
                readonly owner_named: true;
            };
            readonly default: "gitlab.com";
        }];
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with GitLab";
                readonly permissions: "Read and write access to the GitLab MCP server's tools as the person who signs in (GitLab's mcp scope). Each tool still checks that person's own project and group permissions when it is called. This sign-in is used on the MCP server only.";
                readonly discover: "https://{host}/api/v4/mcp";
            };
            readonly fine_grained_token: {
                readonly type: "secret";
                readonly label: "Fine-grained personal access token";
                readonly permissions: "Only the resources and permissions chosen when the token was created, and only where its owner is allowed to act. The MCP server takes it only if it has the MCP tool resource with the Execute permission.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Fine-grained personal access token";
                    readonly secret: true;
                    readonly help: "In GitLab, select your avatar, then Edit profile, then Access > Personal access tokens, and from Generate token choose Fine-grained token. For the MCP server add the MCP tool resource with Execute. For the API add the User resource with Read, which the connection check (GET /user) needs. Then add each resource the agent should reach; MCP tools need those permissions too. Save the token: GitLab does not show it again after you leave the page.";
                }];
            };
            readonly legacy_token: {
                readonly type: "secret";
                readonly label: "Legacy personal, project or group access token";
                readonly permissions: "What the token's scopes allow: api grants complete read and write access to the API, read_api grants read access. A personal token reaches every group and project its owner can, a group token the subgroups and projects in its group, a project token only its project. This token works on the API only; the MCP server refuses it.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "For a personal token, select your avatar in GitLab, then Edit profile, then Access > Personal access tokens, and from Generate token choose Legacy token. Select the api scope, or read_api for reading only. Save the token: GitLab does not show it again after you leave the page.";
                }];
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your GitLab application";
                readonly permissions: "The api scope, as the person who signs in: complete read and write access to the API, including all groups and projects, the container registry, the dependency proxy and the package registry. This sign-in is used on the API only.";
                readonly authorization_url: "https://{host}/oauth/authorize";
                readonly token_url: "https://{host}/oauth/token";
                readonly scopes: readonly ["api"];
                readonly client: {
                    readonly setup: readonly ["On the GitLab you entered above (gitlab.com, or your self-managed or Dedicated instance; register the application on that same one), select your avatar, then Edit profile, then Access > Applications, and choose Add new application.", "Enter a name, and as the Redirect URI enter: {redirect_url}", "Select the api scope, then Save application.", "Copy the Application ID (the client ID) and the Secret into the boxes below."];
                };
                readonly refresh: {
                    readonly rotates: true;
                    readonly default_lifetime_seconds: 7200;
                    readonly include_redirect_uri: true;
                };
            };
            readonly webhook_signing_token: {
                readonly type: "secret";
                readonly label: "Webhook signing token";
                readonly permissions: "Proves a webhook delivery came from GitLab and was not changed on the way. Grants no access to GitLab.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Signing token";
                    readonly secret: true;
                    readonly placeholder: "whsec_...";
                    readonly help: "Generated on the webhook's own form in GitLab with Generate signing token. GitLab displays it only once and never returns it through the API, so copy it before you leave the page. GitLab recommends the signing token over the secret token for stronger security. Leave this unconnected and only a webhook with a secret token is accepted.";
                }];
            };
            readonly webhook_secret_token: {
                readonly type: "secret";
                readonly label: "Webhook secret token";
                readonly permissions: "Proves a webhook delivery came from GitLab by matching the plain-text value GitLab sends in the X-Gitlab-Token header. GitLab says it \"provides weaker security guarantees than a signing token\" and does not recommend it for new webhooks. It does not show the body was unchanged. Grants no access to GitLab.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Secret token";
                    readonly secret: true;
                    readonly help: "The token you entered in the Secret token field of the webhook's form in GitLab. GitLab sends it as plain text in the X-Gitlab-Token HTTP header. Leave this unconnected and a webhook with only a secret token is not accepted.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://about.gitlab.com/", "https://about.gitlab.com/press/press-kit/", "https://design.gitlab.com/brand-design/color"];
            };
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/user/model_context_protocol/mcp_server.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/user/model_context_protocol/mcp_server.md", "https://gitlab.com/.well-known/oauth-protected-resource/api/v4/mcp", "https://gitlab.com/.well-known/oauth-authorization-server", "https://about.gitlab.com/", "https://docs.gitlab.com/user/model_context_protocol/mcp_server/"];
            };
            readonly api: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/openapi/openapi_v3.yaml", "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/rest/authentication.md"];
            };
            readonly poll: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.gitlab.com/api/merge_requests/#list-project-merge-requests", "https://docs.gitlab.com/api/pipelines/#list-project-pipelines", "https://docs.gitlab.com/api/deployments/#list-project-deployments", "https://docs.gitlab.com/api/issues/#list-all-group-issues", "https://docs.gitlab.com/api/group_milestones/#list-group-milestones", "https://docs.gitlab.com/api/milestones/#list-all-project-milestones"];
                readonly quote: "Return only milestones updated after the given datetime.";
            };
            readonly credentials: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://gitlab.com/.well-known/oauth-authorization-server", "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/auth/tokens/fine_grained_access_tokens.md", "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/auth/tokens/fine_grained_access_tokens_rest.md", "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/user/profile/personal_access_tokens.md", "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/security/tokens/access_token_scopes.md", "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/integration/oauth_provider.md"];
            };
            readonly app: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/oauth2.md"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.gitlab.com/user/project/integrations/webhooks/", "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/user/project/integrations/webhook_events.md", "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/project_webhooks.md"];
            };
        };
    };
};
export default _default;
