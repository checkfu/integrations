export default {
    "format": 1,
    "id": "github",
    "name": "GitHub",
    "surfaces": {
        "webhook": {
            "protocol": "github-hmac",
            "setup": "generate"
        },
        "channel": {
            "protocol": "catalog",
            "maxReplyCharacters": 4000
        }
    },
    "reference": {
        "domain": "github.com",
        "categories": [
            "code-hosting"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://api.githubcopilot.com/mcp/",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "app"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/github/rest-api-description/main/descriptions/api.github.com/api.github.com.json",
                "document_operations": [
                    "issues_list_for_repo"
                ],
                "base_url": "https://api.github.com",
                "headers": {
                    "Accept": "application/vnd.github+json"
                },
                "accepts": [
                    {
                        "credential": "token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "app"
                    }
                ],
                "check": {
                    "request": "GET /user",
                    "account": "{login}"
                },
                "actions": [
                    {
                        "name": "create_issue",
                        "request": "POST /repos/{owner}/{repo}/issues",
                        "summary": "Create an issue in a repository.",
                        "request_media_type": "application/json",
                        "response_media_type": "application/vnd.github+json",
                        "success_status": 201,
                        "input": {
                            "owner": {
                                "type": "string",
                                "description": "Repository owner."
                            },
                            "repo": {
                                "type": "string",
                                "description": "Repository name."
                            },
                            "title": {
                                "type": "string",
                                "description": "Issue title.",
                                "required": true
                            },
                            "body": {
                                "type": "string",
                                "description": "Issue body in Markdown."
                            }
                        }
                    }
                ]
            },
            "channel": {
                "route": "{body.repository.node_id}",
                "shared_conversation": {
                    "organization": "data.node.repository.id",
                    "viewer": "data.viewer.id",
                    "space": "data.node.id",
                    "check": {
                        "credential": "token",
                        "request": "POST /graphql",
                        "static_body": {
                            "query": "query($subject: ID!) { viewer { id } node(id: $subject) { id ... on Issue { repository { id } } ... on PullRequest { repository { id } } } }"
                        },
                        "body": {
                            "variables": {
                                "subject": "{address.space}"
                            }
                        }
                    }
                },
                "messages": [
                    {
                        "event": "issue_comment.created",
                        "kind": "shared",
                        "when": {
                            "{body.sender.type}": "User"
                        },
                        "id": "{body.comment.node_id}",
                        "space": "{body.issue.node_id}",
                        "sender": "{body.sender.node_id}",
                        "text": "{body.comment.body}"
                    }
                ],
                "reply": {
                    "credential": "token",
                    "request": "POST /graphql",
                    "static_body": {
                        "query": "mutation($input: AddCommentInput!) { addComment(input: $input) { commentEdge { node { id } } } }"
                    },
                    "body": {
                        "variables": {
                            "input": {
                                "subjectId": "{address.space}",
                                "body": "{text}"
                            }
                        }
                    },
                    "id": "{body.data.addComment.commentEdge.node.id}"
                }
            },
            "poll": [
                {
                    "id": "updated_issues",
                    "summary": "Repository issues and pull requests updated after setup",
                    "credential": "token",
                    "request": "GET /repos/{owner}/{repo}/issues",
                    "inputs": [
                        {
                            "id": "owner",
                            "label": "Repository owner"
                        },
                        {
                            "id": "repo",
                            "label": "Repository name"
                        }
                    ],
                    "page_size_parameter": "per_page",
                    "query": {
                        "state": "all",
                        "sort": "updated",
                        "direction": "asc",
                        "per_page": 100
                    },
                    "items": "",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "updated_at"
                    },
                    "cursor": {
                        "parameter": "since",
                        "page_parameter": "page",
                        "precision_ms": 1000
                    },
                    "examples": [
                        {
                            "source": "https://docs.github.com/en/rest/issues/issues#list-repository-issues",
                            "inputs": {
                                "owner": "octocat",
                                "repo": "Hello-World"
                            },
                            "host": "api.github.com",
                            "request": {
                                "url": "https://api.github.com/repos/octocat/Hello-World/issues?state=all&sort=updated&direction=asc&per_page=100&since=2011-04-22T13%3A33%3A48Z",
                                "headers": {
                                    "accept": "application/vnd.github+json"
                                }
                            },
                            "start": "2011-04-22T13:33:49.000Z",
                            "body": [
                                {
                                    "id": 1,
                                    "updated_at": "2011-04-22T13:33:48Z"
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "updated_issue_comments",
                    "summary": "New and edited issue and pull request conversation comments in a repository",
                    "credential": "token",
                    "request": "GET /repos/{owner}/{repo}/issues/comments",
                    "inputs": [
                        {
                            "id": "owner",
                            "label": "Repository owner"
                        },
                        {
                            "id": "repo",
                            "label": "Repository name"
                        }
                    ],
                    "page_size_parameter": "per_page",
                    "query": {
                        "sort": "updated",
                        "direction": "asc",
                        "per_page": 100
                    },
                    "items": "",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "updated_at"
                    },
                    "cursor": {
                        "parameter": "since",
                        "page_parameter": "page",
                        "precision_ms": 1000
                    },
                    "examples": [
                        {
                            "source": "https://docs.github.com/en/rest/issues/comments#list-issue-comments-for-a-repository",
                            "inputs": {
                                "owner": "octocat",
                                "repo": "Hello-World"
                            },
                            "host": "api.github.com",
                            "request": {
                                "url": "https://api.github.com/repos/octocat/Hello-World/issues/comments?sort=updated&direction=asc&per_page=100&since=2011-04-14T16%3A00%3A49Z",
                                "headers": {
                                    "accept": "application/vnd.github+json"
                                }
                            },
                            "start": "2011-04-14T16:00:50.000Z",
                            "body": [
                                {
                                    "id": 1,
                                    "updated_at": "2011-04-14T16:00:49Z"
                                }
                            ]
                        }
                    ]
                },
                {
                    "id": "updated_review_comments",
                    "summary": "New and edited comments on pull request diffs in a repository",
                    "credential": "token",
                    "request": "GET /repos/{owner}/{repo}/pulls/comments",
                    "inputs": [
                        {
                            "id": "owner",
                            "label": "Repository owner"
                        },
                        {
                            "id": "repo",
                            "label": "Repository name"
                        }
                    ],
                    "page_size_parameter": "per_page",
                    "query": {
                        "sort": "updated",
                        "direction": "asc",
                        "per_page": 100
                    },
                    "items": "",
                    "item_id": "id",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "updated_at"
                    },
                    "cursor": {
                        "parameter": "since",
                        "page_parameter": "page",
                        "precision_ms": 1000
                    },
                    "examples": [
                        {
                            "source": "https://docs.github.com/en/rest/pulls/comments#list-review-comments-in-a-repository",
                            "inputs": {
                                "owner": "octocat",
                                "repo": "Hello-World"
                            },
                            "host": "api.github.com",
                            "request": {
                                "url": "https://api.github.com/repos/octocat/Hello-World/pulls/comments?sort=updated&direction=asc&per_page=100&since=2011-04-14T16%3A00%3A49Z",
                                "headers": {
                                    "accept": "application/vnd.github+json"
                                }
                            },
                            "start": "2011-04-14T16:00:50.000Z",
                            "body": [
                                {
                                    "id": 10,
                                    "updated_at": "2011-04-14T16:00:49Z"
                                }
                            ]
                        }
                    ]
                }
            ],
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "Admin access to the repository or organization that sends the events.",
                "setup": [
                    "In the repository or organization, open Settings, then Webhooks, and choose Add webhook.",
                    "Payload URL: {events_url}",
                    "Set the content type to application/json.",
                    "Enter the webhook secret, choose which events to send, and save."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Hub-Signature-256",
                    "header_format": "sha256={signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{header.X-GitHub-Event}.{body.action}",
                "event_type_fallback": "{header.X-GitHub-Event}",
                "event_shapes": [
                    {
                        "value": "issue_comment.{body.action}",
                        "objects": [
                            "issue",
                            "comment"
                        ],
                        "absent": [
                            "pull_request",
                            "review",
                            "thread"
                        ],
                        "when": {
                            "action": [
                                "created",
                                "deleted",
                                "edited",
                                "pinned",
                                "unpinned"
                            ]
                        }
                    },
                    {
                        "value": "pull_request.{body.action}",
                        "objects": [
                            "pull_request"
                        ],
                        "absent": [
                            "comment",
                            "review",
                            "thread"
                        ],
                        "when": {
                            "action": [
                                "assigned",
                                "auto_merge_disabled",
                                "auto_merge_enabled",
                                "closed",
                                "converted_to_draft",
                                "demilestoned",
                                "dequeued",
                                "edited",
                                "enqueued",
                                "labeled",
                                "locked",
                                "milestoned",
                                "opened",
                                "ready_for_review",
                                "reopened",
                                "review_request_removed",
                                "review_requested",
                                "stacked",
                                "synchronize",
                                "unassigned",
                                "unlabeled",
                                "unlocked"
                            ]
                        }
                    },
                    {
                        "value": "issues.{body.action}",
                        "objects": [
                            "issue"
                        ],
                        "absent": [
                            "comment",
                            "pull_request"
                        ],
                        "when": {
                            "action": [
                                "assigned",
                                "closed",
                                "deleted",
                                "demilestoned",
                                "edited",
                                "field_added",
                                "field_removed",
                                "labeled",
                                "locked",
                                "milestoned",
                                "opened",
                                "pinned",
                                "reopened",
                                "status_changed",
                                "transferred",
                                "typed",
                                "unassigned",
                                "unlabeled",
                                "unlocked",
                                "unpinned",
                                "untyped"
                            ]
                        }
                    }
                ],
                "event_id": "{header.X-GitHub-Delivery}",
                "event_id_from": "authenticated_signature",
                "event_account": "{body.repository.id}",
                "field_formats": {
                    "account": "positive_integer"
                },
                "ignore_types": [
                    "ping"
                ],
                "subscribe": {
                    "credential": "token",
                    "request": "POST /repos/{owner}/{repo}/hooks",
                    "inputs": [
                        {
                            "id": "owner",
                            "label": "Repository owner",
                            "help": "The account that owns the repository, as in github.com/OWNER/repository."
                        },
                        {
                            "id": "repo",
                            "label": "Repository name",
                            "help": "The repository's name, without .git."
                        }
                    ],
                    "body": {
                        "name": "web",
                        "active": true,
                        "events": "{types}",
                        "config": {
                            "url": "{events_url}",
                            "content_type": "json",
                            "secret": "{secret}"
                        }
                    },
                    "secret": {
                        "generate": true
                    },
                    "id": "{id}",
                    "unsubscribe": "DELETE /repos/{owner}/{repo}/hooks/{subscription_id}",
                    "response_callback_url": "config.url",
                    "response_events": "events",
                    "response_example": {
                        "source": "https://docs.github.com/en/rest/repos/webhooks?apiVersion=2022-11-28#create-a-repository-webhook",
                        "request_url": "https://checks.example.com/received",
                        "request_events": [
                            "issue_comment"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.github.com/repos/test-account/sample/hooks",
                            "inputs": {
                                "owner": "test-account",
                                "repo": "sample"
                            },
                            "secret": "sample-signing-secret",
                            "body": {
                                "name": "web",
                                "active": true,
                                "events": [
                                    "issue_comment"
                                ],
                                "config": {
                                    "url": "https://checks.example.com/received",
                                    "content_type": "json",
                                    "secret": "sample-signing-secret"
                                }
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.github.com/repos/test-account/sample/hooks/12345678"
                        },
                        "body": {
                            "id": 12345678,
                            "config": {
                                "url": "https://checks.example.com/received"
                            },
                            "events": [
                                "issue_comment"
                            ]
                        }
                    }
                },
                "types": [
                    {
                        "type": "branch_protection_configuration",
                        "summary": "This event occurs when there is a change to branch protection configurations for a repository."
                    },
                    {
                        "type": "branch_protection_rule",
                        "summary": "This event occurs when there is activity relating to branch protection rules."
                    },
                    {
                        "type": "check_run",
                        "summary": "This event occurs when there is activity relating to a check run."
                    },
                    {
                        "type": "check_suite",
                        "summary": "This event occurs when there is activity relating to a check suite."
                    },
                    {
                        "type": "code_scanning_alert",
                        "summary": "This event occurs when there is activity relating to code scanning alerts in a repository."
                    },
                    {
                        "type": "commit_comment",
                        "summary": "This event occurs when there is activity relating to commit comments."
                    },
                    {
                        "type": "create",
                        "summary": "This event occurs when a Git branch or tag is created."
                    },
                    {
                        "type": "custom_property",
                        "summary": "This event occurs when there is activity relating to a custom property. GitHub lists it for Enterprises, Organizations and GitHub Apps, not for repositories."
                    },
                    {
                        "type": "custom_property_values",
                        "summary": "This event occurs when there is activity relating to custom property values for a repository."
                    },
                    {
                        "type": "delete",
                        "summary": "This event occurs when a Git branch or tag is deleted."
                    },
                    {
                        "type": "dependabot_alert",
                        "summary": "This event occurs when there is activity relating to Dependabot alerts."
                    },
                    {
                        "type": "deploy_key",
                        "summary": "This event occurs when there is activity relating to deploy keys."
                    },
                    {
                        "type": "deployment",
                        "summary": "This event occurs when there is activity relating to deployments."
                    },
                    {
                        "type": "deployment_protection_rule",
                        "summary": "This event occurs when there is activity relating to deployment protection rules. GitHub lists it for GitHub Apps, not for repositories."
                    },
                    {
                        "type": "deployment_review",
                        "summary": "This event occurs when there is activity relating to deployment reviews. GitHub lists it for GitHub Apps, not for repositories."
                    },
                    {
                        "type": "deployment_status",
                        "summary": "This event occurs when there is activity relating to deployment statuses."
                    },
                    {
                        "type": "discussion",
                        "summary": "This event occurs when there is activity relating to a discussion."
                    },
                    {
                        "type": "discussion_comment",
                        "summary": "This event occurs when there is activity relating to a comment on a discussion."
                    },
                    {
                        "type": "fork",
                        "summary": "This event occurs when someone forks a repository."
                    },
                    {
                        "type": "github_app_authorization",
                        "summary": "This event occurs when a user revokes their authorization of a GitHub App. GitHub lists it for GitHub Apps, not for repositories."
                    },
                    {
                        "type": "gollum",
                        "summary": "This event occurs when someone creates or updates a wiki page."
                    },
                    {
                        "type": "installation",
                        "summary": "This event occurs when there is activity relating to a GitHub App installation. GitHub lists it for GitHub Apps, not for repositories."
                    },
                    {
                        "type": "installation_repositories",
                        "summary": "This event occurs when there is activity relating to which repositories a GitHub App installation can access. GitHub lists it for GitHub Apps, not for repositories."
                    },
                    {
                        "type": "installation_target",
                        "summary": "This event occurs when there is activity relating to the user or organization account that a GitHub App is installed on. GitHub lists it for GitHub Apps, not for repositories."
                    },
                    {
                        "type": "issue_comment",
                        "summary": "This event occurs when there is activity relating to a comment on an issue or pull request."
                    },
                    {
                        "type": "issue_dependencies",
                        "summary": "This event occurs when there is activity relating to issue dependencies, such as blocking or blocked-by relationships."
                    },
                    {
                        "type": "issue_relates_to",
                        "summary": "This event occurs when there is activity relating to a \"relates to\" relationship between two issues."
                    },
                    {
                        "type": "issues",
                        "summary": "This event occurs when there is activity relating to an issue."
                    },
                    {
                        "type": "label",
                        "summary": "This event occurs when there is activity relating to labels."
                    },
                    {
                        "type": "marketplace_purchase",
                        "summary": "This event occurs when there is activity relating to a GitHub Marketplace purchase. GitHub lists it for GitHub Marketplace, not for repositories."
                    },
                    {
                        "type": "member",
                        "summary": "This event occurs when there is activity relating to collaborators in a repository."
                    },
                    {
                        "type": "membership",
                        "summary": "This event occurs when there is activity relating to team membership. GitHub lists it for Organizations, Enterprises and GitHub Apps, not for repositories."
                    },
                    {
                        "type": "merge_group",
                        "summary": "This event occurs when there is activity relating to a merge group in a merge queue. GitHub lists it for GitHub Apps, not for repositories."
                    },
                    {
                        "type": "meta",
                        "summary": "This event occurs when there is activity relating to a webhook itself."
                    },
                    {
                        "type": "milestone",
                        "summary": "This event occurs when there is activity relating to milestones."
                    },
                    {
                        "type": "org_block",
                        "summary": "This event occurs when organization owners or moderators block or unblock a non-member from collaborating on the organization's repositories. GitHub lists it for Organizations, Enterprises and GitHub Apps, not for repositories."
                    },
                    {
                        "type": "organization",
                        "summary": "This event occurs when there is activity relating to an organization and its members. GitHub lists it for Organizations, Enterprises and GitHub Apps, not for repositories."
                    },
                    {
                        "type": "package",
                        "summary": "This event occurs when there is activity relating to GitHub Packages."
                    },
                    {
                        "type": "page_build",
                        "summary": "This event occurs when there is an attempted build of a GitHub Pages site."
                    },
                    {
                        "type": "personal_access_token_request",
                        "summary": "This event occurs when there is activity relating to a request for a fine-grained personal access token to access resources that belong to a resource owner that requires approval for token access. GitHub lists it for GitHub Apps and Organizations, not for repositories."
                    },
                    {
                        "type": "project",
                        "summary": "This event occurs when there is activity relating to a project (classic)."
                    },
                    {
                        "type": "project_card",
                        "summary": "This event occurs when there is activity relating to a card on a project (classic)."
                    },
                    {
                        "type": "project_column",
                        "summary": "This event occurs when there is activity relating to a column on a project (classic)."
                    },
                    {
                        "type": "projects_v2",
                        "summary": "This event occurs when there is activity relating to an organization-level project. GitHub lists it for Organizations, not for repositories."
                    },
                    {
                        "type": "projects_v2_item",
                        "summary": "This event occurs when there is activity relating to an item on an organization-level project. GitHub lists it for Organizations, not for repositories."
                    },
                    {
                        "type": "projects_v2_status_update",
                        "summary": "This event occurs when there is activity relating to a status update on an organization-level project. GitHub lists it for Organizations, not for repositories."
                    },
                    {
                        "type": "public",
                        "summary": "This event occurs when repository visibility changes from private to public."
                    },
                    {
                        "type": "pull_request",
                        "summary": "This event occurs when there is activity on a pull request."
                    },
                    {
                        "type": "pull_request_review",
                        "summary": "This event occurs when there is activity relating to a pull request review."
                    },
                    {
                        "type": "pull_request_review_comment",
                        "summary": "This event occurs when there is activity relating to a pull request review comment."
                    },
                    {
                        "type": "pull_request_review_thread",
                        "summary": "This event occurs when there is activity relating to a comment thread on a pull request."
                    },
                    {
                        "type": "push",
                        "summary": "This event occurs when there is a push to a repository branch."
                    },
                    {
                        "type": "registry_package",
                        "summary": "This event occurs when there is activity relating to GitHub Packages."
                    },
                    {
                        "type": "release",
                        "summary": "This event occurs when there is activity relating to releases."
                    },
                    {
                        "type": "repository",
                        "summary": "This event occurs when there is activity relating to repositories."
                    },
                    {
                        "type": "repository_advisory",
                        "summary": "This event occurs when there is activity relating to a repository security advisory."
                    },
                    {
                        "type": "repository_dispatch",
                        "summary": "This event occurs when a GitHub App sends a POST request to /repos/{owner}/{repo}/dispatches. GitHub lists it for GitHub Apps, not for repositories."
                    },
                    {
                        "type": "repository_import",
                        "summary": "This event occurs when a repository is imported to GitHub."
                    },
                    {
                        "type": "repository_ruleset",
                        "summary": "This event occurs when there is activity relating to repository rulesets."
                    },
                    {
                        "type": "repository_vulnerability_alert",
                        "summary": "This event occurs when there is activity relating to a security vulnerability alert in a repository."
                    },
                    {
                        "type": "secret_scanning_alert",
                        "summary": "This event occurs when there is activity relating to a secret scanning alert."
                    },
                    {
                        "type": "secret_scanning_alert_location",
                        "summary": "This event occurs when there is activity relating to the locations of a secret in a secret scanning alert."
                    },
                    {
                        "type": "secret_scanning_scan",
                        "summary": "This event occurs when secret scanning completes certain scans on a repository."
                    },
                    {
                        "type": "security_advisory",
                        "summary": "This event occurs when there is activity relating to a global security advisory that was reviewed by GitHub. GitHub lists it for GitHub Apps, not for repositories."
                    },
                    {
                        "type": "security_and_analysis",
                        "summary": "This event occurs when code security and analysis features are enabled or disabled for a repository."
                    },
                    {
                        "type": "sponsorship",
                        "summary": "This event occurs when there is activity relating to a sponsorship listing. GitHub lists it for Sponsored accounts, not for repositories."
                    },
                    {
                        "type": "star",
                        "summary": "This event occurs when there is activity relating to repository stars."
                    },
                    {
                        "type": "status",
                        "summary": "This event occurs when the status of a Git commit changes."
                    },
                    {
                        "type": "sub_issues",
                        "summary": "This event occurs when there is activity relating to sub-issues."
                    },
                    {
                        "type": "team",
                        "summary": "This event occurs when there is activity relating to teams in an organization. GitHub lists it for Organizations, Enterprises and GitHub Apps, not for repositories."
                    },
                    {
                        "type": "team_add",
                        "summary": "This event occurs when a team is added to a repository."
                    },
                    {
                        "type": "watch",
                        "summary": "This event occurs when there is activity relating to watching, or subscribing to, a repository."
                    },
                    {
                        "type": "workflow_dispatch",
                        "summary": "This event occurs when a GitHub Actions workflow is manually triggered. GitHub lists it for GitHub Apps, not for repositories."
                    },
                    {
                        "type": "workflow_job",
                        "summary": "This event occurs when there is activity relating to a job in a GitHub Actions workflow."
                    },
                    {
                        "type": "workflow_run",
                        "summary": "This event occurs when there is activity relating to a run of a GitHub Actions workflow."
                    }
                ]
            },
            "cli": [
                {
                    "name": "GitHub CLI",
                    "command": "gh",
                    "install": [
                        {
                            "manager": "apt",
                            "package": "gh",
                            "version": "2.106.0"
                        }
                    ],
                    "credential": "token",
                    "env": "GH_TOKEN",
                    "hosts": [
                        "github.com",
                        "api.github.com"
                    ]
                }
            ]
        },
        "credentials": {
            "token": {
                "type": "secret",
                "label": "Personal access token",
                "permissions": "Chosen when the token is created. A fine-grained token lists the repositories it can reach and read or write access for each area.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "placeholder": "github_pat_...",
                        "help": "Create a fine-grained token at github.com/settings/personal-access-tokens."
                    }
                ]
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your GitHub App",
                "permissions": "Set on the GitHub App itself, not requested at sign-in. The person signing in can only grant what both they and the app are allowed to do.",
                "authorization_url": "https://github.com/login/oauth/authorize",
                "token_url": "https://github.com/login/oauth/access_token",
                "scopes": [],
                "client": {
                    "setup": [
                        "Register a GitHub App at github.com/settings/apps/new.",
                        "Set its callback URL to: {redirect_url}",
                        "Choose the repository and account permissions the agent should have.",
                        "Generate a client secret, then copy the client ID and secret into the boxes below."
                    ]
                },
                "refresh": {
                    "rotates": true
                }
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook secret",
                "permissions": "Proves an event came from GitHub. Grants no access to GitHub.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook secret",
                        "secret": true,
                        "help": "Any long random text. Enter the same value in GitHub's webhook form."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://github.com/",
                    "https://brand.github.com/foundations/logo"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/github/github-mcp-server/main/README.md"
                ]
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.github.com/en/rest/users/users?apiVersion=2022-11-28",
                    "https://docs.github.com/en/rest/authentication/authenticating-to-the-rest-api",
                    "https://docs.github.com/en/rest/issues/issues#create-an-issue",
                    "https://raw.githubusercontent.com/github/rest-api-description/main/README.md"
                ]
            },
            "app": {
                "read": "2026-11-29",
                "from": [
                    "https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/generating-a-user-access-token-for-a-github-app",
                    "https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/refreshing-user-access-tokens"
                ]
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries",
                    "https://docs.github.com/en/webhooks/webhook-events-and-payloads",
                    "https://raw.githubusercontent.com/github/rest-api-description/main/descriptions/api.github.com/api.github.com.json",
                    "https://docs.github.com/en/rest/repos/webhooks?apiVersion=2022-11-28"
                ]
            },
            "poll": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.github.com/en/rest/issues/issues#list-repository-issues",
                    "https://docs.github.com/en/rest/issues/comments#list-issue-comments-for-a-repository",
                    "https://docs.github.com/en/rest/pulls/comments#list-review-comments-in-a-repository"
                ]
            },
            "cli": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/cli/cli/trunk/docs/install_linux.md",
                    "https://cli.github.com/packages/dists/stable/main/binary-amd64/Packages",
                    "https://cli.github.com/manual/gh_help_environment",
                    "https://cli.github.com/manual/gh_api"
                ]
            },
            "channel": {
                "read": "2026-12-08",
                "from": [
                    "https://docs.github.com/en/webhooks/webhook-events-and-payloads#issue_comment",
                    "https://docs.github.com/en/graphql/reference/issues#addcommentinput"
                ]
            }
        }
    }
};
