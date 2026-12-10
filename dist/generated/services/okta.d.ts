declare const _default: {
    readonly format: 1;
    readonly id: "okta";
    readonly name: "Okta";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "generate";
        };
    };
    readonly reference: {
        readonly domain: "okta.com";
        readonly categories: readonly ["authentication"];
        readonly surfaces: {
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://raw.githubusercontent.com/okta/okta-management-openapi-spec/master/dist/current/management-minimal.yaml";
                readonly document_operations: readonly ["getOrgSettings"];
                readonly base_url: "https://{host}";
                readonly accepts: readonly [{
                    readonly credential: "api_token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "SSWS {token}";
                    };
                }, {
                    readonly credential: "oauth_app";
                }];
                readonly check: {
                    readonly request: "GET /api/v1/org";
                    readonly name: "{companyName}";
                };
            };
            readonly poll: readonly [{
                readonly id: "group_membership_additions";
                readonly summary: "Follow additions to groups in the org System Log.";
                readonly credential: "api_token";
                readonly request: "GET /api/v1/logs";
                readonly query: {
                    readonly sortOrder: "ASCENDING";
                    readonly filter: "eventType eq \"group.user_membership.add\"";
                    readonly limit: 10;
                };
                readonly page_size_parameter: "limit";
                readonly items: "";
                readonly item_id: "uuid";
                readonly occurred_at: {
                    readonly unit: "iso";
                    readonly value: "published";
                };
                readonly cursor: {
                    readonly kind: "opaque";
                    readonly parameter: "after";
                    readonly initial_parameter: "since";
                    readonly initial_unit: "iso";
                    readonly stream_link_header: "link";
                };
                readonly examples: readonly [{
                    readonly source: "https://developer.okta.com/docs/reference/system-log-query/";
                    readonly host: "fixture-tenant.okta.com";
                    readonly request: {
                        readonly url: "https://fixture-tenant.okta.com/api/v1/logs?sortOrder=ASCENDING&filter=eventType+eq+%22group.user_membership.add%22&limit=10&since=2026-12-07T12%3A00%3A00.000Z";
                    };
                    readonly settings: {
                        readonly host: "fixture-tenant.okta.com";
                    };
                    readonly inputs: {};
                    readonly start: "2026-12-07T12:00:00Z";
                    readonly headers: {
                        readonly link: "<https://fixture-tenant.okta.com/api/v1/logs?limit=10&after=1765195198000_1>; rel=\"next\"";
                    };
                    readonly body: readonly [{
                        readonly uuid: "b1d7f173-4ce8-4b1d-af42-929778933b09";
                        readonly published: "2026-12-07T11:59:58Z";
                        readonly eventType: "group.user_membership.add";
                    }];
                }];
            }];
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "events_authorization";
                }];
                readonly requires: "An Okta org and a public HTTPS endpoint. Okta limits an org to 25 active, verified event hooks, each subscribed to at most 300 event types.";
                readonly setup: readonly ["Connect an Okta Management API credential that can manage event hooks and read the System Log.", "Event hooks require one-time verification of the callback endpoint.", "Incoming notifications wake the polling recipe for additions to groups."];
                readonly types: readonly [{
                    readonly type: "group.user_membership.add";
                    readonly summary: "A user is added to a group.";
                }];
                readonly subscribe: {
                    readonly credential: "api_token";
                    readonly request: "POST /api/v1/eventHooks";
                    readonly require_events: true;
                    readonly inputs: readonly [{
                        readonly id: "name";
                        readonly label: "Event hook name";
                    }];
                    readonly body: {
                        readonly name: "{name}";
                        readonly channel: {
                            readonly type: "HTTP";
                            readonly version: "1.0.0";
                            readonly config: {
                                readonly uri: "{events_url}";
                                readonly authScheme: {
                                    readonly type: "HEADER";
                                    readonly key: "Authorization";
                                    readonly value: "{secret}";
                                };
                            };
                        };
                        readonly events: {
                            readonly type: "EVENT_TYPE";
                            readonly items: "{types}";
                        };
                    };
                    readonly id: "{id}";
                    readonly response_callback_url: "channel.config.uri";
                    readonly response_events: "events.items";
                    readonly secret: {
                        readonly generate: true;
                    };
                    readonly activate: {
                        readonly request: "POST /api/v1/eventHooks/{subscription_id}/lifecycle/verify";
                        readonly create_expect: {
                            readonly status: "ACTIVE";
                            readonly verificationStatus: "UNVERIFIED";
                        };
                        readonly response_id: "id";
                        readonly response_callback_url: "channel.config.uri";
                        readonly expect: {
                            readonly status: "ACTIVE";
                            readonly verificationStatus: "VERIFIED";
                        };
                        readonly get_challenge: {
                            readonly header: "x-okta-verification-challenge";
                            readonly auth_header: "Authorization";
                            readonly reply_field: "verification";
                        };
                    };
                    readonly deactivate: {
                        readonly request: "POST /api/v1/eventHooks/{subscription_id}/lifecycle/deactivate";
                        readonly response_id: "id";
                        readonly expect: {
                            readonly status: "INACTIVE";
                        };
                    };
                    readonly unsubscribe: "DELETE /api/v1/eventHooks/{subscription_id}";
                    readonly response_example: {
                        readonly source: "https://raw.githubusercontent.com/okta/okta-management-openapi-spec/master/dist/current/management-minimal.yaml";
                        readonly request_url: "https://example.com/webhooks";
                        readonly request_events: readonly ["group.user_membership.add"];
                        readonly request: {
                            readonly method: "POST";
                            readonly url: "https://fixture-tenant.okta.com/api/v1/eventHooks";
                            readonly settings: {
                                readonly host: "fixture-tenant.okta.com";
                            };
                            readonly inputs: {
                                readonly name: "Group membership events";
                            };
                            readonly secret: "fixture-pending-signing-key";
                            readonly body: {
                                readonly name: "Group membership events";
                                readonly channel: {
                                    readonly type: "HTTP";
                                    readonly version: "1.0.0";
                                    readonly config: {
                                        readonly uri: "https://example.com/webhooks";
                                        readonly authScheme: {
                                            readonly type: "HEADER";
                                            readonly key: "Authorization";
                                            readonly value: "fixture-pending-signing-key";
                                        };
                                    };
                                };
                                readonly events: {
                                    readonly type: "EVENT_TYPE";
                                    readonly items: readonly ["group.user_membership.add"];
                                };
                            };
                        };
                        readonly body: {
                            readonly id: "who8vt36qfNpCGz9H1e6";
                            readonly status: "ACTIVE";
                            readonly verificationStatus: "UNVERIFIED";
                            readonly channel: {
                                readonly config: {
                                    readonly uri: "https://example.com/webhooks";
                                };
                            };
                            readonly events: {
                                readonly items: readonly ["group.user_membership.add"];
                            };
                        };
                        readonly activation: {
                            readonly source: "https://developer.okta.com/docs/api/openapi/okta-management/management/tags/eventhook";
                            readonly request: {
                                readonly method: "POST";
                                readonly url: "https://fixture-tenant.okta.com/api/v1/eventHooks/who8vt36qfNpCGz9H1e6/lifecycle/verify";
                            };
                            readonly verification: {
                                readonly source: "https://developer.okta.com/docs/concepts/event-hooks/#one-time-verification-request";
                                readonly headers: {
                                    readonly "x-okta-verification-challenge": "fixture-verification";
                                    readonly Authorization: "fixture-pending-signing-key";
                                };
                                readonly body: {
                                    readonly verification: "fixture-verification";
                                };
                            };
                            readonly body: {
                                readonly id: "who8vt36qfNpCGz9H1e6";
                                readonly status: "ACTIVE";
                                readonly verificationStatus: "VERIFIED";
                                readonly channel: {
                                    readonly config: {
                                        readonly uri: "https://example.com/webhooks";
                                    };
                                };
                            };
                        };
                        readonly deactivation: {
                            readonly source: "https://developer.okta.com/docs/api/openapi/okta-management/management/tags/eventhook";
                            readonly request: {
                                readonly method: "POST";
                                readonly url: "https://fixture-tenant.okta.com/api/v1/eventHooks/who8vt36qfNpCGz9H1e6/lifecycle/deactivate";
                            };
                            readonly body: {
                                readonly id: "who8vt36qfNpCGz9H1e6";
                                readonly status: "INACTIVE";
                                readonly verificationStatus: "VERIFIED";
                            };
                        };
                        readonly cleanup_request: {
                            readonly method: "DELETE";
                            readonly url: "https://fixture-tenant.okta.com/api/v1/eventHooks/who8vt36qfNpCGz9H1e6";
                        };
                        readonly cleanup_response: {
                            readonly source: "https://developer.okta.com/docs/api/openapi/okta-management/management/tags/eventhook";
                            readonly status: 204;
                        };
                    };
                };
                readonly verify: {
                    readonly type: "token";
                    readonly header: "Authorization";
                };
                readonly notification_poll: {
                    readonly auth: "registration_token";
                    readonly poll: "group_membership_additions";
                    readonly catch_up_seconds: 60;
                };
                readonly examples: readonly [{
                    readonly name: "Header-authenticated notification with a fixture-only token";
                    readonly source: "https://developer.okta.com/docs/concepts/event-hooks/";
                    readonly at: "2026-12-07T12:00:00Z";
                    readonly secret: "fixture-registration-key";
                    readonly headers: {
                        readonly Authorization: "fixture-registration-key";
                    };
                    readonly body: "{\"data\":{\"events\":[{\"eventType\":\"group.user_membership.add\",\"uuid\":\"fixture-notification-id\"}]}}";
                    readonly expected: {
                        readonly proof: "shared_token";
                        readonly event: null;
                        readonly id: null;
                        readonly account: null;
                    };
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Okta org domain";
            readonly placeholder: "acme.okta.com";
            readonly help: "Your org's whole Okta address, without https://. For https://acme.okta.com enter acme.okta.com. An org on okta.com, oktapreview.com or okta-emea.com can be entered. An org that reaches Okta only through a custom domain, or on another Okta domain, cannot be entered yet: Okta's pages do not say its OAuth sign-in addresses answer on a custom domain.";
            readonly host: {
                readonly suffixes: readonly ["okta.com", "oktapreview.com", "okta-emea.com"];
            };
        }];
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Okta API token";
                readonly permissions: "Full access to the Okta Management API with the permissions of the administrator who created the token; Okta says API tokens are not scoped.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Created in the Admin Console by an administrator; sent to Okta as \"Authorization: SSWS {token}\".";
                }];
            };
            readonly oauth_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your own Okta OAuth 2.0 app";
                readonly permissions: "Access to the Okta Management API as the person who signs in, limited to the Okta API scopes requested here and granted to the app (users, groups, apps, System Log, event hooks and org settings, all read only). Okta says only the org authorization server issues tokens that carry Okta API scopes.";
                readonly authorization_url: "https://{host}/oauth2/v1/authorize";
                readonly token_url: "https://{host}/oauth2/v1/token";
                readonly scopes: readonly ["okta.users.read", "okta.groups.read", "okta.apps.read", "okta.logs.read", "okta.orgs.read", "okta.eventHooks.read"];
                readonly client: {
                    readonly setup: readonly ["In the Okta Admin Console, go to Applications, Applications and choose Create App Integration.", "Choose OIDC - OpenID Connect as the sign-in method and Web Application as the application type, with the Authorization Code grant.", "Set this as the sign-in redirect URI: {redirect_url}", "Save the app, then copy its client ID and client secret into the boxes below.", "On the app's Okta API Scopes tab, grant the scopes this connection asks for."];
                };
            };
            readonly events_authorization: {
                readonly type: "secret";
                readonly label: "Event hook authorization value";
                readonly permissions: "Proves a delivery came from your Okta org's event hook. Grants no access to Okta.";
                readonly fields: readonly [{
                    readonly id: "value";
                    readonly label: "Authorization header value";
                    readonly secret: true;
                    readonly help: "The secret string you enter as the authorization value when you register the event hook. Okta sends it unchanged in the Authorization header of every delivery. It is not an Okta API token.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.okta.com/llms.txt", "https://www.okta.com/newsroom/", "https://www.okta.com/legal/terms-of-use-for-okta-content/"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.okta.com/docs/api/openapi/okta-management/guides/overview/", "https://developer.okta.com/docs/guides/implement-oauth-for-okta/main/", "https://raw.githubusercontent.com/okta/okta-management-openapi-spec/master/dist/current/management-minimal.yaml"];
            };
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://developer.okta.com/docs/concepts/okta-organizations/", "https://developer.okta.com/docs/guides/find-your-domain/main/", "https://developer.okta.com/docs/guides/custom-url-domain/main/", "https://developer.okta.com/docs/api/"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/okta/okta-management-openapi-spec/master/dist/current/management-minimal.yaml", "https://raw.githubusercontent.com/okta/okta-management-openapi-spec/master/README.md", "https://developer.okta.com/docs/api/"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.okta.com/docs/concepts/event-hooks/", "https://raw.githubusercontent.com/okta/okta-management-openapi-spec/master/dist/current/management-minimal.yaml"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developer.okta.com/docs/concepts/mcp-server/", "https://developer.okta.com/docs/guides/okta-open-source-mcp-server/main/", "https://developer.okta.com/docs/guides/mcp-server/main/", "https://help.okta.com/mcp/en-us/content/topics/mcpserver/mcpserver.htm"];
            };
        };
    };
};
export default _default;
