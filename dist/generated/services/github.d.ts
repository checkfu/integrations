declare const _default: {
    readonly format: 1;
    readonly id: "github";
    readonly name: "GitHub";
    readonly surfaces: {
        readonly webhook: {
            readonly protocol: "github-hmac";
            readonly setup: "generate";
        };
        readonly channel: {
            readonly protocol: "catalog";
            readonly maxReplyCharacters: 4000;
        };
    };
    readonly reference: {
        readonly domain: "github.com";
        readonly categories: readonly ["code-hosting"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://api.githubcopilot.com/mcp/";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "app";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/github/rest-api-description/main/descriptions/api.github.com/api.github.com.json";
                readonly document_operations: readonly ["issues_list_for_repo"];
                readonly base_url: "https://api.github.com";
                readonly headers: {
                    readonly Accept: "application/vnd.github+json";
                };
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "app";
                }];
                readonly check: {
                    readonly request: "GET /user";
                    readonly account: "{login}";
                };
                readonly actions: readonly [{
                    readonly name: "create_issue";
                    readonly request: "POST /repos/{owner}/{repo}/issues";
                    readonly summary: "Create an issue in a repository.";
                    readonly request_media_type: "application/json";
                    readonly response_media_type: "application/vnd.github+json";
                    readonly success_status: 201;
                    readonly input: {
                        readonly owner: {
                            readonly type: "string";
                            readonly description: "Repository owner.";
                        };
                        readonly repo: {
                            readonly type: "string";
                            readonly description: "Repository name.";
                        };
                        readonly title: {
                            readonly type: "string";
                            readonly description: "Issue title.";
                            readonly required: true;
                        };
                        readonly body: {
                            readonly type: "string";
                            readonly description: "Issue body in Markdown.";
                        };
                    };
                }];
            };
            readonly channel: {
                readonly route: "{body.repository.node_id}";
                readonly shared_conversation: {
                    readonly organization: "data.node.repository.id";
                    readonly viewer: "data.viewer.id";
                    readonly space: "data.node.id";
                    readonly check: {
                        readonly credential: "token";
                        readonly request: "POST /graphql";
                        readonly static_body: {
                            readonly query: "query($subject: ID!) { viewer { id } node(id: $subject) { id ... on Issue { repository { id } } ... on PullRequest { repository { id } } } }";
                        };
                        readonly body: {
                            readonly variables: {
                                readonly subject: "{address.space}";
                            };
                        };
                    };
                };
                readonly messages: readonly [{
                    readonly event: "issue_comment.created";
                    readonly kind: "shared";
                    readonly when: {
                        readonly "{body.sender.type}": "User";
                    };
                    readonly id: "{body.comment.node_id}";
                    readonly space: "{body.issue.node_id}";
                    readonly sender: "{body.sender.node_id}";
                    readonly text: "{body.comment.body}";
                }];
                readonly reply: {
                    readonly credential: "token";
                    readonly request: "POST /graphql";
                    readonly static_body: {
                        readonly query: "mutation($input: AddCommentInput!) { addComment(input: $input) { commentEdge { node { id } } } }";
                    };
                    readonly body: {
                        readonly variables: {
                            readonly input: {
                                readonly subjectId: "{address.space}";
                                readonly body: "{text}";
                            };
                        };
                    };
                    readonly id: "{body.data.addComment.commentEdge.node.id}";
                };
            };
            readonly poll: readonly [{
                readonly id: "updated_issues";
                readonly summary: "Repository issues and pull requests updated after setup";
                readonly credential: "token";
                readonly request: "GET /repos/{owner}/{repo}/issues";
                readonly inputs: readonly [{
                    readonly id: "owner";
                    readonly label: "Repository owner";
                }, {
                    readonly id: "repo";
                    readonly label: "Repository name";
                }];
                readonly page_size_parameter: "per_page";
                readonly query: {
                    readonly state: "all";
                    readonly sort: "updated";
                    readonly direction: "asc";
                    readonly per_page: 100;
                };
                readonly items: "";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "updated_at";
                };
                readonly cursor: {
                    readonly parameter: "since";
                    readonly page_parameter: "page";
                    readonly precision_ms: 1000;
                };
                readonly examples: readonly [{
                    readonly source: "https://docs.github.com/en/rest/issues/issues#list-repository-issues";
                    readonly inputs: {
                        readonly owner: "octocat";
                        readonly repo: "Hello-World";
                    };
                    readonly host: "api.github.com";
                    readonly request: {
                        readonly url: "https://api.github.com/repos/octocat/Hello-World/issues?state=all&sort=updated&direction=asc&per_page=100&since=2011-04-22T13%3A33%3A48Z";
                        readonly headers: {
                            readonly accept: "application/vnd.github+json";
                        };
                    };
                    readonly start: "2011-04-22T13:33:49.000Z";
                    readonly body: readonly [{
                        readonly id: 1;
                        readonly updated_at: "2011-04-22T13:33:48Z";
                    }];
                }];
            }, {
                readonly id: "updated_issue_comments";
                readonly summary: "New and edited issue and pull request conversation comments in a repository";
                readonly credential: "token";
                readonly request: "GET /repos/{owner}/{repo}/issues/comments";
                readonly inputs: readonly [{
                    readonly id: "owner";
                    readonly label: "Repository owner";
                }, {
                    readonly id: "repo";
                    readonly label: "Repository name";
                }];
                readonly page_size_parameter: "per_page";
                readonly query: {
                    readonly sort: "updated";
                    readonly direction: "asc";
                    readonly per_page: 100;
                };
                readonly items: "";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "updated_at";
                };
                readonly cursor: {
                    readonly parameter: "since";
                    readonly page_parameter: "page";
                    readonly precision_ms: 1000;
                };
                readonly examples: readonly [{
                    readonly source: "https://docs.github.com/en/rest/issues/comments#list-issue-comments-for-a-repository";
                    readonly inputs: {
                        readonly owner: "octocat";
                        readonly repo: "Hello-World";
                    };
                    readonly host: "api.github.com";
                    readonly request: {
                        readonly url: "https://api.github.com/repos/octocat/Hello-World/issues/comments?sort=updated&direction=asc&per_page=100&since=2011-04-14T16%3A00%3A49Z";
                        readonly headers: {
                            readonly accept: "application/vnd.github+json";
                        };
                    };
                    readonly start: "2011-04-14T16:00:50.000Z";
                    readonly body: readonly [{
                        readonly id: 1;
                        readonly updated_at: "2011-04-14T16:00:49Z";
                    }];
                }];
            }, {
                readonly id: "updated_review_comments";
                readonly summary: "New and edited comments on pull request diffs in a repository";
                readonly credential: "token";
                readonly request: "GET /repos/{owner}/{repo}/pulls/comments";
                readonly inputs: readonly [{
                    readonly id: "owner";
                    readonly label: "Repository owner";
                }, {
                    readonly id: "repo";
                    readonly label: "Repository name";
                }];
                readonly page_size_parameter: "per_page";
                readonly query: {
                    readonly sort: "updated";
                    readonly direction: "asc";
                    readonly per_page: 100;
                };
                readonly items: "";
                readonly item_id: "id";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "updated_at";
                };
                readonly cursor: {
                    readonly parameter: "since";
                    readonly page_parameter: "page";
                    readonly precision_ms: 1000;
                };
                readonly examples: readonly [{
                    readonly source: "https://docs.github.com/en/rest/pulls/comments#list-review-comments-in-a-repository";
                    readonly inputs: {
                        readonly owner: "octocat";
                        readonly repo: "Hello-World";
                    };
                    readonly host: "api.github.com";
                    readonly request: {
                        readonly url: "https://api.github.com/repos/octocat/Hello-World/pulls/comments?sort=updated&direction=asc&per_page=100&since=2011-04-14T16%3A00%3A49Z";
                        readonly headers: {
                            readonly accept: "application/vnd.github+json";
                        };
                    };
                    readonly start: "2011-04-14T16:00:50.000Z";
                    readonly body: readonly [{
                        readonly id: 10;
                        readonly updated_at: "2011-04-14T16:00:49Z";
                    }];
                }];
            }];
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "Admin access to the repository or organization that sends the events.";
                readonly setup: readonly ["In the repository or organization, open Settings, then Webhooks, and choose Add webhook.", "Payload URL: {events_url}", "Set the content type to application/json.", "Enter the webhook secret, choose which events to send, and save."];
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "hex";
                    readonly header: "X-Hub-Signature-256";
                    readonly header_format: "sha256={signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{header.X-GitHub-Event}.{body.action}";
                readonly event_type_fallback: "{header.X-GitHub-Event}";
                readonly event_shapes: readonly [{
                    readonly value: "issue_comment.{body.action}";
                    readonly objects: readonly ["issue", "comment"];
                    readonly absent: readonly ["pull_request", "review", "thread"];
                    readonly when: {
                        readonly action: readonly ["created", "deleted", "edited", "pinned", "unpinned"];
                    };
                }, {
                    readonly value: "pull_request.{body.action}";
                    readonly objects: readonly ["pull_request"];
                    readonly absent: readonly ["comment", "review", "thread"];
                    readonly when: {
                        readonly action: readonly ["assigned", "auto_merge_disabled", "auto_merge_enabled", "closed", "converted_to_draft", "demilestoned", "dequeued", "edited", "enqueued", "labeled", "locked", "milestoned", "opened", "ready_for_review", "reopened", "review_request_removed", "review_requested", "stacked", "synchronize", "unassigned", "unlabeled", "unlocked"];
                    };
                }, {
                    readonly value: "issues.{body.action}";
                    readonly objects: readonly ["issue"];
                    readonly absent: readonly ["comment", "pull_request"];
                    readonly when: {
                        readonly action: readonly ["assigned", "closed", "deleted", "demilestoned", "edited", "field_added", "field_removed", "labeled", "locked", "milestoned", "opened", "pinned", "reopened", "status_changed", "transferred", "typed", "unassigned", "unlabeled", "unlocked", "unpinned", "untyped"];
                    };
                }];
                readonly event_id: "{header.X-GitHub-Delivery}";
                readonly event_id_from: "authenticated_signature";
                readonly event_account: "{body.repository.id}";
                readonly field_formats: {
                    readonly account: "positive_integer";
                };
                readonly ignore_types: readonly ["ping"];
                readonly subscribe: {
                    readonly credential: "token";
                    readonly request: "POST /repos/{owner}/{repo}/hooks";
                    readonly inputs: readonly [{
                        readonly id: "owner";
                        readonly label: "Repository owner";
                        readonly help: "The account that owns the repository, as in github.com/OWNER/repository.";
                    }, {
                        readonly id: "repo";
                        readonly label: "Repository name";
                        readonly help: "The repository's name, without .git.";
                    }];
                    readonly body: {
                        readonly name: "web";
                        readonly active: true;
                        readonly events: "{types}";
                        readonly config: {
                            readonly url: "{events_url}";
                            readonly content_type: "json";
                            readonly secret: "{secret}";
                        };
                    };
                    readonly secret: {
                        readonly generate: true;
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /repos/{owner}/{repo}/hooks/{subscription_id}";
                    readonly response_callback_url: "config.url";
                    readonly response_events: "events";
                    readonly response_example: {
                        readonly source: "https://docs.github.com/en/rest/repos/webhooks?apiVersion=2022-11-28#create-a-repository-webhook";
                        readonly request_url: "https://checks.example.com/received";
                        readonly request_events: readonly ["issue_comment"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.github.com/repos/test-account/sample/hooks";
                            readonly inputs: {
                                readonly owner: "test-account";
                                readonly repo: "sample";
                            };
                            readonly secret: "sample-signing-secret";
                            readonly body: {
                                readonly name: "web";
                                readonly active: true;
                                readonly events: readonly ["issue_comment"];
                                readonly config: {
                                    readonly url: "https://checks.example.com/received";
                                    readonly content_type: "json";
                                    readonly secret: "sample-signing-secret";
                                };
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.github.com/repos/test-account/sample/hooks/12345678";
                        };
                        readonly body: {
                            readonly id: 12345678;
                            readonly config: {
                                readonly url: "https://checks.example.com/received";
                            };
                            readonly events: readonly ["issue_comment"];
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "branch_protection_configuration";
                    readonly summary: "This event occurs when there is a change to branch protection configurations for a repository.";
                }, {
                    readonly type: "branch_protection_rule";
                    readonly summary: "This event occurs when there is activity relating to branch protection rules.";
                }, {
                    readonly type: "check_run";
                    readonly summary: "This event occurs when there is activity relating to a check run.";
                }, {
                    readonly type: "check_suite";
                    readonly summary: "This event occurs when there is activity relating to a check suite.";
                }, {
                    readonly type: "code_scanning_alert";
                    readonly summary: "This event occurs when there is activity relating to code scanning alerts in a repository.";
                }, {
                    readonly type: "commit_comment";
                    readonly summary: "This event occurs when there is activity relating to commit comments.";
                }, {
                    readonly type: "create";
                    readonly summary: "This event occurs when a Git branch or tag is created.";
                }, {
                    readonly type: "custom_property";
                    readonly summary: "This event occurs when there is activity relating to a custom property. GitHub lists it for Enterprises, Organizations and GitHub Apps, not for repositories.";
                }, {
                    readonly type: "custom_property_values";
                    readonly summary: "This event occurs when there is activity relating to custom property values for a repository.";
                }, {
                    readonly type: "delete";
                    readonly summary: "This event occurs when a Git branch or tag is deleted.";
                }, {
                    readonly type: "dependabot_alert";
                    readonly summary: "This event occurs when there is activity relating to Dependabot alerts.";
                }, {
                    readonly type: "deploy_key";
                    readonly summary: "This event occurs when there is activity relating to deploy keys.";
                }, {
                    readonly type: "deployment";
                    readonly summary: "This event occurs when there is activity relating to deployments.";
                }, {
                    readonly type: "deployment_protection_rule";
                    readonly summary: "This event occurs when there is activity relating to deployment protection rules. GitHub lists it for GitHub Apps, not for repositories.";
                }, {
                    readonly type: "deployment_review";
                    readonly summary: "This event occurs when there is activity relating to deployment reviews. GitHub lists it for GitHub Apps, not for repositories.";
                }, {
                    readonly type: "deployment_status";
                    readonly summary: "This event occurs when there is activity relating to deployment statuses.";
                }, {
                    readonly type: "discussion";
                    readonly summary: "This event occurs when there is activity relating to a discussion.";
                }, {
                    readonly type: "discussion_comment";
                    readonly summary: "This event occurs when there is activity relating to a comment on a discussion.";
                }, {
                    readonly type: "fork";
                    readonly summary: "This event occurs when someone forks a repository.";
                }, {
                    readonly type: "github_app_authorization";
                    readonly summary: "This event occurs when a user revokes their authorization of a GitHub App. GitHub lists it for GitHub Apps, not for repositories.";
                }, {
                    readonly type: "gollum";
                    readonly summary: "This event occurs when someone creates or updates a wiki page.";
                }, {
                    readonly type: "installation";
                    readonly summary: "This event occurs when there is activity relating to a GitHub App installation. GitHub lists it for GitHub Apps, not for repositories.";
                }, {
                    readonly type: "installation_repositories";
                    readonly summary: "This event occurs when there is activity relating to which repositories a GitHub App installation can access. GitHub lists it for GitHub Apps, not for repositories.";
                }, {
                    readonly type: "installation_target";
                    readonly summary: "This event occurs when there is activity relating to the user or organization account that a GitHub App is installed on. GitHub lists it for GitHub Apps, not for repositories.";
                }, {
                    readonly type: "issue_comment";
                    readonly summary: "This event occurs when there is activity relating to a comment on an issue or pull request.";
                }, {
                    readonly type: "issue_dependencies";
                    readonly summary: "This event occurs when there is activity relating to issue dependencies, such as blocking or blocked-by relationships.";
                }, {
                    readonly type: "issue_relates_to";
                    readonly summary: "This event occurs when there is activity relating to a \"relates to\" relationship between two issues.";
                }, {
                    readonly type: "issues";
                    readonly summary: "This event occurs when there is activity relating to an issue.";
                }, {
                    readonly type: "label";
                    readonly summary: "This event occurs when there is activity relating to labels.";
                }, {
                    readonly type: "marketplace_purchase";
                    readonly summary: "This event occurs when there is activity relating to a GitHub Marketplace purchase. GitHub lists it for GitHub Marketplace, not for repositories.";
                }, {
                    readonly type: "member";
                    readonly summary: "This event occurs when there is activity relating to collaborators in a repository.";
                }, {
                    readonly type: "membership";
                    readonly summary: "This event occurs when there is activity relating to team membership. GitHub lists it for Organizations, Enterprises and GitHub Apps, not for repositories.";
                }, {
                    readonly type: "merge_group";
                    readonly summary: "This event occurs when there is activity relating to a merge group in a merge queue. GitHub lists it for GitHub Apps, not for repositories.";
                }, {
                    readonly type: "meta";
                    readonly summary: "This event occurs when there is activity relating to a webhook itself.";
                }, {
                    readonly type: "milestone";
                    readonly summary: "This event occurs when there is activity relating to milestones.";
                }, {
                    readonly type: "org_block";
                    readonly summary: "This event occurs when organization owners or moderators block or unblock a non-member from collaborating on the organization's repositories. GitHub lists it for Organizations, Enterprises and GitHub Apps, not for repositories.";
                }, {
                    readonly type: "organization";
                    readonly summary: "This event occurs when there is activity relating to an organization and its members. GitHub lists it for Organizations, Enterprises and GitHub Apps, not for repositories.";
                }, {
                    readonly type: "package";
                    readonly summary: "This event occurs when there is activity relating to GitHub Packages.";
                }, {
                    readonly type: "page_build";
                    readonly summary: "This event occurs when there is an attempted build of a GitHub Pages site.";
                }, {
                    readonly type: "personal_access_token_request";
                    readonly summary: "This event occurs when there is activity relating to a request for a fine-grained personal access token to access resources that belong to a resource owner that requires approval for token access. GitHub lists it for GitHub Apps and Organizations, not for repositories.";
                }, {
                    readonly type: "project";
                    readonly summary: "This event occurs when there is activity relating to a project (classic).";
                }, {
                    readonly type: "project_card";
                    readonly summary: "This event occurs when there is activity relating to a card on a project (classic).";
                }, {
                    readonly type: "project_column";
                    readonly summary: "This event occurs when there is activity relating to a column on a project (classic).";
                }, {
                    readonly type: "projects_v2";
                    readonly summary: "This event occurs when there is activity relating to an organization-level project. GitHub lists it for Organizations, not for repositories.";
                }, {
                    readonly type: "projects_v2_item";
                    readonly summary: "This event occurs when there is activity relating to an item on an organization-level project. GitHub lists it for Organizations, not for repositories.";
                }, {
                    readonly type: "projects_v2_status_update";
                    readonly summary: "This event occurs when there is activity relating to a status update on an organization-level project. GitHub lists it for Organizations, not for repositories.";
                }, {
                    readonly type: "public";
                    readonly summary: "This event occurs when repository visibility changes from private to public.";
                }, {
                    readonly type: "pull_request";
                    readonly summary: "This event occurs when there is activity on a pull request.";
                }, {
                    readonly type: "pull_request_review";
                    readonly summary: "This event occurs when there is activity relating to a pull request review.";
                }, {
                    readonly type: "pull_request_review_comment";
                    readonly summary: "This event occurs when there is activity relating to a pull request review comment.";
                }, {
                    readonly type: "pull_request_review_thread";
                    readonly summary: "This event occurs when there is activity relating to a comment thread on a pull request.";
                }, {
                    readonly type: "push";
                    readonly summary: "This event occurs when there is a push to a repository branch.";
                }, {
                    readonly type: "registry_package";
                    readonly summary: "This event occurs when there is activity relating to GitHub Packages.";
                }, {
                    readonly type: "release";
                    readonly summary: "This event occurs when there is activity relating to releases.";
                }, {
                    readonly type: "repository";
                    readonly summary: "This event occurs when there is activity relating to repositories.";
                }, {
                    readonly type: "repository_advisory";
                    readonly summary: "This event occurs when there is activity relating to a repository security advisory.";
                }, {
                    readonly type: "repository_dispatch";
                    readonly summary: "This event occurs when a GitHub App sends a POST request to /repos/{owner}/{repo}/dispatches. GitHub lists it for GitHub Apps, not for repositories.";
                }, {
                    readonly type: "repository_import";
                    readonly summary: "This event occurs when a repository is imported to GitHub.";
                }, {
                    readonly type: "repository_ruleset";
                    readonly summary: "This event occurs when there is activity relating to repository rulesets.";
                }, {
                    readonly type: "repository_vulnerability_alert";
                    readonly summary: "This event occurs when there is activity relating to a security vulnerability alert in a repository.";
                }, {
                    readonly type: "secret_scanning_alert";
                    readonly summary: "This event occurs when there is activity relating to a secret scanning alert.";
                }, {
                    readonly type: "secret_scanning_alert_location";
                    readonly summary: "This event occurs when there is activity relating to the locations of a secret in a secret scanning alert.";
                }, {
                    readonly type: "secret_scanning_scan";
                    readonly summary: "This event occurs when secret scanning completes certain scans on a repository.";
                }, {
                    readonly type: "security_advisory";
                    readonly summary: "This event occurs when there is activity relating to a global security advisory that was reviewed by GitHub. GitHub lists it for GitHub Apps, not for repositories.";
                }, {
                    readonly type: "security_and_analysis";
                    readonly summary: "This event occurs when code security and analysis features are enabled or disabled for a repository.";
                }, {
                    readonly type: "sponsorship";
                    readonly summary: "This event occurs when there is activity relating to a sponsorship listing. GitHub lists it for Sponsored accounts, not for repositories.";
                }, {
                    readonly type: "star";
                    readonly summary: "This event occurs when there is activity relating to repository stars.";
                }, {
                    readonly type: "status";
                    readonly summary: "This event occurs when the status of a Git commit changes.";
                }, {
                    readonly type: "sub_issues";
                    readonly summary: "This event occurs when there is activity relating to sub-issues.";
                }, {
                    readonly type: "team";
                    readonly summary: "This event occurs when there is activity relating to teams in an organization. GitHub lists it for Organizations, Enterprises and GitHub Apps, not for repositories.";
                }, {
                    readonly type: "team_add";
                    readonly summary: "This event occurs when a team is added to a repository.";
                }, {
                    readonly type: "watch";
                    readonly summary: "This event occurs when there is activity relating to watching, or subscribing to, a repository.";
                }, {
                    readonly type: "workflow_dispatch";
                    readonly summary: "This event occurs when a GitHub Actions workflow is manually triggered. GitHub lists it for GitHub Apps, not for repositories.";
                }, {
                    readonly type: "workflow_job";
                    readonly summary: "This event occurs when there is activity relating to a job in a GitHub Actions workflow.";
                }, {
                    readonly type: "workflow_run";
                    readonly summary: "This event occurs when there is activity relating to a run of a GitHub Actions workflow.";
                }];
            };
            readonly cli: readonly [{
                readonly name: "GitHub CLI";
                readonly command: "gh";
                readonly install: readonly [{
                    readonly manager: "apt";
                    readonly package: "gh";
                    readonly version: "2.106.0";
                }];
                readonly credential: "token";
                readonly env: "GH_TOKEN";
                readonly hosts: readonly ["github.com", "api.github.com"];
            }];
        };
        readonly credentials: {
            readonly token: {
                readonly type: "secret";
                readonly label: "Personal access token";
                readonly permissions: "Chosen when the token is created. A fine-grained token lists the repositories it can reach and read or write access for each area.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly placeholder: "github_pat_...";
                    readonly help: "Create a fine-grained token at github.com/settings/personal-access-tokens.";
                }];
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your GitHub App";
                readonly permissions: "Set on the GitHub App itself, not requested at sign-in. The person signing in can only grant what both they and the app are allowed to do.";
                readonly authorization_url: "https://github.com/login/oauth/authorize";
                readonly token_url: "https://github.com/login/oauth/access_token";
                readonly scopes: readonly [];
                readonly client: {
                    readonly setup: readonly ["Register a GitHub App at github.com/settings/apps/new.", "Set its callback URL to: {redirect_url}", "Choose the repository and account permissions the agent should have.", "Generate a client secret, then copy the client ID and secret into the boxes below."];
                };
                readonly refresh: {
                    readonly rotates: true;
                };
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret";
                readonly permissions: "Proves an event came from GitHub. Grants no access to GitHub.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                    readonly help: "Any long random text. Enter the same value in GitHub's webhook form.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://github.com/", "https://brand.github.com/foundations/logo"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/github/github-mcp-server/main/README.md"];
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.github.com/en/rest/users/users?apiVersion=2022-11-28", "https://docs.github.com/en/rest/authentication/authenticating-to-the-rest-api", "https://docs.github.com/en/rest/issues/issues#create-an-issue", "https://raw.githubusercontent.com/github/rest-api-description/main/README.md"];
            };
            readonly app: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-user-access-token-for-a-github-app", "https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/refreshing-user-access-tokens"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries", "https://docs.github.com/en/webhooks/webhook-events-and-payloads", "https://raw.githubusercontent.com/github/rest-api-description/main/descriptions/api.github.com/api.github.com.json", "https://docs.github.com/en/rest/repos/webhooks?apiVersion=2022-11-28"];
            };
            readonly poll: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.github.com/en/rest/issues/issues#list-repository-issues", "https://docs.github.com/en/rest/issues/comments#list-issue-comments-for-a-repository", "https://docs.github.com/en/rest/pulls/comments#list-review-comments-in-a-repository"];
            };
            readonly cli: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/cli/cli/trunk/docs/install_linux.md", "https://cli.github.com/packages/dists/stable/main/binary-amd64/Packages", "https://cli.github.com/manual/gh_help_environment", "https://cli.github.com/manual/gh_api"];
            };
            readonly channel: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://docs.github.com/en/webhooks/webhook-events-and-payloads#issue_comment", "https://docs.github.com/en/graphql/reference/issues#addcommentinput"];
            };
        };
    };
};
export default _default;
