export default {
    "format": 1,
    "id": "typeform",
    "name": "Typeform",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "typeform.com",
        "categories": [
            "forms"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://api.typeform.com/mcp",
                "registration": "client_id_document",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
            "api": {
                "type": "actions",
                "base_url": "https://api.typeform.com",
                "accepts": [
                    {
                        "credential": "token",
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
                            "code": "AUTHENTICATION_FAILED"
                        }
                    }
                ],
                "check": {
                    "request": "GET /forms"
                }
            },
            "events": {
                "accepts": [
                    {
                        "credential": "signing_secret"
                    }
                ],
                "setup": [
                    "Create the webhook for one form with PUT https://api.typeform.com/forms/{form_id}/webhooks/{tag}, using a personal token or an OAuth access token that has the webhooks:write scope as a bearer token.",
                    "Send a JSON body with url set to {events_url} and enabled set to true. The address must use https.",
                    "Set secret in the same body to the signing secret you entered here."
                ],
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "Typeform-Signature",
                    "header_format": "sha256={signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.event_type}",
                "event_id": "{body.event_id}",
                "event_account": "{body.form_response.form_id}",
                "occurred_at": {
                    "value": "{body.form_response.submitted_at}",
                    "unit": "iso"
                },
                "examples": [
                    {
                        "name": "Signed form response",
                        "source": "https://www.typeform.com/developers/webhooks/example-payload/",
                        "at": "2018-01-18T18:17:02Z",
                        "secret": "typeform-receiver-fixture",
                        "headers": {
                            "Typeform-Signature": "sha256=atB38bDTofDWabitD2M0OicqV4PlFqmfnCFzG0YmFyY="
                        },
                        "body": "{\n  \"event_id\": \"LtWXD3crgy\",\n  \"event_type\": \"form_response\",\n  \"form_response\": {\n    \"form_id\": \"lT4Z3j\",\n    \"submitted_at\": \"2018-01-18T18:17:02Z\"\n  }\n}\n",
                        "expected": {
                            "proof": "signature",
                            "event": "form_response",
                            "id": "LtWXD3crgy",
                            "account": "lT4Z3j",
                            "claimed": {
                                "event": null,
                                "id": null
                            },
                            "payload": {
                                "event_id": "LtWXD3crgy",
                                "event_type": "form_response",
                                "form_response": {
                                    "form_id": "lT4Z3j",
                                    "submitted_at": "2018-01-18T18:17:02Z"
                                }
                            }
                        }
                    }
                ],
                "subscribe": {
                    "credential": "token",
                    "account_input": "form_id",
                    "endpoint_input": "tag",
                    "request": "PUT /forms/{form_id}/webhooks/{tag}",
                    "inputs": [
                        {
                            "id": "form_id",
                            "label": "Form ID",
                            "help": "Find it in your form URL: in https://mysite.typeform.com/to/u6nXL7 the form ID is u6nXL7."
                        },
                        {
                            "id": "tag",
                            "label": "Webhook name",
                            "help": "Use a unique tag within the form. Reusing a tag updates the existing webhook."
                        }
                    ],
                    "types_as": "flags",
                    "body": {
                        "url": "{events_url}",
                        "enabled": true,
                        "secret": "{secret}",
                        "event_types": {
                            "form_response": false,
                            "form_response_partial": false
                        }
                    },
                    "secret": {
                        "generate": true
                    },
                    "id": "{tag}",
                    "expect": {
                        "enabled": true,
                        "verify_ssl": true
                    },
                    "unsubscribe": "DELETE /forms/{form_id}/webhooks/{subscription_id}",
                    "response_callback_url": "url",
                    "response_events": "event_types",
                    "response_events_format": "flags",
                    "response_example": {
                        "source": "https://www.typeform.com/developers/webhooks/reference/create-or-update-webhook/",
                        "request_url": "https://test.com/",
                        "request_events": [
                            "form_response"
                        ],
                        "request": {
                            "method": "PUT",
                            "url": "https://api.typeform.com/forms/abc123/webhooks/phoenix",
                            "inputs": {
                                "form_id": "abc123",
                                "tag": "phoenix"
                            },
                            "secret": "typeform-receiver-fixture",
                            "body": {
                                "url": "https://test.com/",
                                "enabled": true,
                                "secret": "typeform-receiver-fixture",
                                "event_types": {
                                    "form_response": true,
                                    "form_response_partial": false
                                }
                            }
                        },
                        "body": {
                            "id": "yRtagDm8AT",
                            "tag": "phoenix",
                            "enabled": true,
                            "verify_ssl": true,
                            "url": "https://test.com/",
                            "event_types": {
                                "form_response": true,
                                "form_response_partial": false
                            }
                        },
                        "cleanup_request": {
                            "method": "DELETE",
                            "url": "https://api.typeform.com/forms/abc123/webhooks/phoenix"
                        }
                    }
                },
                "types": [
                    {
                        "type": "form_response",
                        "summary": "A new response submission.",
                        "subscribe_as": "event_types.form_response"
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Typeform",
                "permissions": "What the signed-in person can see and do in their Typeform accounts through the MCP tools: forms, pages, themes, response insights, automations and contacts. Typeform says the person cannot choose scopes and must grant all of them. This sign-in works on the MCP server only.",
                "discover": "https://api.typeform.com/mcp",
                "registration": "metadata_document"
            },
            "signing_secret": {
                "type": "secret",
                "label": "Webhook signing secret",
                "permissions": "Proves an event came from Typeform. Grants no access to Typeform.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "Signing secret",
                        "secret": true,
                        "help": "Any long random text. Typeform's page generates one with SecureRandom.hex(20). Send the same value as the webhook's secret when you create it."
                    }
                ]
            },
            "token": {
                "type": "secret",
                "label": "Typeform personal access token",
                "permissions": "Everything the token's scopes allow in the owner's Typeform account through requests the app writes itself: the Create, Responses and Webhooks APIs.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "In your Typeform account, open your profile menu, then Personal tokens, and generate a token with the scopes you need. It starts with tfp_."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.typeform.com/",
                    "https://www.typeform.com/developers/",
                    "https://www.typeform.com/pricing",
                    "https://status.typeform.com",
                    "https://www.typeform.com/legal/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://www.typeform.com/developers/mcp/",
                    "https://www.typeform.com/developers/mcp/core-concepts/",
                    "https://www.typeform.com/developers/mcp/tools/",
                    "https://www.typeform.com/developers/mcp/build-a-connector/"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://www.typeform.com/developers/mcp/core-concepts/",
                    "https://www.typeform.com/developers/webhooks/secure-your-webhooks/"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://www.typeform.com/developers/webhooks/secure-your-webhooks/",
                    "https://www.typeform.com/developers/webhooks/example-payload/",
                    "https://www.typeform.com/developers/webhooks/",
                    "https://www.typeform.com/developers/webhooks/reference/create-or-update-webhook/",
                    "https://www.typeform.com/developers/webhooks/reference/delete-webhook/",
                    "https://www.typeform.com/developers/webhooks/walkthroughs/",
                    "https://www.typeform.com/developers/get-started/scopes/"
                ],
                "quote": "Add prefix sha256= to the binary hash."
            },
            "api": {
                "read": "2026-11-30",
                "from": [
                    "https://www.typeform.com/developers/get-started/personal-access-token/",
                    "https://www.typeform.com/developers/create/reference/retrieve-forms/",
                    "https://www.typeform.com/developers/webhooks/secure-your-webhooks/"
                ]
            }
        }
    }
};
