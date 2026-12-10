export default {
    "format": 1,
    "id": "vercel",
    "name": "Vercel",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "vercel.com",
        "categories": [
            "hosting"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.vercel.com",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "openapi",
                "description": "https://vercel.com/openapi.json",
                "document_operations": [
                    "getDeployments"
                ],
                "base_url": "https://api.vercel.com",
                "accepts": [
                    {
                        "credential": "access_token",
                        "send": {
                            "header": "Authorization",
                            "value": "Bearer {token}"
                        }
                    }
                ],
                "refused": [
                    {
                        "status": 403,
                        "where": {
                            "error.invalidToken": true
                        }
                    }
                ],
                "check": {
                    "request": "GET /v7/deployments?limit=1"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "webhook_secret"
                    }
                ],
                "requires": "A team on a Pro or Enterprise plan, which is where Vercel offers account webhooks, and permission to configure that team's webhooks. A team can have up to 20 custom webhooks.",
                "setup": [
                    "In the Vercel dashboard, choose your team scope and go to Settings, then Webhooks.",
                    "Select the events to listen to, such as Deployment Created, Deployment Error or Project Created.",
                    "Choose the target projects. Project events are available only when All Team Projects is selected.",
                    "Enter this as the endpoint URL: {events_url}",
                    "Click Create Webhook. The Webhook Created dialog shows a secret key that is not shown again. Copy it into the box below, then click Done."
                ],
                "verify": {
                    "type": "hmac_sha1",
                    "encoding": "hex",
                    "header": "x-vercel-signature",
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "examples": [
                    {
                        "name": "Vercel deployment event signed with the published Node example",
                        "source": "https://vercel.com/docs/webhooks/webhooks-api",
                        "at": "2026-12-07T00:00:00Z",
                        "secret": "fixture-vercel-secret",
                        "headers": {
                            "x-vercel-signature": "3419dd0d6f493793910b2e2c4161a2bc4a25a2fc"
                        },
                        "body": "{\"id\":\"evt_fixture\",\"type\":\"deployment.created\",\"createdAt\":1796601600000,\"payload\":{\"deployment\":{\"id\":\"dpl_fixture\"}}}",
                        "expected": {
                            "proof": "signature",
                            "event": "deployment.created",
                            "id": "evt_fixture",
                            "account": null
                        }
                    }
                ],
                "event_type": "{body.type}",
                "event_id": "{body.id}",
                "subscribe": {
                    "credential": "access_token",
                    "request": "POST /v1/webhooks",
                    "body": {
                        "url": "{events_url}",
                        "events": "{types}"
                    },
                    "secret": {
                        "from_response": "{secret}"
                    },
                    "id": "{id}",
                    "unsubscribe": "DELETE /v1/webhooks/{subscription_id}",
                    "response_callback_url": "url",
                    "response_events": "events",
                    "response_example": {
                        "source": "https://vercel.com/docs/rest-api/webhooks/creates-a-webhook",
                        "request_url": "https://example.com/hooks/vercel",
                        "request_events": [
                            "deployment.created"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://api.vercel.com/v1/webhooks",
                            "body": {
                                "url": "https://example.com/hooks/vercel",
                                "events": [
                                    "deployment.created"
                                ]
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.vercel.com/v1/webhooks/account_hook_GflD6EYyo7F4ViYS"
                        },
                        "body": {
                            "id": "account_hook_GflD6EYyo7F4ViYS",
                            "secret": "fixture-returned-vercel-secret",
                            "events": [
                                "deployment.created"
                            ],
                            "url": "https://example.com/hooks/vercel"
                        }
                    }
                },
                "types": [
                    {
                        "type": "deployment.canceled",
                        "summary": "Occurs whenever a deployment is canceled."
                    },
                    {
                        "type": "deployment.check-rerequested",
                        "summary": "Occurs when a user has requested for a check to be rerun after it failed. This event is deprecated. You can no longer add it to an integration webhook. Vercel continues to deliver it to integration webhooks that already listen for it."
                    },
                    {
                        "type": "deployment.cleanup",
                        "summary": "Occurs whenever a deployment is permanently deleted after the recovery period. This can happen due to explicit removal, retention rules, or when an integration installation is removed. This webhook does not fire immediately when a deployment is marked for deletion or when an integration installation is removed. Deployments marked for deletion enter a 30-day recovery period during which they can be restored. The deployment.cleanup webhook only fires after this recovery period ends and the deployment is permanently deleted."
                    },
                    {
                        "type": "deployment.created",
                        "summary": "Occurs whenever a deployment is created."
                    },
                    {
                        "type": "deployment.error",
                        "summary": "Occurs whenever a deployment has failed."
                    },
                    {
                        "type": "deployment.integration.action.cancel",
                        "summary": "Occurs when an integration deployment action or the deployment itself is canceled."
                    },
                    {
                        "type": "deployment.integration.action.cleanup",
                        "summary": "Occurs when a deployment that executed an integration deployment action is permanently deleted after the recovery period. This can happen due to the deployment retention policy, explicit removal, or when an integration installation is removed. This webhook does not fire immediately when a deployment is marked for deletion. The marked for deletion deployments enter a 30-day recovery period during which they can be restored. This webhook only fires after this recovery period ends and the deployment is permanently deleted."
                    },
                    {
                        "type": "deployment.integration.action.start",
                        "summary": "Occurs when a deployment starts an integration deployment action."
                    },
                    {
                        "type": "deployment.promoted",
                        "summary": "Occurs whenever a deployment is promoted. This event gets fired after a production deployment is promoted to start serving production traffic. This can happen automatically after a successful build, or after running the promote command."
                    },
                    {
                        "type": "deployment.rollback",
                        "summary": "Occurs when Vercel accepts an instant rollback request. This event confirms Vercel accepted your request. You might receive it before traffic finishes switching to the target deployment."
                    },
                    {
                        "type": "deployment.ready",
                        "summary": "Occurs whenever a deployment is successfully built and your integration has registered at least one check."
                    },
                    {
                        "type": "deployment.succeeded",
                        "summary": "Occurs whenever a deployment is ready. This event gets fired after all blocking Checks have passed. See deployment.ready if you registered Checks."
                    },
                    {
                        "type": "domain.created",
                        "summary": "Occurs whenever a domain has been created."
                    },
                    {
                        "type": "domain.auto-renew.changed",
                        "summary": "Occurs whenever a domain's auto-renewal setting is changed."
                    },
                    {
                        "type": "domain.certificate.add",
                        "summary": "Occurs whenever a new SSL certificate is added for a domain."
                    },
                    {
                        "type": "domain.certificate.add.failed",
                        "summary": "Occurs whenever adding a new SSL certificate for a domain fails."
                    },
                    {
                        "type": "domain.certificate.deleted",
                        "summary": "Occurs whenever an SSL certificate is deleted for a domain."
                    },
                    {
                        "type": "domain.certificate.renew",
                        "summary": "Occurs whenever an SSL certificate is renewed for a domain."
                    },
                    {
                        "type": "domain.certificate.renew.failed",
                        "summary": "Occurs whenever renewing an SSL certificate for a domain fails."
                    },
                    {
                        "type": "domain.dns.records.changed",
                        "summary": "Occurs whenever DNS records for a domain are modified."
                    },
                    {
                        "type": "domain.renewal",
                        "summary": "Occurs whenever a domain is renewed."
                    },
                    {
                        "type": "domain.renewal.failed",
                        "summary": "Occurs whenever a domain renewal fails."
                    },
                    {
                        "type": "domain.transfer-in.completed",
                        "summary": "Occurs whenever a domain transfer into Vercel is completed."
                    },
                    {
                        "type": "domain.transfer-in.failed",
                        "summary": "Occurs whenever a domain transfer into Vercel fails."
                    },
                    {
                        "type": "domain.transfer-in.started",
                        "summary": "Occurs whenever a domain transfer into Vercel is initiated."
                    },
                    {
                        "type": "project.domain.created",
                        "summary": "Occurs whenever a domain is added to a project."
                    },
                    {
                        "type": "project.domain.deleted",
                        "summary": "Occurs whenever a domain is removed from a project."
                    },
                    {
                        "type": "project.domain.moved",
                        "summary": "Occurs whenever a domain is moved from one project to another."
                    },
                    {
                        "type": "project.domain.unverified",
                        "summary": "Occurs whenever a project domain becomes unverified."
                    },
                    {
                        "type": "project.domain.updated",
                        "summary": "Occurs whenever a project domain is updated."
                    },
                    {
                        "type": "project.domain.verified",
                        "summary": "Occurs whenever a project domain is verified."
                    },
                    {
                        "type": "integration-configuration.permission-upgraded",
                        "summary": "Occurs whenever the user changes the project permission for an integration."
                    },
                    {
                        "type": "integration-configuration.removed",
                        "summary": "Occurs whenever an integration has been removed."
                    },
                    {
                        "type": "integration-configuration.scope-change-confirmed",
                        "summary": "Occurs whenever the user confirms pending scope changes."
                    },
                    {
                        "type": "integration-configuration.transferred",
                        "summary": "Occurs whenever the integration installation has been transferred to another team."
                    },
                    {
                        "type": "integration-resource.project-connected",
                        "summary": "Occurs whenever the user connects the integration resource to a project."
                    },
                    {
                        "type": "integration-resource.project-disconnected",
                        "summary": "Occurs whenever the user disconnects the integration resource to a project."
                    },
                    {
                        "type": "marketplace.invoice.created",
                        "summary": "Occurs when an invoice was created and sent to the customer."
                    },
                    {
                        "type": "marketplace.invoice.notpaid",
                        "summary": "Occurs when an invoice payment has failed."
                    },
                    {
                        "type": "marketplace.invoice.paid",
                        "summary": "Occurs when an invoice was paid."
                    },
                    {
                        "type": "marketplace.invoice.overdue",
                        "summary": "Occurs when an invoice was not paid after a grace period."
                    },
                    {
                        "type": "marketplace.invoice.refunded",
                        "summary": "Occurs when an invoice is refunded."
                    },
                    {
                        "type": "marketplace.member.changed",
                        "summary": "Occurs whenever a member is added, removed, or their role changed for an installation."
                    },
                    {
                        "type": "alerts.triggered",
                        "summary": "Occurs whenever an alert is triggered."
                    },
                    {
                        "type": "project.created",
                        "summary": "Occurs whenever a project has been created. This event is sent only when the Integration has access to all projects in a Vercel scope."
                    },
                    {
                        "type": "project.env-variable.created",
                        "summary": "Occurs whenever a project environment variable has been created."
                    },
                    {
                        "type": "project.env-variable.updated",
                        "summary": "Occurs whenever a project environment variable has been updated."
                    },
                    {
                        "type": "project.env-variable.deleted",
                        "summary": "Occurs whenever a project environment variable has been deleted."
                    },
                    {
                        "type": "project.removed",
                        "summary": "Occurs whenever a project has been removed. This event is sent only when the integration has access to all projects in a Vercel scope."
                    },
                    {
                        "type": "project.renamed",
                        "summary": "Occurs whenever a project has been renamed. This event is sent only when the integration has access to the project."
                    },
                    {
                        "type": "project.rolling-release.approved",
                        "summary": "Occurs whenever a rolling release stage is approved and progresses to the next stage."
                    },
                    {
                        "type": "project.rolling-release.completed",
                        "summary": "Occurs whenever a rolling release is completed successfully."
                    },
                    {
                        "type": "project.rolling-release.aborted",
                        "summary": "Occurs whenever a rolling release is aborted."
                    },
                    {
                        "type": "project.rolling-release.started",
                        "summary": "Occurs whenever a rolling release is started."
                    },
                    {
                        "type": "flag.created",
                        "summary": "Occurs whenever a feature flag is created."
                    },
                    {
                        "type": "flag.updated",
                        "summary": "Occurs whenever a feature flag is updated."
                    },
                    {
                        "type": "flag.deleted",
                        "summary": "Occurs whenever a feature flag is deleted."
                    },
                    {
                        "type": "flag.segment.created",
                        "summary": "Occurs whenever a flag segment is created."
                    },
                    {
                        "type": "flag.segment.updated",
                        "summary": "Occurs whenever a flag segment is updated."
                    },
                    {
                        "type": "flag.segment.deleted",
                        "summary": "Occurs whenever a flag segment is deleted."
                    },
                    {
                        "type": "sandbox.session.started",
                        "summary": "Occurs whenever a Vercel Sandbox session starts, after you create or resume a sandbox. Available through account webhooks."
                    },
                    {
                        "type": "sandbox.session.expiring",
                        "summary": "Occurs whenever a running Vercel Sandbox session is its configured lead time away from its timeout, and again for each new deadline that a timeout extension sets. It occurs right away when a session starts with less than the lead time left, or when an extension leaves less than that. Available through account webhooks."
                    },
                    {
                        "type": "sandbox.session.stopped",
                        "summary": "Occurs whenever a Vercel Sandbox session stops. Available through account webhooks. The session object includes the stop reason and the session's usage."
                    }
                ]
            },
            "cli": [
                {
                    "name": "Vercel CLI",
                    "command": "vercel",
                    "install": [
                        {
                            "manager": "npm",
                            "package": "vercel",
                            "version": "68.0.0"
                        }
                    ],
                    "credential": "access_token",
                    "env": "VERCEL_TOKEN",
                    "hosts": [
                        "api.vercel.com"
                    ]
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Vercel",
                "permissions": "Vercel says a connection to its MCP server has the same access as your Vercel user account, in the teams you grant it during sign-in. Your existing Vercel permissions still apply. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.vercel.com"
            },
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "Set by the scope chosen when the token is created. A Full Account token acts on your personal account and every team you belong to. A team token can read and write that one team's resources across all of its projects. A project token can read and write only the resources of that one project. This token works on the API only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "placeholder": "vcp_...",
                        "help": "Create one on the Account Tokens page (vercel.com/account/tokens): name it, open Scope and choose a project, a team or Full Account, choose an expiration and select Create. Vercel shows the value only once. Choose the narrowest scope that covers the task."
                    }
                ]
            },
            "webhook_secret": {
                "type": "secret",
                "label": "Webhook secret",
                "permissions": "Proves a webhook came from Vercel. The secret shown when an account webhook is created is used for nothing else. For an integration's webhooks the secret is the integration's Client Secret, which the integration also uses to obtain tokens, so keep it as safe as a token.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Webhook secret",
                        "secret": true,
                        "help": "The secret key shown once in the Webhook Created dialog. For webhooks sent to an integration's Webhook URL, use the Integration Secret (also called Client Secret) from the Integration Console instead."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://vercel.com/geist/brands",
                    "https://vercel.com/docs.md",
                    "https://vercel.com/docs/rest-api.md",
                    "https://vercel.com/pricing.md",
                    "https://vercel.com/changelog.md"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://vercel.com/docs/agent-resources/vercel-mcp",
                    "https://vercel.com/docs/agent-resources/vercel-mcp/tools",
                    "https://mcp.vercel.com/.well-known/oauth-protected-resource",
                    "https://vercel.com/.well-known/oauth-authorization-server",
                    "https://vercel.com/llms.txt"
                ]
            },
            "api": {
                "read": "2026-11-28",
                "from": [
                    "https://vercel.com/openapi.json",
                    "https://vercel.com/docs/rest-api.md",
                    "https://vercel.com/llms.txt",
                    "https://vercel.com/docs/rest-api.md",
                    "https://vercel.com/docs/accounts/access-tokens",
                    "https://vercel.com/docs/sign-in-with-vercel/scopes-and-permissions.md"
                ]
            },
            "credentials": {
                "read": "2026-11-28",
                "from": [
                    "https://vercel.com/docs/accounts/access-tokens",
                    "https://vercel.com/docs/webhooks/webhooks-api",
                    "https://vercel.com/docs/headers/request-headers.md",
                    "https://vercel.com/docs/integrations/create-integration/marketplace-api.md"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://vercel.com/docs/webhooks/webhooks-api",
                    "https://vercel.com/docs/headers/request-headers.md",
                    "https://vercel.com/docs/webhooks",
                    "https://vercel.com/docs/sandbox/lifecycle-webhooks",
                    "https://vercel.com/docs/rest-api/webhooks/creates-a-webhook",
                    "https://vercel.com/docs/rest-api/webhooks/deletes-a-webhook.md",
                    "https://vercel.com/openapi.json",
                    "https://vercel.com/docs/accounts/access-tokens"
                ]
            },
            "cli": {
                "read": "2026-11-29",
                "from": [
                    "https://vercel.com/docs/cli",
                    "https://vercel.com/docs/cli/global-options",
                    "https://vercel.com/docs/cli/api"
                ]
            }
        }
    }
};
