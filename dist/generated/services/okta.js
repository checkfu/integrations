export default {
    "format": 1,
    "id": "okta",
    "name": "Okta",
    "surfaces": {
        "webhook": {
            "setup": "generate"
        }
    },
    "reference": {
        "domain": "okta.com",
        "categories": [
            "authentication"
        ],
        "surfaces": {
            "api": {
                "type": "openapi",
                "description": "https://raw.githubusercontent.com/okta/okta-management-openapi-spec/master/dist/current/management-minimal.yaml",
                "document_operations": [
                    "getOrgSettings"
                ],
                "base_url": "https://{host}",
                "accepts": [
                    {
                        "credential": "api_token",
                        "send": {
                            "header": "Authorization",
                            "value": "SSWS {token}"
                        }
                    },
                    {
                        "credential": "oauth_app"
                    }
                ],
                "check": {
                    "request": "GET /api/v1/org",
                    "name": "{companyName}"
                }
            },
            "poll": [
                {
                    "id": "group_membership_additions",
                    "summary": "Follow additions to groups in the org System Log.",
                    "credential": "api_token",
                    "request": "GET /api/v1/logs",
                    "query": {
                        "sortOrder": "ASCENDING",
                        "filter": "eventType eq \"group.user_membership.add\"",
                        "limit": 10
                    },
                    "page_size_parameter": "limit",
                    "items": "",
                    "item_id": "uuid",
                    "occurred_at": {
                        "unit": "iso",
                        "value": "published"
                    },
                    "cursor": {
                        "kind": "opaque",
                        "parameter": "after",
                        "initial_parameter": "since",
                        "initial_unit": "iso",
                        "stream_link_header": "link"
                    },
                    "examples": [
                        {
                            "source": "https://developer.okta.com/docs/reference/system-log-query/",
                            "host": "fixture-tenant.okta.com",
                            "request": {
                                "url": "https://fixture-tenant.okta.com/api/v1/logs?sortOrder=ASCENDING&filter=eventType+eq+%22group.user_membership.add%22&limit=10&since=2026-12-07T12%3A00%3A00.000Z"
                            },
                            "settings": {
                                "host": "fixture-tenant.okta.com"
                            },
                            "inputs": {},
                            "start": "2026-12-07T12:00:00Z",
                            "headers": {
                                "link": "<https://fixture-tenant.okta.com/api/v1/logs?limit=10&after=1765195198000_1>; rel=\"next\""
                            },
                            "body": [
                                {
                                    "uuid": "b1d7f173-4ce8-4b1d-af42-929778933b09",
                                    "published": "2026-12-07T11:59:58Z",
                                    "eventType": "group.user_membership.add"
                                }
                            ]
                        }
                    ]
                }
            ],
            "events": {
                "accepts": [
                    {
                        "credential": "events_authorization"
                    }
                ],
                "requires": "An Okta org and a public HTTPS endpoint. Okta limits an org to 25 active, verified event hooks, each subscribed to at most 300 event types.",
                "setup": [
                    "Connect an Okta Management API credential that can manage event hooks and read the System Log.",
                    "Event hooks require one-time verification of the callback endpoint.",
                    "Incoming notifications wake the polling recipe for additions to groups."
                ],
                "types": [
                    {
                        "type": "group.user_membership.add",
                        "summary": "A user is added to a group."
                    }
                ],
                "subscribe": {
                    "credential": "api_token",
                    "request": "POST /api/v1/eventHooks",
                    "require_events": true,
                    "inputs": [
                        {
                            "id": "name",
                            "label": "Event hook name"
                        }
                    ],
                    "body": {
                        "name": "{name}",
                        "channel": {
                            "type": "HTTP",
                            "version": "1.0.0",
                            "config": {
                                "uri": "{events_url}",
                                "authScheme": {
                                    "type": "HEADER",
                                    "key": "Authorization",
                                    "value": "{secret}"
                                }
                            }
                        },
                        "events": {
                            "type": "EVENT_TYPE",
                            "items": "{types}"
                        }
                    },
                    "id": "{id}",
                    "response_callback_url": "channel.config.uri",
                    "response_events": "events.items",
                    "secret": {
                        "generate": true
                    },
                    "activate": {
                        "request": "POST /api/v1/eventHooks/{subscription_id}/lifecycle/verify",
                        "create_expect": {
                            "status": "ACTIVE",
                            "verificationStatus": "UNVERIFIED"
                        },
                        "response_id": "id",
                        "response_callback_url": "channel.config.uri",
                        "expect": {
                            "status": "ACTIVE",
                            "verificationStatus": "VERIFIED"
                        },
                        "get_challenge": {
                            "header": "x-okta-verification-challenge",
                            "auth_header": "Authorization",
                            "reply_field": "verification"
                        }
                    },
                    "deactivate": {
                        "request": "POST /api/v1/eventHooks/{subscription_id}/lifecycle/deactivate",
                        "response_id": "id",
                        "expect": {
                            "status": "INACTIVE"
                        }
                    },
                    "unsubscribe": "DELETE /api/v1/eventHooks/{subscription_id}",
                    "response_example": {
                        "source": "https://raw.githubusercontent.com/okta/okta-management-openapi-spec/master/dist/current/management-minimal.yaml",
                        "request_url": "https://example.com/webhooks",
                        "request_events": [
                            "group.user_membership.add"
                        ],
                        "request": {
                            "method": "POST",
                            "url": "https://fixture-tenant.okta.com/api/v1/eventHooks",
                            "settings": {
                                "host": "fixture-tenant.okta.com"
                            },
                            "inputs": {
                                "name": "Group membership events"
                            },
                            "secret": "fixture-pending-signing-key",
                            "body": {
                                "name": "Group membership events",
                                "channel": {
                                    "type": "HTTP",
                                    "version": "1.0.0",
                                    "config": {
                                        "uri": "https://example.com/webhooks",
                                        "authScheme": {
                                            "type": "HEADER",
                                            "key": "Authorization",
                                            "value": "fixture-pending-signing-key"
                                        }
                                    }
                                },
                                "events": {
                                    "type": "EVENT_TYPE",
                                    "items": [
                                        "group.user_membership.add"
                                    ]
                                }
                            }
                        },
                        "body": {
                            "id": "who8vt36qfNpCGz9H1e6",
                            "status": "ACTIVE",
                            "verificationStatus": "UNVERIFIED",
                            "channel": {
                                "config": {
                                    "uri": "https://example.com/webhooks"
                                }
                            },
                            "events": {
                                "items": [
                                    "group.user_membership.add"
                                ]
                            }
                        },
                        "activation": {
                            "source": "https://developer.okta.com/docs/api/openapi/okta-management/management/tags/eventhook",
                            "request": {
                                "method": "POST",
                                "url": "https://fixture-tenant.okta.com/api/v1/eventHooks/who8vt36qfNpCGz9H1e6/lifecycle/verify"
                            },
                            "verification": {
                                "source": "https://developer.okta.com/docs/concepts/event-hooks/#one-time-verification-request",
                                "headers": {
                                    "x-okta-verification-challenge": "fixture-verification",
                                    "Authorization": "fixture-pending-signing-key"
                                },
                                "body": {
                                    "verification": "fixture-verification"
                                }
                            },
                            "body": {
                                "id": "who8vt36qfNpCGz9H1e6",
                                "status": "ACTIVE",
                                "verificationStatus": "VERIFIED",
                                "channel": {
                                    "config": {
                                        "uri": "https://example.com/webhooks"
                                    }
                                }
                            }
                        },
                        "deactivation": {
                            "source": "https://developer.okta.com/docs/api/openapi/okta-management/management/tags/eventhook",
                            "request": {
                                "method": "POST",
                                "url": "https://fixture-tenant.okta.com/api/v1/eventHooks/who8vt36qfNpCGz9H1e6/lifecycle/deactivate"
                            },
                            "body": {
                                "id": "who8vt36qfNpCGz9H1e6",
                                "status": "INACTIVE",
                                "verificationStatus": "VERIFIED"
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://fixture-tenant.okta.com/api/v1/eventHooks/who8vt36qfNpCGz9H1e6"
                        },
                        "cleanup_response": {
                            "source": "https://developer.okta.com/docs/api/openapi/okta-management/management/tags/eventhook",
                            "status": 204
                        }
                    }
                },
                "verify": {
                    "type": "token",
                    "header": "Authorization"
                },
                "notification_poll": {
                    "auth": "registration_token",
                    "poll": "group_membership_additions",
                    "catch_up_seconds": 60
                },
                "examples": [
                    {
                        "name": "Header-authenticated notification with a fixture-only token",
                        "source": "https://developer.okta.com/docs/concepts/event-hooks/",
                        "at": "2026-12-07T12:00:00Z",
                        "secret": "fixture-registration-key",
                        "headers": {
                            "Authorization": "fixture-registration-key"
                        },
                        "body": "{\"data\":{\"events\":[{\"eventType\":\"group.user_membership.add\",\"uuid\":\"fixture-notification-id\"}]}}",
                        "expected": {
                            "proof": "shared_token",
                            "event": null,
                            "id": null,
                            "account": null
                        }
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "host",
                "label": "Okta org domain",
                "placeholder": "acme.okta.com",
                "help": "Your org's whole Okta address, without https://. For https://acme.okta.com enter acme.okta.com. An org on okta.com, oktapreview.com or okta-emea.com can be entered. An org that reaches Okta only through a custom domain, or on another Okta domain, cannot be entered yet: Okta's pages do not say its OAuth sign-in addresses answer on a custom domain.",
                "host": {
                    "suffixes": [
                        "okta.com",
                        "oktapreview.com",
                        "okta-emea.com"
                    ]
                }
            }
        ],
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Okta API token",
                "permissions": "Full access to the Okta Management API with the permissions of the administrator who created the token; Okta says API tokens are not scoped.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Created in the Admin Console by an administrator; sent to Okta as \"Authorization: SSWS {token}\"."
                    }
                ]
            },
            "oauth_app": {
                "type": "oauth",
                "label": "Sign in with your own Okta OAuth 2.0 app",
                "permissions": "Access to the Okta Management API as the person who signs in, limited to the Okta API scopes requested here and granted to the app (users, groups, apps, System Log, event hooks and org settings, all read only). Okta says only the org authorization server issues tokens that carry Okta API scopes.",
                "authorization_url": "https://{host}/oauth2/v1/authorize",
                "token_url": "https://{host}/oauth2/v1/token",
                "scopes": [
                    "okta.users.read",
                    "okta.groups.read",
                    "okta.apps.read",
                    "okta.logs.read",
                    "okta.orgs.read",
                    "okta.eventHooks.read"
                ],
                "client": {
                    "setup": [
                        "In the Okta Admin Console, go to Applications, Applications and choose Create App Integration.",
                        "Choose OIDC - OpenID Connect as the sign-in method and Web Application as the application type, with the Authorization Code grant.",
                        "Set this as the sign-in redirect URI: {redirect_url}",
                        "Save the app, then copy its client ID and client secret into the boxes below.",
                        "On the app's Okta API Scopes tab, grant the scopes this connection asks for."
                    ]
                }
            },
            "events_authorization": {
                "type": "secret",
                "label": "Event hook authorization value",
                "permissions": "Proves a delivery came from your Okta org's event hook. Grants no access to Okta.",
                "fields": [
                    {
                        "id": "value",
                        "label": "Authorization header value",
                        "secret": true,
                        "help": "The secret string you enter as the authorization value when you register the event hook. Okta sends it unchanged in the Authorization header of every delivery. It is not an Okta API token."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.okta.com/llms.txt",
                    "https://www.okta.com/newsroom/",
                    "https://www.okta.com/legal/terms-of-use-for-okta-content/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.okta.com/docs/api/openapi/okta-management/guides/overview/",
                    "https://developer.okta.com/docs/guides/implement-oauth-for-okta/main/",
                    "https://raw.githubusercontent.com/okta/okta-management-openapi-spec/master/dist/current/management-minimal.yaml"
                ]
            },
            "settings": {
                "read": "2026-11-30",
                "from": [
                    "https://developer.okta.com/docs/concepts/okta-organizations/",
                    "https://developer.okta.com/docs/guides/find-your-domain/main/",
                    "https://developer.okta.com/docs/guides/custom-url-domain/main/",
                    "https://developer.okta.com/docs/api/"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/okta/okta-management-openapi-spec/master/dist/current/management-minimal.yaml",
                    "https://raw.githubusercontent.com/okta/okta-management-openapi-spec/master/README.md",
                    "https://developer.okta.com/docs/api/"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.okta.com/docs/concepts/event-hooks/",
                    "https://raw.githubusercontent.com/okta/okta-management-openapi-spec/master/dist/current/management-minimal.yaml"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developer.okta.com/docs/concepts/mcp-server/",
                    "https://developer.okta.com/docs/guides/okta-open-source-mcp-server/main/",
                    "https://developer.okta.com/docs/guides/mcp-server/main/",
                    "https://help.okta.com/mcp/en-us/content/topics/mcpserver/mcpserver.htm"
                ]
            }
        }
    }
};
