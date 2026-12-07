export default {
    "format": 1,
    "id": "bitbucket",
    "name": "Bitbucket Cloud",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "bitbucket.org",
        "categories": [
            "code-hosting"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.atlassian.com/v2/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "basic": {
                                "username": "{email}",
                                "password": "{token}"
                            }
                        }
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://api.bitbucket.org/swagger.json",
                "base_url": "https://api.bitbucket.org",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    },
                    {
                        "credential": "consumer"
                    }
                ],
                "check": {
                    "request": "GET /2.0/user",
                    "account": "{display_name}"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "Repository administrator, the only users who can create a webhook on a repository. A repository allows up to 50 webhooks.",
                "setup": [
                    "In the repository, open Repository settings, then Webhooks under Workflow, and choose Add webhook.",
                    "Enter a title.",
                    "URL: {events_url}",
                    "Enter the secret. Bitbucket cannot show it again once the webhook is saved.",
                    "Choose the triggers to send (the default is Repository push) and save."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "hex",
                    "header": "X-Hub-Signature",
                    "header_format": "sha256={signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{header.X-Event-Key}",
                "event_id": "{header.X-Request-UUID}",
                "subscribe": {
                    "credential": "api_token",
                    "request": "POST /2.0/repositories/{workspace}/{repo_slug}/hooks",
                    "inputs": [
                        {
                            "id": "workspace",
                            "label": "Workspace",
                            "help": "The workspace ID (slug), as in bitbucket.org/WORKSPACE/repository."
                        },
                        {
                            "id": "repo_slug",
                            "label": "Repository slug",
                            "help": "The repository's slug, as in bitbucket.org/workspace/REPOSITORY."
                        }
                    ],
                    "body": {
                        "url": "{events_url}",
                        "active": true,
                        "secret": "{secret}",
                        "events": "{types}"
                    },
                    "secret": {
                        "generate": true
                    },
                    "id": "{uuid}",
                    "unsubscribe": "DELETE /2.0/repositories/{workspace}/{repo_slug}/hooks/{subscription_id}"
                },
                "types": [
                    {
                        "type": "repo:push",
                        "summary": "Commits are pushed to a repository."
                    },
                    {
                        "type": "repo:fork",
                        "summary": "A repository is forked."
                    },
                    {
                        "type": "repo:updated",
                        "summary": "The name, description, website, or language is changed in repository settings."
                    },
                    {
                        "type": "repo:transfer",
                        "summary": "A repository transfer is accepted."
                    },
                    {
                        "type": "repo:commit_comment_created",
                        "summary": "Someone comments on a commit."
                    },
                    {
                        "type": "repo:commit_status_created",
                        "summary": "A build or CI system attaches a new status to a pushed commit."
                    },
                    {
                        "type": "repo:commit_status_updated",
                        "summary": "A build or CI system changes an existing commit status."
                    },
                    {
                        "type": "repo:deleted",
                        "summary": "A repository is hard deleted, which can take up to 30 days after the deletion."
                    },
                    {
                        "type": "issue:created",
                        "summary": "An issue is created in a repository."
                    },
                    {
                        "type": "issue:updated",
                        "summary": "An issue is updated."
                    },
                    {
                        "type": "issue:comment_created",
                        "summary": "Someone comments on an issue."
                    },
                    {
                        "type": "pullrequest:created",
                        "summary": "A pull request is created."
                    },
                    {
                        "type": "pullrequest:updated",
                        "summary": "A pull request is updated."
                    },
                    {
                        "type": "pullrequest:changes_request_created",
                        "summary": "A change request is added to a pull request."
                    },
                    {
                        "type": "pullrequest:changes_request_removed",
                        "summary": "A change request is removed from a pull request."
                    },
                    {
                        "type": "pullrequest:approved",
                        "summary": "A pull request is approved."
                    },
                    {
                        "type": "pullrequest:unapproved",
                        "summary": "An approval is removed from a pull request."
                    },
                    {
                        "type": "pullrequest:fulfilled",
                        "summary": "A pull request is merged."
                    },
                    {
                        "type": "pullrequest:rejected",
                        "summary": "A pull request is declined."
                    },
                    {
                        "type": "pullrequest:comment_created",
                        "summary": "Someone comments on a pull request."
                    },
                    {
                        "type": "pullrequest:comment_updated",
                        "summary": "A pull request comment is edited; repeated edits in a short window may send only one event."
                    },
                    {
                        "type": "pullrequest:comment_deleted",
                        "summary": "A pull request comment is deleted."
                    },
                    {
                        "type": "pullrequest:comment_resolved",
                        "summary": "A pull request comment is resolved."
                    },
                    {
                        "type": "pullrequest:comment_reopened",
                        "summary": "A pull request comment is reopened."
                    },
                    {
                        "type": "pipeline:span_created",
                        "summary": "A pipeline run completes and an OpenTelemetry trace is created."
                    }
                ]
            }
        },
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Atlassian API token",
                "permissions": "Set when the token is created: Bitbucket API tokens must have scopes. It acts as the Atlassian account that created it.",
                "fields": [
                    {
                        "id": "email",
                        "label": "Atlassian account email",
                        "placeholder": "you@example.com",
                        "help": "The email address of the Atlassian account that owns the token."
                    },
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Create an API token with the scopes the agent needs, including the webhook scopes to create webhooks."
                    }
                ]
            },
            "consumer": {
                "type": "oauth",
                "label": "Sign in with your OAuth consumer",
                "permissions": "Set on the OAuth consumer itself: Bitbucket ignores the scope requested at sign-in and uses the permissions chosen on the consumer.",
                "authorization_url": "https://bitbucket.org/site/oauth2/authorize",
                "token_url": "https://bitbucket.org/site/oauth2/access_token",
                "scopes": [],
                "client_auth": "client_secret_basic",
                "client": {
                    "setup": [
                        "In Bitbucket, open your profile avatar, choose the workspace, then Settings, then Workspace settings.",
                        "Under Apps and features, select OAuth consumers, then Add consumer.",
                        "Enter a name. Set the callback URL to {redirect_url}",
                        "Choose the permissions the agent should have, including Webhooks if it will create webhooks, and save.",
                        "Expand the consumer, then copy its key and secret into the boxes below."
                    ]
                }
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook secret",
                "permissions": "Proves an event came from Bitbucket. Grants no access to Bitbucket.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook secret",
                        "secret": true,
                        "help": "A random string of text with high entropy. Enter the same value in Bitbucket's webhook form. Bitbucket cannot show it again once the webhook is saved."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://bitbucket.org/product",
                    "https://www.atlassian.com/legal/trademark",
                    "https://atlassian.design/foundations/logos",
                    "https://developer.atlassian.com/cloud/bitbucket/index.md",
                    "https://www.atlassian.com/software/bitbucket/pricing",
                    "https://support.atlassian.com/bitbucket-cloud/"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://support.atlassian.com/bitbucket-cloud/docs/manage-webhooks/",
                    "https://support.atlassian.com/bitbucket-cloud/docs/event-payloads/",
                    "https://api.bitbucket.org/swagger.json"
                ],
                "quote": "The signature will be the HMAC of the body using the hash specified in method."
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://api.bitbucket.org/swagger.json",
                    "https://support.atlassian.com/bitbucket-cloud/docs/using-api-tokens/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://support.atlassian.com/atlassian-ai-gateway/docs/supported-tools/",
                    "https://support.atlassian.com/atlassian-ai-gateway/docs/configure-authentication-via-api-token/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://support.atlassian.com/bitbucket-cloud/docs/use-oauth-on-bitbucket-cloud/",
                    "https://support.atlassian.com/bitbucket-cloud/docs/using-api-tokens/"
                ]
            }
        }
    }
};
