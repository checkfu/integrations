export default {
    "format": 1,
    "id": "gitlab",
    "name": "GitLab",
    "reference": {
        "domain": "gitlab.com",
        "categories": [
            "code-hosting"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://{host}/api/v4/mcp",
                "accepts": [
                    {
                        "credential": "sign_in"
                    },
                    {
                        "credential": "fine_grained_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/openapi/openapi_v3.yaml",
                "base_url": "https://{host}",
                "writes": [
                    "getApiV4ProjectsIdMergeRequestsMergeRequestIidMergeRef"
                ],
                "accepts": [
                    {
                        "credential": "fine_grained_token",
                        "send": {
                            "header": "PRIVATE-TOKEN",
                            "value": "{token}"
                        }
                    },
                    {
                        "credential": "legacy_token",
                        "send": {
                            "header": "PRIVATE-TOKEN",
                            "value": "{token}"
                        }
                    },
                    {
                        "credential": "app"
                    }
                ],
                "check": {
                    "request": "GET /api/v4/user",
                    "account": "{username}"
                }
            },
            "poll": [
                {
                    "id": "updated_issues",
                    "summary": "Project issues updated after setup",
                    "credential": "fine_grained_token",
                    "request": "GET /api/v4/projects/{project_id}/issues",
                    "inputs": [
                        {
                            "id": "project_id",
                            "label": "Numeric project ID",
                            "pattern": "^[0-9]+$"
                        }
                    ],
                    "page_size_parameter": "per_page",
                    "query": {
                        "order_by": "updated_at",
                        "sort": "asc",
                        "per_page": 100
                    },
                    "items": "",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "updated_at"
                    },
                    "cursor": {
                        "parameter": "updated_after",
                        "page_parameter": "page",
                        "precision_ms": 1
                    },
                    "examples": [
                        {
                            "source": "https://docs.gitlab.com/api/issues/#list-project-issues",
                            "inputs": {
                                "project_id": "4"
                            },
                            "settings": {
                                "host": "gitlab.com"
                            },
                            "host": "gitlab.com",
                            "start": "2016-01-04T15:31:47.176Z",
                            "body": [
                                {
                                    "id": 41,
                                    "updated_at": "2016-01-04T15:31:46.176Z"
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "updated_merge_requests",
                    "summary": "Project merge requests updated after setup",
                    "credential": "legacy_token",
                    "request": "GET /api/v4/projects/{project_id}/merge_requests",
                    "inputs": [
                        {
                            "id": "project_id",
                            "label": "Numeric project ID",
                            "pattern": "^[0-9]+$"
                        }
                    ],
                    "page_size_parameter": "per_page",
                    "query": {
                        "order_by": "updated_at",
                        "sort": "asc",
                        "per_page": 100,
                        "scope": "all"
                    },
                    "items": "",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "updated_at"
                    },
                    "cursor": {
                        "parameter": "updated_after",
                        "page_parameter": "page",
                        "precision_ms": 1
                    },
                    "examples": [
                        {
                            "source": "https://docs.gitlab.com/api/merge_requests/#list-project-merge-requests",
                            "inputs": {
                                "project_id": "1"
                            },
                            "settings": {
                                "host": "gitlab.com"
                            },
                            "host": "gitlab.com",
                            "start": "2017-04-29T08:46:00.001Z",
                            "body": [
                                {
                                    "id": 1,
                                    "updated_at": "2017-04-29T08:46:00Z"
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "updated_pipelines",
                    "summary": "Project pipelines updated after setup",
                    "credential": "legacy_token",
                    "request": "GET /api/v4/projects/{project_id}/pipelines",
                    "inputs": [
                        {
                            "id": "project_id",
                            "label": "Numeric project ID",
                            "pattern": "^[0-9]+$"
                        }
                    ],
                    "page_size_parameter": "per_page",
                    "query": {
                        "order_by": "updated_at",
                        "sort": "asc",
                        "per_page": 100
                    },
                    "items": "",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "updated_at"
                    },
                    "cursor": {
                        "parameter": "updated_after",
                        "page_parameter": "page",
                        "precision_ms": 1
                    },
                    "examples": [
                        {
                            "source": "https://docs.gitlab.com/api/pipelines/#list-project-pipelines",
                            "inputs": {
                                "project_id": "1"
                            },
                            "settings": {
                                "host": "gitlab.com"
                            },
                            "host": "gitlab.com",
                            "start": "2016-08-11T11:32:35.170Z",
                            "body": [
                                {
                                    "id": 47,
                                    "updated_at": "2016-08-11T11:32:35.169Z"
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "updated_deployments",
                    "summary": "Project deployments updated after setup",
                    "credential": "legacy_token",
                    "request": "GET /api/v4/projects/{project_id}/deployments",
                    "inputs": [
                        {
                            "id": "project_id",
                            "label": "Numeric project ID",
                            "pattern": "^[0-9]+$"
                        }
                    ],
                    "page_size_parameter": "per_page",
                    "query": {
                        "order_by": "updated_at",
                        "sort": "asc",
                        "per_page": 100
                    },
                    "items": "",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "updated_at"
                    },
                    "cursor": {
                        "parameter": "updated_after",
                        "page_parameter": "page",
                        "precision_ms": 1
                    },
                    "examples": [
                        {
                            "source": "https://docs.gitlab.com/api/deployments/#list-project-deployments",
                            "inputs": {
                                "project_id": "1"
                            },
                            "settings": {
                                "host": "gitlab.com"
                            },
                            "host": "gitlab.com",
                            "start": "2016-08-11T07:38:12.415Z",
                            "body": [
                                {
                                    "id": 41,
                                    "updated_at": "2016-08-11T07:38:12.414Z"
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "updated_group_issues",
                    "summary": "Group issues updated after setup",
                    "credential": "legacy_token",
                    "request": "GET /api/v4/groups/{group_id}/issues",
                    "inputs": [
                        {
                            "id": "group_id",
                            "label": "Numeric group ID",
                            "pattern": "^[0-9]+$"
                        }
                    ],
                    "page_size_parameter": "per_page",
                    "query": {
                        "order_by": "updated_at",
                        "sort": "asc",
                        "per_page": 100,
                        "scope": "all"
                    },
                    "items": "",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "updated_at"
                    },
                    "cursor": {
                        "parameter": "updated_after",
                        "page_parameter": "page",
                        "precision_ms": 1
                    },
                    "examples": [
                        {
                            "source": "https://docs.gitlab.com/api/issues/#list-all-group-issues",
                            "inputs": {
                                "group_id": "4"
                            },
                            "settings": {
                                "host": "gitlab.com"
                            },
                            "host": "gitlab.com",
                            "start": "2016-01-04T15:31:47.176Z",
                            "body": [
                                {
                                    "id": 41,
                                    "updated_at": "2016-01-04T15:31:46.176Z"
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "updated_group_milestones",
                    "summary": "Group milestones updated after setup",
                    "credential": "legacy_token",
                    "request": "GET /api/v4/groups/{group_id}/milestones",
                    "inputs": [
                        {
                            "id": "group_id",
                            "label": "Numeric group ID",
                            "pattern": "^[0-9]+$"
                        }
                    ],
                    "page_size_parameter": "per_page",
                    "query": {
                        "sort": "updated_asc",
                        "per_page": 100
                    },
                    "items": "",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "updated_at"
                    },
                    "cursor": {
                        "parameter": "updated_after",
                        "page_parameter": "page",
                        "precision_ms": 1
                    },
                    "examples": [
                        {
                            "source": "https://docs.gitlab.com/api/group_milestones/#list-group-milestones",
                            "inputs": {
                                "group_id": "5"
                            },
                            "settings": {
                                "host": "gitlab.com"
                            },
                            "host": "gitlab.com",
                            "start": "2013-10-02T09:24:19Z",
                            "body": [
                                {
                                    "id": 12,
                                    "updated_at": "2013-10-02T09:24:18Z"
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "updated_project_milestones",
                    "summary": "Project milestones updated after setup",
                    "credential": "legacy_token",
                    "request": "GET /api/v4/projects/{project_id}/milestones",
                    "inputs": [
                        {
                            "id": "project_id",
                            "label": "Numeric project ID",
                            "pattern": "^[0-9]+$"
                        }
                    ],
                    "page_size_parameter": "per_page",
                    "query": {
                        "sort": "updated_asc",
                        "per_page": 100
                    },
                    "items": "",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "updated_at"
                    },
                    "cursor": {
                        "parameter": "updated_after",
                        "page_parameter": "page",
                        "precision_ms": 1
                    },
                    "examples": [
                        {
                            "source": "https://docs.gitlab.com/api/milestones/#list-all-project-milestones",
                            "inputs": {
                                "project_id": "5"
                            },
                            "settings": {
                                "host": "gitlab.com"
                            },
                            "host": "gitlab.com",
                            "start": "2013-10-02T09:24:19Z",
                            "body": [
                                {
                                    "id": 12,
                                    "updated_at": "2013-10-02T09:24:18Z"
                                }
                            ]
                        }
                    ]
                }
            ],
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_signing_token"
                    },
                    {
                        "credential": "webhook_secret_token"
                    }
                ],
                "requires": "For a project webhook, the Maintainer or Owner role for the project. For a group webhook, the Owner role for the group; GitLab offers group webhooks on the Premium and Ultimate tiers. GitLab.com allows 100 webhooks for each project and 50 for each group.",
                "setup": [
                    "In GitLab, in the top bar, select Search or go to and find your project or group.",
                    "In the left sidebar, select Settings, then Webhooks, and select Add new webhook.",
                    "In URL, enter: {events_url}",
                    "Configure request authentication. GitLab says to use a signing token for stronger security: select Generate signing token (recommended). Copy the token now, because GitLab displays it only once, and paste it into the signing token box below.",
                    "Or, not recommended, enter a token in the Secret token field and paste the same token into the secret token box below. GitLab sends it as plain text in the X-Gitlab-Token HTTP header. Both tokens may be configured on one webhook.",
                    "In the Trigger section, select the events that should trigger the webhook.",
                    "Select Add webhook."
                ],
                "verify": {
                    "name": "signing_token",
                    "type": "standard_webhooks",
                    "tolerance_seconds": "host"
                },
                "more_verify": [
                    {
                        "name": "secret_token",
                        "credential": "webhook_secret_token",
                        "type": "token",
                        "header": "X-Gitlab-Token"
                    }
                ],
                "event_type": "{header.X-Gitlab-Event}",
                "event_id": "{header.webhook-id}",
                "types": [
                    {
                        "type": "Push Hook",
                        "summary": "A push is made to the repository."
                    },
                    {
                        "type": "Tag Push Hook",
                        "summary": "Tags are created or deleted in the repository."
                    },
                    {
                        "type": "Issue Hook",
                        "summary": "A new work item is created or an existing one is edited, closed, or reopened."
                    },
                    {
                        "type": "Note Hook",
                        "summary": "A new comment is made or edited on commits, merge requests, issues, and code snippets."
                    },
                    {
                        "type": "Merge Request Hook",
                        "summary": "A merge request is created, edited, merged, or closed, or a commit is added in the source branch."
                    },
                    {
                        "type": "Wiki Page Hook",
                        "summary": "A wiki page is created, edited, or deleted."
                    },
                    {
                        "type": "Pipeline Hook",
                        "summary": "A pipeline status changes."
                    },
                    {
                        "type": "Job Hook",
                        "summary": "A job status changes."
                    },
                    {
                        "type": "Deployment Hook",
                        "summary": "A deployment starts, finishes, fails, is canceled, is awaiting approval, or is awaiting manual action. On Premium and Ultimate, also when a deployment is approved or rejected."
                    },
                    {
                        "type": "Member Hook",
                        "summary": "A user is added or removed from a group, or a user's access level or access expiration date changes. Group webhooks only."
                    },
                    {
                        "type": "Project Hook",
                        "summary": "A project is created or deleted in a group. Group webhooks only."
                    },
                    {
                        "type": "Subgroup Hook",
                        "summary": "A subgroup is created or removed from a group. Group webhooks only."
                    },
                    {
                        "type": "Feature Flag Hook",
                        "summary": "A feature flag is turned on or off."
                    },
                    {
                        "type": "Release Hook",
                        "summary": "A release is created, edited, or deleted."
                    },
                    {
                        "type": "Milestone Hook",
                        "summary": "A milestone is created, closed, reopened, or deleted."
                    },
                    {
                        "type": "Emoji Hook",
                        "summary": "An emoji reaction is added or removed."
                    },
                    {
                        "type": "Resource Access Token Hook",
                        "summary": "A project or group access token will expire in 7, 30, or 60 days."
                    },
                    {
                        "type": "Resource Deploy Token Hook",
                        "summary": "Deploy token expiry events trigger before a deploy token expires. GitLab's page lists it behind a feature flag that is disabled by default."
                    },
                    {
                        "type": "Vulnerability Hook",
                        "summary": "A vulnerability is created or updated."
                    },
                    {
                        "type": "Duo Flow Callback",
                        "summary": "A GitLab Duo flow that references the webhook starts, finishes, or fails. An experiment behind a feature flag that is disabled by default, and not selected in the webhook's Trigger section."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "host",
                "label": "GitLab host",
                "placeholder": "gitlab.com",
                "help": "The host of your GitLab: gitlab.com for GitLab.com, or the host name of your GitLab Self-Managed or GitLab Dedicated instance (your instance URL without https://).",
                "host": {
                    "suffixes": [
                        "gitlab.com"
                    ],
                    "owner_named": true
                },
                "default": "gitlab.com"
            }
        ],
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with GitLab",
                "permissions": "Read and write access to the GitLab MCP server's tools as the person who signs in (GitLab's mcp scope). Each tool still checks that person's own project and group permissions when it is called. This sign-in is used on the MCP server only.",
                "discover": "https://{host}/api/v4/mcp"
            },
            "fine_grained_token": {
                "type": "secret",
                "label": "Fine-grained personal access token",
                "permissions": "Only the resources and permissions chosen when the token was created, and only where its owner is allowed to act. The MCP server takes it only if it has the MCP tool resource with the Execute permission.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Fine-grained personal access token",
                        "secret": true,
                        "help": "In GitLab, select your avatar, then Edit profile, then Access > Personal access tokens, and from Generate token choose Fine-grained token. For the MCP server add the MCP tool resource with Execute. For the API add the User resource with Read, which the connection check (GET /user) needs. Then add each resource the agent should reach; MCP tools need those permissions too. Save the token: GitLab does not show it again after you leave the page."
                    }
                ]
            },
            "legacy_token": {
                "type": "secret",
                "label": "Legacy personal, project or group access token",
                "permissions": "What the token's scopes allow: api grants complete read and write access to the API, read_api grants read access. A personal token reaches every group and project its owner can, a group token the subgroups and projects in its group, a project token only its project. This token works on the API only; the MCP server refuses it.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "For a personal token, select your avatar in GitLab, then Edit profile, then Access > Personal access tokens, and from Generate token choose Legacy token. Select the api scope, or read_api for reading only. Save the token: GitLab does not show it again after you leave the page."
                    }
                ]
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your GitLab application",
                "permissions": "The api scope, as the person who signs in: complete read and write access to the API, including all groups and projects, the container registry, the dependency proxy and the package registry. This sign-in is used on the API only.",
                "authorization_url": "https://{host}/oauth/authorize",
                "token_url": "https://{host}/oauth/token",
                "scopes": [
                    "api"
                ],
                "client": {
                    "setup": [
                        "On the GitLab you entered above (gitlab.com, or your self-managed or Dedicated instance; register the application on that same one), select your avatar, then Edit profile, then Access > Applications, and choose Add new application.",
                        "Enter a name, and as the Redirect URI enter: {redirect_url}",
                        "Select the api scope, then Save application.",
                        "Copy the Application ID (the client ID) and the Secret into the boxes below."
                    ]
                },
                "refresh": {
                    "rotates": true,
                    "default_lifetime_seconds": 7200,
                    "include_redirect_uri": true
                }
            },
            "webhook_signing_token": {
                "type": "secret",
                "label": "Webhook signing token",
                "permissions": "Proves a webhook delivery came from GitLab and was not changed on the way. Grants no access to GitLab.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Signing token",
                        "secret": true,
                        "placeholder": "whsec_...",
                        "help": "Generated on the webhook's own form in GitLab with Generate signing token. GitLab displays it only once and never returns it through the API, so copy it before you leave the page. GitLab recommends the signing token over the secret token for stronger security. Leave this unconnected and only a webhook with a secret token is accepted."
                    }
                ]
            },
            "webhook_secret_token": {
                "type": "secret",
                "label": "Webhook secret token",
                "permissions": "Proves a webhook delivery came from GitLab by matching the plain-text value GitLab sends in the X-Gitlab-Token header. GitLab says it \"provides weaker security guarantees than a signing token\" and does not recommend it for new webhooks. It does not show the body was unchanged. Grants no access to GitLab.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Secret token",
                        "secret": true,
                        "help": "The token you entered in the Secret token field of the webhook's form in GitLab. GitLab sends it as plain text in the X-Gitlab-Token HTTP header. Leave this unconnected and a webhook with only a secret token is not accepted."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://about.gitlab.com/",
                    "https://about.gitlab.com/press/press-kit/",
                    "https://design.gitlab.com/brand-design/color"
                ]
            },
            "settings": {
                "read": "2026-11-30",
                "from": [
                    "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/user/model_context_protocol/mcp_server.md"
                ]
            },
            "mcp": {
                "read": "2026-11-28",
                "from": [
                    "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/user/model_context_protocol/mcp_server.md",
                    "https://gitlab.com/.well-known/oauth-protected-resource/api/v4/mcp",
                    "https://gitlab.com/.well-known/oauth-authorization-server",
                    "https://about.gitlab.com/",
                    "https://docs.gitlab.com/user/model_context_protocol/mcp_server/"
                ]
            },
            "api": {
                "read": "2026-11-28",
                "from": [
                    "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/openapi/openapi_v3.yaml",
                    "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/rest/authentication.md"
                ]
            },
            "poll": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.gitlab.com/api/merge_requests/#list-project-merge-requests",
                    "https://docs.gitlab.com/api/pipelines/#list-project-pipelines",
                    "https://docs.gitlab.com/api/deployments/#list-project-deployments",
                    "https://docs.gitlab.com/api/issues/#list-all-group-issues",
                    "https://docs.gitlab.com/api/group_milestones/#list-group-milestones",
                    "https://docs.gitlab.com/api/milestones/#list-all-project-milestones"
                ],
                "quote": "Return only milestones updated after the given datetime."
            },
            "credentials": {
                "read": "2026-11-28",
                "from": [
                    "https://gitlab.com/.well-known/oauth-authorization-server",
                    "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/auth/tokens/fine_grained_access_tokens.md",
                    "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/auth/tokens/fine_grained_access_tokens_rest.md",
                    "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/user/profile/personal_access_tokens.md",
                    "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/security/tokens/access_token_scopes.md",
                    "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/integration/oauth_provider.md"
                ]
            },
            "app": {
                "read": "2026-11-29",
                "from": [
                    "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/oauth2.md"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.gitlab.com/user/project/integrations/webhooks/",
                    "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/user/project/integrations/webhook_events.md",
                    "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/project_webhooks.md"
                ]
            }
        }
    }
};
