declare const _default: {
    readonly format: 1;
    readonly id: "vercel";
    readonly name: "Vercel";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "vercel.com";
        readonly categories: readonly ["hosting"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.vercel.com";
                readonly registration: "client_id_document";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://vercel.com/openapi.json";
                readonly document_operations: readonly ["getDeployments"];
                readonly base_url: "https://api.vercel.com";
                readonly accepts: readonly [{
                    readonly credential: "access_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }];
                readonly refused: readonly [{
                    readonly status: 403;
                    readonly where: {
                        readonly "error.invalidToken": true;
                    };
                }];
                readonly check: {
                    readonly request: "GET /v7/deployments?limit=1";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "webhook_secret";
                }];
                readonly requires: "A team on a Pro or Enterprise plan, which is where Vercel offers account webhooks, and permission to configure that team's webhooks. A team can have up to 20 custom webhooks.";
                readonly setup: readonly ["In the Vercel dashboard, choose your team scope and go to Settings, then Webhooks.", "Select the events to listen to, such as Deployment Created, Deployment Error or Project Created.", "Choose the target projects. Project events are available only when All Team Projects is selected.", "Enter this as the endpoint URL: {events_url}", "Click Create Webhook. The Webhook Created dialog shows a secret key that is not shown again. Copy it into the box below, then click Done."];
                readonly verify: {
                    readonly type: "hmac_sha1";
                    readonly encoding: "hex";
                    readonly header: "x-vercel-signature";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly examples: readonly [{
                    readonly name: "Vercel deployment event signed with the published Node example";
                    readonly source: "https://vercel.com/docs/webhooks/webhooks-api";
                    readonly at: "2026-12-07T00:00:00Z";
                    readonly secret: "fixture-vercel-secret";
                    readonly headers: {
                        readonly "x-vercel-signature": "3419dd0d6f493793910b2e2c4161a2bc4a25a2fc";
                    };
                    readonly body: "{\"id\":\"evt_fixture\",\"type\":\"deployment.created\",\"createdAt\":1796601600000,\"payload\":{\"deployment\":{\"id\":\"dpl_fixture\"}}}";
                    readonly expected: {
                        readonly proof: "signature";
                        readonly event: "deployment.created";
                        readonly id: "evt_fixture";
                        readonly account: null;
                    };
                }];
                readonly event_type: "{body.type}";
                readonly event_id: "{body.id}";
                readonly subscribe: {
                    readonly credential: "access_token";
                    readonly request: "POST /v1/webhooks";
                    readonly body: {
                        readonly url: "{events_url}";
                        readonly events: "{types}";
                    };
                    readonly secret: {
                        readonly from_response: "{secret}";
                    };
                    readonly id: "{id}";
                    readonly unsubscribe: "DELETE /v1/webhooks/{subscription_id}";
                    readonly response_callback_url: "url";
                    readonly response_events: "events";
                    readonly response_example: {
                        readonly source: "https://vercel.com/docs/rest-api/webhooks/creates-a-webhook";
                        readonly request_url: "https://example.com/hooks/vercel";
                        readonly request_events: readonly ["deployment.created"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://api.vercel.com/v1/webhooks";
                            readonly body: {
                                readonly url: "https://example.com/hooks/vercel";
                                readonly events: readonly ["deployment.created"];
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://api.vercel.com/v1/webhooks/account_hook_GflD6EYyo7F4ViYS";
                        };
                        readonly body: {
                            readonly id: "account_hook_GflD6EYyo7F4ViYS";
                            readonly secret: "fixture-returned-vercel-secret";
                            readonly events: readonly ["deployment.created"];
                            readonly url: "https://example.com/hooks/vercel";
                        };
                    };
                };
                readonly types: readonly [{
                    readonly type: "deployment.canceled";
                    readonly summary: "Occurs whenever a deployment is canceled.";
                }, {
                    readonly type: "deployment.check-rerequested";
                    readonly summary: "Occurs when a user has requested for a check to be rerun after it failed. This event is deprecated. You can no longer add it to an integration webhook. Vercel continues to deliver it to integration webhooks that already listen for it.";
                }, {
                    readonly type: "deployment.cleanup";
                    readonly summary: "Occurs whenever a deployment is permanently deleted after the recovery period. This can happen due to explicit removal, retention rules, or when an integration installation is removed. This webhook does not fire immediately when a deployment is marked for deletion or when an integration installation is removed. Deployments marked for deletion enter a 30-day recovery period during which they can be restored. The deployment.cleanup webhook only fires after this recovery period ends and the deployment is permanently deleted.";
                }, {
                    readonly type: "deployment.created";
                    readonly summary: "Occurs whenever a deployment is created.";
                }, {
                    readonly type: "deployment.error";
                    readonly summary: "Occurs whenever a deployment has failed.";
                }, {
                    readonly type: "deployment.integration.action.cancel";
                    readonly summary: "Occurs when an integration deployment action or the deployment itself is canceled.";
                }, {
                    readonly type: "deployment.integration.action.cleanup";
                    readonly summary: "Occurs when a deployment that executed an integration deployment action is permanently deleted after the recovery period. This can happen due to the deployment retention policy, explicit removal, or when an integration installation is removed. This webhook does not fire immediately when a deployment is marked for deletion. The marked for deletion deployments enter a 30-day recovery period during which they can be restored. This webhook only fires after this recovery period ends and the deployment is permanently deleted.";
                }, {
                    readonly type: "deployment.integration.action.start";
                    readonly summary: "Occurs when a deployment starts an integration deployment action.";
                }, {
                    readonly type: "deployment.promoted";
                    readonly summary: "Occurs whenever a deployment is promoted. This event gets fired after a production deployment is promoted to start serving production traffic. This can happen automatically after a successful build, or after running the promote command.";
                }, {
                    readonly type: "deployment.rollback";
                    readonly summary: "Occurs when Vercel accepts an instant rollback request. This event confirms Vercel accepted your request. You might receive it before traffic finishes switching to the target deployment.";
                }, {
                    readonly type: "deployment.ready";
                    readonly summary: "Occurs whenever a deployment is successfully built and your integration has registered at least one check.";
                }, {
                    readonly type: "deployment.succeeded";
                    readonly summary: "Occurs whenever a deployment is ready. This event gets fired after all blocking Checks have passed. See deployment.ready if you registered Checks.";
                }, {
                    readonly type: "domain.created";
                    readonly summary: "Occurs whenever a domain has been created.";
                }, {
                    readonly type: "domain.auto-renew.changed";
                    readonly summary: "Occurs whenever a domain's auto-renewal setting is changed.";
                }, {
                    readonly type: "domain.certificate.add";
                    readonly summary: "Occurs whenever a new SSL certificate is added for a domain.";
                }, {
                    readonly type: "domain.certificate.add.failed";
                    readonly summary: "Occurs whenever adding a new SSL certificate for a domain fails.";
                }, {
                    readonly type: "domain.certificate.deleted";
                    readonly summary: "Occurs whenever an SSL certificate is deleted for a domain.";
                }, {
                    readonly type: "domain.certificate.renew";
                    readonly summary: "Occurs whenever an SSL certificate is renewed for a domain.";
                }, {
                    readonly type: "domain.certificate.renew.failed";
                    readonly summary: "Occurs whenever renewing an SSL certificate for a domain fails.";
                }, {
                    readonly type: "domain.dns.records.changed";
                    readonly summary: "Occurs whenever DNS records for a domain are modified.";
                }, {
                    readonly type: "domain.renewal";
                    readonly summary: "Occurs whenever a domain is renewed.";
                }, {
                    readonly type: "domain.renewal.failed";
                    readonly summary: "Occurs whenever a domain renewal fails.";
                }, {
                    readonly type: "domain.transfer-in.completed";
                    readonly summary: "Occurs whenever a domain transfer into Vercel is completed.";
                }, {
                    readonly type: "domain.transfer-in.failed";
                    readonly summary: "Occurs whenever a domain transfer into Vercel fails.";
                }, {
                    readonly type: "domain.transfer-in.started";
                    readonly summary: "Occurs whenever a domain transfer into Vercel is initiated.";
                }, {
                    readonly type: "project.domain.created";
                    readonly summary: "Occurs whenever a domain is added to a project.";
                }, {
                    readonly type: "project.domain.deleted";
                    readonly summary: "Occurs whenever a domain is removed from a project.";
                }, {
                    readonly type: "project.domain.moved";
                    readonly summary: "Occurs whenever a domain is moved from one project to another.";
                }, {
                    readonly type: "project.domain.unverified";
                    readonly summary: "Occurs whenever a project domain becomes unverified.";
                }, {
                    readonly type: "project.domain.updated";
                    readonly summary: "Occurs whenever a project domain is updated.";
                }, {
                    readonly type: "project.domain.verified";
                    readonly summary: "Occurs whenever a project domain is verified.";
                }, {
                    readonly type: "integration-configuration.permission-upgraded";
                    readonly summary: "Occurs whenever the user changes the project permission for an integration.";
                }, {
                    readonly type: "integration-configuration.removed";
                    readonly summary: "Occurs whenever an integration has been removed.";
                }, {
                    readonly type: "integration-configuration.scope-change-confirmed";
                    readonly summary: "Occurs whenever the user confirms pending scope changes.";
                }, {
                    readonly type: "integration-configuration.transferred";
                    readonly summary: "Occurs whenever the integration installation has been transferred to another team.";
                }, {
                    readonly type: "integration-resource.project-connected";
                    readonly summary: "Occurs whenever the user connects the integration resource to a project.";
                }, {
                    readonly type: "integration-resource.project-disconnected";
                    readonly summary: "Occurs whenever the user disconnects the integration resource to a project.";
                }, {
                    readonly type: "marketplace.invoice.created";
                    readonly summary: "Occurs when an invoice was created and sent to the customer.";
                }, {
                    readonly type: "marketplace.invoice.notpaid";
                    readonly summary: "Occurs when an invoice payment has failed.";
                }, {
                    readonly type: "marketplace.invoice.paid";
                    readonly summary: "Occurs when an invoice was paid.";
                }, {
                    readonly type: "marketplace.invoice.overdue";
                    readonly summary: "Occurs when an invoice was not paid after a grace period.";
                }, {
                    readonly type: "marketplace.invoice.refunded";
                    readonly summary: "Occurs when an invoice is refunded.";
                }, {
                    readonly type: "marketplace.member.changed";
                    readonly summary: "Occurs whenever a member is added, removed, or their role changed for an installation.";
                }, {
                    readonly type: "alerts.triggered";
                    readonly summary: "Occurs whenever an alert is triggered.";
                }, {
                    readonly type: "project.created";
                    readonly summary: "Occurs whenever a project has been created. This event is sent only when the Integration has access to all projects in a Vercel scope.";
                }, {
                    readonly type: "project.env-variable.created";
                    readonly summary: "Occurs whenever a project environment variable has been created.";
                }, {
                    readonly type: "project.env-variable.updated";
                    readonly summary: "Occurs whenever a project environment variable has been updated.";
                }, {
                    readonly type: "project.env-variable.deleted";
                    readonly summary: "Occurs whenever a project environment variable has been deleted.";
                }, {
                    readonly type: "project.removed";
                    readonly summary: "Occurs whenever a project has been removed. This event is sent only when the integration has access to all projects in a Vercel scope.";
                }, {
                    readonly type: "project.renamed";
                    readonly summary: "Occurs whenever a project has been renamed. This event is sent only when the integration has access to the project.";
                }, {
                    readonly type: "project.rolling-release.approved";
                    readonly summary: "Occurs whenever a rolling release stage is approved and progresses to the next stage.";
                }, {
                    readonly type: "project.rolling-release.completed";
                    readonly summary: "Occurs whenever a rolling release is completed successfully.";
                }, {
                    readonly type: "project.rolling-release.aborted";
                    readonly summary: "Occurs whenever a rolling release is aborted.";
                }, {
                    readonly type: "project.rolling-release.started";
                    readonly summary: "Occurs whenever a rolling release is started.";
                }, {
                    readonly type: "flag.created";
                    readonly summary: "Occurs whenever a feature flag is created.";
                }, {
                    readonly type: "flag.updated";
                    readonly summary: "Occurs whenever a feature flag is updated.";
                }, {
                    readonly type: "flag.deleted";
                    readonly summary: "Occurs whenever a feature flag is deleted.";
                }, {
                    readonly type: "flag.segment.created";
                    readonly summary: "Occurs whenever a flag segment is created.";
                }, {
                    readonly type: "flag.segment.updated";
                    readonly summary: "Occurs whenever a flag segment is updated.";
                }, {
                    readonly type: "flag.segment.deleted";
                    readonly summary: "Occurs whenever a flag segment is deleted.";
                }, {
                    readonly type: "sandbox.session.started";
                    readonly summary: "Occurs whenever a Vercel Sandbox session starts, after you create or resume a sandbox. Available through account webhooks.";
                }, {
                    readonly type: "sandbox.session.expiring";
                    readonly summary: "Occurs whenever a running Vercel Sandbox session is its configured lead time away from its timeout, and again for each new deadline that a timeout extension sets. It occurs right away when a session starts with less than the lead time left, or when an extension leaves less than that. Available through account webhooks.";
                }, {
                    readonly type: "sandbox.session.stopped";
                    readonly summary: "Occurs whenever a Vercel Sandbox session stops. Available through account webhooks. The session object includes the stop reason and the session's usage.";
                }];
            };
            readonly cli: readonly [{
                readonly name: "Vercel CLI";
                readonly command: "vercel";
                readonly install: readonly [{
                    readonly manager: "npm";
                    readonly package: "vercel";
                    readonly version: "68.0.0";
                }];
                readonly credential: "access_token";
                readonly env: "VERCEL_TOKEN";
                readonly hosts: readonly ["api.vercel.com"];
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Vercel";
                readonly permissions: "Vercel says a connection to its MCP server has the same access as your Vercel user account, in the teams you grant it during sign-in. Your existing Vercel permissions still apply. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.vercel.com";
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "Set by the scope chosen when the token is created. A Full Account token acts on your personal account and every team you belong to. A team token can read and write that one team's resources across all of its projects. A project token can read and write only the resources of that one project. This token works on the API only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly placeholder: "vcp_...";
                    readonly help: "Create one on the Account Tokens page (vercel.com/account/tokens): name it, open Scope and choose a project, a team or Full Account, choose an expiration and select Create. Vercel shows the value only once. Choose the narrowest scope that covers the task.";
                }];
            };
            readonly webhook_secret: {
                readonly type: "secret";
                readonly label: "Webhook secret";
                readonly permissions: "Proves a webhook came from Vercel. The secret shown when an account webhook is created is used for nothing else. For an integration's webhooks the secret is the integration's Client Secret, which the integration also uses to obtain tokens, so keep it as safe as a token.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "Webhook secret";
                    readonly secret: true;
                    readonly help: "The secret key shown once in the Webhook Created dialog. For webhooks sent to an integration's Webhook URL, use the Integration Secret (also called Client Secret) from the Integration Console instead.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://vercel.com/geist/brands", "https://vercel.com/docs.md", "https://vercel.com/docs/rest-api.md", "https://vercel.com/pricing.md", "https://vercel.com/changelog.md"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://vercel.com/docs/agent-resources/vercel-mcp", "https://vercel.com/docs/agent-resources/vercel-mcp/tools", "https://mcp.vercel.com/.well-known/oauth-protected-resource", "https://vercel.com/.well-known/oauth-authorization-server", "https://vercel.com/llms.txt"];
            };
            readonly api: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://vercel.com/openapi.json", "https://vercel.com/docs/rest-api.md", "https://vercel.com/llms.txt", "https://vercel.com/docs/rest-api.md", "https://vercel.com/docs/accounts/access-tokens", "https://vercel.com/docs/sign-in-with-vercel/scopes-and-permissions.md"];
            };
            readonly credentials: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://vercel.com/docs/accounts/access-tokens", "https://vercel.com/docs/webhooks/webhooks-api", "https://vercel.com/docs/headers/request-headers.md", "https://vercel.com/docs/integrations/create-integration/marketplace-api.md"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://vercel.com/docs/webhooks/webhooks-api", "https://vercel.com/docs/headers/request-headers.md", "https://vercel.com/docs/webhooks", "https://vercel.com/docs/sandbox/lifecycle-webhooks", "https://vercel.com/docs/rest-api/webhooks/creates-a-webhook", "https://vercel.com/docs/rest-api/webhooks/deletes-a-webhook.md", "https://vercel.com/openapi.json", "https://vercel.com/docs/accounts/access-tokens"];
            };
            readonly cli: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://vercel.com/docs/cli", "https://vercel.com/docs/cli/global-options", "https://vercel.com/docs/cli/api"];
            };
        };
    };
};
export default _default;
