export const api = {
    "ably": {
        "api": {
            "type": "actions",
            "base_url": "https://control.ably.net/v1",
            "url": "https://ably.com/docs/platform/account/control-api",
            "accepts": [
                {
                    "credential": "control_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /me",
                "account": "{account.id}",
                "response_fields": [
                    "account.id",
                    "token.id"
                ]
            }
        },
        "credentialLabels": {
            "control_token": "Ably Control API access token"
        }
    },
    "action-network": {
        "api": {
            "type": "actions",
            "base_url": "https://actionnetwork.org",
            "url": "https://actionnetwork.org/docs/v2/metadata",
            "headers": {
                "Accept": "application/hal+json"
            },
            "accepts": [
                {
                    "credential": "group_api_key",
                    "send": {
                        "header": "OSDI-API-Token",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v2/metadata/",
                "expect": {
                    "name": "Action Network"
                },
                "response_fields": [
                    "_links.self.href"
                ]
            },
            "actions": [
                {
                    "name": "get_group_metadata_links",
                    "request": "GET /api/v2/metadata/",
                    "summary": "Read the metadata resource for this group key, including the service name, documentation links, and the link to the group's custom-field definitions."
                }
            ]
        },
        "credentialLabels": {
            "group_api_key": "Action Network group API key"
        }
    },
    "activecampaign": {
        "api": {
            "type": "openapi",
            "description": "https://developers.activecampaign.com/openapi/v3.json",
            "document_operations": [
                "retrieve_all_tags"
            ],
            "base_url": "https://{api_host}/api/3",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Api-Token",
                        "value": "{key}"
                    }
                }
            ],
            "check": {
                "request": "GET /users/me",
                "account": "{user.id}"
            },
            "actions": [
                {
                    "name": "list_one_contact_tag",
                    "request": "GET /tags?limit=1",
                    "summary": "Read at most one contact tag definition and its subscriber count."
                }
            ]
        },
        "settings": [
            {
                "id": "api_host",
                "label": "ActiveCampaign API host",
                "placeholder": "youraccount.api-us1.com",
                "help": "Copy the API URL from Settings → Developer and enter its hostname without https:// or a path. Use the host shown for your account.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {
            "api_key": "ActiveCampaign API key"
        }
    },
    "acuity-scheduling": {
        "api": {
            "type": "actions",
            "base_url": "https://acuityscheduling.com/api/v1",
            "accepts": [
                {
                    "credential": "basic",
                    "send": {
                        "basic": {
                            "username": "{user_id}",
                            "password": "{api_key}"
                        }
                    }
                },
                {
                    "credential": "oauth_app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /me",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "list_available_dates",
                    "request": "GET /availability/dates",
                    "summary": "List the dates with availability in one month for one appointment type and one calendar.",
                    "input": {
                        "month": {
                            "type": "string",
                            "in": "query",
                            "required": true,
                            "description": "Month to check in YYYY-MM format."
                        },
                        "appointmentTypeID": {
                            "type": "integer",
                            "in": "query",
                            "required": true,
                            "description": "Numeric ID of the Acuity appointment type."
                        },
                        "calendarID": {
                            "type": "integer",
                            "in": "query",
                            "required": true,
                            "description": "Numeric ID of the Acuity calendar to check."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {}
    },
    "adobe-acrobat-sign": {
        "api": {
            "type": "actions",
            "url": "https://secure.adobesign.com/public/docs/restapi/v6",
            "base_url": "https://api.adobesign.com/api/rest/v6",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /baseUris",
                "response_fields": [
                    "apiAccessPoint",
                    "webAccessPoint"
                ]
            },
            "actions": [
                {
                    "name": "read_access_points",
                    "request": "GET /baseUris",
                    "summary": "Read the production API and web access point URLs for the OAuth token's Acrobat Sign shard."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Adobe Acrobat Sign OAuth access token"
        }
    },
    "adp-workforce-now": {
        "api": {
            "type": "discovery",
            "url": "https://developers.adp.com/guides/api-guides"
        },
        "credentialLabels": {}
    },
    "adyen": {
        "api": {
            "type": "actions",
            "base_url": "https://management-test.adyen.com/v3",
            "url": "https://docs.adyen.com/api-explorer/Management/3/get/merchants/(merchantId)",
            "accepts": [
                {
                    "credential": "test_account_reader",
                    "send": {
                        "header": "X-API-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /merchants/{merchant_id}",
                "account": "{id}",
                "response_fields": [
                    "id",
                    "status"
                ]
            },
            "actions": [
                {
                    "name": "get_test_merchant",
                    "request": "GET /merchants/{merchant_id}",
                    "summary": "Read the selected test merchant's status and configuration, including its associated legal entity name, merchant city, and settlement currency when available.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "settings": [
            {
                "id": "merchant_id",
                "label": "Adyen test merchant ID",
                "placeholder": "TestMerchant",
                "pattern": "^[A-Za-z0-9_-]{1,80}$",
                "help": "Enter the account code from the Adyen test Customer Area. This setting accepts ASCII letters, digits, hyphens, and underscores."
            }
        ],
        "credentialLabels": {
            "test_account_reader": "Adyen test Management API key"
        }
    },
    "affinity": {
        "api": {
            "type": "actions",
            "url": "https://developer.affinity.co/api-reference/2026-09-17/lists/get-metadata-on-a-single-list.md",
            "base_url": "https://api.affinity.co/v2",
            "headers": {
                "X-Affinity-Api-Version": "2026-09-17"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /auth/whoami",
                "account": "{tenant.id}",
                "response_fields": [
                    "user.id"
                ],
                "expect": {
                    "grant.type": "api-key"
                }
            },
            "actions": [
                {
                    "name": "get_list_metadata",
                    "request": "GET /lists/{list_id}",
                    "summary": "Read configuration and metadata for one list by numeric ID.",
                    "input": {
                        "list_id": {
                            "type": "integer",
                            "description": "Numeric ID of a list shared with the API key owner.",
                            "required": true
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Affinity API key"
        }
    },
    "aftership": {
        "api": {
            "type": "actions",
            "base_url": "https://api.aftership.com/tracking/2026-07",
            "url": "https://www.aftership.com/docs/tracking/ukw8ouy82dp1k-get-couriers",
            "headers": {
                "Content-Type": "application/json"
            },
            "accepts": [
                {
                    "credential": "tracking_key",
                    "send": {
                        "header": "as-api-key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /couriers?active=true&slug={courier}",
                "expect": {
                    "meta.code": 200
                },
                "response_fields": [
                    "data.total",
                    "data.couriers"
                ]
            },
            "actions": [
                {
                    "name": "get_active_courier",
                    "request": "GET /couriers?active=true&slug={courier}",
                    "summary": "Look up one activated courier. The result contains carrier metadata, including supported languages and configuration field names when available. A successful lookup may return no matching courier."
                }
            ]
        },
        "settings": [
            {
                "id": "courier",
                "label": "One AfterShip courier code",
                "placeholder": "ups-api",
                "pattern": "^[a-z0-9-]{1,64}$",
                "help": "Choose one carrier identifier. Comma-separated lists are excluded."
            }
        ],
        "credentialLabels": {
            "tracking_key": "AfterShip Tracking API key"
        }
    },
    "agentmail": {
        "api": {
            "type": "actions",
            "base_url": "https://{region.api}/v0",
            "url": "https://docs.agentmail.to/api-reference/organizations/get",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /organizations",
                "account": "{organization_id}",
                "response_fields": [
                    "inbox_count",
                    "domain_count"
                ]
            },
            "actions": [
                {
                    "name": "get_inbox",
                    "request": "GET /inboxes/{inbox_id}",
                    "summary": "Read one AgentMail inbox record by ID without fetching its messages.",
                    "input": {
                        "inbox_id": {
                            "type": "string",
                            "required": true,
                            "description": "AgentMail inbox ID, such as the address shown in the console."
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "AgentMail API region",
                "help": "Choose the region that issued your API key. AgentMail offers the EU region on its Enterprise plan. Use https://api.agentmail.eu/v0 with an EU key.",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "api": "api.agentmail.to"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "api": "api.agentmail.eu"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentialLabels": {
            "api_key": "AgentMail API key"
        }
    },
    "ahrefs": {
        "api": {
            "type": "actions",
            "url": "https://docs.ahrefs.com/en/api/reference/subscription-info/get-limits-and-usage",
            "base_url": "https://api.ahrefs.com/v3",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "workspace_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /subscription-info/limits-and-usage?output=json",
                "response_fields": [
                    "limits_and_usage.subscription"
                ]
            },
            "actions": [
                {
                    "name": "get_limits_and_usage",
                    "request": "GET /subscription-info/limits-and-usage",
                    "response_media_type": "application/json",
                    "summary": "Read the workspace subscription tier, API unit allowances and usage, and the current key's expiration and usage limits. This endpoint consumes no API units."
                }
            ]
        },
        "credentialLabels": {
            "workspace_key": "Ahrefs workspace API v3 key"
        }
    },
    "airbyte": {
        "api": {
            "type": "actions",
            "url": "https://reference.airbyte.com/reference/getworkspace",
            "base_url": "https://api.airbyte.com/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "cloud_application",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {access_token}"
                    }
                }
            ],
            "check": {
                "request": "GET /workspaces/{workspace_id}",
                "account": "{workspaceId}",
                "response_fields": [
                    "workspaceId",
                    "name",
                    "dataResidency"
                ]
            }
        },
        "settings": [
            {
                "id": "workspace_id",
                "label": "Airbyte Cloud workspace UUID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$",
                "help": "Use the UUID of the existing workspace you want to check."
            }
        ],
        "credentialLabels": {}
    },
    "aircall": {
        "api": {
            "type": "actions",
            "url": "https://developers.aircall.io/api-references",
            "base_url": "https://api.aircall.io/v1",
            "accepts": [
                {
                    "credential": "internal_basic",
                    "send": {
                        "basic": {
                            "username": "{api_id}",
                            "password": "{api_token}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /ping",
                "expect": {
                    "ping": "pong"
                }
            },
            "actions": [
                {
                    "name": "ping",
                    "request": "GET /ping",
                    "response_media_type": "application/json",
                    "summary": "Test the Aircall Public API connection. The ping receipt contains no company identifier, calls, contacts, messages, or user records."
                }
            ]
        },
        "credentialLabels": {}
    },
    "airtable": {
        "api": {
            "type": "actions",
            "base_url": "https://api.airtable.com",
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
                "request": "GET /v0/meta/whoami",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "get_user_info",
                    "request": "GET /v0/meta/whoami",
                    "summary": "Get the id of the token's owner, and its scopes when signed in with OAuth."
                },
                {
                    "name": "list_bases",
                    "request": "GET /v0/meta/bases",
                    "summary": "List the bases the token can reach, with their names and permission levels."
                },
                {
                    "name": "list_webhook_payloads",
                    "request": "GET /v0/bases/{baseId}/webhooks/{webhookId}/payloads",
                    "summary": "List the changes recorded by a webhook, from a cursor. Also extends the webhook by 7 days."
                }
            ]
        },
        "credentialLabels": {
            "token": "Personal access token"
        }
    },
    "algolia": {
        "api": {
            "type": "actions",
            "base_url": "https://{application_id}.algolia.net",
            "headers": {
                "X-Algolia-Application-ID": "{application_id}"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-Algolia-API-Key",
                        "value": "{api_key}"
                    }
                }
            ],
            "check": {
                "request": "GET /1/indexes?page=0&hitsPerPage=1",
                "response_fields": [
                    "items",
                    "nbPages"
                ]
            },
            "actions": [
                {
                    "name": "list_one_index",
                    "request": "GET /1/indexes?page=0&hitsPerPage=1",
                    "summary": "Read the first page of index metadata, with at most one index and its name, size, record count, timestamps, replica and A/B test details when present."
                }
            ]
        },
        "settings": [
            {
                "id": "application_id",
                "label": "Algolia application ID",
                "pattern": "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$",
                "help": "Copy the Application ID from the Algolia dashboard for the application that issued the API key. Enter the ID by itself."
            }
        ],
        "credentialLabels": {
            "api_key": "Algolia API key with List indices access"
        }
    },
    "amazon-bedrock": {
        "api": {
            "type": "actions",
            "base_url": "https://{region.api}",
            "url": "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_GetFoundationModel.html",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /foundation-models/amazon.nova-lite-v1:0",
                "expect": {
                    "modelDetails.modelId": "amazon.nova-lite-v1:0"
                }
            },
            "actions": [
                {
                    "name": "get_foundation_model",
                    "request": "GET /foundation-models/{model_id}",
                    "summary": "Read metadata for one Amazon Nova foundation model in the selected Region, including supported modalities, streaming and lifecycle status when provided.",
                    "input": {
                        "model_id": {
                            "type": "string",
                            "required": true,
                            "enum": [
                                "amazon.nova-lite-v1:0",
                                "amazon.nova-micro-v1:0"
                            ],
                            "description": "Canonical Amazon Nova Lite or Nova Micro foundation model ID."
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "AWS Region",
                "help": "Select a Region where the listed Nova models are available. For a short-term Bedrock API key, choose the Region that issued the key.",
                "default": "us-east-1",
                "choices": [
                    {
                        "value": "us-east-1",
                        "label": "US East (N. Virginia)",
                        "hosts": {
                            "api": "bedrock.us-east-1.amazonaws.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu-west-2",
                        "label": "Europe (London)",
                        "hosts": {
                            "api": "bedrock.eu-west-2.amazonaws.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "ap-southeast-2",
                        "label": "Asia Pacific (Sydney)",
                        "hosts": {
                            "api": "bedrock.ap-southeast-2.amazonaws.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentialLabels": {
            "api_key": "Amazon Bedrock API key"
        }
    },
    "amazon-cloudwatch": {
        "api": {
            "type": "actions",
            "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetDashboard.html"
        },
        "credentialLabels": {}
    },
    "amazon-dynamodb": {
        "api": {
            "type": "actions",
            "url": "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/Welcome.html"
        },
        "credentialLabels": {}
    },
    "amazon-ec2": {
        "api": {
            "type": "actions",
            "url": "https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstanceTypes.html"
        },
        "credentialLabels": {}
    },
    "amazon-redshift": {
        "api": {
            "type": "actions",
            "url": "https://docs.aws.amazon.com/redshift/latest/APIReference/API_DescribeLoggingStatus.html"
        },
        "credentialLabels": {}
    },
    "amazon-s3": {
        "api": {
            "type": "actions",
            "url": "https://docs.aws.amazon.com/AmazonS3/latest/API/"
        },
        "credentialLabels": {}
    },
    "amazon-selling-partner": {
        "api": {
            "type": "actions",
            "url": "https://developer-docs.amazon.com/sp-api/reference/getmarketplaceparticipations"
        },
        "credentialLabels": {}
    },
    "amazon-ses": {
        "api": {
            "type": "actions",
            "url": "https://docs.aws.amazon.com/ses/latest/APIReference-V2/Welcome.html"
        },
        "credentialLabels": {}
    },
    "amazon-sns": {
        "api": {
            "type": "actions",
            "url": "https://docs.aws.amazon.com/sns/latest/api/"
        },
        "credentialLabels": {}
    },
    "amazon-sqs": {
        "api": {
            "type": "actions",
            "url": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/Welcome.html"
        },
        "credentialLabels": {}
    },
    "amazon-textract": {
        "api": {
            "type": "actions",
            "url": "https://docs.aws.amazon.com/textract/latest/APIReference/welcome.html"
        },
        "credentialLabels": {}
    },
    "amplitude": {
        "api": {
            "type": "actions",
            "base_url": "https://{region.api}",
            "url": "https://amplitude.com/docs/apis/developer/projects/get-authenticated-context",
            "accepts": [
                {
                    "credential": "developer_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer PAT={token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/context",
                "account": "{data.org.id}",
                "expect": {
                    "data.principal.auth_type": "pat"
                },
                "response_fields": [
                    "data.org.id",
                    "data.principal.auth_type",
                    "data.principal.scopes"
                ]
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Amplitude data region",
                "help": "Select the data residency of the organization that granted access.",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "developer-api.amplitude.com",
                            "mcp": "mcp.amplitude.com"
                        },
                        "surfaces": [
                            "api",
                            "mcp"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "developer-api.eu.amplitude.com",
                            "mcp": "mcp.eu.amplitude.com"
                        },
                        "surfaces": [
                            "api",
                            "mcp"
                        ]
                    }
                ]
            }
        ],
        "credentialLabels": {
            "developer_token": "Amplitude Developer API token"
        }
    },
    "apify": {
        "api": {
            "type": "actions",
            "base_url": "https://api.apify.com/v2",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /users/me",
                "account": "{data.id}",
                "response_fields": [
                    "data.username"
                ]
            },
            "actions": [
                {
                    "name": "list_one_owned_actor",
                    "request": "GET /actors?my=1&limit=1",
                    "summary": "Read metadata for at most one Actor owned by the token's account."
                }
            ]
        },
        "credentialLabels": {
            "api_token": "Apify personal API token"
        }
    },
    "apitemplate-io": {
        "api": {
            "type": "actions",
            "url": "https://apitemplate.io/docs/integrations/rest-api/",
            "base_url": "https://{region.api}",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-API-KEY",
                        "value": "{key}"
                    }
                }
            ],
            "check": {
                "request": "GET /v2/account-information",
                "expect": {
                    "status": "success"
                },
                "response_fields": [
                    "api_quota"
                ]
            },
            "actions": [
                {
                    "name": "list_templates",
                    "request": "GET /v2/list-templates?limit=5",
                    "summary": "List up to five templates in the connected workspace."
                }
            ],
            "writes": [
                "delete-object"
            ],
            "refused": [
                {
                    "method": "GET",
                    "path": "/v2/delete-object"
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "APITemplate.io API region",
                "default": "sg",
                "help": "Choose the API region where your requests and generated files should be processed and stored.",
                "choices": [
                    {
                        "value": "sg",
                        "label": "Singapore",
                        "hosts": {
                            "api": "rest.apitemplate.io"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "Europe (Frankfurt)",
                        "hosts": {
                            "api": "rest-de.apitemplate.io"
                        }
                    },
                    {
                        "value": "us",
                        "label": "US East (N. Virginia)",
                        "hosts": {
                            "api": "rest-us.apitemplate.io"
                        }
                    },
                    {
                        "value": "au",
                        "label": "Australia (Sydney)",
                        "hosts": {
                            "api": "rest-au.apitemplate.io"
                        }
                    }
                ]
            }
        ],
        "credentialLabels": {
            "api_key": "APITemplate.io API key"
        }
    },
    "apollo": {
        "api": {
            "type": "actions",
            "base_url": "https://api.apollo.io/api/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-Api-Key",
                        "value": "{api_key}"
                    }
                }
            ],
            "check": {
                "request": "GET /users/api_profile",
                "account": "{team_id}",
                "response_fields": [
                    "id",
                    "team_id"
                ]
            },
            "actions": [
                {
                    "name": "get_current_user_profile",
                    "request": "GET /users/api_profile",
                    "summary": "Read the acting user's ID, workspace ID, name, title, and email. The request uses the default that omits credit balances."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Apollo scoped API key"
        }
    },
    "asana": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/Asana/openapi/master/defs/asana_oas.yaml",
            "document_operations": [
                "getTags"
            ],
            "base_url": "https://app.asana.com",
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "api_app"
                }
            ],
            "check": {
                "request": "GET /api/1.0/users/me",
                "account": "{data.name}"
            }
        },
        "credentialLabels": {
            "token": "Personal access token"
        }
    },
    "ashby": {
        "api": {
            "type": "actions",
            "base_url": "https://api.ashbyhq.com",
            "headers": {
                "Ashby-Version": "2026-01-01"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{key}",
                            "password": ""
                        }
                    }
                }
            ],
            "check": {
                "request": "POST /apiKey.info",
                "account": "{results.title}"
            },
            "actions": [
                {
                    "name": "api_key_info",
                    "request": "POST /apiKey.info",
                    "summary": "Return details about the API key that made the request (title, creation time, scopes).",
                    "input": {}
                },
                {
                    "name": "create_webhook",
                    "request": "POST /webhook.create",
                    "summary": "Create a webhook setting from webhookType, requestUrl and secretToken (all required). Needs the apiKeysWrite permission.",
                    "input": {
                        "webhookType": {
                            "type": "string",
                            "required": true,
                            "description": "The type of webhook to create",
                            "enum": [
                                "applicationSubmit",
                                "applicationUpdate",
                                "candidateHire",
                                "candidateStageChange",
                                "candidateDelete",
                                "candidateMerge",
                                "candidateRecentEmailMessagesUpdated",
                                "interviewPlanTransition",
                                "interviewScheduleCreate",
                                "interviewScheduleUpdate",
                                "jobCreate",
                                "jobUpdate",
                                "jobPostingUpdate",
                                "jobPostingDelete",
                                "jobPostingPublish",
                                "jobPostingUnpublish",
                                "openingCreate",
                                "openingDelete",
                                "openingUpdate",
                                "offerCreate",
                                "offerUpdate",
                                "offerDelete",
                                "pushToHRIS",
                                "surveySubmit",
                                "takeHomeAssignmentAssigned",
                                "takeHomeAssignmentCancelled",
                                "takeHomeAssignmentCompleted",
                                "takeHomeAssignmentSubmitted",
                                "signatureRequestUpdate"
                            ]
                        },
                        "requestUrl": {
                            "type": "string",
                            "required": true,
                            "description": "The URL the webhook will send requests to"
                        },
                        "secretToken": {
                            "type": "string",
                            "required": true,
                            "description": "The secret token used to sign the webhook request."
                        }
                    }
                },
                {
                    "name": "delete_webhook",
                    "request": "POST /webhook.delete",
                    "summary": "Delete a webhook setting by its webhookId. Needs the apiKeysWrite permission.",
                    "input": {
                        "webhookId": {
                            "type": "string",
                            "required": true,
                            "description": "The id of the webhook setting to delete"
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Ashby API key"
        }
    },
    "attentive": {
        "api": {
            "type": "actions",
            "base_url": "https://api.attentivemobile.com/v1",
            "url": "https://docs.attentive.com/reference/getme",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "app_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /me",
                "account": "{companyId}",
                "response_fields": [
                    "companyId",
                    "applicationName"
                ]
            }
        },
        "credentialLabels": {
            "app_key": "Attentive private app API key"
        }
    },
    "attio": {
        "api": {
            "type": "openapi",
            "description": "https://api.attio.com/openapi/api",
            "document_operations": [
                "get_v2_self"
            ],
            "base_url": "https://api.attio.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {access_token}"
                    }
                }
            ],
            "refused": [
                {
                    "status": 200,
                    "where": {
                        "active": false
                    }
                }
            ],
            "check": {
                "request": "GET /v2/self",
                "expect": {
                    "active": true
                },
                "account": "{workspace_name}"
            }
        },
        "credentialLabels": {
            "api_key": "Attio API key"
        }
    },
    "auth0": {
        "api": {
            "type": "openapi",
            "description": "https://auth0.com/docs/oas/management/v2/management-api-oas.json",
            "document_base_url": "https://{tenant_domain}/api/v2",
            "document_operations": [
                "tenant_settings_route"
            ],
            "base_url": "https://{tenant_domain}",
            "accepts": [
                {
                    "credential": "management_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v2/tenants/settings",
                "name": "{friendly_name}"
            }
        },
        "settings": [
            {
                "id": "tenant_domain",
                "label": "Auth0 tenant domain",
                "placeholder": "example-tenant.auth0.com",
                "help": "The domain of your tenant, such as example-tenant.auth0.com or, with a region, example-tenant.au.auth0.com, or a custom domain of your tenant such as login.example.com.",
                "host": {
                    "suffixes": [
                        "auth0.com"
                    ],
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {
            "management_token": "Management API access token"
        }
    },
    "autotask": {
        "api": {
            "type": "actions",
            "url": "https://www.autotask.net/help/Developerhelp/Content/APIs/REST/API_Calls/REST_EntityInformationCall.htm",
            "base_url": "https://{zone_host}/ATServicesRest/V1.0",
            "accepts": [
                {
                    "credential": "api_user",
                    "send": {
                        "header": "UserName",
                        "value": "{username}",
                        "headers": {
                            "Secret": "{secret}",
                            "ApiIntegrationCode": "{integration_code}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /Currencies/entityInformation",
                "response_fields": [
                    "info.name",
                    "info.canQuery",
                    "info.userAccessForQuery"
                ]
            }
        },
        "settings": [
            {
                "id": "zone_host",
                "label": "Autotask REST zone host",
                "placeholder": "webservices3.autotask.net",
                "pattern": "^webservices[1-9][0-9]?\\.autotask\\.net$",
                "host": {
                    "suffixes": [
                        "autotask.net"
                    ]
                },
                "help": "Copy the numbered webservices host for your account from Autotask's zone table. Enter only the host."
            }
        ],
        "credentialLabels": {}
    },
    "aws-cognito": {
        "api": {
            "type": "actions",
            "url": "https://docs.aws.amazon.com/cognito/latest/developerguide/userinfo-endpoint.html",
            "base_url": "https://{user_pool_host}",
            "accepts": [
                {
                    "credential": "user_access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /oauth2/userInfo",
                "response_fields": [
                    "sub"
                ]
            }
        },
        "settings": [
            {
                "id": "user_pool_host",
                "label": "Cognito managed user pool host",
                "placeholder": "my-pool.auth.us-east-1.amazoncognito.com",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.auth\\.[a-z]{2}-(?:[a-z]+-)+[0-9]+\\.amazoncognito\\.com$",
                "host": {
                    "suffixes": [
                        "amazoncognito.com"
                    ]
                },
                "help": "Copy the AWS-managed domain for the intended pool. Enter only the host."
            }
        ],
        "credentialLabels": {
            "user_access_token": "Cognito user access token"
        }
    },
    "aws-iam": {
        "api": {
            "type": "actions",
            "url": "https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetAccountSummary.html"
        },
        "credentialLabels": {}
    },
    "aws-lambda": {
        "api": {
            "type": "actions",
            "url": "https://docs.aws.amazon.com/lambda/latest/api/Welcome.html"
        },
        "credentialLabels": {}
    },
    "aws-secrets-manager": {
        "api": {
            "type": "actions",
            "url": "https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_DescribeSecret.html"
        },
        "credentialLabels": {}
    },
    "azure-ai-foundry": {
        "api": {
            "type": "actions",
            "url": "https://learn.microsoft.com/en-us/rest/api/microsoftfoundry/accountmanagement/projects/get?view=rest-microsoftfoundry-accountmanagement-2025-06-01",
            "base_url": "https://management.azure.com",
            "accepts": [
                {
                    "credential": "arm_access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /subscriptions/{subscription_id}/resourceGroups/{resource_group}/providers/Microsoft.CognitiveServices/accounts/{account_name}/projects/{project_name}?api-version=2025-06-01",
                "account": "{id}",
                "response_fields": [
                    "id",
                    "name",
                    "type"
                ]
            }
        },
        "settings": [
            {
                "id": "subscription_id",
                "label": "Azure subscription ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Copy the subscription ID for the intended project."
            },
            {
                "id": "resource_group",
                "label": "Azure resource group",
                "pattern": "^(?!.*\\.$)[A-Za-z0-9_.()-]{1,90}$",
                "help": "Enter the name of the resource group that contains the Foundry account."
            },
            {
                "id": "account_name",
                "label": "Foundry account name",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$",
                "help": "Use the resource name from Azure, rather than the resource's endpoint."
            },
            {
                "id": "project_name",
                "label": "Foundry project name",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$",
                "help": "Use the child project's resource name from the same Foundry account."
            }
        ],
        "credentialLabels": {
            "arm_access_token": "Azure Resource Manager access token"
        }
    },
    "azure-blob-storage": {
        "api": {
            "type": "actions",
            "base_url": "https://management.azure.com",
            "url": "https://learn.microsoft.com/en-us/rest/api/storagerp/storage-accounts/get-properties?view=rest-storagerp-2025-06-01",
            "accepts": [
                {
                    "credential": "arm_access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /subscriptions/{subscription_id}/resourceGroups/{resource_group}/providers/Microsoft.Storage/storageAccounts/{account_name}?api-version=2025-06-01",
                "response_fields": [
                    "id",
                    "name"
                ],
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "get_storage_account_properties",
                    "request": "GET /subscriptions/{subscription_id}/resourceGroups/{resource_group}/providers/Microsoft.Storage/storageAccounts/{account_name}?api-version=2025-06-01",
                    "summary": "Read one configured storage account's Azure Resource Manager properties, including its Blob endpoint, when provisioned."
                }
            ]
        },
        "settings": [
            {
                "id": "subscription_id",
                "label": "Azure subscription ID",
                "placeholder": "00000000-0000-0000-0000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Copy the subscription ID for the storage account from its Azure portal overview."
            },
            {
                "id": "resource_group",
                "label": "Azure resource group",
                "pattern": "^(?!.*\\.$)[A-Za-z0-9_.()-]{1,90}$",
                "help": "Enter the resource group's name. This setup accepts letters, digits, dots, underscores, hyphens, and parentheses."
            },
            {
                "id": "account_name",
                "label": "Storage account name",
                "pattern": "^[a-z0-9]{3,24}$",
                "help": "Enter the name of a storage account with a Blob service in the Azure public cloud."
            }
        ],
        "credentialLabels": {
            "arm_access_token": "Azure Resource Manager access token"
        }
    },
    "azure-devops": {
        "api": {
            "type": "actions",
            "base_url": "https://dev.azure.com/{organization}",
            "url": "https://learn.microsoft.com/en-us/rest/api/azure/devops/core/projects/list?view=azure-devops-rest-7.1",
            "accepts": [
                {
                    "credential": "personal_access_token",
                    "send": {
                        "basic": {
                            "username": "",
                            "password": "{token}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /_apis/projects?$top=1&api-version=7.1",
                "response_fields": [
                    "count",
                    "value"
                ]
            },
            "actions": [
                {
                    "name": "list_one_project",
                    "request": "GET /_apis/projects?$top=1&api-version=7.1",
                    "summary": "Read the first accessible project's metadata in the configured Azure DevOps organization."
                }
            ]
        },
        "settings": [
            {
                "id": "organization",
                "label": "Azure DevOps organization",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9-]{0,47}[A-Za-z0-9]$|^[A-Za-z0-9]$",
                "help": "Enter the Azure DevOps Services organization name after dev.azure.com in its URL."
            }
        ],
        "credentialLabels": {
            "personal_access_token": "Organization-scoped Azure DevOps personal access token"
        }
    },
    "azure-openai": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}/openai/v1",
            "url": "https://learn.microsoft.com/en-us/rest/api/microsoft-foundry/azureopenai/models",
            "accepts": [
                {
                    "credential": "resource_api_key",
                    "send": {
                        "header": "api-key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /models/{model_id}",
                "expect": {
                    "object": "model"
                },
                "response_fields": [
                    "id",
                    "owned_by",
                    "created"
                ]
            },
            "actions": [
                {
                    "name": "get_model_metadata",
                    "request": "GET /models/{model_id}",
                    "summary": "Read the identifier, timestamp, and owner of the configured model offering on the selected Azure OpenAI resource."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Azure OpenAI resource hostname",
                "placeholder": "example-resource.openai.azure.com",
                "pattern": "^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]\\.openai\\.azure\\.com$",
                "host": {
                    "suffixes": [
                        "openai.azure.com"
                    ]
                },
                "help": "Copy the Azure OpenAI resource hostname from Keys and Endpoint, without the scheme or path."
            },
            {
                "id": "model_id",
                "label": "Model identifier",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$",
                "help": "Enter one model identifier returned by the selected resource's Models API using letters, numbers, periods, underscores, or hyphens."
            }
        ],
        "credentialLabels": {
            "resource_api_key": "Azure OpenAI resource API key"
        }
    },
    "bamboohr": {
        "api": {
            "type": "actions",
            "base_url": "https://{subdomain}.bamboohr.com",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{key}",
                            "password": "x"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /api/v1/employees/directory"
            },
            "actions": [
                {
                    "name": "get_employees_directory",
                    "request": "GET /api/v1/employees/directory",
                    "summary": "Get the company directory: a fields list (id, type, name) and the employees, each keyed by field id. Optional query onlyCurrent (default true); false includes future-dated hires."
                },
                {
                    "name": "create_webhook",
                    "request": "POST /api/v1/webhooks",
                    "summary": "Create a webhook. Body: name, url (https) and format (json or form-encoded) are required; monitorFields (field names, required unless events is given without employee.updated), postFields, includeCompanyDomain and events (employee.created, employee.updated, employee.deleted, employee_with_fields.created, employee_with_fields.updated, employee_with_fields.deleted, company.updated, company.deleted, company-integrations.updated; the employee_with_fields and employee kinds cannot be mixed). The answer holds the privateKey, shown only once.",
                    "input": {
                        "name": {
                            "type": "string",
                            "required": true,
                            "description": "A name for the webhook."
                        },
                        "url": {
                            "type": "string",
                            "required": true,
                            "description": "The https address the webhook delivers to."
                        },
                        "format": {
                            "type": "string",
                            "required": true,
                            "description": "The format of the deliveries.",
                            "enum": [
                                "json",
                                "form-encoded"
                            ]
                        },
                        "monitorFields": {
                            "type": "array",
                            "description": "The field names to watch; required unless events is given without employee.updated."
                        },
                        "events": {
                            "type": "array",
                            "description": "The events to deliver; the employee_with_fields and employee kinds cannot be mixed."
                        }
                    }
                },
                {
                    "name": "delete_webhook",
                    "request": "DELETE /api/v1/webhooks/{id}",
                    "summary": "Delete a webhook by its id. Only the credentials that created it can delete it.",
                    "input": {}
                }
            ]
        },
        "settings": [
            {
                "id": "subdomain",
                "label": "BambooHR company domain",
                "placeholder": "mycompany",
                "help": "The text before .bamboohr.com in your company's BambooHR address. If the address is https://mycompany.bamboohr.com, enter mycompany.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "credentialLabels": {
            "api_key": "BambooHR API key"
        }
    },
    "bannerbear": {
        "api": {
            "type": "actions",
            "base_url": "https://api.bannerbear.com/v5",
            "url": "https://developers.bannerbear.com/v5/",
            "accepts": [
                {
                    "credential": "v5_api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /account",
                "account": "{uid}",
                "response_fields": [
                    "quota"
                ]
            },
            "actions": [
                {
                    "name": "get_account",
                    "request": "GET /account",
                    "summary": "Read the connected Bannerbear account's quota and the active V5 key's scope metadata."
                }
            ]
        },
        "credentialLabels": {
            "v5_api_key": "Bannerbear V5 API key"
        }
    },
    "basecamp": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/basecamp/basecamp-sdk/main/openapi.json",
            "document_operations": [
                "GetHome"
            ],
            "base_url": "https://3.basecampapi.com",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ],
            "check": {
                "request": "GET /authorization.json",
                "account": "{accounts.0.name}"
            }
        },
        "credentialLabels": {}
    },
    "baserow": {
        "api": {
            "type": "openapi",
            "description": "https://api.baserow.io/api/schema.json",
            "document_operations": [
                "list_database_table_rows"
            ],
            "base_url": "https://api.baserow.io",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Token {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/database/rows/table/{table_id}/?size=1",
                "response_fields": [
                    "results"
                ]
            },
            "actions": [
                {
                    "name": "list_one_row",
                    "request": "GET /api/database/rows/table/{table_id}/?size=1&user_field_names=true",
                    "summary": "Read up to one row from the selected table using the table's field names."
                }
            ]
        },
        "settings": [
            {
                "id": "table_id",
                "label": "Baserow table ID",
                "placeholder": "12345",
                "pattern": "^[1-9][0-9]{0,18}$",
                "help": "Enter the table ID shown in the table URL or API documentation."
            }
        ],
        "credentialLabels": {
            "api_key": "Baserow database token"
        }
    },
    "beehiiv": {
        "api": {
            "type": "actions",
            "url": "https://developers.beehiiv.com/api-reference/publications/show",
            "base_url": "https://api.beehiiv.com/v2",
            "accepts": [
                {
                    "credential": "publication_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /publications/{publication_id}",
                "account": "{data.id}",
                "response_fields": [
                    "data.id",
                    "data.name"
                ]
            },
            "actions": [
                {
                    "name": "get_publication",
                    "request": "GET /publications/{publication_id}",
                    "summary": "Read the selected publication's ID, name, organization name, referral-program flag, and creation time. The request omits the optional subscriber and engagement statistics expansion."
                }
            ]
        },
        "settings": [
            {
                "id": "publication_id",
                "label": "Beehiiv publication ID",
                "placeholder": "pub_00000000-0000-4000-8000-000000000000",
                "pattern": "^pub_[0-9A-Fa-f-]+$",
                "help": "Use the prefixed publication ID for the publication that the key is scoped to."
            }
        ],
        "credentialLabels": {
            "publication_key": "Beehiiv publication-scoped API key"
        }
    },
    "better-stack": {
        "api": {
            "type": "actions",
            "url": "https://betterstack.com/docs/uptime/api/get-a-monitors-availability-summary/",
            "base_url": "https://incidents.betterstack.com/api/v4",
            "accepts": [
                {
                    "credential": "incidents_team_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /monitors/{monitor_id}/sla?from=now-7d&to=now",
                "expect": {
                    "data.type": "monitor_sla"
                },
                "response_fields": [
                    "data.attributes.availability"
                ]
            },
            "actions": [
                {
                    "name": "get_monitor_availability",
                    "request": "GET /monitors/{monitor_id}/sla?from=now-7d&to=now",
                    "summary": "Read the selected monitor's availability, downtime, and incident-duration aggregates from the start of the UTC day seven days ago through the current UTC day."
                }
            ]
        },
        "settings": [
            {
                "id": "monitor_id",
                "label": "Better Stack monitor ID",
                "placeholder": "12345",
                "pattern": "^[0-9]+$",
                "help": "Use the numeric monitor ID from the selected Incidents team."
            }
        ],
        "credentialLabels": {
            "incidents_team_key": "Better Stack Incidents team API token"
        }
    },
    "bigcommerce": {
        "api": {
            "type": "actions",
            "url": "https://docs.bigcommerce.com/developer/api-reference/rest/admin/management/settings/store-locale/get-settings-locale",
            "base_url": "https://api.bigcommerce.com/stores/{store_hash}/v3",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "store_token",
                    "send": {
                        "header": "X-Auth-Token",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /settings/store/locale",
                "response_fields": [
                    "data.default_shopper_language",
                    "data.store_country"
                ]
            },
            "actions": [
                {
                    "name": "get_store_locale",
                    "request": "GET /settings/store/locale",
                    "response_media_type": "application/json",
                    "summary": "Read the store's global shopper language, store country, and language selection method where the store still returns it."
                }
            ]
        },
        "settings": [
            {
                "id": "store_hash",
                "label": "BigCommerce store hash",
                "pattern": "^[A-Za-z0-9]+$",
                "help": "Copy the permanent store ID from the API Path in the store-level API account. Enter only the segment after /stores/."
            }
        ],
        "credentialLabels": {
            "store_token": "BigCommerce store-level API access token"
        }
    },
    "bill": {
        "api": {
            "type": "discovery",
            "url": "https://developer.bill.com/reference/api-reference-overview"
        },
        "credentialLabels": {}
    },
    "bird": {
        "api": {
            "type": "actions",
            "base_url": "https://api.bird.com",
            "accepts": [
                {
                    "credential": "workspace_key",
                    "send": {
                        "header": "Authorization",
                        "value": "AccessKey {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /workspaces/{workspace_id}/channels?limit=1",
                "response_fields": [
                    "results"
                ]
            },
            "actions": [
                {
                    "name": "list_one_channel",
                    "request": "GET /workspaces/{workspace_id}/channels?limit=1",
                    "summary": "Read at most one configured channel from the selected Engagement workspace."
                }
            ]
        },
        "settings": [
            {
                "id": "workspace_id",
                "label": "Bird Engagement workspace ID",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "Enter the workspace ID from the Engagement Platform at app.bird.com."
            }
        ],
        "credentialLabels": {
            "workspace_key": "Bird Engagement workspace access key"
        }
    },
    "bitbucket": {
        "api": {
            "type": "openapi",
            "description": "https://api.bitbucket.org/swagger.json",
            "document_base_url": "https://api.bitbucket.org/2.0",
            "document_operations": [
                "get_user"
            ],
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
        "credentialLabels": {}
    },
    "bitly": {
        "api": {
            "type": "actions",
            "base_url": "https://api-ssl.bitly.com/v4",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /user",
                "account": "{login}"
            },
            "actions": [
                {
                    "name": "get_group",
                    "request": "GET /groups/{group_guid}",
                    "summary": "Read one Bitly group by its GUID.",
                    "input": {
                        "group_guid": {
                            "type": "string",
                            "description": "The Bitly GUID of the group to read.",
                            "required": true,
                            "in": "path"
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Bitly access token"
        }
    },
    "bitwarden": {
        "api": {
            "type": "discovery",
            "url": "https://bitwarden.com/help/api/"
        },
        "credentialLabels": {}
    },
    "bluesky": {
        "api": {
            "type": "actions",
            "url": "https://endpoints.bsky.app/",
            "base_url": "https://bsky.social/xrpc",
            "accepts": [
                {
                    "credential": "session_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /com.atproto.server.getSession",
                "account": "{did}",
                "response_fields": [
                    "handle",
                    "did"
                ]
            },
            "actions": [
                {
                    "name": "describe_account_repository",
                    "request": "GET /com.atproto.repo.describeRepo?repo={repo}",
                    "summary": "Read the handle, DID document and record collection identifiers of one accessible repository.",
                    "input": {
                        "repo": {
                            "type": "string",
                            "description": "A public Bluesky handle or AT Protocol DID.",
                            "required": true
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "session_token": "Bluesky hosted session access token"
        }
    },
    "box": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/box/box-openapi/main/openapi.json",
            "document_base_url": "https://api.box.com/2.0",
            "document_operations": [
                "get_users_me"
            ],
            "base_url": "https://api.box.com",
            "accepts": [
                {
                    "credential": "dev_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "oauth_app"
                }
            ],
            "check": {
                "request": "GET /2.0/users/me",
                "account": "{login}"
            }
        },
        "credentialLabels": {
            "dev_token": "Developer token"
        }
    },
    "braintree": {
        "api": {
            "type": "graphql",
            "url": "https://developer.paypal.com/braintree/graphql/guides/making_api_calls/",
            "base_url": "https://{environment.api}",
            "headers": {
                "Braintree-Version": "2019-01-01"
            },
            "accepts": [
                {
                    "credential": "server_keys",
                    "send": {
                        "basic": {
                            "username": "{public_key}",
                            "password": "{private_key}"
                        }
                    }
                }
            ],
            "check": {
                "request": "POST /graphql",
                "body": {
                    "query": "query { ping }"
                },
                "expect": {
                    "data.ping": "pong"
                }
            },
            "actions": [
                {
                    "name": "ping",
                    "request": "POST /graphql",
                    "summary": "Run the fixed Braintree ping query. The documented result is data.ping equal to pong and carries no merchant identity.",
                    "input": {
                        "query": {
                            "type": "string",
                            "required": true,
                            "enum": [
                                "query { ping }"
                            ]
                        }
                    }
                },
                {
                    "name": "get_merchant_metadata",
                    "request": "POST /graphql",
                    "summary": "Read the authenticated merchant's GraphQL ID, country name, and time zone. The query reads no payments, customers, or user profile fields.",
                    "input": {
                        "query": {
                            "type": "string",
                            "required": true,
                            "enum": [
                                "query { viewer { merchant { id countryName timezone } } }"
                            ]
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "environment",
                "label": "Braintree environment",
                "help": "Choose the environment that issued the server API keys. Sandbox and production use separate keys.",
                "choices": [
                    {
                        "value": "sandbox",
                        "label": "Sandbox",
                        "hosts": {
                            "api": "payments.sandbox.braintree-api.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "production",
                        "label": "Production",
                        "hosts": {
                            "api": "payments.braintree-api.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentialLabels": {}
    },
    "brandfetch": {
        "api": {
            "type": "actions",
            "url": "https://docs.brandfetch.com/reference/brand-api-domain.md",
            "base_url": "https://api.brandfetch.io/v2",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /viewer",
                "expect": {
                    "type": "api-key"
                },
                "account": "{organization.id}",
                "response_fields": [
                    "id"
                ]
            },
            "actions": [
                {
                    "name": "get_indexed_brand",
                    "request": "GET /brands/domain/{brand_domain}?cachedOnly=true",
                    "summary": "Read the indexed profile for one configured domain. An unindexed domain returns 204."
                }
            ]
        },
        "settings": [
            {
                "id": "brand_domain",
                "label": "Brand domain",
                "placeholder": "brandfetch.com",
                "pattern": "^(?=.{1,253}$)(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\\.)+[A-Za-z](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$",
                "help": "Enter one fully qualified domain, such as brandfetch.com. Use the ASCII form for an internationalized domain."
            }
        ],
        "credentialLabels": {
            "api_key": "Brandfetch API key"
        }
    },
    "brave-search": {
        "api": {
            "type": "actions",
            "url": "https://api-dashboard.search.brave.com/api-reference/web/search/get",
            "base_url": "https://api.search.brave.com/res",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-Subscription-Token",
                        "value": "{key}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/web/search?q=example&count=1&result_filter=web",
                "expect": {
                    "type": "search"
                },
                "response_fields": [
                    "type"
                ]
            },
            "actions": [
                {
                    "name": "search_web_pages",
                    "request": "GET /v1/web/search?q={query}&count=5&result_filter=web",
                    "summary": "Find up to five web pages for a query. The query is sent to Brave Search.",
                    "input": {
                        "query": {
                            "type": "string",
                            "description": "Search terms, up to 600 characters and 75 words.",
                            "required": true
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Brave Search API subscription key"
        }
    },
    "braze": {
        "api": {
            "type": "actions",
            "url": "https://www.braze.com/docs/api/endpoints/export/segments/get_segment",
            "base_url": "https://{rest_host}",
            "accepts": [
                {
                    "credential": "rest_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /segments/list?page=0",
                "expect": {
                    "message": "success"
                },
                "response_fields": [
                    "segments"
                ]
            },
            "actions": [
                {
                    "name": "list_segment_metadata",
                    "request": "GET /segments/list?page=0",
                    "summary": "Read names, API identifiers and analytics tracking flags for up to 100 non-archived segments from the first page."
                }
            ]
        },
        "settings": [
            {
                "id": "rest_host",
                "label": "Braze workspace REST host",
                "placeholder": "rest.iad-01.braze.com",
                "pattern": "^rest\\.(?:(?:iad-0[1-8]|us-10|au-01|id-01|jp-01|kr-01)\\.braze\\.com|fra-0[12]\\.braze\\.eu)$",
                "help": "Copy the REST endpoint from Settings, APIs and Identifiers, API Keys. Enter only its hostname."
            }
        ],
        "credentialLabels": {
            "rest_key": "Braze segment-list REST API key"
        }
    },
    "brevo": {
        "api": {
            "type": "openapi",
            "description": "https://developers.brevo.com/openapi/accounts-and-settings.json",
            "more_descriptions": [
                "https://developers.brevo.com/openapi/email-api.json",
                "https://developers.brevo.com/openapi/transactional-sms.json",
                "https://developers.brevo.com/openapi/transactional-whatsapp.json",
                "https://developers.brevo.com/openapi/marketing-campaigns.json",
                "https://developers.brevo.com/openapi/contact-management.json",
                "https://developers.brevo.com/openapi/events.json",
                "https://developers.brevo.com/openapi/object-management.json",
                "https://developers.brevo.com/openapi/sales-crm.json",
                "https://developers.brevo.com/openapi/conversations.json",
                "https://developers.brevo.com/openapi/ecommerce.json",
                "https://developers.brevo.com/openapi/loyalty.json",
                "https://developers.brevo.com/openapi/wallet.json"
            ],
            "base_url": "https://api.brevo.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "api-key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v3/account",
                "name": "{companyName}"
            }
        },
        "credentialLabels": {
            "api_key": "Brevo API key"
        }
    },
    "bright-data": {
        "api": {
            "type": "actions",
            "url": "https://docs.brightdata.com/api-reference/account-management-api/Get_active_Zones.md",
            "base_url": "https://api.brightdata.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /zone/get_active_zones"
            },
            "actions": [
                {
                    "name": "list_active_zones",
                    "request": "GET /zone/get_active_zones",
                    "summary": "Read the documented names and types of active Bright Data zones accessible to this key."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Bright Data API key"
        }
    },
    "browserless": {
        "api": {
            "type": "actions",
            "url": "https://docs.browserless.io/open-api/overview"
        },
        "credentialLabels": {}
    },
    "bubble": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}/api/1.1/obj",
            "accepts": [
                {
                    "credential": "user_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /{typename}?limit=1",
                "expect": {
                    "response.count": 1
                },
                "response_fields": [
                    "response.results.0._id"
                ]
            },
            "actions": [
                {
                    "name": "list_things",
                    "request": "GET /{typename}?limit=5",
                    "summary": "List up to five records of the configured Bubble data type."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Live Bubble app hostname",
                "placeholder": "myapp.bubbleapps.io",
                "help": "Enter the hostname of your deployed Bubble app or its registered custom domain. Enable the Data API in Settings and deploy the configuration to Live.",
                "host": {
                    "owner_named": true
                }
            },
            {
                "id": "typename",
                "label": "Private Data API type",
                "placeholder": "rentalunit",
                "help": "Enter the enabled type as it appears in the API URL, in lowercase with spaces removed. The check needs a non-sensitive record readable with this token and hidden from unauthenticated clients."
            }
        ],
        "credentialLabels": {
            "user_token": "Bubble app user token",
            "api_token": "Bubble administrator API token"
        }
    },
    "buffer": {
        "api": {
            "type": "graphql",
            "url": "https://api.buffer.com",
            "headers": {
                "Content-Type": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "api_app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Buffer personal API key"
        }
    },
    "bugsnag": {
        "api": {
            "type": "actions",
            "url": "https://developer.smartbear.com/bugsnag/docs/data-access",
            "base_url": "https://{api_host}",
            "accepts": [
                {
                    "credential": "personal_token",
                    "send": {
                        "header": "Authorization",
                        "value": "token {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /organizations/{organization_id}",
                "account": "{id}",
                "response_fields": [
                    "id"
                ]
            },
            "actions": [
                {
                    "name": "list_project_event_field_metadata",
                    "request": "GET /projects/{project_id}/event_fields?per_page=10",
                    "summary": "Read the first page of up to ten event field definitions for a project.",
                    "input": {
                        "project_id": {
                            "type": "string",
                            "description": "ID of the BugSnag project accessible to the token owner.",
                            "required": true
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "api_host",
                "label": "BugSnag Cloud API host",
                "placeholder": "api.bugsnag.com",
                "default": "api.bugsnag.com",
                "pattern": "^api\\.bugsnag\\.(?:com|smartbear\\.com)$",
                "help": "Use api.bugsnag.com for the BugSnag dashboard or api.bugsnag.smartbear.com for the SmartBear dashboard."
            },
            {
                "id": "organization_id",
                "label": "BugSnag organization ID",
                "placeholder": "000000000000000000000000",
                "pattern": "^[A-Za-z0-9_-]{1,64}$",
                "help": "Use the organization ID from the Data Access API."
            }
        ],
        "credentialLabels": {
            "personal_token": "BugSnag personal auth token"
        }
    },
    "buildkite": {
        "api": {
            "type": "actions",
            "url": "https://buildkite.com/docs/apis/rest-api/pipelines#get-a-pipeline",
            "base_url": "https://api.buildkite.com/v2",
            "accepts": [
                {
                    "credential": "rest_read_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /user",
                "account": "{id}",
                "response_fields": [
                    "id"
                ]
            },
            "actions": [
                {
                    "name": "get_pipeline",
                    "request": "GET /organizations/{organization}/pipelines/{pipeline}",
                    "summary": "Read the definition and metadata for one pipeline by organization and pipeline slugs.",
                    "input": {
                        "organization": {
                            "type": "string",
                            "description": "Organization slug in the Buildkite URL.",
                            "required": true
                        },
                        "pipeline": {
                            "type": "string",
                            "description": "Pipeline slug in the Buildkite URL.",
                            "required": true
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "rest_read_token": "Buildkite scoped API access token"
        }
    },
    "buttondown": {
        "api": {
            "type": "actions",
            "base_url": "https://api.buttondown.com/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Token {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /newsletters/{newsletter_id}/hosting-domain",
                "response_fields": [
                    "domain",
                    "status"
                ]
            },
            "actions": [
                {
                    "name": "get_hosting_domain",
                    "request": "GET /newsletters/{newsletter_id}/hosting-domain",
                    "response_media_type": "application/json",
                    "summary": "Read the selected newsletter's configured hosting domain and DNS status."
                }
            ]
        },
        "settings": [
            {
                "id": "newsletter_id",
                "label": "Newsletter ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "Enter the ID of a newsletter with a configured hosting domain."
            }
        ],
        "credentialLabels": {
            "api_key": "Buttondown API credentials"
        }
    },
    "calcom": {
        "api": {
            "type": "openapi",
            "description": "https://cal.com/docs/api-reference/v2/openapi.json",
            "document_operations": [
                "MeController_getMe"
            ],
            "base_url": "https://api.cal.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v2/me",
                "account": "{data.email}"
            }
        },
        "credentialLabels": {
            "api_key": "API key"
        }
    },
    "calendly": {
        "api": {
            "type": "openapi",
            "description": "https://developer.calendly.com/openapi/calendly-api.yaml",
            "document_operations": [
                "users_get_current_user"
            ],
            "base_url": "https://api.calendly.com",
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "oauth_app"
                }
            ],
            "check": {
                "request": "GET /users/me",
                "account": "{resource.name}"
            }
        },
        "credentialLabels": {
            "token": "Personal access token"
        }
    },
    "campaign-monitor": {
        "api": {
            "type": "actions",
            "base_url": "https://api.createsend.com/api/v3.3",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{api_key}",
                            "password": ""
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /lists/{list_id}.json",
                "account": "{ListID}"
            },
            "actions": [
                {
                    "name": "get_list_stats",
                    "request": "GET /lists/{list_id}/stats.json",
                    "summary": "Read aggregate subscriber, unsubscribe, deletion, and bounce counts for the configured list."
                }
            ]
        },
        "settings": [
            {
                "id": "list_id",
                "label": "Subscriber list ID",
                "help": "The ID of the subscriber list to check and read statistics for."
            }
        ],
        "credentialLabels": {
            "api_key": "Campaign Monitor account API key"
        }
    },
    "canva": {
        "api": {
            "type": "actions",
            "url": "https://www.canva.dev/docs/apps/rest-apis/reference/users/users-profile/",
            "base_url": "https://api.canva.com/rest",
            "accepts": [
                {
                    "credential": "connect_app"
                }
            ],
            "check": {
                "request": "GET /v1/users/me",
                "account": "{team_user.user_id}",
                "response_fields": [
                    "team_user.user_id",
                    "team_user.team_id"
                ]
            },
            "actions": [
                {
                    "name": "read_current_profile",
                    "request": "GET /v1/users/me/profile",
                    "summary": "Read the display name of the authorized Canva user."
                }
            ]
        },
        "credentialLabels": {}
    },
    "chargebee": {
        "api": {
            "type": "actions",
            "base_url": "https://{settings.site_host}/api/v2",
            "body": "form",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{key}",
                            "password": ""
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /configurations",
                "expect": {
                    "configurations.0.object": "configuration"
                },
                "account": "{configurations.0.domain}",
                "response_fields": [
                    "configurations.0.domain"
                ]
            },
            "actions": [
                {
                    "name": "list_product_catalog_items",
                    "request": "GET /items?limit=2",
                    "summary": "List up to two of the most recently created items on a Chargebee Product Catalog 2.0 site."
                }
            ]
        },
        "settings": [
            {
                "id": "site_host",
                "label": "Chargebee site hostname",
                "placeholder": "your-site-test.chargebee.com",
                "help": "Enter your Chargebee Billing site's hostname, including its test suffix if applicable. Use the API key from that same site.",
                "host": {
                    "suffixes": [
                        "chargebee.com"
                    ]
                },
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.chargebee\\.com$"
            }
        ],
        "credentialLabels": {
            "api_key": "Chargebee Billing read-only API key"
        }
    },
    "chatwoot": {
        "api": {
            "type": "actions",
            "url": "https://github.com/chatwoot/chatwoot/blob/develop/swagger/paths/application/labels/show.yml",
            "base_url": "https://app.chatwoot.com/api/v1",
            "accepts": [
                {
                    "credential": "user_token",
                    "send": {
                        "header": "api_access_token",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /accounts/{account_id}/labels",
                "response_fields": [
                    "payload"
                ]
            },
            "actions": [
                {
                    "name": "get_label",
                    "request": "GET /accounts/{account_id}/labels/{label_id}",
                    "summary": "Read one label's metadata from the configured Chatwoot Cloud account.",
                    "input": {
                        "label_id": {
                            "type": "integer",
                            "description": "Numeric ID of the label in the selected account.",
                            "required": true
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "account_id",
                "label": "Chatwoot account ID",
                "placeholder": "123",
                "pattern": "^[1-9][0-9]{0,15}$",
                "help": "Copy the numeric account ID from the Chatwoot Cloud workspace URL."
            }
        ],
        "credentialLabels": {
            "user_token": "Chatwoot account user's personal access token"
        }
    },
    "checkly": {
        "api": {
            "type": "actions",
            "url": "https://www.checklyhq.com/docs/api-reference/overview/",
            "base_url": "https://api.checklyhq.com/v1",
            "headers": {
                "X-Checkly-Account": "{account_id}"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /accounts/me",
                "account": "{id}",
                "response_fields": [
                    "id"
                ]
            },
            "actions": [
                {
                    "name": "read_account_entitlements",
                    "request": "GET /accounts/me/entitlements",
                    "summary": "Read the plan, locations and entitlements for the configured Checkly account."
                }
            ]
        },
        "settings": [
            {
                "id": "account_id",
                "label": "Checkly account ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Copy the account ID from your Checkly API key settings."
            }
        ],
        "credentialLabels": {
            "api_key": "Checkly API key"
        }
    },
    "checkout-com": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "url": "https://api-reference.checkout.com/tag/workflows",
            "accepts": [
                {
                    "credential": "secret_api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /workflows/event-types",
                "response_fields": [
                    "0.id",
                    "0.display_name",
                    "0.events"
                ]
            },
            "actions": [
                {
                    "name": "list_workflow_event_types",
                    "request": "GET /workflows/event-types",
                    "summary": "Read the catalog of workflow event sources and event types, including their identifiers, names, and descriptions.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Checkout.com merchant API hostname",
                "placeholder": "abcdefgh.api.sandbox.checkout.com",
                "pattern": "^[a-z0-9]{8}\\.api(?:\\.sandbox)?\\.checkout\\.com$",
                "host": {
                    "suffixes": [
                        "api.checkout.com",
                        "api.sandbox.checkout.com"
                    ]
                },
                "help": "Copy the unique API hostname from Developer overview for the same merchant and environment as the secret key. Enter the hostname without a scheme, port, or path."
            }
        ],
        "credentialLabels": {
            "secret_api_key": "Checkout.com secret API key"
        }
    },
    "chroma": {
        "api": {
            "type": "actions",
            "url": "https://docs.trychroma.com/reference/chroma-api/authentication/get-user-identity.md",
            "base_url": "https://api.trychroma.com/api/v2",
            "accepts": [
                {
                    "credential": "database_key",
                    "send": {
                        "header": "X-Chroma-Token",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /auth/identity",
                "account": "{tenant}",
                "response_fields": [
                    "user_id",
                    "tenant",
                    "databases"
                ]
            },
            "actions": [
                {
                    "name": "list_databases",
                    "request": "GET /tenants/{tenant}/databases?limit=10&offset=0",
                    "summary": "Read metadata for up to ten databases in the configured tenant. This does not read the database's records."
                }
            ]
        },
        "settings": [
            {
                "id": "tenant",
                "label": "Chroma Cloud tenant UUID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Copy the tenant UUID from Chroma Cloud."
            }
        ],
        "credentialLabels": {
            "database_key": "Chroma Cloud database API key"
        }
    },
    "circle": {
        "api": {
            "type": "actions",
            "url": "https://api.circle.so/apis/admin-api/quick-start",
            "base_url": "https://app.circle.so/api/admin/v2",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "admin_v2_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /community",
                "account": "{id}",
                "response_fields": [
                    "id",
                    "name",
                    "slug"
                ]
            }
        },
        "credentialLabels": {
            "admin_v2_token": "Circle Admin API v2 token"
        }
    },
    "circleci": {
        "api": {
            "type": "openapi",
            "description": "https://circleci.com/docs/api/v2/openapi.json",
            "document_operations": [
                "getCurrentUser"
            ],
            "base_url": "https://circleci.com",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Circle-Token",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v2/me"
            }
        },
        "credentialLabels": {
            "api_token": "Personal API token"
        }
    },
    "clay": {
        "api": {
            "type": "actions",
            "base_url": "https://api.clay.com/public/v0",
            "url": "https://developers.clay.com/api-reference/credits/get-workspace-credit-balances",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "clay-api-key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /credits/balance",
                "response_fields": [
                    "balance"
                ]
            },
            "actions": [
                {
                    "name": "get_workspace_credit_balances",
                    "request": "GET /credits/balance",
                    "summary": "Read remaining spendable data credits for the key's workspace. Clay can also return remaining actions, a balance message, and the key owner's identity and personal monthly credit balance and limit. The read consumes zero credits."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Clay Public API key"
        }
    },
    "clearbit": {
        "api": {
            "type": "discovery",
            "url": "https://clearbit.com/changelog"
        },
        "credentialLabels": {}
    },
    "clerk": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/clerk/openapi-specs/main/bapi/2025-11-10.yml",
            "document_base_url": "https://api.clerk.com/v1",
            "document_operations": [
                "GetInstance"
            ],
            "base_url": "https://api.clerk.com",
            "accepts": [
                {
                    "credential": "secret_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/instance",
                "account": "{id}"
            }
        },
        "credentialLabels": {
            "secret_key": "Secret key"
        }
    },
    "clickfunnels": {
        "api": {
            "type": "actions",
            "url": "https://developers.myclickfunnels.com/reference/getworkspaces",
            "base_url": "https://{subdomain}.myclickfunnels.com",
            "headers": {
                "User-Agent": "integrations-client"
            },
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v2/workspaces/{workspace_id}",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "get_workspace",
                    "request": "GET /api/v2/workspaces/{workspace_id}",
                    "summary": "Read the configured workspace's metadata."
                }
            ]
        },
        "settings": [
            {
                "id": "subdomain",
                "label": "ClickFunnels team or workspace subdomain",
                "help": "Enter the subdomain of the team or workspace you use to access the API.",
                "placeholder": "myteam",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$"
            },
            {
                "id": "workspace_id",
                "label": "Workspace ID",
                "help": "Enter the numeric ID for the workspace the token can read.",
                "placeholder": "12345",
                "pattern": "^[1-9][0-9]{0,15}$"
            }
        ],
        "credentialLabels": {
            "token": "ClickFunnels API access token"
        }
    },
    "clickhouse": {
        "api": {
            "type": "actions",
            "url": "https://clickhouse.com/docs/cloud/manage/api/swagger",
            "base_url": "https://api.clickhouse.cloud/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{key}",
                            "password": "{secret}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /organizations",
                "response_fields": [
                    "result"
                ]
            },
            "actions": [
                {
                    "name": "list_organizations",
                    "request": "GET /organizations",
                    "summary": "List the organizations accessible to this Cloud API key."
                }
            ]
        },
        "credentialLabels": {}
    },
    "clickup": {
        "api": {
            "type": "openapi",
            "description": "https://developer.clickup.com/openapi/clickup-api-v2-reference.json",
            "document_operations": [
                "GetAuthorizedUser"
            ],
            "base_url": "https://api.clickup.com",
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "{token}"
                    }
                },
                {
                    "credential": "api_app"
                }
            ],
            "check": {
                "request": "GET /api/v2/user",
                "account": "{user.username}"
            }
        },
        "credentialLabels": {
            "token": "Personal API token"
        }
    },
    "clockify": {
        "api": {
            "type": "actions",
            "base_url": "https://{region.api}/api/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-Api-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /user?include-memberships=false",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "list_active_projects",
                    "request": "GET /workspaces/{workspace_id}/projects?archived=false&page=1&page-size=5",
                    "summary": "Read up to five active projects visible to the API key in the workspace.",
                    "input": {
                        "workspace_id": {
                            "type": "string",
                            "description": "The Clockify workspace ID.",
                            "required": true,
                            "in": "path"
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Clockify API data region",
                "help": "Select the data region of the workspace for REST API requests.",
                "default": "global",
                "choices": [
                    {
                        "value": "global",
                        "label": "Global",
                        "hosts": {
                            "api": "api.clockify.me"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "EU (Germany)",
                        "hosts": {
                            "api": "euc1.clockify.me"
                        }
                    },
                    {
                        "value": "us",
                        "label": "USA",
                        "hosts": {
                            "api": "use2.clockify.me"
                        }
                    },
                    {
                        "value": "uk",
                        "label": "UK",
                        "hosts": {
                            "api": "euw2.clockify.me"
                        }
                    },
                    {
                        "value": "au",
                        "label": "Australia",
                        "hosts": {
                            "api": "apse2.clockify.me"
                        }
                    }
                ]
            }
        ],
        "credentialLabels": {
            "api_key": "Clockify API key"
        }
    },
    "close": {
        "api": {
            "type": "actions",
            "url": "https://developer.close.com/api/resources/users/get-me",
            "base_url": "https://api.close.com/api/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{key}",
                            "password": ""
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /me/",
                "account": "{id}",
                "response_fields": [
                    "id"
                ]
            },
            "actions": [
                {
                    "name": "get_current_user",
                    "request": "GET /me/",
                    "summary": "Read the signed-in Close user and their organization memberships."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "API key"
        }
    },
    "cloudconvert": {
        "api": {
            "type": "actions",
            "url": "https://cloudconvert.com/docs/api-reference/users",
            "base_url": "https://api.cloudconvert.com/v2",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /users/me",
                "account": "{data.username}",
                "response_fields": [
                    "data.username"
                ]
            },
            "actions": [
                {
                    "name": "get_current_user",
                    "request": "GET /users/me",
                    "summary": "Read the current user's account and remaining credits."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "CloudConvert API key"
        }
    },
    "cloudflare": {
        "api": {
            "type": "actions",
            "base_url": "https://api.cloudflare.com",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /client/v4/user/tokens/verify"
            },
            "actions": [
                {
                    "name": "verify_token",
                    "request": "GET /client/v4/user/tokens/verify",
                    "summary": "Fetch the current status of the token sent in the Authorization header; a valid token answers with a result holding its id and status active."
                }
            ]
        },
        "credentialLabels": {
            "api_token": "API token"
        }
    },
    "cloudinary": {
        "api": {
            "type": "actions",
            "url": "https://cloudinary.com/documentation/admin_api",
            "base_url": "https://{region.api}/v1_1/{cloud_name}",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{key}",
                            "password": "{secret}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /resources/image/upload?max_results=1",
                "response_fields": [
                    "resources"
                ]
            },
            "actions": [
                {
                    "name": "list_image_assets",
                    "request": "GET /resources/image/upload?max_results=10",
                    "response_media_type": "application/json",
                    "summary": "Read up to ten uploaded image asset records in the selected product environment, including asset identifiers, delivery URLs, dimensions and the next-page cursor when present."
                }
            ]
        },
        "settings": [
            {
                "id": "cloud_name",
                "label": "Cloud name",
                "placeholder": "fixture-cloud",
                "pattern": "^[A-Za-z][A-Za-z0-9-]{1,127}$",
                "help": "Enter the cloud name shown for your Cloudinary product environment."
            },
            {
                "id": "region",
                "label": "Cloudinary data center",
                "help": "Most product environments use US. Select EU or Asia Pacific if your Enterprise environment was provisioned there.",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "api.cloudinary.com"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "api-eu.cloudinary.com"
                        }
                    },
                    {
                        "value": "ap",
                        "label": "Asia Pacific",
                        "hosts": {
                            "api": "api-ap.cloudinary.com"
                        }
                    }
                ]
            }
        ],
        "credentialLabels": {}
    },
    "cohere": {
        "api": {
            "type": "actions",
            "base_url": "https://api.cohere.com/v1",
            "url": "https://docs.cohere.com/v2/reference/get-model",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "POST /check-api-key",
                "expect": {
                    "valid": true
                }
            },
            "actions": [
                {
                    "name": "get_model_metadata",
                    "request": "GET /models/{model_id}",
                    "summary": "Read one listed model's metadata, including its name, API compatibility, context length, tokenizer URL, model status flags, features, and sampling defaults when returned.",
                    "input": {
                        "model_id": {
                            "type": "string",
                            "required": true,
                            "enum": [
                                "command-a-03-2025",
                                "rerank-v5.0-fast"
                            ],
                            "description": "Select the published identifier for Command A or Rerank 5 Fast."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Cohere Platform API key"
        }
    },
    "coinbase": {
        "api": {
            "type": "discovery",
            "url": "https://docs.cdp.coinbase.com/coinbase-app/advanced-trade-apis/overview"
        },
        "credentialLabels": {}
    },
    "coingecko": {
        "api": {
            "type": "actions",
            "base_url": "https://pro-api.coingecko.com/api/v3",
            "url": "https://docs.coingecko.com/reference/api-usage",
            "accepts": [
                {
                    "credential": "pro_api_key",
                    "send": {
                        "header": "x-cg-pro-api-key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /key",
                "response_fields": [
                    "plan"
                ]
            }
        },
        "credentialLabels": {
            "pro_api_key": "CoinGecko Pro API key"
        }
    },
    "confluence": {
        "api": {
            "type": "openapi",
            "description": "https://dac-static.atlassian.com/cloud/confluence/openapi-v2.v3.json",
            "base_url": "https://{site}.atlassian.net",
            "document_base_url": "https://{site}.atlassian.net/wiki/api/v2",
            "document_operations": [
                "getSpaces"
            ],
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
            ],
            "check": {
                "request": "GET /wiki/rest/api/user/current",
                "expect": {
                    "type": "known"
                },
                "account": "{accountId}"
            }
        },
        "settings": [
            {
                "id": "site",
                "label": "Confluence site",
                "placeholder": "your-domain",
                "help": "The first part of your Confluence address. If the address is https://your-domain.atlassian.net, enter your-domain.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "credentialLabels": {}
    },
    "constant-contact": {
        "api": {
            "type": "actions",
            "url": "https://v3.developer.constantcontact.com/api_guide/account-services/account-get-details",
            "base_url": "https://api.cc.email/v3",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /account/summary",
                "account": "{encoded_account_id}"
            },
            "actions": [
                {
                    "name": "get_account_summary",
                    "request": "GET /account/summary",
                    "response_media_type": "application/json",
                    "summary": "Read the organization, account identifier and location settings, and account contact details including the contact name, email, phone and website. The request omits extra fields."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "V3 OAuth access token"
        }
    },
    "contentful": {
        "api": {
            "type": "actions",
            "base_url": "https://api.contentful.com",
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /users/me",
                "account": "{email}"
            }
        },
        "credentialLabels": {
            "token": "Contentful personal access token"
        }
    },
    "copper": {
        "api": {
            "type": "actions",
            "base_url": "https://api.copper.com/developer_api/v1",
            "headers": {
                "Content-Type": "application/json",
                "X-PW-Application": "developer_api",
                "X-PW-UserEmail": "{user_email}"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-PW-AccessToken",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /account",
                "account": "{id}",
                "response_fields": [
                    "name",
                    "primary_timezone"
                ]
            },
            "actions": [
                {
                    "name": "get_current_api_user",
                    "request": "GET /users/me",
                    "summary": "Read the Copper user who owns the selected API key."
                }
            ]
        },
        "settings": [
            {
                "id": "user_email",
                "label": "Copper API key owner's email",
                "placeholder": "owner@example.com",
                "pattern": "^[^@\\s]+@[^@\\s]+$",
                "help": "Use the email address of the Copper administrator who generated the API key."
            }
        ],
        "credentialLabels": {
            "api_key": "Copper Developer API key"
        }
    },
    "crisp": {
        "api": {
            "type": "actions",
            "url": "https://docs.crisp.chat/references/rest-api/v1/#get-a-website",
            "base_url": "https://api.crisp.chat/v1",
            "headers": {
                "X-Crisp-Tier": "plugin"
            },
            "accepts": [
                {
                    "credential": "plugin_token",
                    "send": {
                        "basic": {
                            "username": "{identifier}",
                            "password": "{key}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /website/{website_id}",
                "expect": {
                    "error": false
                },
                "account": "{data.website_id}"
            },
            "actions": [
                {
                    "name": "get_website",
                    "request": "GET /website/{website_id}",
                    "summary": "Read the configured website's ID, name, domain, custom logo URL, and verification and institutional flags."
                }
            ]
        },
        "settings": [
            {
                "id": "website_id",
                "label": "Website ID",
                "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
                "placeholder": "c388506d-84c9-4c84-a150-e6cb474e1315",
                "help": "Enter the website identifier for an installation of your Crisp plugin."
            }
        ],
        "credentialLabels": {}
    },
    "crowdstrike": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "client",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {access_token}"
                    }
                }
            ],
            "check": {
                "request": "GET /devices/queries/devices/v1?limit=1",
                "response_fields": [
                    "resources"
                ]
            },
            "actions": [
                {
                    "name": "list_host_ids",
                    "request": "GET /devices/queries/devices/v1?limit=20",
                    "summary": "Read one bounded page of device identifiers permitted by the Falcon client."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Falcon API cloud host",
                "placeholder": "api.crowdstrike.com",
                "pattern": "^api\\.(?:(?:us-2|eu-1)\\.)?crowdstrike\\.com$",
                "host": {
                    "suffixes": [
                        "crowdstrike.com"
                    ]
                },
                "help": "Enter api.crowdstrike.com, api.us-2.crowdstrike.com, or api.eu-1.crowdstrike.com for the tenant's commercial cloud."
            }
        ],
        "credentialLabels": {}
    },
    "crunchbase": {
        "api": {
            "type": "actions",
            "url": "https://data.crunchbase.com/reference/getorganization",
            "base_url": "https://api.crunchbase.com/v4/data",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-cb-user-key",
                        "value": "{key}"
                    }
                }
            ],
            "check": {
                "request": "GET /entities/organizations/crunchbase?field_ids=identifier",
                "expect": {
                    "properties.identifier.permalink": "crunchbase"
                }
            },
            "actions": [
                {
                    "name": "get_organization_summary",
                    "request": "GET /entities/organizations/{entity_id}?field_ids=identifier,short_description,website_url",
                    "summary": "Read the identifier, description, and website of a single licensed organization record.",
                    "input": {
                        "entity_id": {
                            "type": "string",
                            "description": "Organization UUID or permalink."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Crunchbase REST API key"
        }
    },
    "culture-amp": {
        "api": {
            "type": "actions",
            "base_url": "https://api.cultureamp.com/v1",
            "accepts": [
                {
                    "credential": "client",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {access_token}"
                    }
                },
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /employees/{employee_id}",
                "response_fields": [
                    "data.id"
                ]
            },
            "actions": [
                {
                    "name": "get_employee",
                    "request": "GET /employees/{employee_id}",
                    "summary": "Read the selected employee's profile. It can include their organization employee identifier, email, name, birth date, employment dates, and related resource links."
                }
            ]
        },
        "settings": [
            {
                "id": "employee_id",
                "label": "Culture Amp employee UUID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$",
                "help": "Choose the exact employee record whose basic profile this credential is intended to access."
            }
        ],
        "credentialLabels": {
            "access_token": "Short-lived Culture Amp access token"
        }
    },
    "cursor": {
        "api": {
            "type": "actions",
            "base_url": "https://api.cursor.com/v1",
            "url": "https://docs.grok.com/build/agents-window/cloud-agent/api/endpoints#api-key-info",
            "accepts": [
                {
                    "credential": "cloud_agents_api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /me",
                "response_fields": [
                    "apiKeyName",
                    "createdAt"
                ]
            },
            "actions": [
                {
                    "name": "get_api_key_info",
                    "request": "GET /me",
                    "summary": "Read the current Cloud Agents key's display name and creation time, with user ID, email, and names when returned for a user-scoped key."
                }
            ]
        },
        "credentialLabels": {
            "cloud_agents_api_key": "Cursor Cloud Agents API key"
        }
    },
    "customer-io": {
        "api": {
            "type": "actions",
            "url": "https://docs.customer.io/integrations/api/app/tag/automations/getcampaigns/",
            "base_url": "https://{region.api}",
            "accepts": [
                {
                    "credential": "app_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/campaigns/{campaign_id}",
                "response_fields": [
                    "campaign.id"
                ]
            },
            "actions": [
                {
                    "name": "get_automation",
                    "request": "GET /v1/campaigns/{campaign_id}",
                    "summary": "Read details for the configured automation."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Customer.io data region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "api": "api.customer.io",
                            "mcp": "mcp.customer.io"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "api": "api-eu.customer.io",
                            "mcp": "mcp-eu.customer.io"
                        }
                    }
                ]
            },
            {
                "id": "campaign_id",
                "label": "Automation ID",
                "help": "Select the numeric ID of an existing automation in the connected workspace.",
                "placeholder": "42",
                "pattern": "^[1-9][0-9]{0,18}$"
            }
        ],
        "credentialLabels": {
            "app_key": "Customer.io private workspace key"
        }
    },
    "databricks": {
        "api": {
            "type": "actions",
            "base_url": "https://{workspace}",
            "accepts": [
                {
                    "credential": "workspace_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/2.0/preview/scim/v2/Me?attributes=userName",
                "account": "{userName}"
            },
            "actions": [
                {
                    "name": "get_workspace_object_status",
                    "request": "GET /api/2.0/workspace/get-status?path={path}",
                    "summary": "Read the type and metadata of the workspace object at an absolute path."
                }
            ]
        },
        "settings": [
            {
                "id": "workspace",
                "label": "Workspace host",
                "placeholder": "workspace.cloud.databricks.com",
                "pattern": "^(?:(?!accounts\\.)[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.cloud\\.databricks\\.com|[0-9]+\\.[0-9]+\\.gcp\\.databricks\\.com|adb-[0-9]+\\.[0-9]+\\.azuredatabricks\\.net)$",
                "host": {
                    "suffixes": [
                        "cloud.databricks.com",
                        "gcp.databricks.com",
                        "azuredatabricks.net"
                    ]
                }
            }
        ],
        "credentialLabels": {
            "workspace_token": "Databricks workspace user access token"
        }
    },
    "datocms": {
        "api": {
            "type": "actions",
            "url": "https://www.datocms.com/docs/content-management-api/resources/site/self?language=http",
            "base_url": "https://site-api.datocms.com",
            "headers": {
                "Accept": "application/json",
                "X-Api-Version": "3"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /site?fields%5Bsite%5D=name",
                "response_fields": [
                    "data.id",
                    "data.attributes.name"
                ]
            }
        },
        "credentialLabels": {
            "api_key": "DatoCMS Content Management API token"
        }
    },
    "dbt-cloud": {
        "api": {
            "type": "actions",
            "url": "https://docs.getdbt.com/docs/dbt-apis/admin-api",
            "base_url": "https://{access_host}",
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Token {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v3/accounts/{account_id}/projects/?limit=1",
                "expect": {
                    "status.is_success": true
                },
                "response_fields": [
                    "data"
                ]
            },
            "actions": [
                {
                    "name": "list_projects",
                    "request": "GET /api/v3/accounts/{account_id}/projects/?limit=20",
                    "summary": "List up to twenty projects the token can read in the configured dbt account."
                }
            ]
        },
        "settings": [
            {
                "id": "access_host",
                "label": "dbt account Access URL hostname",
                "help": "Enter the hostname from Account settings. This covers documented multi-tenant hosts and the default legacy US hostname.",
                "placeholder": "example.us1.dbt.com",
                "pattern": "^(?:cloud\\.getdbt\\.com|[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.(?:us[1235]|eu[1234]|au[12]|jp1)\\.dbt\\.com)$",
                "host": {
                    "suffixes": [
                        "dbt.com",
                        "getdbt.com"
                    ]
                }
            },
            {
                "id": "account_id",
                "label": "dbt account ID",
                "help": "Enter the numeric account ID from the same account's settings.",
                "placeholder": "12345",
                "pattern": "^[1-9][0-9]{0,15}$"
            }
        ],
        "credentialLabels": {
            "token": "dbt API token"
        }
    },
    "deel": {
        "api": {
            "type": "actions",
            "url": "https://developer.deel.com/api/stable/reference/endpoints/organization-structure/get-organization-structures",
            "base_url": "https://api.letsdeel.com/rest",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /hris/organization_structures?limit=1",
                "response_fields": [
                    "data"
                ]
            },
            "actions": [
                {
                    "name": "list_organization_structures",
                    "request": "GET /hris/organization_structures",
                    "summary": "List organization structure records such as departments and teams.",
                    "input": {
                        "limit": {
                            "type": "integer",
                            "description": "Requested page size."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Deel organization API token"
        }
    },
    "deepgram": {
        "api": {
            "type": "actions",
            "url": "https://developers.deepgram.com/reference/manage/projects/list",
            "base_url": "https://api.deepgram.com/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Token {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /projects",
                "response_fields": [
                    "projects"
                ]
            },
            "actions": [
                {
                    "name": "list_projects",
                    "request": "GET /projects",
                    "summary": "List the projects visible to the Deepgram API key."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Deepgram API key"
        }
    },
    "deepl": {
        "api": {
            "type": "actions",
            "url": "https://developers.deepl.com/api-reference/usage-and-quota/check-usage-and-limits",
            "base_url": "https://{endpoint.api}",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "DeepL-Auth-Key {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v2/usage",
                "response_fields": [
                    "character_count",
                    "character_limit"
                ]
            },
            "actions": [
                {
                    "name": "get_usage",
                    "request": "GET /v2/usage",
                    "summary": "Read character usage and subscription limits."
                }
            ]
        },
        "settings": [
            {
                "id": "endpoint",
                "label": "DeepL API endpoint",
                "help": "Use the standard endpoint for ordinary keys and the Free endpoint for keys ending in :fx. Regional endpoints require a participating plan and setup with DeepL.",
                "default": "pro",
                "choices": [
                    {
                        "value": "pro",
                        "label": "Standard API endpoint",
                        "hosts": {
                            "api": "api.deepl.com"
                        }
                    },
                    {
                        "value": "free",
                        "label": "Free API endpoint (:fx keys)",
                        "hosts": {
                            "api": "api-free.deepl.com"
                        }
                    },
                    {
                        "value": "united_states",
                        "label": "United States region",
                        "hosts": {
                            "api": "api-us.deepl.com"
                        }
                    },
                    {
                        "value": "japan",
                        "label": "Japan region",
                        "hosts": {
                            "api": "api-jp.deepl.com"
                        }
                    }
                ]
            }
        ],
        "credentialLabels": {
            "api_key": "DeepL API key"
        }
    },
    "dialpad": {
        "api": {
            "type": "actions",
            "url": "https://developers.dialpad.com/reference/companyget",
            "base_url": "https://dialpad.com/api/v2",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /company",
                "response_fields": [
                    "id"
                ]
            },
            "actions": [
                {
                    "name": "get_company",
                    "request": "GET /company",
                    "summary": "Read the company record associated with the Dialpad API key."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Dialpad company API key"
        }
    },
    "digitalocean": {
        "api": {
            "type": "openapi",
            "description": "https://api-engineering.nyc3.digitaloceanspaces.com/spec-ci/DigitalOcean-public.v2.yaml",
            "document_operations": [
                "account_get"
            ],
            "base_url": "https://api.digitalocean.com",
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {access_token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v2/account",
                "account": "{account.email}"
            }
        },
        "credentialLabels": {
            "token": "Personal access token"
        }
    },
    "discord": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/discord/discord-api-spec/main/specs/openapi.json",
            "document_base_url": "https://discord.com/api/v10",
            "document_operations": [
                "get_my_user"
            ],
            "base_url": "https://discord.com",
            "headers": {
                "User-Agent": "DiscordBot ({host_url}, {host_version})"
            },
            "accepts": [
                {
                    "credential": "bot_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bot {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v10/users/@me",
                "account": "{username}"
            }
        },
        "credentialLabels": {
            "bot_token": "Bot token"
        }
    },
    "discourse": {
        "api": {
            "type": "actions",
            "url": "https://docs.discourse.org/",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Api-Key",
                        "value": "{token}",
                        "headers": {
                            "Api-Username": "{username}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /session/current.json",
                "account": "{current_user.id}"
            },
            "actions": [
                {
                    "name": "get_post",
                    "request": "GET /posts/{id}.json",
                    "summary": "Read one post visible to the configured API user.",
                    "input": {
                        "id": {
                            "type": "integer",
                            "in": "path",
                            "required": true,
                            "description": "The numeric post ID."
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Discourse forum hostname",
                "placeholder": "forum.example.com",
                "help": "Enter the hostname of your forum. Your administrator can enable MCP and control which OAuth clients may connect to that forum.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {}
    },
    "docker-hub": {
        "api": {
            "type": "actions",
            "base_url": "https://hub.docker.com",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v2/namespaces/{namespace}/repositories/{repository}",
                "require_anonymous_denial": "include_not_found",
                "response_type": "object",
                "expect": {
                    "is_private": true,
                    "permissions.read": true
                },
                "account": "{namespace}/{name}"
            },
            "actions": [
                {
                    "name": "get_repository",
                    "request": "GET /v2/namespaces/{namespace}/repositories/{repository}",
                    "summary": "Read the selected repository's metadata. Private repositories require explicit access."
                }
            ]
        },
        "settings": [
            {
                "id": "namespace",
                "label": "Docker Hub namespace",
                "pattern": "^[a-z0-9][a-z0-9_-]{0,127}$",
                "placeholder": "library",
                "help": "Use the exact account or organization namespace that owns the selected repository."
            },
            {
                "id": "repository",
                "label": "Docker Hub repository",
                "pattern": "^[a-z0-9_-]{2,255}$",
                "placeholder": "alpine",
                "help": "Use the exact repository name inside the namespace. The credential check requires a private repository."
            }
        ],
        "credentialLabels": {
            "access_token": "Short-lived Docker Hub bearer token"
        }
    },
    "docusign": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/docusign/OpenAPI-Specifications/master/esignature.rest.swagger-v2.1.json",
            "document_base_url": "https://{environment.api}/restapi",
            "document_operations": [
                "PasswordRules_GetPasswordRules"
            ],
            "base_url": "https://{environment.api}",
            "accepts": [
                {
                    "credential": "oauth_app"
                }
            ],
            "check": {
                "request": "GET /restapi/v2.1/current_user/password_rules",
                "account": "{userId}"
            }
        },
        "settings": [
            {
                "id": "environment",
                "label": "Environment",
                "choices": [
                    {
                        "value": "production",
                        "label": "Production",
                        "hosts": {
                            "account": "account.docusign.com",
                            "mcp": "mcp.docusign.com",
                            "api": "www.docusign.net"
                        }
                    },
                    {
                        "value": "demo",
                        "label": "Demo",
                        "hosts": {
                            "account": "account-d.docusign.com",
                            "mcp": "mcp-d.docusign.com",
                            "api": "demo.docusign.net"
                        }
                    }
                ]
            }
        ],
        "credentialLabels": {}
    },
    "drata": {
        "api": {
            "type": "actions",
            "url": "https://developers.drata.com/openapi/reference/v2/tag/Workspaces/",
            "base_url": "https://{region.api}/public/v2",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /workspaces?size=1",
                "response_fields": [
                    "data"
                ]
            },
            "actions": [
                {
                    "name": "list_workspaces",
                    "request": "GET /workspaces?size=20",
                    "summary": "Read up to twenty accessible Drata workspaces and their metadata."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Drata region",
                "help": "Use the region that hosts the Drata account.",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "North America",
                        "hosts": {
                            "api": "public-api.drata.com"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "Europe",
                        "hosts": {
                            "api": "public-api.eu.drata.com"
                        }
                    },
                    {
                        "value": "apac",
                        "label": "Asia-Pacific",
                        "hosts": {
                            "api": "public-api.apac.drata.com"
                        }
                    }
                ]
            }
        ],
        "credentialLabels": {
            "api_key": "Drata API key"
        }
    },
    "drift": {
        "api": {
            "type": "actions",
            "base_url": "https://driftapi.com",
            "url": "https://devdocs.drift.com/docs/get-token-information",
            "accepts": [
                {
                    "credential": "access_token"
                }
            ],
            "check": {
                "body_credential": {
                    "credential": "access_token",
                    "field": "access_token"
                },
                "request": "POST /app/token_info",
                "expect": {
                    "token_type": "bearer"
                },
                "account": "{authenticated_userid}"
            }
        },
        "credentialLabels": {
            "access_token": "Installed Drift app access token"
        }
    },
    "drip": {
        "api": {
            "type": "actions",
            "url": "https://developer.drip.com/",
            "base_url": "https://api.getdrip.com/v2",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{key}",
                            "password": ""
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /accounts",
                "response_fields": [
                    "accounts"
                ]
            },
            "actions": [
                {
                    "name": "list_accounts",
                    "request": "GET /accounts",
                    "summary": "List the Drip accounts visible to the token."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Drip API token"
        }
    },
    "dropbox": {
        "api": {
            "type": "actions",
            "base_url": "https://api.dropboxapi.com",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "POST /2/users/get_current_account",
                "account": "{name.display_name}"
            }
        },
        "credentialLabels": {
            "access_token": "Dropbox access token"
        }
    },
    "dropcontact": {
        "api": {
            "type": "actions",
            "url": "https://developer.dropcontact.com/en/reference/",
            "base_url": "https://api.dropcontact.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-Access-Token",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/account/credits",
                "response_fields": [
                    "credits"
                ]
            },
            "actions": [
                {
                    "name": "get_credits",
                    "request": "GET /v1/account/credits",
                    "summary": "Read the remaining Dropcontact credits without consuming any."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Dropcontact API key"
        }
    },
    "drupal": {
        "api": {
            "type": "discovery",
            "url": "https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module"
        },
        "credentialLabels": {}
    },
    "dub": {
        "api": {
            "type": "actions",
            "base_url": "https://api.dub.co",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /domains?page=1&pageSize=1",
                "expect": {
                    "length": 1
                },
                "response_fields": [
                    "0.id",
                    "0.slug"
                ]
            },
            "actions": [
                {
                    "name": "list_one_workspace_domain",
                    "request": "GET /domains?page=1&pageSize=1",
                    "summary": "Read the first page of non-archived workspace domain metadata, with at most one domain, including its name, verification status, fallback URLs, app association settings and registration metadata when present."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Dub workspace API key with Domains read access"
        }
    },
    "dynatrace": {
        "api": {
            "type": "actions",
            "url": "https://docs.dynatrace.com/docs/dynatrace-api/environment-api/metric-v2/get-all-metrics",
            "base_url": "https://{endpoint}/api/v2",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Api-Token {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /metrics?pageSize=1",
                "response_fields": [
                    "metrics"
                ]
            },
            "actions": [
                {
                    "name": "list_metric_descriptors",
                    "request": "GET /metrics?pageSize=20&fields=unit,aggregationTypes",
                    "summary": "Read up to twenty metric descriptors with units and supported aggregations."
                }
            ]
        },
        "settings": [
            {
                "id": "endpoint",
                "label": "Dynatrace SaaS Classic hostname",
                "host": {
                    "suffixes": [
                        "live.dynatrace.com"
                    ]
                },
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.live\\.dynatrace\\.com$",
                "placeholder": "fixture.live.dynatrace.com",
                "help": "Enter your environment hostname under live.dynatrace.com."
            }
        ],
        "credentialLabels": {
            "access_token": "Dynatrace Classic access token"
        }
    },
    "easypost": {
        "api": {
            "type": "actions",
            "url": "https://docs.easypost.com/docs/shipments",
            "base_url": "https://api.easypost.com/v2",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{key}",
                            "password": ""
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /shipments?page_size=1",
                "response_fields": [
                    "shipments"
                ]
            },
            "actions": [
                {
                    "name": "list_recent_shipments",
                    "request": "GET /shipments",
                    "summary": "List shipments from the default recent shipment window.",
                    "input": {
                        "page_size": {
                            "type": "integer",
                            "description": "Number of shipments to return, up to 100."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "api_key": "EasyPost API key"
        }
    },
    "ebay": {
        "api": {
            "type": "actions",
            "url": "https://www.developer.ebay.com/develop/api/buy/identity_api",
            "base_url": "https://apiz.ebay.com/commerce/identity/v1",
            "accepts": [
                {
                    "credential": "user_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /user/",
                "response_fields": [
                    "userId"
                ],
                "account": "{userId}"
            }
        },
        "credentialLabels": {
            "user_token": "eBay Identity API user access token"
        }
    },
    "elasticsearch": {
        "api": {
            "type": "actions",
            "base_url": "https://{deployment_host}",
            "accepts": [
                {
                    "credential": "elasticsearch_api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "ApiKey {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /_security/_authenticate?filter_path=api_key.id",
                "account": "{api_key.id}"
            },
            "actions": [
                {
                    "name": "read_index_field_limit",
                    "request": "GET /{index_name}/_settings/index.mapping.total_fields.limit?allow_no_indices=false&expand_wildcards=none&include_defaults=true&filter_path=*.settings.index.mapping.total_fields.limit,*.defaults.index.mapping.total_fields.limit",
                    "summary": "Read the configured or default total-field limit for the selected index."
                }
            ]
        },
        "settings": [
            {
                "id": "deployment_host",
                "label": "Elasticsearch endpoint hostname",
                "placeholder": "search.example.com",
                "help": "Use the hostname of your Elasticsearch HTTPS endpoint on port 443. In Elastic Cloud, copy the Elasticsearch endpoint from Connection details.",
                "host": {
                    "owner_named": true
                }
            },
            {
                "id": "index_name",
                "label": "Elasticsearch index name",
                "placeholder": "sample-index",
                "pattern": "^[a-z0-9][a-z0-9._-]{0,254}$",
                "help": "Enter one concrete index name starting with a lowercase ASCII letter or digit for the metadata read. A name that resolves to an alias or data stream can match several indices."
            }
        ],
        "credentialLabels": {
            "elasticsearch_api_key": "Elasticsearch API key"
        }
    },
    "elevenlabs": {
        "api": {
            "type": "actions",
            "base_url": "https://api.elevenlabs.io",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "xi-api-key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v2/voices?voice_type=personal&page_size=1&include_total_count=false",
                "expect": {
                    "has_more": [
                        true,
                        false
                    ]
                },
                "response_fields": [
                    "voices"
                ]
            },
            "actions": [
                {
                    "name": "get_voice_settings",
                    "request": "GET /v1/voices/{voice_id}/settings",
                    "summary": "Read one existing voice's stability, similarity boost, speaker boost, style, speed and clone-strength settings when present. Returns settings metadata only."
                }
            ]
        },
        "settings": [
            {
                "id": "voice_id",
                "label": "Existing ElevenLabs voice ID",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "In My Voices, open the menu for the voice whose settings you want to read and select Copy voice ID."
            }
        ],
        "credentialLabels": {
            "api_key": "ElevenLabs API key with Voices read access"
        }
    },
    "etsy": {
        "api": {
            "type": "actions",
            "url": "https://developer.etsy.com/documentation/reference/#operation/ping",
            "base_url": "https://openapi.etsy.com",
            "accepts": [
                {
                    "credential": "application_key",
                    "send": {
                        "header": "X-Api-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v3/application/openapi-ping",
                "response_fields": [
                    "application_id"
                ]
            }
        },
        "credentialLabels": {
            "application_key": "Etsy application key (keystring:shared_secret)"
        }
    },
    "eventbrite": {
        "api": {
            "type": "actions",
            "base_url": "https://www.eventbriteapi.com/v3",
            "accepts": [
                {
                    "credential": "private_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /users/me/",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "get_event",
                    "request": "GET /events/{event_id}/",
                    "summary": "Retrieve a single Eventbrite event by ID.",
                    "input": {
                        "event_id": {
                            "type": "string",
                            "required": true,
                            "description": "The Eventbrite event ID."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "private_token": "Eventbrite private token"
        }
    },
    "evernote": {
        "api": {
            "type": "discovery",
            "url": "https://dev.evernote.com/legacy"
        },
        "credentialLabels": {}
    },
    "exa": {
        "api": {
            "type": "actions",
            "base_url": "https://api.exa.ai",
            "url": "https://exa.ai/docs/websets/api/teams/get-team-info.md",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-Api-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /websets/v0/teams/me",
                "expect": {
                    "object": "team"
                },
                "account": "{id}",
                "response_fields": [
                    "id",
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_websets_team",
                    "request": "GET /websets/v0/teams/me",
                    "summary": "Read the authenticated team's identity, current Websets concurrency usage, and limits.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Exa API key"
        }
    },
    "expensify": {
        "api": {
            "type": "discovery",
            "url": "https://integrations.expensify.com/Integration-Server/doc/index.html"
        },
        "credentialLabels": {}
    },
    "facebook-lead-ads": {
        "api": {
            "type": "actions",
            "url": "https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/lead-ads/retrieving"
        },
        "credentialLabels": {}
    },
    "facebook-messenger": {
        "api": {
            "type": "actions",
            "base_url": "https://graph.facebook.com",
            "accepts": [
                {
                    "credential": "page_access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "actions": [
                {
                    "name": "send_message",
                    "request": "POST /v27.0/me/messages",
                    "summary": "Sends a message from the Page to a person, by the Page-scoped ID they wrote from.",
                    "input": {
                        "recipient": {
                            "type": "object",
                            "required": true,
                            "description": "Who the message is for: {\"id\": \"<PSID>\"}, the Page-scoped ID of the person."
                        },
                        "messaging_type": {
                            "type": "string",
                            "required": true,
                            "description": "RESPONSE for a response to a received message; the page also names updates and tagged messages."
                        },
                        "message": {
                            "type": "object",
                            "required": true,
                            "description": "The message, such as {\"text\": \"Hello, world!\"}."
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /v27.0/me?fields=id,name",
                "account": "{name}"
            }
        },
        "credentialLabels": {
            "page_access_token": "Page access token"
        }
    },
    "facebook-pages": {
        "api": {
            "type": "actions",
            "base_url": "https://graph.facebook.com/v27.0",
            "accepts": [
                {
                    "credential": "page_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /{page_id}/feed?fields=id&limit=1",
                "response_fields": [
                    "data"
                ]
            },
            "actions": [
                {
                    "name": "list_one_feed_post",
                    "request": "GET /{page_id}/feed?fields=id,created_time&limit=1",
                    "summary": "Read the ID and creation time of at most one post visible to the Page token."
                }
            ]
        },
        "settings": [
            {
                "id": "page_id",
                "label": "Facebook Page ID",
                "placeholder": "123456789",
                "pattern": "^[1-9][0-9]{0,28}$",
                "help": "In Graph API Explorer, obtain a Page access token and use the Page ID returned for that Page."
            }
        ],
        "credentialLabels": {
            "page_token": "Facebook Page access token"
        }
    },
    "fathom-analytics": {
        "api": {
            "type": "actions",
            "base_url": "https://api.usefathom.com/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /account",
                "response_fields": [
                    "id"
                ],
                "expect": {
                    "object": "account"
                },
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "get_account",
                    "request": "GET /account",
                    "response_media_type": "application/json",
                    "summary": "Read the account behind the token."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Fathom Analytics API credentials"
        }
    },
    "fathom": {
        "api": {
            "type": "actions",
            "url": "https://developers.fathom.ai/api-reference/recordings/get-summary.md",
            "base_url": "https://api.fathom.ai/external/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-Api-Key",
                        "value": "{key}"
                    }
                }
            ],
            "check": {
                "request": "GET /meeting_types",
                "response_fields": [
                    "items",
                    "limit"
                ]
            },
            "actions": [
                {
                    "name": "get_recording_summary",
                    "request": "GET /recordings/{recording_id}/summary",
                    "summary": "Read the summary for one recording by numeric ID in the response.",
                    "response_media_type": "application/json",
                    "input": {
                        "recording_id": {
                            "type": "integer",
                            "required": true,
                            "description": "Numeric ID of a recording the Fathom user can view."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Fathom API key"
        }
    },
    "figma": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/figma/rest-api-spec/refs/heads/main/openapi/openapi.yaml",
            "document_operations": [
                "getMe"
            ],
            "base_url": "https://{version.api}",
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "X-Figma-Token",
                        "value": "{token}"
                    }
                },
                {
                    "credential": "oauth_app"
                }
            ],
            "check": {
                "request": "GET /v1/me",
                "account": "{handle}"
            }
        },
        "settings": [
            {
                "id": "version",
                "label": "Version",
                "choices": [
                    {
                        "value": "common",
                        "label": "Figma",
                        "hosts": {
                            "api": "api.figma.com",
                            "mcp": "mcp.figma.com"
                        }
                    },
                    {
                        "value": "government",
                        "label": "Figma for Government",
                        "hosts": {
                            "api": "api.figma-gov.com",
                            "mcp": "mcp.figma-gov.com"
                        }
                    }
                ]
            }
        ],
        "credentialLabels": {
            "token": "Personal access token"
        }
    },
    "fillout": {
        "api": {
            "type": "actions",
            "base_url": "https://{region.api}/v1/api",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /forms/{form_id}",
                "response_fields": [
                    "id",
                    "questions"
                ]
            },
            "actions": [
                {
                    "name": "get_form_metadata",
                    "request": "GET /forms/{form_id}",
                    "summary": "Read the selected form’s questions and configuration, including calculations, URL parameters, scheduling, payments, and quiz settings when present."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Fillout data region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "api.fillout.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "eu-api.fillout.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            },
            {
                "id": "form_id",
                "label": "Form ID",
                "placeholder": "fixture-form",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "Use the public identifier of an existing form in this organization."
            }
        ],
        "credentialLabels": {
            "api_key": "Fillout organization API key"
        }
    },
    "firebase": {
        "api": {
            "type": "discovery",
            "description": "https://firebase.googleapis.com/$discovery/rest?version=v1beta1",
            "base_url": "https://firebase.googleapis.com",
            "accepts": [
                {
                    "credential": "management_oauth",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1beta1/projects/{project_id}?fields=projectId",
                "account": "{projectId}"
            },
            "actions": [
                {
                    "name": "list_one_web_app",
                    "request": "GET /v1beta1/projects/{project_id}/webApps?pageSize=1&fields=apps(appId,displayName)",
                    "summary": "Read the ID and display name of up to one active web app registered in the selected Firebase project."
                }
            ]
        },
        "settings": [
            {
                "id": "project_id",
                "label": "Firebase project ID",
                "placeholder": "my-firebase-project",
                "help": "Enter the project ID shown in Project settings in the Firebase console."
            }
        ],
        "credentialLabels": {}
    },
    "firecrawl": {
        "api": {
            "type": "actions",
            "base_url": "https://api.firecrawl.dev/v2",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "api_app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /team/credit-usage",
                "expect": {
                    "success": true
                },
                "response_fields": [
                    "data.remainingCredits",
                    "data.planCredits"
                ]
            },
            "actions": [
                {
                    "name": "get_credit_usage",
                    "request": "GET /team/credit-usage",
                    "summary": "Read the authenticated team's remaining credits, plan credits, and billing period dates."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Firecrawl team API key"
        }
    },
    "fireflies": {
        "api": {
            "type": "graphql",
            "url": "https://api.fireflies.ai/graphql",
            "headers": {
                "Content-Type": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Fireflies.ai API key"
        }
    },
    "fivetran": {
        "api": {
            "type": "actions",
            "url": "https://fivetran.com/docs/developer-resources/rest-api/api-reference/users/list-all-users",
            "base_url": "https://api.fivetran.com/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{key}",
                            "password": "{secret}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /users?limit=1",
                "expect": {
                    "code": "Success"
                },
                "response_fields": [
                    "data.items"
                ]
            },
            "actions": [
                {
                    "name": "list_users",
                    "request": "GET /users",
                    "summary": "List the users the scoped key can read in the Fivetran account.",
                    "input": {
                        "limit": {
                            "type": "integer",
                            "description": "Maximum number of users in one page."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {}
    },
    "fly-io": {
        "api": {
            "type": "actions",
            "url": "https://docs.fly.io/machines/api/apps-resource/",
            "base_url": "https://api.machines.dev/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /apps?org_slug={organization}",
                "response_fields": [
                    "apps",
                    "total_apps"
                ]
            },
            "actions": [
                {
                    "name": "get_app",
                    "request": "GET /apps/{app_name}",
                    "summary": "Read the status and organization of a Fly App.",
                    "input": {
                        "app_name": {
                            "type": "string",
                            "description": "The name of the Fly App."
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "organization",
                "label": "Fly organization slug",
                "placeholder": "personal",
                "pattern": "^[a-z0-9][a-z0-9-]{0,62}$",
                "help": "Use the slug shown for the Fly.io organization whose Apps this token can read."
            }
        ],
        "credentialLabels": {
            "api_key": "Machines API token"
        }
    },
    "form-io": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "url": "https://help.form.io/dev/authentication-and-authorization",
            "accepts": [
                {
                    "credential": "user_session",
                    "send": {
                        "header": "x-jwt-token",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /current",
                "account": "{_id}"
            },
            "actions": [
                {
                    "name": "get_form",
                    "request": "GET /form/{id}",
                    "summary": "Read one form definition by ID from the selected project.",
                    "input": {
                        "id": {
                            "type": "string",
                            "in": "path",
                            "required": true,
                            "description": "Form.io ID of the form definition."
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Form.io project hostname",
                "placeholder": "tenant.form.io",
                "help": "Enter the hostname of the project when it has its own HTTPS hostname. Use the project URL from the Form.io dashboard.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {
            "user_session": "Form.io user session JWT"
        }
    },
    "formstack": {
        "api": {
            "type": "actions",
            "url": "https://developers.formstack.com/reference/api-overview",
            "base_url": "https://www.formstack.com/api/v2025",
            "accepts": [
                {
                    "credential": "personal_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /forms?pageNumber=1&pageSize=10",
                "expect": {
                    "pagination.pageNumber": 1
                },
                "response_fields": [
                    "pagination.totalElements"
                ]
            },
            "actions": [
                {
                    "name": "get_form",
                    "request": "GET /forms/{id}",
                    "summary": "Read details for one visible form by numeric ID. Fields are omitted by default.",
                    "input": {
                        "id": {
                            "type": "integer",
                            "in": "path",
                            "required": true,
                            "description": "Numeric Formstack form ID."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "personal_token": "Formstack Forms V2025 personal access token"
        }
    },
    "freshbooks": {
        "api": {
            "type": "actions",
            "url": "https://www.freshbooks.com/api/identity_model",
            "base_url": "https://api.freshbooks.com",
            "headers": {
                "Api-Version": "alpha",
                "Accept": "application/json",
                "Content-Type": "application/json"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /auth/api/v1/users/me",
                "account": "{response.id}"
            },
            "actions": [
                {
                    "name": "get_profile",
                    "request": "GET /auth/api/v1/users/me",
                    "summary": "Read the signed-in user's identity, profile, and business memberships."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "FreshBooks OAuth access token"
        }
    },
    "freshdesk": {
        "api": {
            "type": "actions",
            "base_url": "https://{subdomain}.freshdesk.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{token}",
                            "password": "X"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /api/v2/agents/me"
            }
        },
        "settings": [
            {
                "id": "subdomain",
                "label": "Freshdesk subdomain",
                "placeholder": "acme",
                "help": "The first part of your Freshdesk address. If the address is https://acme.freshdesk.com, enter acme. Freshdesk says custom domains are not supported for the MCP endpoint, so use the freshdesk.com address.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "credentialLabels": {
            "api_key": "Freshdesk API key"
        }
    },
    "freshsales": {
        "api": {
            "type": "actions",
            "base_url": "https://{settings.crm_host}/crm/sales/api",
            "accepts": [
                {
                    "credential": "user_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Token token={token}"
                    }
                }
            ],
            "check": {
                "request": "GET /deals/filters",
                "expect": {
                    "filters.0.model_class_name": "Deal"
                },
                "response_fields": [
                    "filters.0.id"
                ]
            },
            "actions": [
                {
                    "name": "get_deal",
                    "request": "GET /deals/{deal_id}",
                    "summary": "Retrieve one Freshsales deal by its numeric ID.",
                    "input": {
                        "deal_id": {
                            "type": "integer",
                            "in": "path",
                            "required": true,
                            "description": "The numeric ID of the deal to retrieve."
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "crm_host",
                "label": "Freshsales CRM hostname",
                "placeholder": "your-company.myfreshworks.com",
                "help": "Enter the hostname from the Bundle alias shown under Profile Settings, then API Settings. This setup covers the documented /crm/sales bundle and accepts myfreshworks.com and freshworks.com tenant hostnames.",
                "host": {
                    "suffixes": [
                        "myfreshworks.com",
                        "freshworks.com"
                    ]
                },
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.(?:myfreshworks|freshworks)\\.com$"
            }
        ],
        "credentialLabels": {
            "user_key": "Freshsales user API key"
        }
    },
    "freshservice": {
        "api": {
            "type": "actions",
            "url": "https://api.freshservice.com/v2/",
            "base_url": "https://{subdomain}.freshservice.com/api/v2",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{key}",
                            "password": "X"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /tickets?per_page=1&page=1",
                "response_fields": [
                    "tickets"
                ]
            },
            "actions": [
                {
                    "name": "get_ticket",
                    "request": "GET /tickets/{ticket_id}",
                    "summary": "Read one ticket by its numeric ID without requesting expanded resources.",
                    "input": {
                        "ticket_id": {
                            "type": "integer",
                            "required": true,
                            "description": "Numeric ID of the ticket."
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "subdomain",
                "label": "Freshservice subdomain",
                "placeholder": "acme",
                "pattern": "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$",
                "help": "Enter the first label of your original Freshservice hostname. For acme.freshservice.com, enter acme."
            }
        ],
        "credentialLabels": {
            "api_key": "Freshservice API key"
        }
    },
    "front": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/frontapp/front-api-specs/main/core-api/core-api.json",
            "document_operations": [
                "api_token_details"
            ],
            "base_url": "https://api2.frontapp.com",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "api_oauth"
                }
            ],
            "check": {
                "request": "GET /me",
                "name": "name"
            }
        },
        "credentialLabels": {
            "api_token": "Front API token"
        }
    },
    "fullstory": {
        "api": {
            "type": "actions",
            "base_url": "https://api.fullstory.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /me",
                "response_fields": [
                    "role"
                ]
            },
            "actions": [
                {
                    "name": "get_key_role",
                    "request": "GET /me",
                    "summary": "Read the active API key’s identifying information and role. The role describes the key’s access level."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Fullstory MCP data region",
                "help": "Select the data region of the organization that issued your API key. The REST API uses its global host for both regions.",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "mcp": "api.fullstory.com"
                        },
                        "surfaces": [
                            "mcp"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "mcp": "api.eu1.fullstory.com"
                        },
                        "surfaces": [
                            "mcp"
                        ]
                    }
                ]
            }
        ],
        "credentialLabels": {
            "api_key": "Fullstory API key"
        }
    },
    "gainsight": {
        "api": {
            "type": "actions",
            "url": "https://support.gainsight.com/docs/data-management-apis-1#get-lite-api-call-omd",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "access_key",
                    "send": {
                        "header": "accesskey",
                        "value": "{key}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/meta/services/objects/list?po=company&em=false",
                "expect": {
                    "result": true
                },
                "response_fields": [
                    "requestId",
                    "data.0.objectName"
                ]
            },
            "actions": [
                {
                    "name": "list_company_object_metadata",
                    "request": "GET /v1/meta/services/objects/list?po=company&em=false",
                    "summary": "Read the metadata list for the Company parent marker, including related objects. It can expose standard, system, and custom object names, labels, types, key prefixes, and schema capability flags."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Gainsight CS tenant hostname",
                "placeholder": "your-org.gainsightcloud.com",
                "host": {
                    "suffixes": [
                        "gainsightcloud.com"
                    ]
                },
                "pattern": "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\\.gainsightcloud\\.com$",
                "help": "Enter the Gainsight CS tenant hostname under gainsightcloud.com, without a scheme, port, or path."
            }
        ],
        "credentialLabels": {
            "access_key": "Gainsight CS REST Access Key"
        }
    },
    "gamma": {
        "api": {
            "type": "actions",
            "base_url": "https://public-api.gamma.app",
            "url": "https://developers.gamma.app/workspace/get-me.md",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-API-KEY",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1.0/me",
                "account": "{userId} in {workspaceId}",
                "response_fields": [
                    "userId",
                    "workspaceId"
                ]
            },
            "actions": [
                {
                    "name": "list_one_standard_theme",
                    "request": "GET /v1.0/themes?type=standard&limit=1",
                    "summary": "Read the first page of built-in Gamma themes with at most one theme. Returns a theme ID, name, type, color and tone keywords when present, and pagination metadata."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Gamma API key"
        }
    },
    "getresponse": {
        "api": {
            "type": "actions",
            "base_url": "https://api.getresponse.com/v3",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-Auth-Token",
                        "value": "api-key {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /accounts?fields=accountId",
                "account": "{accountId}"
            },
            "actions": [
                {
                    "name": "list_one_contact_list",
                    "request": "GET /campaigns?perPage=1&fields=campaignId,name",
                    "summary": "Read the ID and name of at most one GetResponse contact list."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "GetResponse API key"
        }
    },
    "ghost": {
        "api": {
            "type": "actions",
            "url": "https://docs.ghost.org/content-api"
        },
        "credentialLabels": {}
    },
    "gitea": {
        "api": {
            "type": "actions",
            "base_url": "https://gitea.com/api/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "token {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /user",
                "response_fields": [
                    "id",
                    "login"
                ],
                "account": "{login}"
            },
            "actions": [
                {
                    "name": "get_authenticated_user",
                    "request": "GET /user",
                    "response_media_type": "application/json",
                    "summary": "Read the token owner's user profile."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Gitea API credentials"
        }
    },
    "github": {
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
        "credentialLabels": {
            "token": "Personal access token"
        }
    },
    "gitlab": {
        "api": {
            "type": "openapi",
            "description": "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/openapi/openapi_v3.yaml",
            "document_operations": [
                "getApiV4User"
            ],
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
        "credentialLabels": {
            "fine_grained_token": "Fine-grained personal access token",
            "legacy_token": "Legacy personal, project or group access token"
        }
    },
    "gmail": {
        "api": {
            "type": "discovery",
            "description": "https://gmail.googleapis.com/$discovery/rest?version=v1",
            "base_url": "https://gmail.googleapis.com",
            "accepts": [
                {
                    "credential": "api_sign_in"
                }
            ],
            "check": {
                "request": "GET /gmail/v1/users/me/profile",
                "account": "{emailAddress}"
            }
        },
        "credentialLabels": {}
    },
    "gocardless": {
        "api": {
            "type": "actions",
            "base_url": "https://{environment.api}",
            "headers": {
                "GoCardless-Version": "2015-07-06"
            },
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /events/{event_id}",
                "response_fields": [
                    "events.id"
                ]
            },
            "actions": [
                {
                    "name": "get_event",
                    "request": "GET /events/{event_id}",
                    "summary": "Read one event with its cause, resource links, and metadata. Event content depends on the underlying payment, mandate, refund, or customer activity."
                }
            ]
        },
        "settings": [
            {
                "id": "environment",
                "label": "GoCardless environment",
                "default": "live",
                "choices": [
                    {
                        "value": "live",
                        "label": "Live",
                        "hosts": {
                            "api": "api.gocardless.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "sandbox",
                        "label": "Sandbox",
                        "hosts": {
                            "api": "api-sandbox.gocardless.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            },
            {
                "id": "event_id",
                "label": "GoCardless event ID",
                "placeholder": "EV123",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "Select one existing event in this environment to check read access."
            }
        ],
        "credentialLabels": {
            "token": "GoCardless API access token"
        }
    },
    "gong": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{access_key}",
                            "password": "{access_key_secret}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /v2/users"
            },
            "actions": [
                {
                    "name": "list_users",
                    "request": "GET /v2/users",
                    "summary": "List the company's Gong users, including inactive users, up to 100 per response.",
                    "input": {
                        "cursor": {
                            "type": "string",
                            "description": "The `records.cursor` value from the previous response. Provide it to get the next page of results."
                        },
                        "includeAvatars": {
                            "type": "boolean",
                            "description": "Set to true to return avatars."
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Gong API host",
                "placeholder": "company-17.api.gong.io",
                "help": "The host of your company's API base address, shown in Gong at https://app.gong.io/company/api-authentication?currentTab=MY_API_TAB (a technical administrator can open it). If the base URL is https://company-17.api.gong.io, enter company-17.api.gong.io.",
                "host": {
                    "suffixes": [
                        "api.gong.io"
                    ]
                }
            }
        ],
        "credentialLabels": {}
    },
    "google-ads": {
        "api": {
            "type": "actions",
            "base_url": "https://googleads.googleapis.com",
            "accepts": [
                {
                    "credential": "google_oauth",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v26/customers:listAccessibleCustomers",
                "response_fields": [
                    "resourceNames"
                ]
            },
            "actions": [
                {
                    "name": "list_accessible_customers",
                    "request": "GET /v26/customers:listAccessibleCustomers",
                    "summary": "List customer resource names directly accessible to the signed-in person."
                }
            ]
        },
        "credentialLabels": {}
    },
    "google-agent-search": {
        "api": {
            "type": "actions",
            "base_url": "https://discoveryengine.googleapis.com",
            "url": "https://docs.cloud.google.com/generative-ai-app-builder/docs/reference/rest/v1/projects.locations.collections.engines/get",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/projects/{project_id}/locations/global/collections/default_collection/engines/{engine_id}?fields=name,displayName,solutionType,dataStoreIds",
                "response_fields": [
                    "name",
                    "displayName"
                ]
            },
            "actions": [
                {
                    "name": "get_search_app",
                    "request": "GET /v1/projects/{project_id}/locations/global/collections/default_collection/engines/{engine_id}?fields=name,displayName,solutionType,dataStoreIds",
                    "summary": "Read configuration metadata for the selected global Agent Search app.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "settings": [
            {
                "id": "project_id",
                "label": "Google Cloud project ID",
                "placeholder": "catalog-project",
                "pattern": "^[a-z][a-z0-9-]{4,28}[a-z0-9]$",
                "help": "Copy the project ID from the Google Cloud project selector."
            },
            {
                "id": "engine_id",
                "label": "Agent Search app ID",
                "placeholder": "catalog-search",
                "pattern": "^[a-z0-9][a-z0-9_-]{0,62}$",
                "help": "Use the app ID shown in Google Cloud AI Applications for the app in the global location and default collection."
            }
        ],
        "credentialLabels": {
            "access_token": "Google Cloud access token"
        }
    },
    "google-analytics": {
        "api": {
            "type": "discovery",
            "description": "https://analyticsadmin.googleapis.com/$discovery/rest?version=v1beta",
            "more_descriptions": [
                "https://analyticsadmin.googleapis.com/$discovery/rest?version=v1alpha"
            ],
            "base_url": "https://analyticsadmin.googleapis.com",
            "accepts": [
                {
                    "credential": "api_sign_in"
                }
            ],
            "check": {
                "request": "GET /v1beta/accountSummaries",
                "account": "{accountSummaries.0.displayName}"
            }
        },
        "credentialLabels": {}
    },
    "google-bigquery": {
        "api": {
            "type": "discovery",
            "description": "https://bigquery.googleapis.com/$discovery/rest?version=v2",
            "base_url": "https://bigquery.googleapis.com/bigquery/v2",
            "accepts": [
                {
                    "credential": "google_oauth",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /projects/{project_id}/datasets/{dataset_id}?datasetView=METADATA&fields=kind,datasetReference",
                "expect": {
                    "kind": "bigquery#dataset"
                },
                "response_fields": [
                    "datasetReference.projectId",
                    "datasetReference.datasetId"
                ]
            },
            "actions": [
                {
                    "name": "list_datasets",
                    "request": "GET /projects/{project_id}/datasets?maxResults=25",
                    "summary": "List up to twenty-five datasets visible to the signed-in caller in the selected project."
                }
            ]
        },
        "settings": [
            {
                "id": "project_id",
                "label": "Google Cloud project ID"
            },
            {
                "id": "dataset_id",
                "label": "BigQuery dataset ID"
            }
        ],
        "credentialLabels": {}
    },
    "google-books": {
        "api": {
            "type": "actions",
            "base_url": "https://www.googleapis.com/books/v1",
            "url": "https://developers.google.com/books/docs/v1/using",
            "accepts": [
                {
                    "credential": "google_oauth",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /mylibrary/bookshelves/0",
                "expect": {
                    "kind": "books#bookshelf",
                    "id": 0
                }
            },
            "actions": [
                {
                    "name": "get_volume",
                    "request": "GET /volumes/{volume_id}?fields=kind,id,volumeInfo(title,subtitle,authors,publisher,publishedDate,infoLink)",
                    "summary": "Read one Google Books volume's public bibliographic metadata without personalization fields.",
                    "input": {
                        "volume_id": {
                            "type": "string",
                            "required": true,
                            "description": "Google Books volume identifier."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {}
    },
    "google-business-profile": {
        "api": {
            "type": "actions",
            "url": "https://developers.google.com/my-business/reference/accountmanagement/rest/v1/accounts/list",
            "base_url": "https://mybusinessaccountmanagement.googleapis.com/v1",
            "accepts": [
                {
                    "credential": "google_oauth",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /accounts?pageSize=1&fields=accounts(name,type)",
                "expect": {
                    "accounts.0.type": "PERSONAL"
                },
                "account": "{accounts.0.name}"
            },
            "actions": [
                {
                    "name": "get_personal_account",
                    "request": "GET /accounts?pageSize=1&fields=accounts(name,type)",
                    "summary": "Read the resource name and type of the current user's personal Business Profile account."
                }
            ]
        },
        "credentialLabels": {}
    },
    "google-calendar": {
        "api": {
            "type": "discovery",
            "description": "https://calendar-json.googleapis.com/$discovery/rest?version=v3",
            "base_url": "https://www.googleapis.com",
            "accepts": [
                {
                    "credential": "api_sign_in"
                }
            ],
            "check": {
                "request": "GET /calendar/v3/calendars/primary",
                "account": "{id}"
            }
        },
        "credentialLabels": {}
    },
    "google-chat": {
        "api": {
            "type": "discovery",
            "description": "https://chat.googleapis.com/$discovery/rest?version=v1",
            "base_url": "https://chat.googleapis.com",
            "accepts": [
                {
                    "credential": "api_sign_in"
                }
            ],
            "check": {
                "request": "GET /v1/spaces"
            }
        },
        "credentialLabels": {}
    },
    "google-cloud-pubsub": {
        "api": {
            "type": "actions",
            "base_url": "https://pubsub.googleapis.com",
            "headers": {
                "X-Goog-User-Project": "{project}"
            },
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/projects/{project}/topics/{topic}",
                "response_fields": [
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_topic",
                    "request": "GET /v1/projects/{project}/topics/{topic}",
                    "summary": "Read the configured topic, including its labels, retention, key and schema references, and ingestion and transform settings."
                }
            ]
        },
        "settings": [
            {
                "id": "project",
                "label": "Google Cloud project identifier",
                "pattern": "^(?:[a-z][a-z0-9-]{4,28}[a-z0-9]|[0-9]{6,30})$",
                "placeholder": "example-project"
            },
            {
                "id": "topic",
                "label": "Topic ID",
                "pattern": "^(?!goog)[A-Za-z][A-Za-z0-9._~+-]{2,254}$",
                "placeholder": "example-topic",
                "help": "Enter one topic ID without the project or path prefix. This setup uses IDs without literal percent signs."
            }
        ],
        "credentialLabels": {
            "api_token": "Google Cloud OAuth access token"
        }
    },
    "google-cloud-storage": {
        "api": {
            "type": "actions",
            "base_url": "https://storage.googleapis.com/storage/v1",
            "accepts": [
                {
                    "credential": "google_oauth",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /b/{bucket}?projection=noAcl&fields=kind,name,location,storageClass",
                "require_anonymous_denial": true,
                "response_type": "object",
                "expect": {
                    "kind": "storage#bucket"
                },
                "response_fields": [
                    "location",
                    "storageClass"
                ],
                "account": "{name}"
            },
            "actions": [
                {
                    "name": "get_bucket_metadata",
                    "request": "GET /b/{bucket}?projection=noAcl&fields=kind,name,location,storageClass",
                    "summary": "Read the configured bucket's name, location, and default storage class."
                }
            ]
        },
        "settings": [
            {
                "id": "bucket",
                "label": "Cloud Storage bucket name",
                "pattern": "^(?=[a-z0-9])(?=.{3,222}$)(?:[a-z0-9_-]{1,63}\\.)*[a-z0-9_-]{0,62}[a-z0-9]$",
                "help": "Enter the bucket name shown in the Cloud Storage console, without gs:// or an object path."
            }
        ],
        "credentialLabels": {}
    },
    "google-contacts": {
        "api": {
            "type": "discovery",
            "description": "https://people.googleapis.com/$discovery/rest?version=v1",
            "base_url": "https://people.googleapis.com",
            "accepts": [
                {
                    "credential": "contacts_oauth",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/people/me/connections?pageSize=1&personFields=metadata&sources=READ_SOURCE_TYPE_CONTACT&fields=totalItems"
            },
            "actions": [
                {
                    "name": "list_contacts",
                    "request": "GET /v1/people/me/connections?pageSize=10&personFields=names&sources=READ_SOURCE_TYPE_CONTACT",
                    "summary": "List names for up to ten contacts of the signed-in person."
                }
            ]
        },
        "credentialLabels": {}
    },
    "google-drive": {
        "api": {
            "type": "discovery",
            "description": "https://www.googleapis.com/discovery/v1/apis/drive/v3/rest",
            "base_url": "https://www.googleapis.com",
            "accepts": [
                {
                    "credential": "api_sign_in"
                }
            ],
            "check": {
                "request": "GET /drive/v3/about?fields=user",
                "account": "{user.emailAddress}"
            }
        },
        "credentialLabels": {}
    },
    "google-groups": {
        "api": {
            "type": "actions",
            "base_url": "https://admin.googleapis.com",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /admin/directory/v1/groups/{group_id}",
                "response_fields": [
                    "id"
                ]
            },
            "actions": [
                {
                    "name": "get_group",
                    "request": "GET /admin/directory/v1/groups/{group_id}",
                    "summary": "Read the configured group's properties, including its name, email, description, aliases and direct member count."
                }
            ]
        },
        "settings": [
            {
                "id": "group_id",
                "label": "Google Workspace group ID",
                "pattern": "^[A-Za-z0-9]{1,128}$",
                "placeholder": "01a2b3c4d5",
                "help": "Use the group's unique Directory API ID."
            }
        ],
        "credentialLabels": {
            "api_token": "Google Workspace OAuth access token"
        }
    },
    "google-maps": {
        "api": {
            "type": "actions",
            "base_url": "https://places.googleapis.com",
            "headers": {
                "X-Goog-FieldMask": "id"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-Goog-Api-Key",
                        "value": "{key}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/places/{place_id}",
                "response_fields": [
                    "id"
                ]
            },
            "actions": [
                {
                    "name": "get_place_id",
                    "request": "GET /v1/places/{place_id}",
                    "summary": "Read only the ID of the configured place from Places API (New)."
                }
            ]
        },
        "settings": [
            {
                "id": "place_id",
                "label": "Place ID",
                "pattern": "^[A-Za-z0-9_-]{1,256}$",
                "placeholder": "ChIJj61dQgK6j4AR4GeTYWZsKWw",
                "help": "Enter one place ID of up to 256 characters for this setup."
            }
        ],
        "credentialLabels": {
            "api_key": "Google Maps Platform API key"
        }
    },
    "google-meet": {
        "api": {
            "type": "actions",
            "base_url": "https://meet.googleapis.com",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v2/spaces/{space_id}",
                "response_fields": [
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_meeting_space",
                    "request": "GET /v2/spaces/{space_id}",
                    "summary": "Read the configured meeting space, including its join URL, phone and SIP access when available, settings and any active conference reference."
                }
            ]
        },
        "settings": [
            {
                "id": "space_id",
                "label": "Meeting space ID",
                "pattern": "^[A-Za-z0-9]{1,128}$",
                "placeholder": "jQCFfuBOdN5z",
                "help": "Enter the case-sensitive resource ID without the spaces prefix."
            }
        ],
        "credentialLabels": {
            "api_token": "Google Meet OAuth access token"
        }
    },
    "google-search-console": {
        "api": {
            "type": "actions",
            "base_url": "https://www.googleapis.com",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /webmasters/v3/sites"
            },
            "actions": [
                {
                    "name": "list_accessible_sites",
                    "request": "GET /webmasters/v3/sites",
                    "summary": "Enumerate the caller's Search Console sites and permission levels."
                }
            ]
        },
        "credentialLabels": {
            "api_token": "Google Search Console OAuth access token"
        }
    },
    "google-slides": {
        "api": {
            "type": "discovery",
            "description": "https://slides.googleapis.com/$discovery/rest?version=v1",
            "base_url": "https://slides.googleapis.com",
            "accepts": [
                {
                    "credential": "google_oauth",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/presentations/{presentation_id}?fields=presentationId",
                "response_fields": [
                    "presentationId"
                ]
            },
            "actions": [
                {
                    "name": "get_presentation_title",
                    "request": "GET /v1/presentations/{presentation_id}?fields=presentationId,title",
                    "summary": "Read the title and ID of the configured presentation."
                }
            ]
        },
        "settings": [
            {
                "id": "presentation_id",
                "label": "Google Slides presentation ID"
            }
        ],
        "credentialLabels": {}
    },
    "google-tasks": {
        "api": {
            "type": "discovery",
            "description": "https://tasks.googleapis.com/$discovery/rest?version=v1",
            "base_url": "https://tasks.googleapis.com",
            "accepts": [
                {
                    "credential": "api_sign_in"
                }
            ],
            "check": {
                "request": "GET /tasks/v1/users/@me/lists"
            }
        },
        "credentialLabels": {}
    },
    "google-translate": {
        "api": {
            "type": "actions",
            "base_url": "https://translate.googleapis.com",
            "headers": {
                "x-goog-user-project": "{project_id}"
            },
            "accepts": [
                {
                    "credential": "google_oauth",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v3/projects/{project_id}/locations/global/supportedLanguages",
                "response_fields": [
                    "languages"
                ]
            },
            "actions": [
                {
                    "name": "list_supported_languages",
                    "request": "GET /v3/projects/{project_id}/locations/global/supportedLanguages",
                    "summary": "List the languages supported by the default Cloud Translation model."
                }
            ]
        },
        "settings": [
            {
                "id": "project_id",
                "label": "Google Cloud project ID"
            }
        ],
        "credentialLabels": {}
    },
    "google-vertex-ai": {
        "api": {
            "type": "actions",
            "base_url": "https://{location}-aiplatform.googleapis.com/v1",
            "accepts": [
                {
                    "credential": "google_oauth",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /projects/{project_id}/locations/{location}/endpoints?pageSize=1&readMask=name",
                "response_fields": [
                    "endpoints.0.name"
                ]
            },
            "actions": [
                {
                    "name": "list_one_endpoint",
                    "request": "GET /projects/{project_id}/locations/{location}/endpoints?pageSize=1&readMask=name,displayName,createTime,updateTime",
                    "summary": "Read the resource name, display name, and timestamps of at most one visible endpoint in the configured project and region."
                }
            ]
        },
        "settings": [
            {
                "id": "project_id",
                "label": "Google Cloud project ID",
                "pattern": "^[a-z][a-z0-9-]{4,28}[a-z0-9]$",
                "help": "Enter the project ID that contains your deployed endpoints."
            },
            {
                "id": "location",
                "placeholder": "us-central1",
                "label": "Google Cloud endpoint region",
                "pattern": "^[a-z]+(?:-[a-z]+){1,3}[0-9]+$",
                "help": "Enter the region of those endpoints, such as us-central1."
            }
        ],
        "credentialLabels": {}
    },
    "google-workspace-admin": {
        "api": {
            "type": "discovery",
            "description": "https://admin.googleapis.com/$discovery/rest?version=directory_v1",
            "base_url": "https://admin.googleapis.com",
            "accepts": [
                {
                    "credential": "google_oauth",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /admin/directory/v1/users?customer=my_customer&viewType=admin_view&maxResults=1&fields=kind",
                "expect": {
                    "kind": [
                        "admin#directory#users",
                        "directory#users"
                    ]
                }
            },
            "actions": [
                {
                    "name": "list_directory_users",
                    "request": "GET /admin/directory/v1/users?customer=my_customer&viewType=admin_view&maxResults=5&fields=users(id,primaryEmail)",
                    "summary": "Read the IDs and primary email addresses of up to five users visible to the connected Workspace admin."
                }
            ]
        },
        "credentialLabels": {}
    },
    "gorgias": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/account",
                "account": "{domain}"
            },
            "actions": [
                {
                    "name": "get_helpdesk_account",
                    "request": "GET /api/account",
                    "summary": "Read the helpdesk's account status and settings, including business hours."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Gorgias helpdesk hostname",
                "host": {
                    "suffixes": [
                        "gorgias.com"
                    ]
                },
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.gorgias\\.com$",
                "placeholder": "helpdesk.gorgias.com"
            }
        ],
        "credentialLabels": {
            "access_token": "Gorgias OAuth access token"
        }
    },
    "gotify": {
        "api": {
            "type": "actions",
            "url": "https://gotify.net/api-docs",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "client",
                    "send": {
                        "header": "X-Gotify-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /message?limit=1",
                "response_fields": [
                    "messages",
                    "paging"
                ]
            },
            "actions": [
                {
                    "name": "read_latest_message",
                    "request": "GET /message?limit=1",
                    "summary": "Read at most one recent message visible to the authenticated Gotify client."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Gotify hostname",
                "help": "Use the public HTTPS hostname of your Gotify instance on port 443.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {
            "client": "Gotify client token"
        }
    },
    "goto-webinar": {
        "api": {
            "type": "actions",
            "base_url": "https://api.getgo.com",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /G2W/rest/v2/organizers/{organizer}/webinars/{webinar}",
                "response_fields": [
                    "webinarKey"
                ]
            },
            "actions": [
                {
                    "name": "get_webinar",
                    "request": "GET /G2W/rest/v2/organizers/{organizer}/webinars/{webinar}",
                    "summary": "Read a configured webinar's subject, schedule, organizer contact details and registration URL."
                }
            ]
        },
        "settings": [
            {
                "id": "organizer",
                "label": "Organizer key",
                "pattern": "^[1-9][0-9]{0,18}$",
                "placeholder": "123456789"
            },
            {
                "id": "webinar",
                "label": "Webinar key",
                "pattern": "^[1-9][0-9]{0,18}$",
                "placeholder": "987654321",
                "help": "Use the webinar key from the API."
            }
        ],
        "credentialLabels": {
            "api_token": "GoTo OAuth access token"
        }
    },
    "grafana": {
        "api": {
            "type": "actions",
            "url": "https://grafana.com/docs/grafana/latest/developer-resources/api-reference/http-api/dashboard/",
            "base_url": "https://{stack_host}",
            "accepts": [
                {
                    "credential": "service_account_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /apis/dashboard.grafana.app/v1/namespaces/{namespace}/dashboards?limit=1",
                "expect": {
                    "kind": "DashboardList"
                },
                "response_fields": [
                    "items"
                ]
            },
            "actions": [
                {
                    "name": "list_one_dashboard",
                    "request": "GET /apis/dashboard.grafana.app/v1/namespaces/{namespace}/dashboards?limit=1",
                    "summary": "List up to one dashboard visible to the service account in the configured namespace."
                }
            ]
        },
        "settings": [
            {
                "id": "stack_host",
                "label": "Grafana Cloud stack hostname",
                "help": "Enter the hostname of the Grafana Cloud stack where the service account was created.",
                "placeholder": "example.grafana.net",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.grafana\\.net$",
                "host": {
                    "suffixes": [
                        "grafana.net"
                    ]
                }
            },
            {
                "id": "namespace",
                "label": "Grafana Cloud dashboard namespace",
                "help": "Enter stacks- followed by the instance ID for the stack.",
                "placeholder": "stacks-12345",
                "pattern": "^stacks-[0-9]+$"
            }
        ],
        "credentialLabels": {
            "service_account_token": "Grafana instance service account token"
        }
    },
    "granola": {
        "api": {
            "type": "actions",
            "base_url": "https://public-api.granola.ai/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /folders?page_size=1",
                "expect": {
                    "folders.0.object": "folder",
                    "hasMore": [
                        true,
                        false
                    ]
                },
                "response_fields": [
                    "folders.0.id"
                ]
            },
            "actions": [
                {
                    "name": "list_one_folder",
                    "request": "GET /folders?page_size=1",
                    "summary": "Read the first visible folder's ID, name, and hierarchy metadata without retrieving any notes or transcripts."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Granola API key"
        }
    },
    "gravity-forms": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}/wp-json/gf/v2",
            "accepts": [
                {
                    "credential": "read_key",
                    "send": {
                        "basic": {
                            "username": "{consumer_key}",
                            "password": "{consumer_secret}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /forms/{form_id}?_fields=id&_envelope=1",
                "expect": {
                    "status": 200
                },
                "response_fields": [
                    "body.id"
                ]
            },
            "actions": [
                {
                    "name": "get_form",
                    "request": "GET /forms/{form_id}",
                    "summary": "Read the configured form and its field definitions."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "WordPress host",
                "placeholder": "forms.example.org",
                "host": {
                    "owner_named": true
                }
            },
            {
                "id": "form_id",
                "label": "Existing form ID",
                "placeholder": "1",
                "pattern": "^[0-9]+$"
            }
        ],
        "credentialLabels": {}
    },
    "greenhouse": {
        "api": {
            "type": "actions",
            "base_url": "https://harvest.greenhouse.io",
            "accepts": [
                {
                    "credential": "harvest"
                }
            ],
            "check": {
                "request": "GET /v3/users"
            },
            "actions": [
                {
                    "name": "list_users",
                    "request": "GET /v3/users",
                    "summary": "List users. Optional query: per_page (1 to 500, default 100), ids, created_at, updated_at, deactivated, primary_email, office_ids, department_ids, fields, show_service_accounts. Next page: pass the cursor from the previous response's header as cursor, with no other parameters."
                },
                {
                    "name": "list_jobs",
                    "request": "GET /v3/jobs",
                    "summary": "List jobs. Optional query: per_page (1 to 500, default 100), ids, status (open, draft, closed), created_at, updated_at, opened_at, closed_at, requisition_id, department_id, office_id, confidential, fields. Next page: pass the cursor from the previous response's header as cursor, with no other parameters."
                },
                {
                    "name": "list_candidates",
                    "request": "GET /v3/candidates",
                    "summary": "List candidates. Optional query: per_page (1 to 500, default 100), ids, email, tag, created_at, updated_at, last_activity_at, private, custom_field_option_id, fields. Next page: pass the cursor from the previous response's header as cursor, with no other parameters."
                }
            ]
        },
        "credentialLabels": {}
    },
    "grist": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}/api",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "refused": [
                {
                    "status": 200,
                    "where": {
                        "anonymous": true
                    }
                }
            ],
            "check": {
                "request": "GET /profile/user",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "read_one_record",
                    "request": "GET /docs/{document_id}/tables/{table_id}/records?limit=1",
                    "summary": "Read at most one accessible record from the configured table."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Hosted Grist site hostname",
                "default": "docs.getgrist.com",
                "help": "Use docs.getgrist.com for your personal site or the hosted hostname shown for your Grist team site.",
                "host": {
                    "suffixes": [
                        "getgrist.com",
                        "getgrist.eu"
                    ]
                }
            },
            {
                "id": "document_id",
                "label": "Grist document ID",
                "help": "Enter the ID of the document on the configured site."
            },
            {
                "id": "table_id",
                "label": "Grist table ID",
                "help": "Enter the table ID shown in Raw Data."
            }
        ],
        "credentialLabels": {
            "api_key": "Grist API key"
        }
    },
    "gumroad": {
        "api": {
            "type": "actions",
            "url": "https://gumroad.com/api#user",
            "base_url": "https://api.gumroad.com/v2",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "profile_access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /user",
                "expect": {
                    "success": true
                },
                "account": "{user.id}",
                "name": "{user.name}"
            },
            "actions": [
                {
                    "name": "get_profile",
                    "request": "GET /user",
                    "summary": "Read the authenticated Gumroad profile, including identifiers, email, profile and store images and URLs, currency, bio, social handle, product links, and storefront search metadata when present.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "credentialLabels": {
            "profile_access_token": "Gumroad profile OAuth access token"
        }
    },
    "gusto": {
        "api": {
            "type": "actions",
            "base_url": "https://{deployment.api}",
            "headers": {
                "X-Gusto-API-Version": "2026-06-15"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/token_info",
                "response_fields": [
                    "scope"
                ]
            },
            "actions": [
                {
                    "name": "inspect_access_token",
                    "request": "GET /v1/token_info",
                    "summary": "Inspect the token's scopes, associated resource and any resource owner."
                }
            ]
        },
        "settings": [
            {
                "id": "deployment",
                "label": "Gusto API deployment",
                "default": "production",
                "choices": [
                    {
                        "value": "production",
                        "label": "Production",
                        "hosts": {
                            "api": "api.gusto.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "demo",
                        "label": "Demo",
                        "hosts": {
                            "api": "api.gusto-demo.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentialLabels": {
            "access_token": "Gusto Embedded OAuth access token"
        }
    },
    "hacker-news": {
        "api": {
            "type": "actions",
            "url": "https://github.com/HackerNews/API",
            "base_url": "https://hacker-news.firebaseio.com/v0",
            "actions": [
                {
                    "name": "get_item",
                    "request": "GET /item/{item_id}.json",
                    "summary": "Read one public Hacker News item by its numeric ID.",
                    "input": {
                        "item_id": {
                            "type": "integer",
                            "in": "path",
                            "required": true,
                            "description": "The Hacker News item ID. Use the number from the item URL."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {}
    },
    "harvest": {
        "api": {
            "type": "actions",
            "base_url": "https://api.harvestapp.com/v2",
            "accepts": [
                {
                    "credential": "harvest_oauth",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "headers": {
                "Accept": "application/json",
                "Harvest-Account-Id": "{account_id}",
                "User-Agent": "{user_agent}"
            },
            "check": {
                "request": "GET /users/me",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "list_active_project_assignments",
                    "request": "GET /users/me/project_assignments?per_page=20",
                    "summary": "List up to twenty active project assignments for the signed-in user."
                }
            ]
        },
        "settings": [
            {
                "id": "account_id",
                "label": "Harvest account ID",
                "pattern": "^[0-9]+$",
                "placeholder": "12345"
            },
            {
                "id": "user_agent",
                "label": "Application contact",
                "help": "Enter an application name and a support email or website for the required User-Agent header."
            }
        ],
        "credentialLabels": {}
    },
    "hashicorp-vault": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}/v1",
            "accepts": [
                {
                    "credential": "service_token",
                    "send": {
                        "header": "X-Vault-Token",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /auth/token/lookup-self",
                "response_fields": [
                    "data.policies"
                ]
            }
        },
        "settings": [
            {
                "id": "host",
                "label": "Vault hostname",
                "placeholder": "vault.example.com",
                "host": {
                    "owner_named": true
                },
                "help": "Enter the dedicated HTTPS hostname of the intended Vault deployment, without a path or port."
            }
        ],
        "credentialLabels": {
            "service_token": "Vault service token"
        }
    },
    "hcp-terraform": {
        "api": {
            "type": "actions",
            "base_url": "https://app.terraform.io",
            "headers": {
                "Content-Type": "application/vnd.api+json"
            },
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v2/account/details",
                "expect": {
                    "data.type": "users"
                },
                "account": "{data.relationships.authenticated-resource.data.id}"
            },
            "actions": [
                {
                    "name": "get_account_details",
                    "request": "GET /api/v2/account/details",
                    "summary": "Read the authenticated account record, including its email, permissions and token relationship links."
                }
            ]
        },
        "credentialLabels": {
            "api_token": "HCP Terraform API token"
        }
    },
    "heap": {
        "api": {
            "type": "discovery",
            "url": "https://developers.heap.io/reference/server-side-apis-overview"
        },
        "credentialLabels": {}
    },
    "helpscout": {
        "api": {
            "type": "actions",
            "base_url": "https://api.helpscout.net",
            "accepts": [
                {
                    "credential": "oauth_app"
                },
                {
                    "credential": "app_credentials"
                }
            ],
            "check": {
                "request": "GET /v2/users/me",
                "name": "email"
            },
            "actions": [
                {
                    "name": "get_current_user",
                    "request": "GET /v2/users/me",
                    "summary": "Retrieve information about the authenticated user."
                },
                {
                    "name": "create_webhook",
                    "request": "POST /v2/webhooks",
                    "summary": "Create a webhook. Body: url, events and secret (at most 40 characters) are required; notification, label, payloadVersion (V2 or V3) and mailboxIds are optional.",
                    "input": {
                        "url": {
                            "type": "string",
                            "required": true,
                            "description": "The address the webhook delivers to."
                        },
                        "events": {
                            "type": "array",
                            "required": true,
                            "description": "The events to deliver."
                        },
                        "secret": {
                            "type": "string",
                            "required": true,
                            "description": "The secret the deliveries are signed with, at most 40 characters."
                        },
                        "notification": {
                            "type": "boolean",
                            "description": "Whether this is a notification webhook."
                        },
                        "label": {
                            "type": "string",
                            "description": "A label for the webhook."
                        },
                        "payloadVersion": {
                            "type": "string",
                            "description": "The payload version.",
                            "enum": [
                                "V2",
                                "V3"
                            ]
                        },
                        "mailboxIds": {
                            "type": "array",
                            "description": "The mailboxes the webhook is for."
                        }
                    }
                },
                {
                    "name": "delete_webhook",
                    "request": "DELETE /v2/webhooks/{webhookId}",
                    "summary": "Delete a webhook.",
                    "input": {}
                }
            ]
        },
        "credentialLabels": {}
    },
    "heroku": {
        "api": {
            "type": "actions",
            "url": "https://devcenter.heroku.com/articles/platform-api-reference#account-info",
            "base_url": "https://api.heroku.com",
            "headers": {
                "Accept": "application/vnd.heroku+json; version=3"
            },
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /account",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "get_account",
                    "request": "GET /account",
                    "summary": "Read the authenticated account's profile, including contact details and account settings."
                }
            ]
        },
        "credentialLabels": {
            "api_token": "Heroku API bearer token"
        }
    },
    "heygen": {
        "api": {
            "type": "actions",
            "base_url": "https://api.heygen.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-Api-Key",
                        "value": "{key}"
                    }
                }
            ],
            "check": {
                "request": "GET /v3/api_keys/self",
                "response_fields": [
                    "data.scope_mode"
                ],
                "expect": {
                    "data.status": "active"
                }
            },
            "actions": [
                {
                    "name": "get_key_permissions",
                    "request": "GET /v3/api_keys/self",
                    "summary": "Read the current API key’s status, name, scope mode, permissions and expiry metadata."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "HeyGen API key"
        }
    },
    "hibob": {
        "api": {
            "type": "actions",
            "base_url": "https://api.hibob.com/v1",
            "accepts": [
                {
                    "credential": "service_user",
                    "send": {
                        "basic": {
                            "username": "{user_id}",
                            "password": "{token}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /company/named-lists/{list_name}?includeArchived=false"
            },
            "actions": [
                {
                    "name": "get_company_list",
                    "request": "GET /company/named-lists/{list_name}?includeArchived=false",
                    "summary": "Read active values and their IDs from the selected company list."
                }
            ]
        },
        "settings": [
            {
                "id": "list_name",
                "label": "Company list internal name",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$",
                "placeholder": "department",
                "help": "Use the internal list name from the employee field metadata."
            }
        ],
        "credentialLabels": {}
    },
    "highlevel": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/GoHighLevel/highlevel-api-docs/main/apps/locations.json",
            "document_operations": [
                "get_location"
            ],
            "base_url": "https://services.leadconnectorhq.com",
            "accepts": [
                {
                    "credential": "private_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "headers": {
                "Accept": "application/json",
                "Version": "2021-07-28"
            },
            "check": {
                "request": "GET /locations/{location_id}",
                "account": "{location.id}"
            },
            "actions": [
                {
                    "name": "get_location",
                    "request": "GET /locations/{location_id}",
                    "summary": "Read the selected sub-account location."
                }
            ]
        },
        "settings": [
            {
                "id": "location_id",
                "label": "Sub-account location ID",
                "help": "Find the Location ID in the sub-account's Business Profile settings."
            }
        ],
        "credentialLabels": {
            "private_token": "Private Integration token"
        }
    },
    "hightouch": {
        "api": {
            "type": "actions",
            "base_url": "https://api.hightouch.com/api/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /syncs/{sync_id}",
                "response_fields": [
                    "id",
                    "workspaceId"
                ]
            },
            "actions": [
                {
                    "name": "get_sync",
                    "request": "GET /syncs/{sync_id}",
                    "summary": "Read the selected sync’s schedule, mapping configuration, creator and last editor metadata, and status."
                }
            ]
        },
        "settings": [
            {
                "id": "sync_id",
                "label": "Sync ID",
                "pattern": "^[1-9][0-9]{0,14}$",
                "placeholder": "12345",
                "help": "Enter the numeric ID of a sync in the API key’s workspace."
            }
        ],
        "credentialLabels": {
            "api_key": "Hightouch workspace API key"
        }
    },
    "honeycomb": {
        "api": {
            "type": "actions",
            "url": "https://docs.honeycomb.io/api/openapi-public.yaml",
            "base_url": "https://{region.api}",
            "accepts": [
                {
                    "credential": "configuration_key",
                    "send": {
                        "header": "X-Honeycomb-Team",
                        "value": "{key}"
                    }
                }
            ],
            "check": {
                "request": "GET /1/auth",
                "expect": {
                    "type": "configuration"
                },
                "account": "{team.slug}"
            },
            "actions": [
                {
                    "name": "get_key_permissions",
                    "request": "GET /1/auth",
                    "summary": "Read the presented configuration key's grants, team, and environment metadata."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Honeycomb region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "api": "api.honeycomb.io",
                            "mcp": "mcp.honeycomb.io"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "api": "api.eu1.honeycomb.io",
                            "mcp": "mcp.eu1.honeycomb.io"
                        }
                    }
                ]
            }
        ],
        "credentialLabels": {
            "configuration_key": "Honeycomb configuration API key"
        }
    },
    "hootsuite": {
        "api": {
            "type": "actions",
            "base_url": "https://platform.hootsuite.com/v1",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /me",
                "response_fields": [
                    "data.fullName"
                ]
            },
            "actions": [
                {
                    "name": "get_current_member",
                    "request": "GET /me",
                    "summary": "Read the current Hootsuite member's name, email, and account status."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Hootsuite access token"
        }
    },
    "hotjar": {
        "api": {
            "type": "actions",
            "base_url": "https://api.hotjar.io/v1",
            "accepts": [
                {
                    "credential": "client",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {access_token}"
                    }
                },
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /sites/{site_id}/surveys?limit=1&with_questions=false",
                "response_fields": [
                    "results"
                ]
            },
            "actions": [
                {
                    "name": "list_site_surveys",
                    "request": "GET /sites/{site_id}/surveys?limit=20&with_questions=false",
                    "summary": "Read one page of survey metadata, including names, status, type, dates, API links, and the next cursor. Questions are omitted and survey responses are outside the operation."
                }
            ]
        },
        "settings": [
            {
                "id": "site_id",
                "label": "Hotjar site ID",
                "placeholder": "12345",
                "pattern": "^[1-9][0-9]{0,19}$",
                "help": "Copy the numeric ID from the Surveys page of the intended Hotjar site."
            }
        ],
        "credentialLabels": {
            "access_token": "Short-lived Hotjar Responses API token"
        }
    },
    "hubspot": {
        "api": {
            "type": "openapi",
            "description": "https://api.hubspot.com/public/api/spec/v2/specs/release/165137/version/2026-09",
            "more_descriptions": [
                "https://api.hubspot.com/public/api/spec/v2/specs/release/138942/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211232/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211234/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/178981/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/160272/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211236/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165138/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165139/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211251/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165141/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165145/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165146/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165147/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211252/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165150/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165152/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211254/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211255/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165157/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165158/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165160/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165161/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165192/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165166/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211231/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165168/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211261/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165170/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165172/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/165173/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211265/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/75320/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211266/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211267/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211268/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211269/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211270/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/143236/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/122230/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211277/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211271/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211272/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211273/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/216499/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211274/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/211275/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/183672/version/2026-09",
                "https://api.hubspot.com/public/api/spec/v2/specs/release/179638/version/2026-09"
            ],
            "base_url": "https://api.hubapi.com",
            "reads": [
                "post-_crm_objects_2026-09_objectType_search__crm_objects_2026-09-beta_objectType_search",
                "post-_crm_objects_2026-09_objectType_batch_read__crm_objects_2026-09-beta_objectType_batch_read"
            ],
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
                "request": "GET /crm/objects/2026-09/contacts?limit=1"
            }
        },
        "credentialLabels": {
            "token": "Service key or app access token"
        }
    },
    "hugging-face": {
        "api": {
            "type": "openapi",
            "description": "https://huggingface.co/.well-known/openapi.json",
            "document_operations": [
                "get_api_models_namespace_repo_refs"
            ],
            "base_url": "https://huggingface.co",
            "accepts": [
                {
                    "credential": "hub_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/whoami-v2",
                "expect": {
                    "type": "user"
                },
                "account": "{name}"
            },
            "actions": [
                {
                    "name": "list_model_refs",
                    "request": "GET /api/models/{namespace}/{repo}/refs",
                    "summary": "Read branch and tag references for one model repository."
                }
            ]
        },
        "credentialLabels": {
            "hub_token": "Hugging Face Hub read token"
        }
    },
    "hunter": {
        "api": {
            "type": "openapi",
            "description": "https://hunter.io/openapi.json",
            "document_operations": [
                "listTags"
            ],
            "base_url": "https://api.hunter.io/v2",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-API-KEY",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /account-stats",
                "account": "{data.id}"
            },
            "actions": [
                {
                    "name": "count_domain_emails",
                    "request": "GET /email-count?domain={domain}",
                    "summary": "Count the addresses Hunter knows for a domain without returning individual addresses."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Hunter personal API key"
        }
    },
    "incidentio": {
        "api": {
            "type": "openapi",
            "description": "https://api.incident.io/v1/openapiV3.json",
            "document_operations": [
                "Users_V2_List"
            ],
            "base_url": "https://api.incident.io",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/identity",
                "name": "{identity.name}"
            }
        },
        "credentialLabels": {
            "api_key": "API key"
        }
    },
    "insightly": {
        "api": {
            "type": "actions",
            "base_url": "https://api.{pod}.insightly.com/v3.1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{key}",
                            "password": ""
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /Users/Me",
                "response_fields": [
                    "USER_ID"
                ]
            },
            "actions": [
                {
                    "name": "list_one_contact",
                    "request": "GET /Contacts?top=1&brief=true",
                    "summary": "Read the top-level properties of at most one visible contact."
                }
            ]
        },
        "settings": [
            {
                "id": "pod",
                "label": "Insightly API pod",
                "placeholder": "na1",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Open User Settings and find the API URL beneath the API key. For api.na1.insightly.com, enter na1."
            }
        ],
        "credentialLabels": {
            "api_key": "Insightly API key"
        }
    },
    "instantly": {
        "api": {
            "type": "actions",
            "base_url": "https://api.instantly.ai",
            "url": "https://developer.instantly.ai/api-reference/workspace/get-workspace.md",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v2/workspaces/current",
                "account": "{id}",
                "response_fields": [
                    "id",
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_current_workspace",
                    "request": "GET /api/v2/workspaces/current",
                    "summary": "Read the current workspace's ID, name, owner ID, timestamps, plan IDs, branding, and workspace settings when present.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Instantly API v2 key with Workspace read access"
        }
    },
    "intercom": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/intercom/Intercom-OpenAPI/main/descriptions/2.18/api.intercom.io.yaml",
            "document_operations": [
                "identifyAdmin"
            ],
            "base_url": "https://{region.api}",
            "headers": {
                "Intercom-Version": "2.18"
            },
            "reads": [
                "PreviewMergeContact"
            ],
            "accepts": [
                {
                    "credential": "access_token",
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
                "request": "GET /me",
                "account": "{app.name}"
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Region",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "mcp": "mcp.intercom.com",
                            "api": "api.intercom.io",
                            "app": "app.intercom.com"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "mcp": "mcp.eu.intercom.com",
                            "api": "api.eu.intercom.io",
                            "app": "app.eu.intercom.com"
                        }
                    },
                    {
                        "value": "au",
                        "label": "Australia",
                        "surfaces": [
                            "api",
                            "events"
                        ],
                        "hosts": {
                            "api": "api.au.intercom.io",
                            "app": "app.au.intercom.com"
                        }
                    }
                ],
                "default": "us"
            }
        ],
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "invoice-ninja": {
        "api": {
            "type": "actions",
            "url": "https://invoiceninja.github.io/docs/api-reference/invoice-ninja-api-reference",
            "base_url": "https://{host}/api/v1",
            "headers": {
                "Accept": "application/json",
                "X-Requested-With": "XMLHttpRequest"
            },
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "X-API-TOKEN",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /ping",
                "response_fields": [
                    "company_name"
                ]
            },
            "actions": [
                {
                    "name": "list_one_invoice",
                    "request": "GET /invoices?page=1&per_page=1",
                    "summary": "Read at most one invoice visible to the token's user in the selected company."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Invoice Ninja v5 API hostname",
                "default": "invoicing.co",
                "help": "Use invoicing.co for Invoice Ninja Cloud or the reachable HTTPS hostname of your self-hosted v5 installation. Enter the hostname without the scheme, port, or path.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {
            "api_token": "Invoice Ninja company API token"
        }
    },
    "iterable": {
        "api": {
            "type": "actions",
            "base_url": "https://{region.api}",
            "accepts": [
                {
                    "credential": "read_key",
                    "send": {
                        "header": "Api-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/channels",
                "response_fields": [
                    "channels"
                ]
            },
            "actions": [
                {
                    "name": "list_channels",
                    "request": "GET /api/channels",
                    "summary": "List the project channel IDs, names, types and delivery media."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Iterable project region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US data center",
                        "hosts": {
                            "api": "api.iterable.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "European data center",
                        "hosts": {
                            "api": "api.eu.iterable.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentialLabels": {
            "read_key": "Iterable read-only project key"
        }
    },
    "jamf": {
        "api": {
            "type": "actions",
            "base_url": "https://{tenant}.jamfcloud.com/api/v1",
            "accepts": [
                {
                    "credential": "client",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {access_token}"
                    }
                },
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /buildings/{building_id}",
                "response_fields": [
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_building",
                    "request": "GET /buildings/{building_id}",
                    "summary": "Read the name and address fields of the selected Jamf Pro building."
                }
            ]
        },
        "settings": [
            {
                "id": "tenant",
                "label": "Jamf Pro Cloud tenant",
                "placeholder": "my-company",
                "pattern": "^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$",
                "help": "Use the tenant name from your Jamf Pro Cloud hostname, without the .jamfcloud.com suffix."
            },
            {
                "id": "building_id",
                "label": "Jamf Pro building ID",
                "placeholder": "42",
                "pattern": "^[1-9][0-9]*$",
                "help": "Use the ID of one existing Building record on this tenant."
            }
        ],
        "credentialLabels": {
            "access_token": "Short-lived Jamf Pro API access token"
        }
    },
    "jenkins": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "basic": {
                            "username": "{user}",
                            "password": "{token}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /whoAmI/api/json?tree=name,authenticated,anonymous",
                "account": "{name}",
                "expect": {
                    "authenticated": true,
                    "anonymous": false
                }
            },
            "actions": [
                {
                    "name": "get_current_user",
                    "request": "GET /whoAmI/api/json?tree=name,authenticated,anonymous",
                    "summary": "Read the current Jenkins username and authentication state from this controller."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Jenkins server hostname",
                "placeholder": "ci.example.com",
                "host": {
                    "owner_named": true
                },
                "help": "Enter the hostname of a Jenkins installation served at the root of its own HTTPS address."
            }
        ],
        "credentialLabels": {}
    },
    "jina-ai": {
        "api": {
            "type": "openapi",
            "description": "https://api.jina.ai/openapi.json",
            "base_url": "https://api.jina.ai",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/batches?limit=1",
                "response_fields": [
                    "length"
                ]
            },
            "actions": [
                {
                    "name": "list_models",
                    "request": "GET /v1/models",
                    "summary": "Read the available models, supported inputs, and pricing without running inference."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Jina AI API key"
        }
    },
    "jira-service-management": {
        "api": {
            "type": "actions",
            "base_url": "https://api.atlassian.com",
            "url": "https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-servicedesk/#api-rest-servicedeskapi-servicedesk-servicedeskid-get",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "cloud_sign_in",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /ex/jira/{cloud_id}/rest/servicedeskapi/servicedesk/{service_desk_id}",
                "response_fields": [
                    "id",
                    "projectId",
                    "projectKey"
                ]
            },
            "actions": [
                {
                    "name": "get_service_desk",
                    "request": "GET /ex/jira/{cloud_id}/rest/servicedeskapi/servicedesk/{service_desk_id}",
                    "summary": "Read one configured service desk's ID, linked project identifiers, names, project type and API link.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "settings": [
            {
                "id": "cloud_id",
                "label": "Atlassian Cloud ID",
                "placeholder": "00000000-0000-0000-0000-000000000001",
                "pattern": "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?:-[a-z0-9][a-z0-9-]{0,62})?$",
                "help": "Use the complete site ID returned by Atlassian's OAuth accessible-resources endpoint for the selected Jira Service Management Cloud site."
            },
            {
                "id": "service_desk_id",
                "label": "Jira service desk ID",
                "placeholder": "1",
                "pattern": "^[1-9][0-9]{0,18}$",
                "help": "Enter the numeric ID of the one service desk. Atlassian's project key and prefixed identifier aliases are outside this read."
            }
        ],
        "credentialLabels": {}
    },
    "jira": {
        "api": {
            "type": "openapi",
            "description": "https://developer.atlassian.com/cloud/jira/platform/swagger-v3.v3.json",
            "document_operations": [
                "getAllProjectRoles"
            ],
            "base_url": "https://{site}.atlassian.net",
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
            ],
            "check": {
                "request": "GET /rest/api/3/myself",
                "account": "{displayName}"
            }
        },
        "settings": [
            {
                "id": "site",
                "label": "Jira site",
                "placeholder": "your-domain",
                "help": "The first part of your Jira address. If the address is https://your-domain.atlassian.net, enter your-domain.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "credentialLabels": {}
    },
    "jumpcloud": {
        "api": {
            "type": "actions",
            "base_url": "https://{region.api}/api/v2",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-Api-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /usergroups/{group_id}",
                "response_fields": [
                    "id"
                ]
            },
            "actions": [
                {
                    "name": "get_user_group",
                    "request": "GET /usergroups/{group_id}",
                    "summary": "Read one user group's name, attributes, membership settings, and owning organization."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "JumpCloud data region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "console.jumpcloud.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "console.eu.jumpcloud.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "in",
                        "label": "India",
                        "hosts": {
                            "api": "console.in.jumpcloud.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            },
            {
                "id": "group_id",
                "label": "JumpCloud user group ID",
                "placeholder": "507f1f77bcf86cd799439011",
                "pattern": "^[A-Fa-f0-9]{24}$",
                "help": "Use the ObjectId shown for one existing JumpCloud user group in this organization."
            }
        ],
        "credentialLabels": {
            "api_key": "JumpCloud API key"
        }
    },
    "kajabi": {
        "api": {
            "type": "actions",
            "base_url": "https://api.kajabi.com/v1",
            "headers": {
                "Accept": "application/vnd.api+json"
            },
            "accepts": [
                {
                    "credential": "client",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /sites/{site_id}?fields%5Bsites%5D=title",
                "expect": {
                    "data.type": "sites"
                },
                "response_fields": [
                    "data.id",
                    "data.attributes.title"
                ]
            },
            "actions": [
                {
                    "name": "get_site",
                    "request": "GET /sites/{site_id}",
                    "summary": "Read the selected site's title, subdomain, and timestamps."
                }
            ]
        },
        "settings": [
            {
                "id": "site_id",
                "label": "Kajabi site ID",
                "placeholder": "123",
                "help": "Use the site ID returned for a site your Kajabi API user can access."
            }
        ],
        "credentialLabels": {
            "client": "Kajabi access token"
        }
    },
    "keap": {
        "api": {
            "type": "actions",
            "base_url": "https://api.keap.com/crm/rest/v2",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /businessProfile",
                "response_fields": [
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_business_profile",
                    "request": "GET /businessProfile",
                    "summary": "Read the authenticated Keap account's business profile."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Keap bearer token"
        }
    },
    "kit": {
        "api": {
            "type": "actions",
            "base_url": "https://api.kit.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-Kit-Api-Key",
                        "value": "{key}"
                    }
                }
            ],
            "check": {
                "request": "GET /v4/account",
                "account": "{account.id}"
            },
            "actions": [
                {
                    "name": "list_tags",
                    "request": "GET /v4/tags?per_page=5",
                    "summary": "List up to five tags in the connected Kit account."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Kit V4 API key"
        }
    },
    "klarna": {
        "api": {
            "type": "actions",
            "base_url": "https://{region.api}/ordermanagement/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Basic {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /orders/{order_id}",
                "response_fields": [
                    "order_id",
                    "status"
                ]
            },
            "actions": [
                {
                    "name": "get_order",
                    "request": "GET /orders/{order_id}",
                    "summary": "Read the selected order's status and amounts. The order can include the customer's address."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Klarna region and environment",
                "default": "europe",
                "choices": [
                    {
                        "value": "europe",
                        "label": "Europe",
                        "hosts": {
                            "api": "api.klarna.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "north_america",
                        "label": "North America",
                        "hosts": {
                            "api": "api-na.klarna.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "oceania",
                        "label": "Oceania",
                        "hosts": {
                            "api": "api-oc.klarna.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "europe_playground",
                        "label": "Europe playground",
                        "hosts": {
                            "api": "api.playground.klarna.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "north_america_playground",
                        "label": "North America playground",
                        "hosts": {
                            "api": "api-na.playground.klarna.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "oceania_playground",
                        "label": "Oceania playground",
                        "hosts": {
                            "api": "api-oc.playground.klarna.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            },
            {
                "id": "order_id",
                "label": "Klarna order ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Use the Klarna order UUID returned for an order in the selected merchant environment."
            }
        ],
        "credentialLabels": {
            "api_key": "Klarna merchant API key"
        }
    },
    "klaviyo": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/klaviyo/openapi/main/openapi/stable.json",
            "document_operations": [
                "get_tags"
            ],
            "base_url": "https://a.klaviyo.com",
            "headers": {
                "revision": "2026-10-15",
                "Accept": "application/vnd.api+json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Klaviyo-API-Key {token}"
                    }
                },
                {
                    "credential": "app"
                }
            ],
            "check": {
                "request": "GET /api/accounts",
                "account": "{data[0].attributes.contact_information.organization_name}"
            }
        },
        "credentialLabels": {
            "api_key": "Private API key"
        }
    },
    "knock": {
        "api": {
            "type": "actions",
            "url": "https://docs.knock.app/mapi-reference/workflows/list",
            "base_url": "https://{region.api}/v1",
            "accepts": [
                {
                    "credential": "service_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /workflows?limit=1",
                "response_fields": [
                    "entries"
                ]
            },
            "actions": [
                {
                    "name": "list_workflows",
                    "request": "GET /workflows?limit=20",
                    "summary": "Read up to twenty workflow definitions in the account's default environment, including steps, templates, triggers and conditions when present."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Knock region",
                "default": "us",
                "help": "Choose the region where the Knock account resides.",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "control.knock.app"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "control.eu.knock.app"
                        }
                    }
                ]
            }
        ],
        "credentialLabels": {
            "service_token": "Knock management service token"
        }
    },
    "kustomer": {
        "api": {
            "type": "actions",
            "base_url": "https://{org}.api.kustomerapp.com/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /users/current",
                "expect": {
                    "data.type": "user"
                },
                "response_fields": [
                    "data.id"
                ],
                "account": "{data.id}"
            },
            "actions": [
                {
                    "name": "get_current_user",
                    "request": "GET /users/current",
                    "summary": "Read the user attached to the credential, including profile and contact fields, roles, account status, and password-policy flags."
                }
            ]
        },
        "settings": [
            {
                "id": "org",
                "label": "Kustomer organization subdomain",
                "placeholder": "fixture-org",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Enter the first label of the Kustomer organization address. The organization API host routes to its own region."
            }
        ],
        "credentialLabels": {
            "api_key": "Kustomer API key"
        }
    },
    "langsmith": {
        "api": {
            "type": "actions",
            "base_url": "https://{region.api}/api/v2",
            "headers": {
                "X-Tenant-Id": "{workspace_id}"
            },
            "accepts": [
                {
                    "credential": "workspace_key",
                    "send": {
                        "header": "X-API-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /sessions/{project_id}?include_stats=false",
                "response_fields": [
                    "id",
                    "tenant_id",
                    "type"
                ]
            },
            "actions": [
                {
                    "name": "get_tracing_project",
                    "request": "GET /sessions/{project_id}?include_stats=false",
                    "summary": "Read the selected project or experiment's workspace identifiers, description, and metadata. The request sets include_stats=false."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "LangSmith data region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "api.smith.langchain.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "eu.api.smith.langchain.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            },
            {
                "id": "project_id",
                "label": "LangSmith project or experiment ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Use a tracing project or experiment UUID in the region and workspace that issued the API key."
            },
            {
                "id": "workspace_id",
                "label": "LangSmith workspace UUID",
                "placeholder": "00000000-0000-4000-8000-000000000001",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Copy the ID of the workspace that owns the selected project or experiment."
            }
        ],
        "credentialLabels": {
            "workspace_key": "LangSmith workspace API key"
        }
    },
    "lattice": {
        "api": {
            "type": "actions",
            "base_url": "https://api.latticehq.com/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /department/{department_id}",
                "response_fields": [
                    "id",
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_department",
                    "request": "GET /department/{department_id}",
                    "summary": "Read one department's ID, name, description, URL, and recorded creation time."
                }
            ]
        },
        "settings": [
            {
                "id": "department_id",
                "label": "Lattice department ID",
                "placeholder": "fixture-department",
                "help": "Use the API ID of one department in the organization whose administrator created the credential."
            }
        ],
        "credentialLabels": {
            "api_key": "Lattice API key"
        }
    },
    "launchdarkly": {
        "api": {
            "type": "openapi",
            "description": "https://app.launchdarkly.com/api/v2/openapi.json",
            "document_operations": [
                "getCallerIdentity"
            ],
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v2/caller-identity"
            }
        },
        "settings": [
            {
                "id": "host",
                "label": "LaunchDarkly instance",
                "placeholder": "app.launchdarkly.com",
                "help": "The host of your LaunchDarkly instance, which is the base URI of its REST API; app.launchdarkly.com for the commercial instance, app.eu.launchdarkly.com for the EU instance or app.launchdarkly.us for the federal instance. The hosted MCP server is not available on the EU and federal instances.",
                "host": {
                    "suffixes": [
                        "app.launchdarkly.com",
                        "app.eu.launchdarkly.com",
                        "app.launchdarkly.us"
                    ]
                }
            }
        ],
        "credentialLabels": {
            "api_token": "API access token"
        }
    },
    "lemlist": {
        "api": {
            "type": "openapi",
            "description": "https://developer.lemlist.com/api-reference/openapi/v2.json",
            "document_operations": [
                "listViews"
            ],
            "base_url": "https://api.lemlist.com/api",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "",
                            "password": "{api_key}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /team/credits"
            },
            "actions": [
                {
                    "name": "list_campaigns",
                    "request": "GET /campaigns?version=v2&limit=10",
                    "summary": "List up to ten campaigns."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Lemlist API key"
        }
    },
    "lemonsqueezy": {
        "api": {
            "type": "actions",
            "base_url": "https://api.lemonsqueezy.com",
            "headers": {
                "Accept": "application/vnd.api+json",
                "Content-Type": "application/vnd.api+json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/users/me",
                "account": "{data.attributes.name}"
            },
            "actions": [
                {
                    "name": "get_user",
                    "request": "GET /v1/users/me",
                    "summary": "Get the user the API key belongs to."
                },
                {
                    "name": "list_stores",
                    "request": "GET /v1/stores",
                    "summary": "List the stores of the account."
                },
                {
                    "name": "list_orders",
                    "request": "GET /v1/orders",
                    "summary": "List orders; optional filter[store_id], filter[user_email] and filter[order_number]."
                },
                {
                    "name": "list_subscriptions",
                    "request": "GET /v1/subscriptions",
                    "summary": "List subscriptions; optional filters store_id, order_id, order_item_id, product_id, variant_id, user_email and status, written filter[product_id] and so on."
                },
                {
                    "name": "list_webhooks",
                    "request": "GET /v1/webhooks",
                    "summary": "List webhooks; optional filter[store_id]."
                },
                {
                    "name": "create_webhook",
                    "request": "POST /v1/webhooks",
                    "summary": "Create a webhook from a JSON:API body of type webhooks with attributes url, events and secret (all required) and optional test_mode, and a store relationship.",
                    "input": {
                        "data": {
                            "type": "object",
                            "required": true,
                            "description": "The JSON:API resource object: type (webhooks), attributes (url, events and secret required; optional test_mode, true to create the webhook in test mode) and relationships (store, as data with type stores and the store id)."
                        }
                    }
                },
                {
                    "name": "delete_webhook",
                    "request": "DELETE /v1/webhooks/{id}",
                    "summary": "Delete a webhook; answers 204 No Content.",
                    "input": {}
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Lemon Squeezy API key"
        }
    },
    "lever": {
        "api": {
            "type": "actions",
            "base_url": "https://api.lever.co/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{token}",
                            "password": ""
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /users/{user_id}",
                "response_fields": [
                    "data.id"
                ]
            },
            "actions": [
                {
                    "name": "get_user",
                    "request": "GET /users/{user_id}",
                    "summary": "Read the selected recruiting user's profile, email, access role, account dates, and any linked IDs."
                }
            ]
        },
        "settings": [
            {
                "id": "user_id",
                "label": "Lever user ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Enter the ID of a recruiting team user the credential may read."
            }
        ],
        "credentialLabels": {
            "api_key": "Lever API key"
        }
    },
    "line": {
        "api": {
            "type": "actions",
            "base_url": "https://api.line.me",
            "accepts": [
                {
                    "credential": "channel_access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "actions": [
                {
                    "name": "push_message",
                    "request": "POST /v2/bot/message/push",
                    "summary": "Sends messages to a user, group chat or multi-person chat, by its ID, at any time.",
                    "input": {
                        "to": {
                            "type": "string",
                            "required": true,
                            "description": "The ID of the user, group chat or multi-person chat to send to."
                        },
                        "messages": {
                            "type": "array",
                            "required": true,
                            "description": "Message objects, such as {\"type\": \"text\", \"text\": \"Hello\"}; up to five in one request."
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /v2/bot/info"
            }
        },
        "credentialLabels": {
            "channel_access_token": "Channel access token"
        }
    },
    "linear": {
        "api": {
            "type": "graphql",
            "url": "https://api.linear.app/graphql",
            "base_url": "https://api.linear.app",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "POST /graphql",
                "body": {
                    "query": "{ viewer { id } }"
                },
                "account": "{data.viewer.id}"
            }
        },
        "credentialLabels": {
            "api_key": "Personal API key"
        }
    },
    "linkedin": {
        "api": {
            "type": "actions",
            "base_url": "https://api.linkedin.com",
            "accepts": [
                {
                    "credential": "member_oidc",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v2/userinfo",
                "account": "{sub}"
            },
            "actions": [
                {
                    "name": "get_userinfo",
                    "request": "GET /v2/userinfo",
                    "summary": "Read the signed-in member's basic profile."
                }
            ]
        },
        "credentialLabels": {}
    },
    "linkup": {
        "api": {
            "type": "actions",
            "base_url": "https://api.linkup.so",
            "url": "https://docs.linkup.so/pages/documentation/endpoints/account/balance.md",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/credits/balance",
                "response_fields": [
                    "balance"
                ]
            },
            "actions": [
                {
                    "name": "get_credit_balance",
                    "request": "GET /v1/credits/balance",
                    "summary": "Read the Linkup account's current credit balance.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Linkup API key"
        }
    },
    "linq": {
        "api": {
            "type": "actions",
            "url": "https://docs.linqapp.com/channel/imessage/api/resources/chats/methods/list_chats/",
            "base_url": "https://api.linqapp.com/api/partner/v3",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /chats?limit=1",
                "response_fields": [
                    "chats"
                ]
            },
            "actions": [
                {
                    "name": "list_recent_chats",
                    "request": "GET /chats?limit=20",
                    "summary": "Read one page of the authenticated partner's chats."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Linq Partner API token"
        }
    },
    "livechat": {
        "api": {
            "type": "actions",
            "base_url": "https://api.livechatinc.com/v3.5/configuration/action",
            "accepts": [
                {
                    "credential": "agent_pat",
                    "send": {
                        "basic": {
                            "username": "{account_id}",
                            "password": "{token}"
                        }
                    }
                },
                {
                    "credential": "encoded_agent_pat",
                    "send": {
                        "header": "Authorization",
                        "value": "Basic {token}"
                    }
                }
            ],
            "check": {
                "request": "POST /get_agent",
                "body_settings": {
                    "id": "agent_id"
                },
                "response_type": "object",
                "response_fields": [
                    "account_id"
                ],
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "get_agent",
                    "request": "POST /get_agent",
                    "summary": "Read one agent's ID, account ID, name, avatar, role, and configured status after login.",
                    "input": {
                        "id": {
                            "type": "string",
                            "required": true,
                            "description": "Enter the agent ID for the token holder."
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "agent_id",
                "label": "Agent ID",
                "placeholder": "agent@example.com",
                "pattern": "^[^\\s\\x00-\\x1f\\x7f]{1,320}$",
                "help": "Enter the agent ID for the token holder."
            }
        ],
        "credentialLabels": {
            "encoded_agent_pat": "Base64-encoded LiveChat personal access token"
        }
    },
    "logrocket": {
        "api": {
            "type": "actions",
            "base_url": "https://api.logrocket.com/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "token {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /orgs/{organization_id}/apps/{project_id}/audit/logs/?limit=10&cursor=1530651654308",
                "expect": {
                    "has_next": [
                        true,
                        false
                    ]
                },
                "response_fields": [
                    "logs.0.action",
                    "logs.0.created_date"
                ]
            },
            "actions": [
                {
                    "name": "read_audit_log_page",
                    "request": "GET /orgs/{organization_id}/apps/{project_id}/audit/logs/?limit=10&cursor=1530651654308",
                    "summary": "Read the first audit page using the documented limit of ten and initial cursor for the selected app route. Audit entries can include organization events and return actor information, descriptions, timestamps, and session IDs."
                }
            ]
        },
        "settings": [
            {
                "id": "organization_id",
                "label": "LogRocket organization ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]*$",
                "help": "Use the first segment of the App ID in Settings, then Project Settings."
            },
            {
                "id": "project_id",
                "label": "LogRocket project ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]*$",
                "help": "Use the second segment of the App ID in Settings, then Project Settings."
            }
        ],
        "credentialLabels": {
            "api_key": "LogRocket project API key"
        }
    },
    "lokalise": {
        "api": {
            "type": "actions",
            "base_url": "https://api.lokalise.com/api2",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "X-Api-Token",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /projects/{project_id}",
                "response_fields": [
                    "project_id"
                ]
            },
            "actions": [
                {
                    "name": "get_project",
                    "request": "GET /projects/{project_id}",
                    "summary": "Read the selected project's name, settings, base language, statistics, team identifiers, and creator ID and email."
                }
            ]
        },
        "settings": [
            {
                "id": "project_id",
                "label": "Lokalise project ID",
                "placeholder": "1234567890.12345678",
                "pattern": "^[A-Fa-f0-9]{1,64}\\.[0-9]{1,32}$",
                "help": "Enter the identifier of one existing Lokalise project that this account can administer."
            }
        ],
        "credentialLabels": {
            "api_token": "Lokalise personal API token"
        }
    },
    "looker": {
        "api": {
            "type": "actions",
            "base_url": "https://{endpoint}/api/4.0",
            "url": "https://docs.cloud.google.com/looker/docs/reference/looker-api/latest/methods/User/me",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "token {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /user?fields=id",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "get_current_user_id",
                    "request": "GET /user?fields=id",
                    "response_media_type": "application/json",
                    "summary": "Get the current Looker API user's ID."
                }
            ]
        },
        "settings": [
            {
                "id": "endpoint",
                "label": "Hosted Looker API hostname",
                "host": {
                    "suffixes": [
                        "looker.com",
                        "looker.app"
                    ]
                },
                "pattern": "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+looker\\.(?:com|app)$",
                "placeholder": "fixture.looker.app",
                "help": "In the Looker instance, find the API host URL and copy only its hostname. This setup uses HTTPS on the default port."
            }
        ],
        "credentialLabels": {
            "access_token": "Short-lived Looker API access token"
        }
    },
    "loom": {
        "api": {
            "type": "discovery",
            "url": "https://support.atlassian.com/loom/docs/does-loom-have-an-open-api/"
        },
        "credentialLabels": {}
    },
    "loops": {
        "api": {
            "type": "actions",
            "base_url": "https://app.loops.so/api/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api-key",
                "expect": {
                    "success": true
                },
                "response_fields": [
                    "teamName"
                ]
            },
            "actions": [
                {
                    "name": "list_workflow_summaries",
                    "request": "GET /workflows?perPage=10",
                    "summary": "Read the first page of up to ten workflow summaries, including IDs, dashboard URLs, names, group IDs, timestamps, and pagination metadata."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Loops API key"
        }
    },
    "lucid": {
        "api": {
            "type": "actions",
            "base_url": "https://api.lucid.co/v1",
            "headers": {
                "Lucid-Api-Version": "1"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /accounts/me",
                "response_fields": [
                    "id"
                ]
            },
            "actions": [
                {
                    "name": "get_current_account",
                    "request": "GET /accounts/me",
                    "summary": "Read the authenticated Lucid account's ID, name, and enabled account features."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Lucid API key"
        }
    },
    "lusha": {
        "api": {
            "type": "actions",
            "url": "https://docs.lusha.com/account/usage",
            "base_url": "https://api.lusha.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "api_key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v3/account/usage",
                "response_fields": [
                    "credits.remaining",
                    "rateLimits",
                    "plan.category",
                    "pricing"
                ]
            },
            "actions": [
                {
                    "name": "get_account_usage",
                    "request": "GET /v3/account/usage",
                    "summary": "Read the authorized account's credits, rate limits, plan and API credit costs."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Lusha API key"
        }
    },
    "magento": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}/rest/{store_code}",
            "accepts": [
                {
                    "credential": "customer_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /V1/customers/me?fields=id",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "read_customer_profile",
                    "request": "GET /V1/customers/me?fields=id,firstname,lastname",
                    "summary": "Read the current customer's ID and name."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Magento storefront host",
                "host": {
                    "owner_named": true
                }
            },
            {
                "id": "store_code",
                "label": "Store view code",
                "default": "default",
                "pattern": "^[A-Za-z][A-Za-z0-9_]*$"
            }
        ],
        "credentialLabels": {
            "customer_token": "Magento customer access token"
        }
    },
    "mailchimp-transactional": {
        "api": {
            "type": "actions",
            "url": "https://mailchimp.com/developer/transactional/api/users/ping-2/",
            "base_url": "https://mandrillapp.com/api/1.4",
            "accepts": [
                {
                    "credential": "api_key"
                }
            ],
            "check": {
                "body_credential": {
                    "credential": "api_key",
                    "field": "key"
                },
                "request": "POST /users/ping2",
                "expect": {
                    "PING": "PONG!"
                }
            }
        },
        "credentialLabels": {
            "api_key": "Mailchimp Transactional API key"
        }
    },
    "mailchimp": {
        "api": {
            "type": "openapi",
            "description": "https://api.mailchimp.com/schema/openapi/Paths/Ping/Namespace.json",
            "more_descriptions": [
                "https://api.mailchimp.com/schema/openapi/OpenAPI.json"
            ],
            "document_operations": [
                "getPing"
            ],
            "document_path_item": {
                "path": "/3.0/ping",
                "openapi": "3.1.1"
            },
            "document_response_schemas": false,
            "base_url": "https://api.mailchimp.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                },
                {
                    "credential": "app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {access_token}"
                    }
                }
            ],
            "check": {
                "request": "GET /3.0/",
                "name": "{account_name}"
            },
            "refused": [
                {
                    "status": 403
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Mailchimp API key"
        }
    },
    "mailerlite": {
        "api": {
            "type": "actions",
            "base_url": "https://connect.mailerlite.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "headers": {
                "Accept": "application/json"
            },
            "check": {
                "request": "GET /api/groups?limit=1&page=1",
                "expect": {
                    "meta.current_page": 1
                },
                "response_fields": [
                    "data",
                    "meta.per_page"
                ]
            },
            "actions": [
                {
                    "name": "list_groups",
                    "request": "GET /api/groups?limit=5&page=1",
                    "summary": "List up to five subscriber groups in the MailerLite account."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "MailerLite API token"
        }
    },
    "mailgun": {
        "api": {
            "type": "openapi",
            "description": "https://documentation.mailgun.com/_bundle/docs/mailgun/api-reference/send/mailgun.yaml",
            "document_operations": [
                "GET_v3_domains_name_tracking"
            ],
            "base_url": "https://{region.api}",
            "body": "form",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "api",
                            "password": "{key}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /v4/domains"
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Mailgun region",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "api.mailgun.net"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "api.eu.mailgun.net"
                        }
                    },
                    {
                        "value": "au",
                        "label": "AU (Contract only)",
                        "hosts": {
                            "api": "api.au.mailgun.net"
                        }
                    }
                ]
            }
        ],
        "credentialLabels": {
            "api_key": "Mailgun API key"
        }
    },
    "mailjet": {
        "api": {
            "type": "actions",
            "url": "https://dev.mailjet.com/docs/api-reference",
            "base_url": "https://{region.api}",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{public_key}",
                            "password": "{private_key}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /v3/REST/contactslist?Limit=1",
                "expect": {
                    "Count": [
                        0,
                        1
                    ]
                }
            },
            "actions": [
                {
                    "name": "get_contact_list",
                    "request": "GET /v3/REST/contactslist/{list_id}",
                    "summary": "Read metadata for a single Mailjet contact list.",
                    "input": {
                        "list_id": {
                            "type": "integer",
                            "description": "The numeric contact list ID.",
                            "required": true,
                            "in": "path"
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Mailjet API environment",
                "help": "Choose US architecture if Mailjet provisioned your account there.",
                "default": "standard",
                "choices": [
                    {
                        "value": "standard",
                        "label": "Standard",
                        "hosts": {
                            "api": "api.mailjet.com"
                        }
                    },
                    {
                        "value": "us",
                        "label": "US architecture",
                        "hosts": {
                            "api": "api.us.mailjet.com"
                        }
                    }
                ]
            }
        ],
        "credentialLabels": {}
    },
    "manychat": {
        "api": {
            "type": "actions",
            "url": "https://api.manychat.com/swagger",
            "base_url": "https://api.manychat.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /fb/page/getInfo",
                "expect": {
                    "status": "success"
                },
                "response_fields": [
                    "data.id",
                    "data.name"
                ]
            },
            "actions": [
                {
                    "name": "get_facebook_page",
                    "request": "GET /fb/page/getInfo",
                    "summary": "Read the Facebook page attached to the authenticated Manychat account."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Manychat account API key"
        }
    },
    "marketo": {
        "api": {
            "type": "actions",
            "base_url": "https://{instance_id}.mktorest.com",
            "url": "https://experienceleague.adobe.com/en/docs/marketo-developer/marketo/rest/lead-database/activities",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /rest/v1/activities/types.json",
                "expect": {
                    "success": true
                },
                "response_fields": [
                    "result"
                ]
            },
            "actions": [
                {
                    "name": "list_activity_types",
                    "request": "GET /rest/v1/activities/types.json",
                    "response_media_type": "application/json",
                    "summary": "Read activity type names, IDs and attribute definitions for the Marketo instance."
                }
            ]
        },
        "settings": [
            {
                "id": "instance_id",
                "label": "Marketo Munchkin ID",
                "pattern": "^[0-9]{3}-[A-Za-z]{3}-[0-9]{3}$",
                "placeholder": "123-ABC-456",
                "help": "Enter the Munchkin ID from the REST Endpoint in Admin, Web Services. Use the ID by itself."
            }
        ],
        "credentialLabels": {
            "access_token": "Short-lived Marketo REST access token"
        }
    },
    "mastodon": {
        "api": {
            "type": "actions",
            "url": "https://docs.joinmastodon.org/methods/accounts/",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "user_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v1/accounts/verify_credentials",
                "account": "{id}",
                "response_fields": [
                    "id",
                    "username",
                    "source"
                ]
            },
            "actions": [
                {
                    "name": "get_current_account",
                    "request": "GET /api/v1/accounts/verify_credentials",
                    "summary": "Read the token owner’s profile and account preferences on the selected Mastodon instance."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Mastodon instance hostname",
                "help": "Enter the public HTTPS hostname where your Mastodon user token was issued.",
                "host": {
                    "owner_named": true
                },
                "pattern": "^(?:[A-Za-z0-9-]+\\.)+[A-Za-z][A-Za-z0-9-]*$"
            }
        ],
        "credentialLabels": {
            "user_token": "Mastodon user access token"
        }
    },
    "matomo": {
        "api": {
            "type": "discovery",
            "url": "https://developer.matomo.org/guides/reporting-api"
        },
        "credentialLabels": {}
    },
    "matrix": {
        "api": {
            "type": "openapi",
            "description": "https://spec.matrix.org/v1.18/client-server-api/api.json",
            "document_operations": [
                "getTokenOwner"
            ],
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /_matrix/client/v3/account/whoami",
                "account": "{user_id}"
            },
            "actions": [
                {
                    "name": "get_homeserver_capabilities",
                    "request": "GET /_matrix/client/v3/capabilities",
                    "summary": "Read the feature flags and capabilities reported by this homeserver for the current account."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Matrix homeserver hostname",
                "placeholder": "matrix.example.com",
                "help": "Enter the hostname from your client's homeserver URL or the hostname in m.homeserver.base_url from Matrix client discovery. Use a public HTTPS homeserver that serves /_matrix at the root on port 443.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {
            "access_token": "Matrix access token"
        }
    },
    "mattermost": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "personal_access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "app"
                }
            ],
            "actions": [
                {
                    "name": "GetUser",
                    "request": "GET /api/v4/users/me",
                    "summary": "Get the signed-in user. Sensitive information is sanitized out."
                },
                {
                    "name": "GetTeamsForUser",
                    "request": "GET /api/v4/users/{user_id}/teams",
                    "summary": "Get a list of teams that a user is on."
                },
                {
                    "name": "GetChannelsForTeamForUser",
                    "request": "GET /api/v4/users/{user_id}/teams/{team_id}/channels",
                    "summary": "Get all the channels on a team for a user.",
                    "input": {
                        "include_deleted": {
                            "type": "boolean",
                            "description": "Defines if deleted channels should be returned or not."
                        },
                        "last_delete_at": {
                            "type": "integer",
                            "description": "Filters the deleted channels by this time in epoch format. Does not have any effect if include_deleted is set to false."
                        }
                    }
                },
                {
                    "name": "GetPostsForChannel",
                    "request": "GET /api/v4/channels/{channel_id}/posts",
                    "summary": "Get a page of posts in a channel. since must not be used with before, after, page or per_page.",
                    "input": {
                        "page": {
                            "type": "integer",
                            "description": "The page to select."
                        },
                        "per_page": {
                            "type": "integer",
                            "description": "The number of posts per page."
                        },
                        "since": {
                            "type": "integer",
                            "description": "Provide a non-zero value in Unix time milliseconds to select posts modified after that time."
                        },
                        "before": {
                            "type": "string",
                            "description": "A post id to select the posts that came before this one."
                        },
                        "after": {
                            "type": "string",
                            "description": "A post id to select the posts that came after this one."
                        }
                    }
                },
                {
                    "name": "GetPostThread",
                    "request": "GET /api/v4/posts/{post_id}/thread",
                    "summary": "Get a post and the rest of the posts in the same thread."
                },
                {
                    "name": "CreatePost",
                    "request": "POST /api/v4/posts",
                    "summary": "Create a new post in a channel. To create the post as a comment on another post, provide root_id.",
                    "input": {
                        "channel_id": {
                            "type": "string",
                            "required": true,
                            "description": "The channel ID to post in."
                        },
                        "message": {
                            "type": "string",
                            "required": true,
                            "description": "The message contents, can be formatted with Markdown."
                        },
                        "root_id": {
                            "type": "string",
                            "description": "The post ID to comment on."
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /api/v4/users/me",
                "account": "{username}"
            }
        },
        "settings": [
            {
                "id": "host",
                "label": "Mattermost host",
                "placeholder": "chat.example.com",
                "help": "The host name of your Mattermost server's Site URL, without https:// and without a path.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {
            "personal_access_token": "Personal access token"
        }
    },
    "mautic": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/users/self",
                "account": "{id}",
                "response_fields": [
                    "username"
                ]
            },
            "actions": [
                {
                    "name": "get_segment",
                    "request": "GET /api/segments/{segment_id}",
                    "summary": "Read the details of one contact segment by ID.",
                    "input": {
                        "segment_id": {
                            "type": "integer",
                            "description": "The Mautic segment ID.",
                            "required": true
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Mautic hostname",
                "placeholder": "mautic.example.com",
                "help": "Enter the hostname of your HTTPS Mautic site with the REST API enabled at /api.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {
            "access_token": "Mautic OAuth access token"
        }
    },
    "medium": {
        "api": {
            "type": "discovery",
            "url": "https://help.medium.com/hc/en-us/articles/213480228-API-Importing"
        },
        "credentialLabels": {}
    },
    "meilisearch": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /indexes/{index_uid}/stats",
                "require_anonymous_denial": true,
                "response_type": "object",
                "response_fields": [
                    "numberOfDocuments",
                    "isIndexing",
                    "fieldDistribution"
                ]
            },
            "actions": [
                {
                    "name": "get_index_stats",
                    "request": "GET /indexes/{index_uid}/stats",
                    "summary": "Read the selected index's document count, indexing status, and field distribution."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Meilisearch hostname",
                "placeholder": "search.example.com",
                "host": {
                    "owner_named": true
                },
                "pattern": "^(?:[A-Za-z0-9-]+\\.)+[A-Za-z][A-Za-z0-9-]*$",
                "help": "Enter the HTTPS hostname of the intended deployment, without a path or port. Require API key authentication on the deployment."
            },
            {
                "id": "index_uid",
                "label": "Meilisearch index UID",
                "placeholder": "fixture_index",
                "pattern": "^[A-Za-z0-9_-]+$",
                "help": "Enter the UID of the one index this credential can read."
            }
        ],
        "credentialLabels": {
            "api_key": "Meilisearch index stats key"
        }
    },
    "meta-ads": {
        "api": {
            "type": "actions",
            "url": "https://developers.facebook.com/docs/graph-api/reference/ad-account/",
            "base_url": "https://graph.facebook.com/v27.0",
            "accepts": [
                {
                    "credential": "ads_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /act_{ad_account_id}?fields=id,account_id",
                "account": "{account_id}",
                "response_fields": [
                    "id",
                    "account_id"
                ]
            },
            "actions": [
                {
                    "name": "get_ad_account_identity",
                    "request": "GET /act_{ad_account_id}?fields=id,account_id",
                    "summary": "Read the selected ad account's Graph object ID and its decimal ad account ID."
                }
            ]
        },
        "settings": [
            {
                "id": "ad_account_id",
                "label": "Meta ad account ID",
                "placeholder": "123456789",
                "pattern": "^[1-9][0-9]{0,28}$",
                "help": "Enter the digits of the selected account's ID from Ads Manager. The request adds the act_ prefix."
            }
        ],
        "credentialLabels": {
            "ads_token": "Meta Marketing API access token"
        }
    },
    "metabase": {
        "api": {
            "type": "actions",
            "url": "https://www.metabase.com/docs/latest/api",
            "base_url": "https://{host}/api",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-API-Key",
                        "value": "{key}"
                    }
                }
            ],
            "check": {
                "request": "GET /user/current",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "get_saved_card",
                    "request": "GET /card/{card_id}",
                    "summary": "Read the definition and metadata of one saved question, model, or metric without running its query.",
                    "input": {
                        "card_id": {
                            "type": "integer",
                            "required": true,
                            "description": "Numeric ID of the saved question, model, or metric."
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Metabase hostname",
                "placeholder": "company.metabaseapp.com",
                "help": "Enter the hostname from your Metabase Site URL, without the scheme, port, or path. Use your Metabase Cloud hostname, custom domain, or reachable self-hosted HTTPS hostname.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {
            "api_key": "Metabase API key"
        }
    },
    "microsoft-advertising": {
        "api": {
            "type": "discovery",
            "url": "https://learn.microsoft.com/en-us/advertising/customer-management-service/getuser?view=bingads-13"
        },
        "credentialLabels": {}
    },
    "microsoft-dataverse": {
        "api": {
            "type": "actions",
            "base_url": "https://{api_host}/api/data/v9.2",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "headers": {
                "Accept": "application/json",
                "OData-Version": "4.0",
                "OData-MaxVersion": "4.0"
            },
            "check": {
                "request": "GET /WhoAmI",
                "account": "{OrganizationId}/{UserId}"
            },
            "actions": [
                {
                    "name": "list_accounts",
                    "request": "GET /accounts?$select=accountid,name&$top=10",
                    "summary": "List up to ten accounts visible to the signed-in user."
                }
            ]
        },
        "settings": [
            {
                "id": "api_host",
                "label": "Dataverse Web API hostname",
                "placeholder": "example.api.crm.dynamics.com",
                "help": "Copy the Web API hostname from Developer resources in the Power Apps environment settings.",
                "pattern": "^[a-zA-Z0-9-]+\\.api\\.",
                "host": {
                    "suffixes": [
                        "api.crm.dynamics.com",
                        "api.crm2.dynamics.com",
                        "api.crm3.dynamics.com",
                        "api.crm4.dynamics.com",
                        "api.crm5.dynamics.com",
                        "api.crm6.dynamics.com",
                        "api.crm7.dynamics.com",
                        "api.crm8.dynamics.com",
                        "api.crm11.dynamics.com",
                        "api.crm12.dynamics.com",
                        "api.crm14.dynamics.com",
                        "api.crm15.dynamics.com",
                        "api.crm16.dynamics.com",
                        "api.crm17.dynamics.com",
                        "api.crm19.dynamics.com",
                        "api.crm20.dynamics.com",
                        "api.crm21.dynamics.com",
                        "api.crm22.dynamics.com"
                    ]
                }
            }
        ],
        "credentialLabels": {
            "access_token": "Dataverse access token"
        }
    },
    "microsoft-entra-id": {
        "api": {
            "type": "actions",
            "base_url": "https://graph.microsoft.com",
            "accepts": [
                {
                    "credential": "graph_sign_in",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1.0/me?$select=id,displayName",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "read_signed_in_profile",
                    "request": "GET /v1.0/me?$select=id,displayName",
                    "summary": "Read the name and directory ID of the signed-in user."
                }
            ]
        },
        "credentialLabels": {}
    },
    "microsoft-excel": {
        "api": {
            "type": "actions",
            "base_url": "https://graph.microsoft.com/v1.0",
            "accepts": [
                {
                    "credential": "entra_app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "headers": {
                "Accept": "application/json"
            },
            "check": {
                "request": "GET /me/drive/items/{workbook_item_id}/workbook/worksheets?$select=id&$top=1"
            },
            "actions": [
                {
                    "name": "list_worksheets",
                    "request": "GET /me/drive/items/{workbook_item_id}/workbook/worksheets?$select=id,name",
                    "summary": "List worksheet IDs and names in the selected workbook."
                }
            ]
        },
        "settings": [
            {
                "id": "workbook_item_id",
                "label": "Workbook drive item ID",
                "help": "Use an .xlsx workbook in your OneDrive for Business."
            }
        ],
        "credentialLabels": {}
    },
    "microsoft-onenote": {
        "api": {
            "type": "actions",
            "url": "https://learn.microsoft.com/en-us/graph/api/onenote-list-notebooks?view=graph-rest-1.0",
            "base_url": "https://graph.microsoft.com/v1.0",
            "accepts": [
                {
                    "credential": "user_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /me/onenote/notebooks?$top=1&$select=id,displayName",
                "response_fields": [
                    "value"
                ]
            },
            "actions": [
                {
                    "name": "list_first_notebook",
                    "request": "GET /me/onenote/notebooks?$top=1&$select=id,displayName",
                    "summary": "Read the ID and display name of the first notebook returned for the signed-in user."
                }
            ]
        },
        "credentialLabels": {
            "user_token": "Microsoft Graph delegated OneNote token"
        }
    },
    "microsoft-planner": {
        "api": {
            "type": "actions",
            "base_url": "https://graph.microsoft.com/v1.0",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "entra_app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /planner/plans/{plan_id}",
                "response_fields": [
                    "id",
                    "title"
                ]
            },
            "actions": [
                {
                    "name": "get_planner_plan",
                    "request": "GET /planner/plans/{plan_id}",
                    "summary": "Read one configured plan's ID, title, creation time, creator and container metadata. Individual tasks and plan details use separate routes.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "settings": [
            {
                "id": "plan_id",
                "label": "Planner plan ID",
                "placeholder": "AbCdEfGhIjKlMnOpQrStUvWx0123",
                "pattern": "^[A-Za-z0-9._~-]{28}$",
                "help": "Copy the 28-character, case-sensitive ID returned by Microsoft Graph for the plan. Enter the ID alone."
            }
        ],
        "credentialLabels": {}
    },
    "microsoft-power-bi": {
        "api": {
            "type": "actions",
            "base_url": "https://api.powerbi.com/v1.0/myorg",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "entra_app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /groups/{workspace_id}",
                "response_fields": [
                    "id",
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_workspace_metadata",
                    "request": "GET /groups/{workspace_id}",
                    "summary": "Read one configured workspace's ID, name, read-only and capacity status, plus storage and Azure Log Analytics references when present.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "settings": [
            {
                "id": "workspace_id",
                "label": "Power BI workspace ID",
                "placeholder": "00000000-0000-0000-0000-000000000001",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Enter the UUID of the existing Power BI workspace. The REST API calls this the group ID."
            }
        ],
        "credentialLabels": {}
    },
    "microsoft-sharepoint": {
        "api": {
            "type": "actions",
            "base_url": "https://graph.microsoft.com",
            "accepts": [
                {
                    "credential": "graph_sign_in",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1.0/sites/{site_id}",
                "response_fields": [
                    "id"
                ]
            },
            "actions": [
                {
                    "name": "get_site",
                    "request": "GET /v1.0/sites/{site_id}",
                    "summary": "Read metadata for the configured SharePoint site."
                }
            ]
        },
        "settings": [
            {
                "id": "site_id",
                "label": "SharePoint site ID",
                "help": "Copy the site ID from Microsoft Graph, including the hostname and both GUIDs."
            }
        ],
        "credentialLabels": {}
    },
    "microsoft-teams": {
        "api": {
            "type": "actions",
            "base_url": "https://smba.trafficmanager.net",
            "accepts": [
                {
                    "credential": "bot"
                }
            ],
            "actions": [
                {
                    "name": "send_to_conversation",
                    "request": "POST /teams/v3/conversations/{conversationId}/activities",
                    "summary": "Sends an activity (message) to the specified conversation; it is appended to the end of the conversation. The body is an Activity, such as {\"type\": \"message\", \"text\": \"...\"}.",
                    "input": {
                        "type": {
                            "type": "string",
                            "required": true,
                            "description": "The activity's type; message for a message."
                        },
                        "text": {
                            "type": "string",
                            "description": "The text of the message."
                        }
                    }
                }
            ],
            "refused": [
                {
                    "status": 401
                }
            ]
        },
        "settings": [
            {
                "id": "tenant",
                "label": "App tenant ID",
                "pattern": "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
                "placeholder": "00000000-0000-0000-0000-000000000000",
                "help": "The bot's App Tenant ID, which you can copy from the Azure Bot's Configuration blade."
            }
        ],
        "credentialLabels": {}
    },
    "microsoft-to-do": {
        "api": {
            "type": "actions",
            "base_url": "https://graph.microsoft.com/v1.0",
            "accepts": [
                {
                    "credential": "entra_app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "headers": {
                "Accept": "application/json"
            },
            "check": {
                "request": "GET /me/todo/lists"
            },
            "actions": [
                {
                    "name": "list_task_lists",
                    "request": "GET /me/todo/lists",
                    "summary": "List the task lists available to the signed-in user."
                },
                {
                    "name": "list_tasks",
                    "request": "GET /me/todo/lists/{task_list_id}/tasks",
                    "summary": "List tasks in a selected list."
                }
            ]
        },
        "credentialLabels": {}
    },
    "microsoft-word": {
        "api": {
            "type": "actions",
            "base_url": "https://graph.microsoft.com/v1.0",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /me/drive/items/{document_id}?$select=id,name,file",
                "response_fields": [
                    "id",
                    "file.mimeType"
                ],
                "expect": {
                    "file.mimeType": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                }
            },
            "actions": [
                {
                    "name": "get_word_document_metadata",
                    "request": "GET /me/drive/items/{document_id}?$select=id,name,file",
                    "summary": "Read file metadata for the selected Word document in the signed-in user's drive."
                }
            ]
        },
        "settings": [
            {
                "id": "document_id",
                "label": "Word document item ID",
                "placeholder": "fixture-document",
                "pattern": "^[A-Za-z0-9!_-]{1,180}$",
                "help": "Use the Microsoft Graph driveItem ID of a DOCX document in the signed-in user's drive."
            }
        ],
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "millionverifier": {
        "api": {
            "type": "actions",
            "url": "https://developer.millionverifier.com/#operation/api-credits"
        },
        "credentialLabels": {}
    },
    "mindbody": {
        "api": {
            "type": "actions",
            "base_url": "https://mb-api.mindbodyonline.com/push/api/v1",
            "headers": {
                "User-Agent": "{application_name}"
            },
            "accepts": [
                {
                    "credential": "developer_key",
                    "send": {
                        "header": "API-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /subscriptions/{subscription_id}",
                "response_fields": [
                    "subscriptionId",
                    "status"
                ]
            },
            "actions": [
                {
                    "name": "get_subscription",
                    "request": "GET /subscriptions/{subscription_id}",
                    "summary": "Read the status and configuration for the selected webhook subscription."
                }
            ]
        },
        "settings": [
            {
                "id": "subscription_id",
                "label": "Webhook subscription ID",
                "placeholder": "0b2f2a18-5003-4d4e-a793-d16c95f72496",
                "pattern": "^[A-Fa-f0-9]{8}-(?:[A-Fa-f0-9]{4}-){3}[A-Fa-f0-9]{12}$",
                "help": "Enter the identifier of a subscription already created by this developer account."
            },
            {
                "id": "application_name",
                "label": "Application name",
                "placeholder": "Example App",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9 ._/-]{0,79}$",
                "help": "Enter the application name registered in the Mindbody developer portal."
            }
        ],
        "credentialLabels": {
            "developer_key": "Mindbody developer API key"
        }
    },
    "mindee": {
        "api": {
            "type": "actions",
            "base_url": "https://api-v2.mindee.net",
            "url": "https://docs.mindee.com/integrations/api-reference",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "{key}"
                    }
                }
            ],
            "check": {
                "request": "GET /v2/search/models?page=1&per_page=1",
                "expect": {
                    "pagination.page": 1,
                    "pagination.per_page": 1
                },
                "response_fields": [
                    "models"
                ]
            },
            "actions": [
                {
                    "name": "get_job_status",
                    "request": "GET /v2/jobs/{job_id}?redirect=false",
                    "summary": "Read the status of one existing inference job without following its redirect to the processed result.",
                    "input": {
                        "job_id": {
                            "type": "string",
                            "required": true,
                            "description": "UUID v4 of an existing Mindee V2 job."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Mindee V2 API key"
        }
    },
    "miro": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/miroapp/api-clients/main/packages/generator/spec.json",
            "document_operations": [
                "listUsers"
            ],
            "base_url": "https://api.miro.com",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/oauth-token",
                "account": "{user.name}"
            }
        },
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "missive": {
        "api": {
            "type": "actions",
            "url": "https://missiveapp.com/docs/developers/rest-api/endpoints#list-organizations",
            "base_url": "https://public.missiveapp.com",
            "accepts": [
                {
                    "credential": "user_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/organizations?limit=1",
                "response_fields": [
                    "organizations"
                ]
            },
            "actions": [
                {
                    "name": "list_first_organization",
                    "request": "GET /v1/organizations?limit=1",
                    "summary": "Read the ID and name of the first organization returned for the authenticated member."
                }
            ]
        },
        "credentialLabels": {
            "user_token": "Missive personal API token"
        }
    },
    "mollie": {
        "api": {
            "type": "actions",
            "base_url": "https://api.mollie.com/v2",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ],
            "check": {
                "request": "GET /profiles/{profile_id}",
                "expect": {
                    "resource": "profile"
                },
                "response_fields": [
                    "id",
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_profile",
                    "request": "GET /profiles/{profile_id}",
                    "summary": "Read the selected website profile, including its ID, name, and business contact details."
                }
            ]
        },
        "settings": [
            {
                "id": "profile_id",
                "label": "Mollie website profile ID",
                "placeholder": "pfl_fixture",
                "pattern": "^pfl_[A-Za-z0-9]{1,28}$",
                "help": "Enter a live profile ID beginning with pfl_ followed by letters and digits. The profile must belong to the connected merchant account."
            }
        ],
        "credentialLabels": {}
    },
    "monday": {
        "api": {
            "type": "graphql",
            "url": "https://api.monday.com/v2",
            "headers": {
                "API-Version": "2026-10"
            },
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "{token}"
                    }
                }
            ]
        },
        "credentialLabels": {
            "api_token": "Personal API token"
        }
    },
    "mural": {
        "api": {
            "type": "actions",
            "url": "https://developers.mural.co/public/reference/getcurrentmember",
            "base_url": "https://app.mural.co/api/public/v1",
            "accepts": [
                {
                    "credential": "user_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /users/me",
                "expect": {
                    "value.type": "member"
                },
                "response_fields": [
                    "value.id"
                ],
                "account": "{value.id}"
            }
        },
        "credentialLabels": {
            "user_token": "Mural OAuth user access token"
        }
    },
    "mux": {
        "api": {
            "type": "actions",
            "base_url": "https://api.mux.com",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "basic": {
                            "username": "{token_id}",
                            "password": "{token_secret}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /system/v1/whoami",
                "account": "{data.organization_name}"
            },
            "actions": [
                {
                    "name": "whoami",
                    "request": "GET /system/v1/whoami",
                    "summary": "Retrieve information about the current access token, including its organization and environment."
                },
                {
                    "name": "list_webhooks",
                    "request": "GET /system/v1/webhooks",
                    "summary": "List the webhooks of the environment."
                },
                {
                    "name": "create_webhook",
                    "request": "POST /system/v1/webhooks",
                    "summary": "Create a webhook with an address. Needs System write permission; the signing_secret is returned only in this answer.",
                    "input": {
                        "address": {
                            "type": "string",
                            "required": true,
                            "description": "The URL where Mux should send webhook notifications. Must be unique among the environment's webhooks."
                        }
                    }
                },
                {
                    "name": "get_webhook",
                    "request": "GET /system/v1/webhooks/{WEBHOOK_ID}",
                    "summary": "Retrieve a webhook."
                },
                {
                    "name": "update_webhook",
                    "request": "PATCH /system/v1/webhooks/{WEBHOOK_ID}",
                    "summary": "Update a webhook.",
                    "input": {
                        "address": {
                            "type": "string",
                            "description": "The URL where Mux should send webhook notifications. Must be unique among the environment's webhooks."
                        },
                        "enabled": {
                            "type": "boolean",
                            "description": "Whether Mux attempts to deliver notifications to this webhook."
                        }
                    }
                },
                {
                    "name": "delete_webhook",
                    "request": "DELETE /system/v1/webhooks/{WEBHOOK_ID}",
                    "summary": "Delete a webhook.",
                    "input": {}
                }
            ]
        },
        "credentialLabels": {}
    },
    "netlify": {
        "api": {
            "type": "openapi",
            "description": "https://open-api.netlify.com/swagger.json",
            "document_base_url": "https://api.netlify.com/api/v1",
            "document_operations": [
                "getCurrentUser"
            ],
            "base_url": "https://api.netlify.com",
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v1/sites"
            }
        },
        "credentialLabels": {
            "token": "Personal access token"
        }
    },
    "netsuite": {
        "api": {
            "type": "actions",
            "base_url": "https://{account}.suitetalk.api.netsuite.com/services/rest/record/v1",
            "headers": {
                "Accept": "application/schema+json"
            },
            "accepts": [
                {
                    "credential": "rest_app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /metadata-catalog/customer",
                "expect": {
                    "type": "object"
                },
                "response_fields": [
                    "properties"
                ]
            },
            "actions": [
                {
                    "name": "get_customer_record_schema",
                    "request": "GET /metadata-catalog/customer",
                    "summary": "Read the JSON Schema for the customer record type, including field names, types, and links. This reads schema metadata without retrieving customer records or expanding links."
                }
            ]
        },
        "settings": [
            {
                "id": "account",
                "label": "SuiteTalk host prefix",
                "placeholder": "123456-sb1",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Copy the part before .suitetalk.api.netsuite.com from the SuiteTalk URL in Company Information, then Company URLs. Use the discovery value for the intended production or sandbox account."
            }
        ],
        "credentialLabels": {}
    },
    "neverbounce": {
        "api": {
            "type": "actions",
            "url": "https://developers.neverbounce.com/reference/account-info"
        },
        "credentialLabels": {}
    },
    "new-relic": {
        "api": {
            "type": "graphql",
            "base_url": "https://{region.api}",
            "url": "https://api.newrelic.com/graphql",
            "accepts": [
                {
                    "credential": "user_key",
                    "send": {
                        "header": "Api-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "POST /graphql",
                "body": {
                    "query": "{ actor { user { id } } }"
                },
                "account": "{data.actor.user.id}",
                "response_fields": [
                    "data.actor.user.id"
                ]
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "New Relic account region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "US data center",
                        "hosts": {
                            "api": "api.newrelic.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "European data center",
                        "hosts": {
                            "api": "api.eu.newrelic.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "jp",
                        "label": "Japan data center",
                        "hosts": {
                            "api": "api.jp.newrelic.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentialLabels": {
            "user_key": "New Relic user API key"
        }
    },
    "nocodb": {
        "api": {
            "type": "openapi",
            "description": "https://nocodb.com/apis/v3/swagger-v3.json",
            "document_operations": [
                "db_data_table_row_list"
            ],
            "base_url": "https://app.nocodb.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "xc-token",
                        "value": "{key}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v3/data/{base_id}/{table_id}/records?pageSize=1",
                "response_fields": [
                    "records"
                ]
            },
            "actions": [
                {
                    "name": "list_one_record",
                    "request": "GET /api/v3/data/{base_id}/{table_id}/records?pageSize=1",
                    "summary": "Read up to one record from the selected NocoDB table."
                }
            ]
        },
        "settings": [
            {
                "id": "base_id",
                "label": "NocoDB base ID",
                "placeholder": "pfixture",
                "pattern": "^p_?[A-Za-z0-9]{1,63}$",
                "help": "Copy the base ID starting with p from the table URL."
            },
            {
                "id": "table_id",
                "label": "NocoDB table ID",
                "placeholder": "mfixture",
                "pattern": "^m[A-Za-z0-9]{1,63}$",
                "help": "Copy the table ID starting with m from the table URL."
            }
        ],
        "credentialLabels": {
            "api_key": "NocoDB API token"
        }
    },
    "notion": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/makenotion/notion-mcp-server/9a8a94cdfaaaac98fa5a7023ad76257bbd26ed3e/scripts/notion-openapi.json",
            "base_url": "https://api.notion.com",
            "headers": {
                "Notion-Version": "2025-09-03"
            },
            "reads": [
                "post-search",
                "query-data-source"
            ],
            "accepts": [
                {
                    "credential": "integration_secret",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/users/me",
                "account": "{name}"
            }
        },
        "credentialLabels": {
            "integration_secret": "Internal integration secret"
        }
    },
    "npm": {
        "api": {
            "type": "actions",
            "base_url": "https://registry.npmjs.org",
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /-/whoami",
                "account": "{username}",
                "response_fields": [
                    "username"
                ]
            },
            "actions": [
                {
                    "name": "get_token_owner",
                    "request": "GET /-/whoami",
                    "summary": "Read the npm username associated with the supplied token."
                }
            ]
        },
        "credentialLabels": {
            "token": "npm granular access token"
        }
    },
    "odoo": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "headers": {
                "Content-Type": "application/json",
                "X-Odoo-Database": "{database}"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "POST /json/2/res.users/context_get",
                "account": "{uid}"
            },
            "actions": [
                {
                    "name": "find_one_contact_by_name",
                    "request": "POST /json/2/res.partner/name_search",
                    "summary": "Find up to one matching contact by display name and return its database-local ID and display name.",
                    "input": {
                        "name": {
                            "type": "string",
                            "in": "body",
                            "description": "Contact display name to search for.",
                            "required": true
                        },
                        "limit": {
                            "type": "integer",
                            "in": "body",
                            "description": "Maximum number of contacts to return.",
                            "required": true,
                            "enum": [
                                1
                            ]
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Odoo deployment hostname",
                "placeholder": "company.odoo.com",
                "help": "Enter the hostname of your Odoo HTTPS deployment without the scheme, port, or path.",
                "host": {
                    "owner_named": true
                }
            },
            {
                "id": "database",
                "label": "Odoo database name",
                "placeholder": "company-db",
                "help": "Enter the exact database name on the configured deployment. Requests use it for X-Odoo-Database routing."
            }
        ],
        "credentialLabels": {
            "api_key": "Odoo External JSON-2 API key"
        }
    },
    "okta": {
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
        "credentialLabels": {
            "api_token": "Okta API token"
        }
    },
    "ollama": {
        "api": {
            "type": "actions",
            "url": "https://docs.ollama.com/api/balance",
            "base_url": "https://ollama.com/api",
            "accepts": [
                {
                    "credential": "cloud_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /balance",
                "response_fields": [
                    "included",
                    "purchased.balance_usd"
                ]
            },
            "actions": [
                {
                    "name": "get_cloud_balance",
                    "request": "GET /balance",
                    "summary": "Read the current cloud credit balances for the authorized account or team."
                }
            ]
        },
        "credentialLabels": {
            "cloud_key": "Ollama Cloud API key"
        }
    },
    "omnisend": {
        "api": {
            "type": "actions",
            "base_url": "https://api.omnisend.com/api",
            "headers": {
                "Omnisend-Version": "2026-03-15"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Omnisend-API-Key {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /segments?limit=1",
                "response_fields": [
                    "segments",
                    "paging"
                ]
            },
            "actions": [
                {
                    "name": "list_first_segment",
                    "request": "GET /segments?limit=1",
                    "summary": "Read the first segment in the selected brand and its pagination metadata."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Omnisend segments API key"
        }
    },
    "onedrive": {
        "api": {
            "type": "actions",
            "base_url": "https://graph.microsoft.com",
            "accepts": [
                {
                    "credential": "entra_app"
                }
            ],
            "check": {
                "request": "GET /v1.0/me",
                "account": "{userPrincipalName}"
            },
            "actions": [
                {
                    "name": "list_root_children",
                    "request": "GET /v1.0/me/drive/root/children",
                    "summary": "List the files and folders in the root of the signed-in person's OneDrive (200 per page; follow @odata.nextLink)."
                },
                {
                    "name": "list_children",
                    "request": "GET /v1.0/me/drive/items/{item-id}/children",
                    "summary": "List the children of a folder, given its item id. Only items with a folder or package facet have children."
                },
                {
                    "name": "get_item",
                    "request": "GET /v1.0/me/drive/items/{item-id}",
                    "summary": "Get the metadata of a file or folder by item id."
                },
                {
                    "name": "search",
                    "request": "GET /v1.0/me/drive/root/search(q='{search-text}')",
                    "summary": "Search the signed-in person's drive by file name, metadata or content."
                },
                {
                    "name": "create_folder_in_root",
                    "request": "POST /v1.0/me/drive/root/children",
                    "summary": "Create a folder in the root of the drive. The body is a driveItem such as name, an empty folder object and @microsoft.graph.conflictBehavior.",
                    "input": {
                        "name": {
                            "type": "string",
                            "required": true,
                            "description": "The name of the new folder."
                        },
                        "folder": {
                            "type": "object",
                            "required": true,
                            "description": "An empty folder object, which makes the item a folder."
                        },
                        "@microsoft.graph.conflictBehavior": {
                            "type": "string",
                            "description": "What to do when an item with the same name exists."
                        }
                    }
                },
                {
                    "name": "create_folder",
                    "request": "POST /v1.0/me/drive/items/{parent-item-id}/children",
                    "summary": "Create a folder under a parent item. The body is a driveItem such as name, an empty folder object and @microsoft.graph.conflictBehavior.",
                    "input": {
                        "name": {
                            "type": "string",
                            "required": true,
                            "description": "The name of the new folder."
                        },
                        "folder": {
                            "type": "object",
                            "required": true,
                            "description": "An empty folder object, which makes the item a folder."
                        },
                        "@microsoft.graph.conflictBehavior": {
                            "type": "string",
                            "description": "What to do when an item with the same name exists."
                        }
                    }
                },
                {
                    "name": "delete_item",
                    "request": "DELETE /v1.0/me/drive/items/{item-id}",
                    "summary": "Delete an item. It goes to the recycle bin; the answer is 204 with no body.",
                    "input": {}
                },
                {
                    "name": "create_sharing_link",
                    "request": "POST /v1.0/me/drive/items/{item-id}/createLink",
                    "summary": "Create a sharing link. The body holds type (view, edit or embed) and optionally scope (anonymous, organization or users).",
                    "input": {
                        "type": {
                            "type": "string",
                            "required": true,
                            "description": "The kind of link.",
                            "enum": [
                                "view",
                                "edit",
                                "embed"
                            ]
                        },
                        "scope": {
                            "type": "string",
                            "description": "Who the link works for.",
                            "enum": [
                                "anonymous",
                                "organization",
                                "users"
                            ]
                        }
                    }
                }
            ]
        },
        "credentialLabels": {}
    },
    "onelogin": {
        "api": {
            "type": "actions",
            "url": "https://developers.onelogin.com/api-docs/2/roles/get-role/",
            "base_url": "https://{tenant}.onelogin.com/api/2",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /roles/{role_id}",
                "response_fields": [
                    "id",
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_role",
                    "request": "GET /roles/{role_id}",
                    "response_media_type": "application/json",
                    "summary": "Read the selected OneLogin role's base object."
                }
            ]
        },
        "settings": [
            {
                "id": "tenant",
                "label": "OneLogin subdomain",
                "placeholder": "my-company",
                "pattern": "^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$",
                "help": "Use the subdomain from your tenant's onelogin.com sign-in address."
            },
            {
                "id": "role_id",
                "label": "OneLogin role ID",
                "placeholder": "123",
                "pattern": "^[1-9][0-9]*$",
                "help": "Use the ID of one existing role in this tenant."
            }
        ],
        "credentialLabels": {
            "access_token": "OneLogin API bearer token"
        }
    },
    "onepassword": {
        "api": {
            "type": "actions",
            "url": "https://www.1password.dev/connect/api-reference"
        },
        "credentialLabels": {}
    },
    "onesignal": {
        "api": {
            "type": "actions",
            "url": "https://documentation.onesignal.com/reference/view-templates",
            "base_url": "https://api.onesignal.com",
            "headers": {
                "Content-Type": "application/json; charset=utf-8"
            },
            "accepts": [
                {
                    "credential": "app_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Key {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /templates?app_id={app_id}&limit=1",
                "response_fields": [
                    "templates",
                    "limit",
                    "offset",
                    "total_count"
                ]
            },
            "actions": [
                {
                    "name": "list_first_template",
                    "request": "GET /templates?app_id={app_id}&limit=1",
                    "summary": "Read the first template's ID, name and timestamps for the selected app."
                }
            ]
        },
        "settings": [
            {
                "id": "app_id",
                "label": "OneSignal App ID",
                "help": "Copy the App ID from Settings, then Keys & IDs in the same app as the key.",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-4[A-Fa-f0-9]{3}-[89AaBb][A-Fa-f0-9]{3}-[A-Fa-f0-9]{12}$"
            }
        ],
        "credentialLabels": {
            "app_key": "OneSignal App API key"
        }
    },
    "onfleet": {
        "api": {
            "type": "actions",
            "url": "https://docs.onfleet.com/reference/introduction",
            "base_url": "https://onfleet.com/api/v2",
            "accepts": [
                {
                    "credential": "organization_key",
                    "send": {
                        "basic": {
                            "username": "{token}",
                            "password": ""
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /organization",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "get_organization",
                    "request": "GET /organization",
                    "summary": "Read the organization associated with the supplied API key."
                }
            ]
        },
        "credentialLabels": {
            "organization_key": "Onfleet organization API key"
        }
    },
    "opsgenie": {
        "api": {
            "type": "actions",
            "base_url": "https://api.opsgenie.com/v2",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "GenieKey {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /account",
                "response_fields": [
                    "data.name",
                    "data.userCount"
                ]
            },
            "actions": [
                {
                    "name": "read_account",
                    "request": "GET /account",
                    "summary": "Read account and plan information for the current Opsgenie API key."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "API key"
        }
    },
    "oracle-fusion-cloud": {
        "api": {
            "type": "actions",
            "url": "https://docs.oracle.com/en/cloud/saas/applications-common/26d/farca/Access_Metadata.html"
        },
        "credentialLabels": {}
    },
    "otter": {
        "api": {
            "type": "actions",
            "base_url": "https://api.otter.ai/v1",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /workspace",
                "account": "{data.id}",
                "response_fields": [
                    "data.id"
                ]
            },
            "actions": [
                {
                    "name": "get_workspace",
                    "request": "GET /workspace",
                    "summary": "Read the workspace associated with the access token."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "outlook": {
        "api": {
            "type": "actions",
            "base_url": "https://graph.microsoft.com",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ],
            "check": {
                "request": "GET /v1.0/me",
                "account": "{userPrincipalName}"
            },
            "actions": [
                {
                    "name": "list_messages",
                    "request": "GET /v1.0/me/messages",
                    "summary": "List messages in the signed-in user's mailbox. Takes OData query parameters such as $top (1 to 1000, default 10), $select, $filter and $orderby; follow @odata.nextLink for the next page."
                },
                {
                    "name": "get_message",
                    "request": "GET /v1.0/me/messages/{id}",
                    "summary": "Get one message by its id. $select limits the properties returned."
                },
                {
                    "name": "send_mail",
                    "request": "POST /v1.0/me/sendMail",
                    "summary": "Send a message as the signed-in user. The body holds message (required) and optionally saveToSentItems; answers 202 with no body.",
                    "input": {
                        "message": {
                            "type": "object",
                            "required": true,
                            "description": "The message to send."
                        },
                        "saveToSentItems": {
                            "type": "boolean",
                            "description": "Whether to save the message in Sent Items."
                        }
                    }
                },
                {
                    "name": "reply_to_message",
                    "request": "POST /v1.0/me/messages/{id}/reply",
                    "summary": "Reply to the sender of a message. The body holds comment, or a message with the body, but not both; answers 202 with no body and saves the reply in Sent Items.",
                    "input": {
                        "comment": {
                            "type": "string",
                            "description": "A comment to include. Give comment or message, not both."
                        },
                        "message": {
                            "type": "object",
                            "description": "A message holding the body of the reply. Give comment or message, not both."
                        }
                    }
                },
                {
                    "name": "list_events",
                    "request": "GET /v1.0/me/events",
                    "summary": "List events in the signed-in user's default calendar, as single instances and series masters, not expanded occurrences. Takes OData query parameters."
                },
                {
                    "name": "list_calendar_view",
                    "request": "GET /v1.0/me/calendar/calendarView?startDateTime={startDateTime}&endDateTime={endDateTime}",
                    "summary": "List the events, including occurrences of recurring ones, between two ISO 8601 times. A time with no offset is read as UTC."
                },
                {
                    "name": "create_event",
                    "request": "POST /v1.0/me/events",
                    "summary": "Create an event in the default calendar. The body holds subject, body, start and end (each a dateTime and timeZone), location and attendees; answers 201 with the event.",
                    "input": {
                        "subject": {
                            "type": "string",
                            "description": "The subject of the event."
                        },
                        "body": {
                            "type": "object",
                            "description": "The body of the event."
                        },
                        "start": {
                            "type": "object",
                            "description": "The start, as a dateTime and a timeZone."
                        },
                        "end": {
                            "type": "object",
                            "description": "The end, as a dateTime and a timeZone."
                        },
                        "location": {
                            "type": "object",
                            "description": "The location of the event."
                        },
                        "attendees": {
                            "type": "array",
                            "description": "The attendees of the event."
                        }
                    }
                },
                {
                    "name": "update_event",
                    "request": "PATCH /v1.0/me/events/{id}",
                    "summary": "Change an event. The body holds only the properties to change, such as subject, start, end, attendees, location, body or showAs; answers 200 with the event.",
                    "input": {
                        "subject": {
                            "type": "string",
                            "description": "The subject of the event."
                        },
                        "body": {
                            "type": "object",
                            "description": "The body of the event."
                        },
                        "start": {
                            "type": "object",
                            "description": "The start, as a dateTime and a timeZone."
                        },
                        "end": {
                            "type": "object",
                            "description": "The end, as a dateTime and a timeZone."
                        },
                        "location": {
                            "type": "object",
                            "description": "The location of the event."
                        },
                        "attendees": {
                            "type": "array",
                            "description": "The attendees of the event."
                        },
                        "showAs": {
                            "type": "string",
                            "description": "The status to show for the event."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {}
    },
    "paddle": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/PaddleHQ/paddle-openapi/main/v1/openapi.yaml",
            "document_operations": [
                "get_api_root"
            ],
            "base_url": "https://api.paddle.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /",
                "account": "{data.caller.account.name}"
            },
            "refused": [
                {
                    "status": 403
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Paddle API key"
        }
    },
    "pagerduty": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/PagerDuty/api-schema/main/reference/REST/openapiv3.json",
            "document_operations": [
                "listTags"
            ],
            "base_url": "https://api.{host}",
            "headers": {
                "Accept": "application/vnd.pagerduty+json;version=2"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Token token={token}"
                    }
                },
                {
                    "credential": "incident_read_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Token token={token}"
                    }
                }
            ],
            "check": {
                "request": "GET /abilities"
            }
        },
        "settings": [
            {
                "id": "host",
                "label": "PagerDuty service region",
                "placeholder": "pagerduty.com",
                "pattern": "^(?:eu\\.)?pagerduty\\.com$",
                "help": "Enter pagerduty.com if your PagerDuty account is in the US service region, or eu.pagerduty.com if it is in the EU service region. EU-based accounts have eu in their web address, such as your-subdomain.eu.pagerduty.com.",
                "host": {
                    "suffixes": [
                        "pagerduty.com",
                        "eu.pagerduty.com"
                    ]
                }
            }
        ],
        "credentialLabels": {
            "api_key": "REST API key",
            "incident_read_key": "PagerDuty read-only account REST API key"
        }
    },
    "pandadoc": {
        "api": {
            "type": "actions",
            "base_url": "https://{region.api}/public/v1",
            "url": "https://developers.pandadoc.com/reference/details-current-member",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "API-Key {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /members/current",
                "account": "{user_id}",
                "response_fields": [
                    "user_id",
                    "membership_id"
                ]
            },
            "actions": [
                {
                    "name": "get_current_member",
                    "request": "GET /members/current",
                    "response_media_type": "application/json",
                    "summary": "Read one profile for the API key owner, including member and user IDs, name, email, active workspace, role, license, account status, email verification, and timestamps."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "PandaDoc region",
                "help": "Select the region where your PandaDoc account is hosted. Choose Europe if you sign in at app.pandadoc.eu.",
                "choices": [
                    {
                        "value": "global",
                        "label": "Global",
                        "hosts": {
                            "api": "api.pandadoc.com",
                            "mcp": "mcp.pandadoc.com"
                        },
                        "surfaces": [
                            "api",
                            "mcp"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "Europe",
                        "hosts": {
                            "api": "api.pandadoc.eu",
                            "mcp": "mcp.pandadoc.eu"
                        },
                        "surfaces": [
                            "api",
                            "mcp"
                        ]
                    }
                ]
            }
        ],
        "credentialLabels": {
            "api_key": "PandaDoc API key"
        }
    },
    "paperform": {
        "api": {
            "type": "actions",
            "url": "https://paperform.readme.io/reference/listforms",
            "base_url": "https://{region.api}/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /forms?limit=1&skip=0",
                "expect": {
                    "status": "ok",
                    "limit": 1,
                    "skip": 0
                },
                "response_fields": [
                    "results.forms",
                    "total",
                    "has_more"
                ]
            },
            "actions": [
                {
                    "name": "list_first_form",
                    "request": "GET /forms?limit=1&skip=0",
                    "response_media_type": "application/json",
                    "summary": "Read metadata for at most one form accessible to the key owner. The receipt can include ID, title, description, slugs, space ID, links, live status, tags, timestamps, account time zone, aggregate submission count, and pagination."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Paperform API region",
                "help": "Select your Paperform region. Australia and Europe are secondary Enterprise regions.",
                "choices": [
                    {
                        "value": "global",
                        "label": "Global",
                        "hosts": {
                            "api": "api.paperform.co"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "au",
                        "label": "Australia (Enterprise)",
                        "hosts": {
                            "api": "api.au.paperform.co"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "Europe (Enterprise)",
                        "hosts": {
                            "api": "api.eu.paperform.co"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentialLabels": {
            "api_key": "Paperform API access token"
        }
    },
    "parallel": {
        "api": {
            "type": "actions",
            "base_url": "https://api.parallel.ai/account/service/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "account_oauth",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /balance",
                "expect": {
                    "will_invoice": [
                        true,
                        false
                    ]
                },
                "response_fields": [
                    "org_id",
                    "credit_balance_cents",
                    "pending_debit_balance_cents"
                ],
                "account": "{org_id}"
            },
            "actions": [
                {
                    "name": "get_organization_balance",
                    "request": "GET /balance",
                    "summary": "Read the authenticated organization's ID, available and pending prepaid balances in cents, and whether it is invoiced."
                }
            ]
        },
        "credentialLabels": {}
    },
    "pardot": {
        "api": {
            "type": "actions",
            "base_url": "https://pi.pardot.com/api/v5",
            "headers": {
                "Pardot-Business-Unit-Id": "{business_unit_id}"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /objects/campaigns/{campaign_id}?fields=id,name",
                "response_fields": [
                    "id",
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_campaign",
                    "request": "GET /objects/campaigns/{campaign_id}?fields=id,name",
                    "summary": "Get the ID and name of the selected Account Engagement campaign."
                }
            ]
        },
        "settings": [
            {
                "id": "business_unit_id",
                "label": "Account Engagement business unit ID",
                "placeholder": "0Uv000000000001AAA",
                "pattern": "^[A-Za-z0-9]{18}$",
                "help": "Copy the business unit ID from Salesforce Setup in the intended production org."
            },
            {
                "id": "campaign_id",
                "label": "Account Engagement campaign ID",
                "placeholder": "123",
                "pattern": "^[0-9]{1,20}$",
                "help": "Enter the numeric campaign ID from the selected Account Engagement business unit."
            }
        ],
        "credentialLabels": {
            "access_token": "Salesforce OAuth access token"
        }
    },
    "patreon": {
        "api": {
            "type": "actions",
            "base_url": "https://www.patreon.com/api/oauth2/v2",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /identity",
                "account": "{data.id}",
                "response_fields": [
                    "data.id"
                ]
            },
            "actions": [
                {
                    "name": "read_identity",
                    "request": "GET /identity",
                    "summary": "Read the identity of the current Patreon user."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "paypal": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/notifications_webhooks_v1.json",
            "more_descriptions": [
                "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/checkout_orders_v2.json",
                "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/payments_payment_v2.json",
                "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/shipping_shipment_tracking_v1.json",
                "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/catalogs_products_v1.json",
                "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/customer_disputes_v1.json",
                "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/invoicing_v2.json",
                "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/customer_partner_referrals_v2.json",
                "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/payment-experience_web_experience_profiles_v1.json",
                "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/vault_payment_tokens_v3.json",
                "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/payments_payouts_batch_v1.json",
                "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/billing_subscriptions_v1.json",
                "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/reporting_transactions_v1.json"
            ],
            "base_url": "https://api-m.paypal.com",
            "accepts": [
                {
                    "credential": "app"
                }
            ],
            "check": {
                "request": "GET /v1/notifications/webhooks"
            }
        },
        "credentialLabels": {}
    },
    "pdfco": {
        "api": {
            "type": "actions",
            "base_url": "https://api.pdf.co/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "x-api-key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /account/credit/balance",
                "response_fields": [
                    "remainingCredits"
                ]
            },
            "actions": [
                {
                    "name": "get_credit_balance",
                    "request": "GET /account/credit/balance",
                    "summary": "Read the remaining credits for the API key."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "API key"
        }
    },
    "pendo": {
        "api": {
            "type": "actions",
            "base_url": "https://{region.api}/api/v1",
            "accepts": [
                {
                    "credential": "integration_key",
                    "send": {
                        "header": "x-pendo-integration-key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /segment/{segment_id}",
                "response_fields": [
                    "id",
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_segment",
                    "request": "GET /segment/{segment_id}",
                    "summary": "Read the selected Pendo segment and its configuration."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Pendo environment",
                "help": "Choose the hostname you use to sign in to the Pendo subscription.",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "app.pendo.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "app.eu.pendo.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "us1",
                        "label": "US1",
                        "hosts": {
                            "api": "us1.app.pendo.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "jpn",
                        "label": "Japan",
                        "hosts": {
                            "api": "app.jpn.pendo.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "au",
                        "label": "Australia",
                        "hosts": {
                            "api": "app.au.pendo.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            },
            {
                "id": "segment_id",
                "label": "Segment ID",
                "placeholder": "fixture-segment",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "Copy the ID of a shared segment from its Pendo URL."
            }
        ],
        "credentialLabels": {
            "integration_key": "Pendo read-only integration key"
        }
    },
    "people-data-labs": {
        "api": {
            "type": "actions",
            "base_url": "https://api.peopledatalabs.com/v5",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "x-api-key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /company/clean?website=peopledatalabs.com",
                "response_fields": [
                    "id",
                    "website"
                ],
                "expect": {
                    "status": 200,
                    "website": "peopledatalabs.com"
                }
            }
        },
        "credentialLabels": {
            "api_key": "API key"
        }
    },
    "perplexity": {
        "api": {
            "type": "actions",
            "base_url": "https://api.perplexity.ai",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /orchestrator/v1/models",
                "response_type": "object",
                "response_fields": [
                    "data.0.id"
                ],
                "expect": {
                    "object": "list",
                    "data.0.object": "model"
                }
            },
            "actions": [
                {
                    "name": "search",
                    "request": "POST /search",
                    "summary": "Search the web. Successful requests incur Perplexity Search API charges.",
                    "input": {
                        "query": {
                            "type": "string",
                            "required": true,
                            "description": "Search query."
                        },
                        "max_results": {
                            "type": "integer",
                            "enum": [
                                1,
                                2,
                                3,
                                4,
                                5,
                                6,
                                7,
                                8,
                                9,
                                10,
                                11,
                                12,
                                13,
                                14,
                                15,
                                16,
                                17,
                                18,
                                19,
                                20
                            ],
                            "description": "Maximum number of results. Defaults to ten."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Perplexity API key"
        }
    },
    "persona": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/persona-id/persona-openapi/main/2026-09-29/openapi-bundled.yaml",
            "document_base_url": "https://api.withpersona.com/api/v1",
            "document_operations": [
                "retrieve_an_account_type"
            ],
            "base_url": "https://api.withpersona.com",
            "headers": {
                "Persona-Version": "2026-09-29",
                "Key-Inflection": "kebab"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v1/api-keys"
            }
        },
        "credentialLabels": {
            "api_key": "Persona API key"
        }
    },
    "personio": {
        "api": {
            "type": "actions",
            "base_url": "https://api.personio.de/v2",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /persons?limit=1",
                "response_fields": [
                    "_data"
                ]
            },
            "actions": [
                {
                    "name": "read_first_person",
                    "request": "GET /persons?limit=1",
                    "summary": "Read one person within the token's Personio permissions."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "phantombuster": {
        "api": {
            "type": "actions",
            "url": "https://hub.phantombuster.com/reference",
            "base_url": "https://api.phantombuster.com/api/v2",
            "accepts": [
                {
                    "credential": "workspace_key",
                    "send": {
                        "header": "X-Phantombuster-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /orgs/fetch-resources",
                "response_fields": [
                    "agentCount",
                    "dailyExecutionTime"
                ]
            },
            "actions": [
                {
                    "name": "read_workspace_usage",
                    "request": "GET /orgs/fetch-resources",
                    "summary": "Read resource limits and usage for the connected workspace."
                }
            ]
        },
        "credentialLabels": {
            "workspace_key": "PhantomBuster workspace API key"
        }
    },
    "pinecone": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/pinecone-io/pinecone-api/refs/heads/main/2026-07/db_control_2026-07.oas.yaml",
            "document_operations": [
                "list_indexes"
            ],
            "base_url": "https://api.pinecone.io",
            "headers": {
                "X-Pinecone-Api-Version": "2026-07"
            },
            "accepts": [
                {
                    "credential": "control_plane_key",
                    "send": {
                        "header": "Api-Key",
                        "value": "{api_key}"
                    }
                }
            ],
            "check": {
                "request": "GET /indexes/{index_name}",
                "response_fields": [
                    "name",
                    "host"
                ]
            },
            "actions": [
                {
                    "name": "describe_index",
                    "request": "GET /indexes/{index_name}",
                    "summary": "Read the existing index's host and configuration."
                }
            ]
        },
        "settings": [
            {
                "id": "index_name",
                "label": "Existing index name",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,43}[a-z0-9])?$"
            }
        ],
        "credentialLabels": {
            "control_plane_key": "Pinecone ControlPlaneViewer key"
        }
    },
    "pinterest": {
        "api": {
            "type": "actions",
            "base_url": "https://api.pinterest.com/v5",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /user_account",
                "account": "{username}",
                "response_fields": [
                    "username"
                ]
            },
            "actions": [
                {
                    "name": "read_user_account",
                    "request": "GET /user_account",
                    "summary": "Read the profile associated with the current Pinterest access token."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "pipedrive": {
        "api": {
            "type": "openapi",
            "description": "https://developers.pipedrive.com/docs/api/v1/openapi.yaml",
            "document_base_url": "https://{company}.pipedrive.com/api/v1",
            "document_operations": [
                "getCurrentUser"
            ],
            "base_url": "https://{company}.pipedrive.com",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "x-api-token",
                        "value": "{token}"
                    }
                },
                {
                    "credential": "app"
                }
            ],
            "check": {
                "request": "GET /api/v1/users/me"
            }
        },
        "settings": [
            {
                "id": "company",
                "label": "Pipedrive company domain",
                "placeholder": "mycompany",
                "help": "The first part of your Pipedrive address. If the address is https://mycompany.pipedrive.com, enter mycompany.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "credentialLabels": {
            "api_token": "Pipedrive API token"
        }
    },
    "plaid": {
        "api": {
            "type": "actions",
            "base_url": "https://production.plaid.com",
            "accepts": [
                {
                    "credential": "client",
                    "send": {
                        "header": "PLAID-SECRET",
                        "value": "{secret}",
                        "headers": {
                            "PLAID-CLIENT-ID": "{client_id}"
                        }
                    }
                }
            ],
            "check": {
                "request": "POST /institutions/get",
                "body": {
                    "count": 1,
                    "offset": 0,
                    "country_codes": [
                        "US"
                    ]
                },
                "response_fields": [
                    "institutions",
                    "request_id",
                    "total"
                ]
            }
        },
        "credentialLabels": {}
    },
    "plausible": {
        "api": {
            "type": "actions",
            "url": "https://plausible.io/docs/sites-api",
            "base_url": "https://plausible.io/api/v1",
            "accepts": [
                {
                    "credential": "sites_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /sites?limit=1",
                "response_fields": [
                    "sites",
                    "meta.limit"
                ]
            },
            "actions": [
                {
                    "name": "list_first_site",
                    "request": "GET /sites?limit=1",
                    "summary": "Read the first accessible site domain and timezone with the page metadata."
                }
            ]
        },
        "credentialLabels": {
            "sites_key": "Plausible Sites API key"
        }
    },
    "plivo": {
        "api": {
            "type": "actions",
            "base_url": "https://api.plivo.com/v1",
            "accepts": [
                {
                    "credential": "account",
                    "send": {
                        "basic": {
                            "username": "{auth_id}",
                            "password": "{token}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /Account/{auth_id}/",
                "account": "{auth_id}",
                "response_fields": [
                    "auth_id"
                ]
            },
            "actions": [
                {
                    "name": "read_account",
                    "request": "GET /Account/{auth_id}/",
                    "summary": "Read details of the configured Plivo account."
                }
            ]
        },
        "settings": [
            {
                "id": "auth_id",
                "label": "Account Auth ID",
                "placeholder": "fixtureAccount",
                "pattern": "^[A-Za-z0-9]{1,64}$",
                "help": "Use the Auth ID used as the credential username."
            }
        ],
        "credentialLabels": {}
    },
    "podio": {
        "api": {
            "type": "actions",
            "base_url": "https://api.podio.com",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "OAuth2 {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /user/status",
                "account": "{user.user_id}"
            },
            "actions": [
                {
                    "name": "get_organization",
                    "request": "GET /org/{org_id}",
                    "summary": "Read metadata about the selected organization.",
                    "input": {
                        "org_id": {
                            "type": "integer",
                            "required": true,
                            "description": "Podio organization ID."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Podio user access token"
        }
    },
    "polar": {
        "api": {
            "type": "openapi",
            "description": "https://polar.sh/docs/openapi/2026-10.openapi.json",
            "document_operations": [
                "organizations_list"
            ],
            "base_url": "https://api.polar.sh",
            "headers": {
                "Polar-Version": "2026-10"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/organizations/",
                "account": "{items.0.name}"
            }
        },
        "credentialLabels": {
            "access_token": "Organization access token"
        }
    },
    "posthog": {
        "api": {
            "type": "actions",
            "base_url": "https://{region}.posthog.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/users/@me/",
                "account": "{email}"
            },
            "actions": [
                {
                    "name": "get_current_user",
                    "request": "GET /api/users/@me/",
                    "summary": "Get the authenticated user (Retrieve users with @me as the uuid); needs the user:read scope."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "PostHog Cloud region",
                "placeholder": "us",
                "help": "Enter us for US Cloud (us.posthog.com) or eu for EU Cloud (eu.posthog.com). Self-hosted installations are not covered.",
                "pattern": "^(us|eu)$"
            }
        ],
        "credentialLabels": {
            "api_key": "Personal API key"
        }
    },
    "postmark": {
        "api": {
            "type": "actions",
            "base_url": "https://api.postmarkapp.com",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "server_token",
                    "send": {
                        "header": "X-Postmark-Server-Token",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /server",
                "account": "{Name}"
            },
            "actions": [
                {
                    "name": "get_server",
                    "request": "GET /server",
                    "summary": "Get the server the token belongs to, including its name."
                },
                {
                    "name": "list_webhooks",
                    "request": "GET /webhooks",
                    "summary": "List the webhooks on the server."
                },
                {
                    "name": "get_webhook",
                    "request": "GET /webhooks/{Id}",
                    "summary": "Get one webhook by its ID."
                },
                {
                    "name": "create_webhook",
                    "request": "POST /webhooks",
                    "summary": "Create a webhook with a Url, optional MessageStream, HttpAuth, HttpHeaders and Triggers.",
                    "input": {
                        "Url": {
                            "type": "string",
                            "required": true,
                            "description": "Your webhook URL."
                        },
                        "MessageStream": {
                            "type": "string",
                            "description": "The message stream the webhook is tied to; defaults to outbound if omitted."
                        },
                        "HttpAuth": {
                            "type": "object",
                            "description": "Custom HTTP Auth username and password pair, as Username and Password."
                        },
                        "HttpHeaders": {
                            "type": "array",
                            "description": "Custom HTTP header name and value pairs, each an object with Name and Value."
                        },
                        "Triggers": {
                            "type": "object",
                            "description": "The events to enable. Open (Enabled, PostFirstOpenOnly), Click (Enabled), Delivery (Enabled), Bounce (Enabled, IncludeContent), SpamComplaint (Enabled, IncludeContent) and SubscriptionChange (Enabled)."
                        },
                        "Verify": {
                            "type": "boolean",
                            "description": "Defaults to true. If true, the endpoint is tested against each enabled event before saving; if false, the webhook is saved unverified and receives no events until verified."
                        }
                    }
                },
                {
                    "name": "edit_webhook",
                    "request": "PUT /webhooks/{Id}",
                    "summary": "Edit a webhook.",
                    "input": {
                        "Url": {
                            "type": "string",
                            "description": "Your webhook URL."
                        },
                        "HttpAuth": {
                            "type": "object",
                            "description": "Custom HTTP Auth username and password pair to add, as Username and Password."
                        },
                        "HttpHeaders": {
                            "type": "array",
                            "description": "Custom HTTP header name and value pairs to add, each an object with Name and Value."
                        },
                        "Triggers": {
                            "type": "object",
                            "description": "The events to change, using the same sub-objects as on create; triggers not given stay unchanged."
                        },
                        "Verify": {
                            "type": "boolean",
                            "description": "Defaults to true. If true, the endpoint is tested against each enabled event before saving."
                        }
                    }
                },
                {
                    "name": "delete_webhook",
                    "request": "DELETE /webhooks/{Id}",
                    "summary": "Delete a webhook.",
                    "input": {}
                }
            ]
        },
        "credentialLabels": {
            "server_token": "Postmark server API token"
        }
    },
    "printful": {
        "api": {
            "type": "actions",
            "url": "https://developers.printful.com/docs/",
            "base_url": "https://api.printful.com",
            "accepts": [
                {
                    "credential": "private_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /stores/{store_id}",
                "expect": {
                    "code": 200
                },
                "response_fields": [
                    "result.id",
                    "result.type",
                    "result.name"
                ]
            },
            "actions": [
                {
                    "name": "get_store",
                    "request": "GET /stores/{store_id}",
                    "summary": "Read the selected store's ID, type and name."
                }
            ]
        },
        "settings": [
            {
                "id": "store_id",
                "label": "Printful store ID",
                "help": "Enter the numeric ID of the Printful store authorized by the token.",
                "placeholder": "123",
                "pattern": "^[1-9][0-9]{0,19}$"
            }
        ],
        "credentialLabels": {
            "private_token": "Printful private token"
        }
    },
    "productboard": {
        "api": {
            "type": "actions",
            "url": "https://developer.productboard.com/reference/getnoteconfiguration",
            "base_url": "https://api.productboard.com/v2",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "workspace_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /notes/configurations/textNote",
                "expect": {
                    "data.type": "textNote"
                },
                "response_fields": [
                    "data.fields"
                ]
            },
            "actions": [
                {
                    "name": "get_text_note_configuration",
                    "request": "GET /notes/configurations/textNote",
                    "summary": "Read the selected workspace's field and validation metadata for text notes.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "credentialLabels": {
            "workspace_token": "Productboard workspace API token"
        }
    },
    "pushbullet": {
        "api": {
            "type": "actions",
            "base_url": "https://api.pushbullet.com/v2",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Access-Token",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /users/me",
                "account": "{iden}"
            },
            "actions": [
                {
                    "name": "list_channel_subscriptions",
                    "request": "GET /subscriptions?active=true&limit=5",
                    "summary": "Read up to five active channel subscriptions for the current user."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Pushbullet access token"
        }
    },
    "pushover": {
        "api": {
            "type": "actions",
            "body": "form",
            "url": "https://pushover.net/api"
        },
        "credentialLabels": {}
    },
    "qdrant": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/qdrant/qdrant/v1.20.3/docs/redoc/master/openapi.json",
            "document_operations": [
                "collection_exists"
            ],
            "base_url": "https://{cluster_host}",
            "accepts": [
                {
                    "credential": "database_key",
                    "send": {
                        "header": "api-key",
                        "value": "{api_key}"
                    }
                }
            ],
            "check": {
                "request": "GET /collections/{collection_name}/exists",
                "expect": {
                    "status": "ok",
                    "result.exists": true
                }
            },
            "actions": [
                {
                    "name": "get_collection",
                    "request": "GET /collections/{collection_name}",
                    "summary": "Read configuration and health of the selected collection."
                }
            ]
        },
        "settings": [
            {
                "id": "cluster_host",
                "label": "Qdrant Managed Cloud cluster host",
                "placeholder": "example.us-east-1.aws.cloud.qdrant.io",
                "pattern": "^[a-z0-9-]+\\.[a-z0-9-]+\\.[a-z0-9-]+\\.cloud\\.qdrant\\.io$",
                "host": {
                    "suffixes": [
                        "cloud.qdrant.io"
                    ]
                }
            },
            {
                "id": "collection_name",
                "label": "Existing collection name"
            }
        ],
        "credentialLabels": {
            "database_key": "Qdrant Cloud database read-only key"
        }
    },
    "quickbase": {
        "api": {
            "type": "actions",
            "base_url": "https://{region.api}/v1",
            "headers": {
                "QB-Realm-Hostname": "{realm}.quickbase.{region}"
            },
            "accepts": [
                {
                    "credential": "user_token",
                    "send": {
                        "header": "Authorization",
                        "value": "QB-USER-TOKEN {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /tables/{table_id}?appId={app_id}",
                "response_fields": [
                    "id",
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_table_metadata",
                    "request": "GET /tables/{table_id}?appId={app_id}",
                    "summary": "Read metadata for the configured table in the configured app."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Quickbase hosting instance",
                "choices": [
                    {
                        "value": "com",
                        "label": "United States (.com)",
                        "hosts": {
                            "api": "api.quickbase.com"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "European Union (.eu)",
                        "hosts": {
                            "api": "api.quickbase.eu"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            },
            {
                "id": "realm",
                "label": "Quickbase realm name",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "For a realm such as example.quickbase.com, enter example and select the United States hosting instance."
            },
            {
                "id": "app_id",
                "label": "Quickbase app ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_]{0,127}$",
                "help": "Enter the app's DBID from the app URL."
            },
            {
                "id": "table_id",
                "label": "Quickbase table ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_]{0,127}$",
                "help": "Enter the table's DBID from the table URL."
            }
        ],
        "credentialLabels": {
            "user_token": "Quickbase user token"
        }
    },
    "quo": {
        "api": {
            "type": "actions",
            "url": "https://www.quo.com/docs/2026-03-30/organization/get-the-organization",
            "base_url": "https://api.quo.com",
            "headers": {
                "Quo-Api-Version": "2026-03-30"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "{key}"
                    }
                }
            ],
            "check": {
                "request": "GET /organization",
                "account": "{data.id}",
                "response_fields": [
                    "data.id",
                    "data.createdAt",
                    "data.updatedAt"
                ],
                "expect": {
                    "data.subscriptionStatus": [
                        "active",
                        "expired"
                    ]
                }
            },
            "actions": [
                {
                    "name": "get_organization",
                    "request": "GET /organization",
                    "summary": "Read the connected workspace ID, name, subscription status, and creation and update timestamps.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Quo workspace API key"
        }
    },
    "railway": {
        "api": {
            "type": "graphql",
            "base_url": "https://backboard.railway.com",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "POST /graphql/v2",
                "body": {
                    "query": "query { me { id } }"
                },
                "account": "{data.me.id}",
                "response_fields": [
                    "data.me.id"
                ]
            }
        },
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "raindrop": {
        "api": {
            "type": "actions",
            "base_url": "https://api.raindrop.io",
            "accepts": [
                {
                    "credential": "test_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /rest/v1/user",
                "expect": {
                    "result": true
                },
                "account": "{user._id}"
            },
            "actions": [
                {
                    "name": "list_recent_bookmarks",
                    "request": "GET /rest/v1/raindrops/0?page=0&perpage=5&sort=-created",
                    "summary": "List the five newest bookmarks across the connected library, excluding Trash."
                }
            ]
        },
        "credentialLabels": {
            "test_token": "Raindrop.io test token"
        }
    },
    "ramp": {
        "api": {
            "type": "actions",
            "url": "https://docs.ramp.com/developer-api",
            "base_url": "https://{environment.api}/developer/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /business",
                "account": "{id}",
                "response_fields": [
                    "id"
                ]
            }
        },
        "settings": [
            {
                "id": "environment",
                "label": "Ramp API environment",
                "choices": [
                    {
                        "value": "production",
                        "label": "Production",
                        "hosts": {
                            "api": "api.ramp.com"
                        }
                    },
                    {
                        "value": "sandbox",
                        "label": "Sandbox",
                        "hosts": {
                            "api": "demo-api.ramp.com"
                        }
                    }
                ],
                "help": "Select the API environment that issued your Ramp token."
            }
        ],
        "credentialLabels": {
            "access_token": "Ramp business bearer token"
        }
    },
    "razorpay": {
        "api": {
            "type": "actions",
            "base_url": "https://api.razorpay.com",
            "accepts": [
                {
                    "credential": "api_keys",
                    "send": {
                        "basic": {
                            "username": "{key_id}",
                            "password": "{key_secret}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /v1/payments?count=1"
            },
            "actions": [
                {
                    "name": "list_payments",
                    "request": "GET /v1/payments",
                    "summary": "List payments, with optional from and to (Unix seconds), count (default 10, maximum 100) and skip."
                },
                {
                    "name": "get_payment",
                    "request": "GET /v1/payments/{id}",
                    "summary": "Fetch one payment by its ID."
                },
                {
                    "name": "list_orders",
                    "request": "GET /v1/orders",
                    "summary": "List orders, with optional authorized, receipt, from, to, count (default 10, maximum 100) and skip."
                }
            ]
        },
        "credentialLabels": {}
    },
    "recall-ai": {
        "api": {
            "type": "actions",
            "url": "https://docs.recall.ai/reference/billing_usage_retrieve",
            "base_url": "https://{region.api}/api/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "workspace_api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Token {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /billing/usage/?start={usage_date}T00:00:00Z&end={usage_date}T00:00:01Z",
                "response_fields": [
                    "bot_total"
                ]
            },
            "actions": [
                {
                    "name": "get_daily_bot_usage",
                    "request": "GET /billing/usage/?start={usage_date}T00:00:00Z&end={usage_date}T00:00:01Z",
                    "summary": "Read total bot usage in seconds for the selected workspace and UTC date.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Recall.ai workspace region",
                "help": "Select the region that issued the API key. Recall.ai deployments have separate credentials and resources.",
                "choices": [
                    {
                        "value": "us-east-1",
                        "label": "US East",
                        "hosts": {
                            "api": "us-east-1.recall.ai"
                        }
                    },
                    {
                        "value": "us-west-2",
                        "label": "US West",
                        "hosts": {
                            "api": "us-west-2.recall.ai"
                        }
                    },
                    {
                        "value": "eu-central-1",
                        "label": "Europe (Frankfurt)",
                        "hosts": {
                            "api": "eu-central-1.recall.ai"
                        }
                    },
                    {
                        "value": "ap-northeast-1",
                        "label": "Asia (Tokyo)",
                        "hosts": {
                            "api": "ap-northeast-1.recall.ai"
                        }
                    }
                ]
            },
            {
                "id": "usage_date",
                "label": "Bot usage date",
                "pattern": "^[0-9]{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12][0-9]|3[01])$",
                "placeholder": "2026-12-01",
                "help": "Enter one calendar date in YYYY-MM-DD format. Recall.ai measures usage for this UTC day."
            }
        ],
        "credentialLabels": {
            "workspace_api_key": "Recall.ai workspace API key"
        }
    },
    "recurly": {
        "api": {
            "type": "actions",
            "base_url": "https://v3.recurly.com",
            "headers": {
                "Accept": "application/vnd.recurly.v2021-02-25+json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{token}",
                            "password": ""
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /sites?limit=1",
                "expect": {
                    "object": "list"
                },
                "response_fields": [
                    "data"
                ]
            }
        },
        "credentialLabels": {
            "api_key": "Recurly private API key"
        }
    },
    "reddit": {
        "api": {
            "type": "actions",
            "url": "https://www.reddit.com/dev/api/oauth"
        },
        "credentialLabels": {}
    },
    "render": {
        "api": {
            "type": "openapi",
            "description": "https://api-docs.render.com/openapi/render-public-api-1.json",
            "document_base_url": "https://api.render.com/v1",
            "document_operations": [
                "list_owners"
            ],
            "base_url": "https://api.render.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/owners"
            }
        },
        "credentialLabels": {
            "api_key": "Render API key"
        }
    },
    "reply-io": {
        "api": {
            "type": "actions",
            "base_url": "https://api.reply.io/v3",
            "url": "https://docs.reply.io/api-reference/user-account/get-current-user",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "personal_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /whoami",
                "response_fields": [
                    "userId",
                    "username",
                    "teamId"
                ]
            },
            "actions": [
                {
                    "name": "get_current_user",
                    "request": "GET /whoami",
                    "response_media_type": "application/json",
                    "summary": "Read the authenticated user's ID, username, team ID and name, and organization ID and name when available."
                }
            ]
        },
        "credentialLabels": {
            "personal_key": "Reply.io personal API key"
        }
    },
    "resend": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/resend/resend-openapi/main/resend.yaml",
            "document_operations": [
                "domains_list"
            ],
            "base_url": "https://api.resend.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "refused": [
                {
                    "status": 400
                }
            ],
            "check": {
                "request": "GET /domains"
            }
        },
        "credentialLabels": {
            "api_key": "Resend API key"
        }
    },
    "retell-ai": {
        "api": {
            "type": "actions",
            "url": "https://docs.retellai.com/api-references/get-voice",
            "base_url": "https://api.retellai.com",
            "accepts": [
                {
                    "credential": "private_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /get-voice/{voice_id}",
                "response_fields": [
                    "voice_id",
                    "voice_name",
                    "provider",
                    "gender"
                ]
            },
            "actions": [
                {
                    "name": "get_voice",
                    "request": "GET /get-voice/{voice_id}",
                    "summary": "Read metadata for one selected Retell voice, including its provider and any preview URL."
                }
            ]
        },
        "settings": [
            {
                "id": "voice_id",
                "label": "Retell voice ID",
                "help": "Enter the identifier of a voice available in your Retell account, such as retell-Cimo.",
                "placeholder": "retell-Cimo",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$"
            }
        ],
        "credentialLabels": {
            "private_key": "Retell private API key"
        }
    },
    "retool": {
        "api": {
            "type": "actions",
            "base_url": "https://{tenant}.retool.com/api/v2",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /users",
                "response_fields": [
                    "data"
                ]
            },
            "actions": [
                {
                    "name": "list_users",
                    "request": "GET /users",
                    "summary": "List users visible to the Retool organization token."
                }
            ]
        },
        "settings": [
            {
                "id": "tenant",
                "label": "Retool organization",
                "placeholder": "fixture",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Use the organization subdomain from your retool.com address."
            }
        ],
        "credentialLabels": {
            "access_token": "Retool API token"
        }
    },
    "revenuecat": {
        "api": {
            "type": "actions",
            "url": "https://www.revenuecat.com/docs/api-v2/project",
            "base_url": "https://api.revenuecat.com/v2",
            "accepts": [
                {
                    "credential": "developer_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /projects?limit=1",
                "expect": {
                    "object": "list"
                },
                "response_fields": [
                    "items",
                    "url"
                ]
            },
            "actions": [
                {
                    "name": "list_first_project",
                    "request": "GET /projects?limit=1",
                    "summary": "Read the first accessible project's ID, name, creation time and icon URLs."
                }
            ]
        },
        "credentialLabels": {
            "developer_key": "RevenueCat v2 developer API key"
        }
    },
    "ringcentral": {
        "api": {
            "type": "actions",
            "base_url": "https://platform.ringcentral.com",
            "accepts": [
                {
                    "credential": "ringex_oauth",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /restapi/v1.0/account/~/extension/~",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "list_one_extension_phone_number",
                    "request": "GET /restapi/v1.0/account/~/extension/~/phone-number?page=1&perPage=1",
                    "summary": "Read one available phone number for the current extension. The number may be shared by the company."
                }
            ]
        },
        "credentialLabels": {}
    },
    "rippling": {
        "api": {
            "type": "actions",
            "base_url": "https://rest.ripplingapis.com",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /companies/?limit=1",
                "response_fields": [
                    "results.0.id"
                ],
                "account": "{results.0.id}"
            },
            "actions": [
                {
                    "name": "list_first_company",
                    "request": "GET /companies/?limit=1",
                    "summary": "Read at most one company record visible to this token without expanding legal entities.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "credentialLabels": {
            "api_token": "Rippling API token"
        }
    },
    "rocket-chat": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "personal_access_token",
                    "send": {
                        "header": "X-Auth-Token",
                        "value": "{token}",
                        "headers": {
                            "X-User-Id": "{user_id}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /api/v1/me",
                "expect": {
                    "success": true
                },
                "account": "{_id}"
            },
            "actions": [
                {
                    "name": "get_first_joined_channel",
                    "request": "GET /api/v1/channels.list.joined?count=1",
                    "summary": "Read one channel the signed-in user has joined."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Rocket.Chat workspace host",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {}
    },
    "rollbar": {
        "api": {
            "type": "actions",
            "url": "https://docs.rollbar.com/reference/get-a-project",
            "base_url": "https://api.rollbar.com/api/1",
            "accepts": [
                {
                    "credential": "account_read",
                    "send": {
                        "header": "X-Rollbar-Access-Token",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /project/{project_id}",
                "expect": {
                    "err": 0
                },
                "response_fields": [
                    "result.id",
                    "result.name"
                ]
            }
        },
        "settings": [
            {
                "id": "project_id",
                "label": "Rollbar project ID",
                "help": "Enter the numeric ID of the project you want to check under the selected Rollbar account.",
                "placeholder": "123456",
                "pattern": "^[1-9][0-9]{0,9}$"
            }
        ],
        "credentialLabels": {
            "account_read": "Rollbar Account Access Token"
        }
    },
    "rootly": {
        "api": {
            "type": "actions",
            "url": "https://docs.rootly.com/api-reference/services/list-services",
            "base_url": "https://api.rootly.com/v1",
            "headers": {
                "Accept": "application/vnd.api+json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /services?page%5Bsize%5D=1",
                "response_fields": [
                    "data",
                    "links",
                    "meta"
                ]
            }
        },
        "credentialLabels": {
            "api_key": "Rootly API key"
        }
    },
    "sage-accounting": {
        "api": {
            "type": "actions",
            "base_url": "https://api.accounting.sage.com/v3.1",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /contact_allocations?items_per_page=1",
                "response_fields": [
                    "$items",
                    "$total"
                ]
            },
            "actions": [
                {
                    "name": "read_first_contact_allocation",
                    "request": "GET /contact_allocations?items_per_page=1",
                    "summary": "Read one allocation for the lead business of the Sage Accounting user."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "sage-intacct": {
        "api": {
            "type": "actions",
            "base_url": "https://api.intacct.com/ia/api/v1",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /objects/company-config/sandbox/{sandbox_key}",
                "response_fields": [
                    "ia::result.key",
                    "ia::meta.totalSuccess"
                ],
                "expect": {
                    "ia::meta.totalSuccess": 1
                }
            },
            "actions": [
                {
                    "name": "get_sandbox",
                    "request": "GET /objects/company-config/sandbox/{sandbox_key}",
                    "summary": "Read the status and details of the configured Intacct sandbox."
                }
            ]
        },
        "settings": [
            {
                "id": "sandbox_key",
                "label": "Sandbox key",
                "placeholder": "10",
                "pattern": "^[0-9]{1,32}$",
                "help": "Use the system-assigned key of an existing Intacct sandbox."
            }
        ],
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "salesloft": {
        "api": {
            "type": "actions",
            "url": "https://developers.salesloft.com/docs/api/me-index/",
            "base_url": "https://api.salesloft.com/v2",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /me",
                "response_fields": [
                    "data.id"
                ]
            }
        },
        "credentialLabels": {
            "api_key": "Salesloft customer API key"
        }
    },
    "sanity": {
        "api": {
            "type": "actions",
            "base_url": "https://{settings.project_id}.api.sanity.io",
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v2025-02-19/hooks/projects/{project_id}"
            },
            "actions": [
                {
                    "name": "list_webhooks",
                    "request": "GET /v2025-02-19/hooks/projects/{project_id}",
                    "summary": "List all webhooks of the project."
                },
                {
                    "name": "create_webhook",
                    "request": "POST /v2025-02-19/hooks/projects/{project_id}",
                    "summary": "Create a webhook. A document webhook takes type, name, url, dataset, apiVersion, rule.on (create, update, delete), and optionally description, rule.filter, rule.projection, httpMethod, includeDrafts, includeAllVersions, headers, secret.",
                    "input": {
                        "type": {
                            "type": "string",
                            "description": "Must be 'document' for a document webhook; for a transaction webhook set it to 'transaction' or omit it."
                        },
                        "name": {
                            "type": "string",
                            "required": true,
                            "description": "Name of the webhook."
                        },
                        "url": {
                            "type": "string",
                            "required": true,
                            "description": "The endpoint that receives the request. It must start with http:// or https:// and must not resolve to a private address."
                        },
                        "dataset": {
                            "type": "string",
                            "required": true,
                            "description": "A dataset name, or * for all datasets in the project."
                        },
                        "description": {
                            "type": "string",
                            "description": "Helpful context for the webhook."
                        },
                        "rule": {
                            "type": "object",
                            "description": "When the webhook fires: on (required array of create, update, delete), filter (a GROQ filter that determines which document changes trigger it), projection (a GROQ projection that defines the request payload; if empty, the whole changed document is sent)."
                        },
                        "apiVersion": {
                            "type": "string",
                            "description": "The API version for the GROQ filter and projection, in vYYYY-MM-DD or vX format; required for a document webhook."
                        },
                        "httpMethod": {
                            "type": "string",
                            "description": "The HTTP method of the delivery; defaults to POST."
                        },
                        "includeDrafts": {
                            "type": "boolean",
                            "description": "Triggers on draft document changes; defaults to false."
                        },
                        "includeAllVersions": {
                            "type": "boolean",
                            "description": "Triggers on version document changes; defaults to false."
                        },
                        "headers": {
                            "type": "object",
                            "description": "Extra HTTP headers to send, with a 2 kB total limit."
                        },
                        "secret": {
                            "type": "string",
                            "description": "Hashed and included in request headers so receivers can verify the origin."
                        },
                        "isDisabledByUser": {
                            "type": "boolean",
                            "description": "Disables the webhook so it won't trigger."
                        }
                    }
                },
                {
                    "name": "get_webhook",
                    "request": "GET /v2025-02-19/hooks/projects/{project_id}/{id}",
                    "summary": "Get one webhook by its ID."
                },
                {
                    "name": "update_webhook",
                    "request": "PATCH /v2025-02-19/hooks/projects/{project_id}/{id}",
                    "summary": "Update a webhook.",
                    "input": {
                        "name": {
                            "type": "string",
                            "description": "Name of the webhook."
                        },
                        "url": {
                            "type": "string",
                            "description": "The endpoint that receives the request."
                        },
                        "dataset": {
                            "type": "string",
                            "description": "A dataset name, or * for all datasets in the project."
                        },
                        "description": {
                            "type": "string",
                            "description": "Helpful context for the webhook."
                        },
                        "rule": {
                            "type": "object",
                            "description": "When the webhook fires: on (required within rule; array of create, update, delete), filter (a GROQ filter), projection (a GROQ projection)."
                        },
                        "apiVersion": {
                            "type": "string",
                            "description": "The API version for the GROQ filter and projection."
                        },
                        "httpMethod": {
                            "type": "string",
                            "description": "The HTTP method of the delivery."
                        },
                        "includeDrafts": {
                            "type": "boolean",
                            "description": "Triggers on draft document changes."
                        },
                        "includeAllVersions": {
                            "type": "boolean",
                            "description": "Triggers on version document changes."
                        },
                        "isDisabledByUser": {
                            "type": "boolean",
                            "description": "Disables the webhook so it won't trigger."
                        },
                        "headers": {
                            "type": "object",
                            "description": "Extra HTTP headers to send."
                        },
                        "secret": {
                            "type": "string",
                            "description": "The secret used to sign outgoing requests."
                        }
                    }
                },
                {
                    "name": "delete_webhook",
                    "request": "DELETE /v2025-02-19/hooks/projects/{project_id}/{id}",
                    "summary": "Delete a webhook by its ID.",
                    "input": {}
                },
                {
                    "name": "list_webhook_attempts",
                    "request": "GET /v2025-02-19/hooks/projects/{project_id}/{id}/attempts",
                    "summary": "List the delivery attempts of a webhook."
                },
                {
                    "name": "list_webhook_messages",
                    "request": "GET /v2025-02-19/hooks/projects/{project_id}/{id}/messages",
                    "summary": "List the messages queued or delivered by a webhook."
                }
            ]
        },
        "settings": [
            {
                "id": "project_id",
                "label": "Sanity project ID",
                "placeholder": "abc123xy",
                "help": "The ID of the Sanity project, shown in the project's settings at sanity.io/manage. Webhooks are created per project, at an address that starts with this ID.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "credentialLabels": {
            "token": "Sanity API token"
        }
    },
    "sap-concur": {
        "api": {
            "type": "actions",
            "url": "https://developer.concur.com/api-reference/common/locations/v5.localities.html"
        },
        "credentialLabels": {}
    },
    "sap-s4hana": {
        "api": {
            "type": "actions",
            "url": "https://help.sap.com/docs/SAP_S4HANA_CLOUD/6b39bd1d0e5e4099a5b65d835c29c696/b52aac521dc0441aba00d65c859ad9c6.html"
        },
        "credentialLabels": {}
    },
    "sap-successfactors": {
        "api": {
            "type": "discovery",
            "url": "https://help.sap.com/docs/successfactors-platform/sap-successfactors-api-reference-guide-odata-v2"
        },
        "credentialLabels": {}
    },
    "segment": {
        "api": {
            "type": "actions",
            "base_url": "https://{region.api}",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /",
                "account": "{data.workspace.name}"
            },
            "refused": [
                {
                    "status": 403
                }
            ],
            "actions": [
                {
                    "name": "get_workspace",
                    "request": "GET /",
                    "summary": "Get the workspace the token belongs to: data.workspace holds its id, name and slug. The token is scoped to one workspace, so no other is returned."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Region",
                "choices": [
                    {
                        "value": "us",
                        "label": "US-based Workspaces",
                        "hosts": {
                            "api": "api.segmentapis.com"
                        },
                        "surfaces": [
                            "api",
                            "events"
                        ]
                    },
                    {
                        "value": "eu",
                        "label": "EU-based Workspaces",
                        "hosts": {
                            "api": "eu1.api.segmentapis.com"
                        },
                        "surfaces": [
                            "api",
                            "events"
                        ]
                    }
                ]
            }
        ],
        "credentialLabels": {
            "api_token": "Public API token"
        }
    },
    "semrush": {
        "api": {
            "type": "actions",
            "url": "https://developer.semrush.com/api/v4/projects/position-tracking/api-reference/#get-management-campaign",
            "base_url": "https://api.semrush.com",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "v4_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Apikey {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /apis/v4/position-tracking/v1/seo/campaigns/{campaign_id}",
                "response_fields": [
                    "meta.campaign_id",
                    "data.campaign.campaign_id",
                    "data.campaign.tracking_url"
                ],
                "expect": {
                    "meta.success": true,
                    "meta.status_code": 200
                }
            },
            "actions": [
                {
                    "name": "get_position_tracking_campaign",
                    "request": "GET /apis/v4/position-tracking/v1/seo/campaigns/{campaign_id}",
                    "summary": "Read one existing campaign's target, business name, location, device, language, keyword count, notification setting, and dates. This read costs zero API units.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "settings": [
            {
                "id": "campaign_id",
                "label": "Position Tracking campaign ID",
                "placeholder": "2132421_3214",
                "pattern": "^[0-9]{1,20}_[0-9]{1,20}$",
                "help": "Copy the numeric-underscore campaign ID of an existing Position Tracking campaign from Semrush List Project Campaigns."
            }
        ],
        "credentialLabels": {
            "v4_key": "Semrush v4 read-only API key"
        }
    },
    "sendgrid": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mail_v3.yaml",
            "more_descriptions": [
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_account_provisioning_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_alerts_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_api_keys_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_domain_authentication_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_email_activity_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_email_validation_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_enforced_tls_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_integrations_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_access_management_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_address_management_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_provisioning_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_warmup_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ips_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_link_branding_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_logs_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mail_settings_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_contacts_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_custom_fields_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_designs_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_lists_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_segments_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_senders_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_singlesends_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_stats_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_test_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_partner_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_recipients_data_erasure_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_reverse_dns_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_scheduled_sends_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_sso_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_stats_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_subusers_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_suppressions_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_teammates_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_templates_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_tracking_settings_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_user_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_verified_senders_v3.yaml",
                "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_webhooks_v3.yaml"
            ],
            "base_url": "https://api.sendgrid.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v3/user/username",
                "name": "{username}"
            },
            "refused": [
                {
                    "status": 403
                }
            ]
        },
        "credentialLabels": {
            "api_key": "SendGrid API key"
        }
    },
    "sendy": {
        "api": {
            "type": "actions",
            "url": "https://sendy.co/api"
        },
        "credentialLabels": {}
    },
    "sentry": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/getsentry/sentry-api-schema/main/openapi-derefed.json",
            "document_base_url": "https://sentry.io/api/0",
            "document_operations": [
                "retrieveApiIndex"
            ],
            "base_url": "https://sentry.io",
            "accepts": [
                {
                    "credential": "auth_token",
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
                "request": "GET /api/0/",
                "account": "{user.name}"
            }
        },
        "credentialLabels": {
            "auth_token": "Auth token"
        }
    },
    "serpapi": {
        "api": {
            "type": "actions",
            "url": "https://serpapi.com/locations-api",
            "base_url": "https://serpapi.com",
            "actions": [
                {
                    "name": "find_supported_location",
                    "request": "GET /locations.json?q={location_query}&limit=1",
                    "summary": "Read the highest-reach matching entry in SerpApi's public location catalog, including its canonical name when found."
                }
            ]
        },
        "settings": [
            {
                "id": "location_query",
                "label": "Location name",
                "placeholder": "Austin",
                "pattern": "^[^\\s\\x00-\\x1f\\x7f](?:[^\\x00-\\x1f\\x7f]{0,198}[^\\s\\x00-\\x1f\\x7f])?$",
                "help": "Enter a city or location name to look up in SerpApi's location catalog."
            }
        ],
        "credentialLabels": {}
    },
    "serper": {
        "api": {
            "type": "discovery",
            "url": "https://serper.dev/playground"
        },
        "credentialLabels": {}
    },
    "servicenow": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "oauth_app"
                },
                {
                    "credential": "basic",
                    "send": {
                        "basic": {
                            "username": "{username}",
                            "password": "{password}"
                        }
                    }
                }
            ],
            "headers": {
                "Accept": "application/json"
            },
            "check": {
                "request": "GET /api/now/table/sys_user?sysparm_limit=1",
                "account": "{result.0.sys_id}"
            },
            "actions": [
                {
                    "name": "list_users",
                    "request": "GET /api/now/table/sys_user",
                    "summary": "Retrieve multiple records from the sys_user table, the same table the connection check reads.",
                    "input": {
                        "sysparm_query": {
                            "type": "string",
                            "description": "Encoded query used to filter the result set."
                        },
                        "sysparm_fields": {
                            "type": "string",
                            "description": "Comma-separated list of fields to return in the response."
                        },
                        "sysparm_limit": {
                            "type": "number",
                            "description": "Maximum number of records to return."
                        }
                    }
                },
                {
                    "name": "list_records",
                    "request": "GET /api/now/table/{tableName}",
                    "summary": "Retrieve multiple records from the named table.",
                    "input": {
                        "sysparm_query": {
                            "type": "string",
                            "description": "Encoded query used to filter the result set."
                        },
                        "sysparm_fields": {
                            "type": "string",
                            "description": "Comma-separated list of fields to return in the response."
                        },
                        "sysparm_limit": {
                            "type": "number",
                            "description": "Maximum number of records to return."
                        },
                        "sysparm_offset": {
                            "type": "number",
                            "description": "Starting record index for which to begin retrieving records. Use this value to paginate record retrieval."
                        },
                        "sysparm_display_value": {
                            "type": "string",
                            "description": "Determines the type of data returned, either the actual values from the database or the display values of the fields.",
                            "enum": [
                                "true",
                                "false",
                                "all"
                            ]
                        }
                    }
                },
                {
                    "name": "get_record",
                    "request": "GET /api/now/table/{tableName}/{sys_id}",
                    "summary": "Retrieve the record identified by the sys_id from the named table.",
                    "input": {
                        "sysparm_fields": {
                            "type": "string",
                            "description": "Comma-separated list of fields to return in the response."
                        },
                        "sysparm_display_value": {
                            "type": "string",
                            "description": "Determines the type of data returned, either the actual values from the database or the display values of the fields.",
                            "enum": [
                                "true",
                                "false",
                                "all"
                            ]
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Instance host",
                "placeholder": "myinstance.service-now.com",
                "help": "The host name of your ServiceNow instance, without https:// and without a path, such as myinstance.service-now.com or the custom domain you set up for it.",
                "host": {
                    "owner_named": true,
                    "suffixes": [
                        "service-now.com"
                    ]
                }
            }
        ],
        "credentialLabels": {}
    },
    "seven": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/seven-io/api-schemes/master/json/openapi.json",
            "base_url": "https://gateway.seven.io/api",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-Api-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /balance",
                "response_fields": [
                    "amount",
                    "currency"
                ]
            },
            "actions": [
                {
                    "name": "get_balance",
                    "request": "GET /balance",
                    "summary": "Read the amount and currency of the current account balance.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "credentialLabels": {
            "api_key": "seven balance API key"
        }
    },
    "shippo": {
        "api": {
            "type": "openapi",
            "url": "https://docs.goshippo.com/api-reference/overview",
            "description": "https://docs.goshippo.com/spec/shippoapi/public-api.yaml",
            "document_operations": [
                "ListOrders"
            ],
            "base_url": "https://api.goshippo.com",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "ShippoToken {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /carrier_accounts?results=1",
                "response_fields": [
                    "results"
                ]
            },
            "actions": [
                {
                    "name": "list_carrier_accounts",
                    "request": "GET /carrier_accounts?results=1",
                    "summary": "List the first carrier account connected to the Shippo account.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "credentialLabels": {
            "api_token": "Shippo API token"
        }
    },
    "shipstation": {
        "api": {
            "type": "actions",
            "url": "https://docs.shipstation.com/apis/openapi/carriers/list_carriers.md",
            "base_url": "https://api.shipstation.com/v2",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "API-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /carriers?page_size=1&include_extended_details=false",
                "response_fields": [
                    "carriers"
                ]
            },
            "actions": [
                {
                    "name": "list_first_carrier",
                    "request": "GET /carriers?page_size=1&include_extended_details=false",
                    "summary": "Read the first connected carrier without the extended package or option lists.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "credentialLabels": {
            "api_key": "ShipStation V2 API key"
        }
    },
    "shopify": {
        "api": {
            "type": "graphql",
            "url": "https://{shop}.myshopify.com/admin/api/2026-10/graphql.json",
            "base_url": "https://{shop}.myshopify.com",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "X-Shopify-Access-Token",
                        "value": "{token}"
                    }
                },
                {
                    "credential": "app",
                    "send": {
                        "header": "X-Shopify-Access-Token",
                        "value": "{access_token}"
                    }
                }
            ],
            "check": {
                "request": "POST /admin/api/2026-10/graphql.json",
                "body": {
                    "query": "{ shop { myshopifyDomain } }"
                },
                "account": "{data.shop.myshopifyDomain}"
            }
        },
        "settings": [
            {
                "id": "shop",
                "label": "Store subdomain",
                "placeholder": "your-development-store",
                "help": "The first part of your store's myshopify.com address. If the address is your-development-store.myshopify.com, enter your-development-store.",
                "pattern": "^[a-zA-Z0-9][a-zA-Z0-9-]*$"
            }
        ],
        "credentialLabels": {
            "access_token": "Admin API access token"
        }
    },
    "short-io": {
        "api": {
            "type": "actions",
            "base_url": "https://api.short.io",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/domains?limit=1",
                "response_type": "array",
                "response_fields": [
                    "0.id",
                    "0.hostname"
                ]
            },
            "actions": [
                {
                    "name": "list_first_domain",
                    "request": "GET /api/domains?limit=1",
                    "response_media_type": "application/json",
                    "summary": "Read at most one domain visible to the account."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Short.io API credentials"
        }
    },
    "signnow": {
        "api": {
            "type": "actions",
            "url": "https://docs.signnow.com/docs/user/operations/get-user-info.md",
            "base_url": "https://api.signnow.com",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "user_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /user",
                "response_fields": [
                    "id"
                ],
                "account": "{id}"
            }
        },
        "credentialLabels": {
            "user_token": "SignNow OAuth access token"
        }
    },
    "slack": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/slackapi/slack-api-specs/master/web-api/slack_web_openapi_v2.json",
            "document_base_url": "https://slack.com/api",
            "document_operations": [
                "conversations_list"
            ],
            "document_omit_query_parameters": [
                "token"
            ],
            "base_url": "https://slack.com",
            "body": "form",
            "writes": [
                "apps_permissions_request",
                "apps_permissions_users_request",
                "apps_uninstall",
                "auth_revoke",
                "dialog_open",
                "files_remote_share",
                "oauth_access",
                "oauth_token",
                "oauth_v2_access",
                "rtm_connect",
                "views_open",
                "views_publish",
                "views_push",
                "views_update",
                "workflows_stepCompleted",
                "workflows_stepFailed",
                "workflows_updateStep"
            ],
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "bot_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "app"
                }
            ],
            "refused": [
                {
                    "status": 200,
                    "where": {
                        "ok": false,
                        "error": [
                            "invalid_auth",
                            "token_expired",
                            "token_revoked",
                            "account_inactive",
                            "not_authed"
                        ]
                    }
                }
            ],
            "check": {
                "request": "POST /api/auth.test",
                "expect": {
                    "ok": true
                },
                "account": "{user} in {team}"
            },
            "actions": [
                {
                    "name": "send_message",
                    "request": "POST /api/chat.postMessage",
                    "summary": "Send a text message to a conversation.",
                    "request_media_type": "application/json",
                    "response_media_type": "application/json",
                    "input": {
                        "channel": {
                            "type": "string",
                            "description": "Conversation ID.",
                            "required": true
                        },
                        "text": {
                            "type": "string",
                            "description": "Message text.",
                            "required": true
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "token": "Bot or user token",
            "bot_token": "Slack bot token"
        }
    },
    "smartlead": {
        "api": {
            "type": "actions",
            "base_url": "https://server.smartlead.ai/api/v1",
            "accepts": [
                {
                    "credential": "admin_api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /users/get-by-api-key",
                "expect": {
                    "success": true
                },
                "account": "{data.id}",
                "response_fields": [
                    "data.id"
                ]
            },
            "actions": [
                {
                    "name": "get_campaign",
                    "request": "GET /campaigns/{campaign_id}",
                    "summary": "Read one campaign's status, sending schedule, tracking settings, sending limits, stop conditions, and AI configuration by numeric campaign ID.",
                    "response_media_type": "application/json",
                    "input": {
                        "campaign_id": {
                            "type": "integer",
                            "required": true,
                            "description": "Numeric ID of one Smartlead campaign the key can read."
                        }
                    }
                }
            ]
        },
        "credentialLabels": {
            "admin_api_key": "Smartlead admin API key"
        }
    },
    "smartsheet": {
        "api": {
            "type": "openapi",
            "description": "https://developers.smartsheet.com/_bundle/api/smartsheet/openapi.yaml",
            "document_operations": [
                "list_users"
            ],
            "base_url": "https://api.smartsheet.com",
            "accepts": [
                {
                    "credential": "sign_in"
                },
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /2.0/users/me"
            }
        },
        "credentialLabels": {
            "api_token": "Smartsheet API access token"
        }
    },
    "smartsuite": {
        "api": {
            "type": "actions",
            "url": "https://developers.smartsuite.com/docs/solution-data/solutions/get-solution",
            "base_url": "https://app.smartsuite.com/api/v1",
            "headers": {
                "Accept": "application/json",
                "ACCOUNT-ID": "{workspace_id}"
            },
            "accepts": [
                {
                    "credential": "workspace_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Token {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /solutions/{solution_id}/",
                "response_fields": [
                    "id",
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_solution",
                    "request": "GET /solutions/{solution_id}/",
                    "summary": "Read details for the selected Solution in the specified workspace."
                }
            ]
        },
        "settings": [
            {
                "id": "workspace_id",
                "label": "Workspace ID",
                "placeholder": "sv25cxf2",
                "pattern": "^[A-Za-z0-9]{8}$",
                "help": "Copy the eight characters after app.smartsuite.com in the workspace URL."
            },
            {
                "id": "solution_id",
                "label": "Solution ID",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "Copy the solution ID from the workspace URL."
            }
        ],
        "credentialLabels": {
            "workspace_key": "SmartSuite API key"
        }
    },
    "snapchat-ads": {
        "api": {
            "type": "actions",
            "url": "https://www.developers.snap.com/marketing-api/Ads-API/organizations",
            "base_url": "https://adsapi.snapchat.com/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "marketing_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /me/organizations",
                "response_fields": [
                    "organizations"
                ],
                "expect": {
                    "request_status": "success"
                }
            },
            "actions": [
                {
                    "name": "list_organizations",
                    "request": "GET /me/organizations",
                    "summary": "List organizations the authorized Snapchat Marketing API user can access.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "credentialLabels": {
            "marketing_token": "Snapchat Marketing OAuth access token"
        }
    },
    "snowflake": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "pat",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "refused": [
                {
                    "status": 202
                }
            ],
            "check": {
                "request": "GET /api/v2/databases?showLimit=1",
                "response_type": "array"
            },
            "actions": [
                {
                    "name": "list_databases",
                    "request": "GET /api/v2/databases?showLimit=1",
                    "summary": "List at most one database visible to the active role."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Public Snowflake account hostname",
                "placeholder": "example-account.snowflakecomputing.com",
                "host": {
                    "suffixes": [
                        "snowflakecomputing.com"
                    ]
                }
            }
        ],
        "credentialLabels": {
            "pat": "Snowflake programmatic access token"
        }
    },
    "snyk": {
        "api": {
            "type": "actions",
            "url": "https://docs.snyk.io/developer-tools/snyk-api/reference/users",
            "base_url": "https://{region.api}/rest",
            "headers": {
                "Accept": "application/vnd.api+json"
            },
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "token {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /self?version=2024-06-10",
                "account": "{data.id}",
                "expect": {
                    "data.type": "user"
                }
            },
            "actions": [
                {
                    "name": "get_current_user",
                    "request": "GET /self?version=2024-06-10",
                    "summary": "Read the currently authenticated user in the selected region.",
                    "response_media_type": "application/vnd.api+json"
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Snyk data region",
                "default": "us-01",
                "choices": [
                    {
                        "value": "us-01",
                        "label": "SNYK-US-01",
                        "hosts": {
                            "api": "api.snyk.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "us-02",
                        "label": "SNYK-US-02",
                        "hosts": {
                            "api": "api.us.snyk.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "eu-01",
                        "label": "SNYK-EU-01",
                        "hosts": {
                            "api": "api.eu.snyk.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "au-01",
                        "label": "SNYK-AU-01",
                        "hosts": {
                            "api": "api.au.snyk.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentialLabels": {
            "api_token": "Snyk personal API token"
        }
    },
    "sonarqube-cloud": {
        "api": {
            "type": "actions",
            "base_url": "https://{region.api}",
            "url": "https://docs.sonarsource.com/sonarqube-cloud/appendices/web-api",
            "accepts": [
                {
                    "credential": "personal_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/user_tokens/search",
                "response_fields": [
                    "login",
                    "userTokens"
                ]
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "SonarQube Cloud region",
                "default": "eu",
                "choices": [
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "api": "sonarcloud.io"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "api": "sonarqube.us"
                        },
                        "surfaces": [
                            "api"
                        ]
                    },
                    {
                        "value": "au",
                        "label": "Australia",
                        "hosts": {
                            "api": "sonarqube.au"
                        },
                        "surfaces": [
                            "api"
                        ]
                    }
                ]
            }
        ],
        "credentialLabels": {
            "personal_token": "SonarQube Cloud personal access token"
        }
    },
    "sparkpost": {
        "api": {
            "type": "actions",
            "url": "https://developers.sparkpost.com/api/account/",
            "base_url": "https://{region.api}/api/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "account_key",
                    "send": {
                        "header": "Authorization",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /account",
                "account": "{results.customer_id}"
            },
            "actions": [
                {
                    "name": "get_account",
                    "request": "GET /account",
                    "summary": "Read the selected SparkPost account without requesting quota usage.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "SparkPost account region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "api": "api.sparkpost.com",
                            "mcp": "mcp.sparkpost.com"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "api": "api.eu.sparkpost.com",
                            "mcp": "mcp.eu.sparkpost.com"
                        }
                    }
                ]
            }
        ],
        "credentialLabels": {
            "account_key": "SparkPost API key"
        }
    },
    "splunk": {
        "api": {
            "type": "actions",
            "url": "https://help.splunk.com/en/splunk-enterprise/leverage-rest-apis/rest-api-user-manual/10.4/rest-api-user-manual/basic-concepts-about-the-splunk-platform-rest-api",
            "base_url": "https://{management_host}:8089/services",
            "accepts": [
                {
                    "credential": "management_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /authentication/current-context?output_mode=json",
                "response_fields": [
                    "entry.0.content.username"
                ],
                "account": "{entry.0.content.username}"
            },
            "actions": [
                {
                    "name": "list_one_saved_search",
                    "request": "GET /saved/searches?count=1&offset=0&output_mode=json",
                    "summary": "Read at most one saved-search configuration in the token user's default app context without dispatching a search."
                }
            ]
        },
        "settings": [
            {
                "id": "management_host",
                "label": "Splunk management hostname",
                "placeholder": "deployment.splunkcloud.com",
                "help": "Enter the hostname only. Use the Splunk Cloud Platform deployment hostname under splunkcloud.com or the owner-provided Splunk Enterprise management hostname. Both requests use HTTPS on port 8089.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {
            "management_token": "Splunk platform authentication token"
        }
    },
    "spotify": {
        "api": {
            "type": "actions",
            "url": "https://developer.spotify.com/documentation/web-api/reference",
            "base_url": "https://api.spotify.com/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {access_token}"
                    }
                }
            ],
            "check": {
                "request": "GET /artists/{artist_id}",
                "expect": {
                    "type": "artist"
                }
            }
        },
        "settings": [
            {
                "id": "artist_id",
                "label": "Spotify artist ID",
                "help": "The Spotify ID of a public artist to use for the credential check."
            }
        ],
        "credentialLabels": {}
    },
    "square": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/square/connect-api-specification/master/api.json",
            "document_operations": [
                "ListLocations"
            ],
            "base_url": "https://connect.squareup.com",
            "headers": {
                "Square-Version": "2026-11-18"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "api_app"
                }
            ],
            "check": {
                "request": "GET /v2/locations"
            }
        },
        "credentialLabels": {
            "access_token": "Personal access token"
        }
    },
    "squarespace": {
        "api": {
            "type": "actions",
            "url": "https://developers.squarespace.com/commerce-apis/retrieve-basic-site-info",
            "base_url": "https://api.squarespace.com",
            "headers": {
                "Accept": "application/json",
                "User-Agent": "{user_agent}"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "extension_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /1.0/authorization/website",
                "account": "{id}",
                "response_fields": [
                    "siteId"
                ]
            },
            "actions": [
                {
                    "name": "get_authorized_website",
                    "request": "GET /1.0/authorization/website",
                    "summary": "Identify the one website that granted the credential."
                }
            ]
        },
        "settings": [
            {
                "id": "user_agent",
                "label": "Application user agent",
                "placeholder": "ExampleApp/1.0",
                "pattern": "^[!-~][ -~]{0,127}$",
                "help": "Send the application name and release version in the required User-Agent header."
            }
        ],
        "credentialLabels": {
            "api_key": "Squarespace site API key",
            "extension_token": "Squarespace extension OAuth access token"
        }
    },
    "stability-ai": {
        "api": {
            "type": "actions",
            "url": "https://prod-nlb.stability.ai/docs",
            "base_url": "https://api.stability.ai/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /user/account",
                "account": "{id}",
                "response_fields": [
                    "organizations"
                ]
            },
            "actions": [
                {
                    "name": "get_current_account",
                    "request": "GET /user/account",
                    "summary": "Read the Stability account associated with the key without generating media.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Stability AI API key"
        }
    },
    "statuspage": {
        "api": {
            "type": "actions",
            "url": "https://developer.statuspage.io/",
            "base_url": "https://api.statuspage.io/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "OAuth {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /pages/{page_id}",
                "account": "{id}",
                "response_fields": [
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_page",
                    "request": "GET /pages/{page_id}",
                    "summary": "Read the selected page's profile through the authorized management API.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "settings": [
            {
                "id": "page_id",
                "label": "Statuspage page ID",
                "placeholder": "gytm4qzbx9t6",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "help": "Copy the page ID from API info in the Statuspage management interface."
            }
        ],
        "credentialLabels": {
            "api_key": "Statuspage management API key"
        }
    },
    "storyblok": {
        "api": {
            "type": "actions",
            "url": "https://www.storyblok.com/docs/api/management/spaces/retrieve-a-single-space",
            "base_url": "https://{region.api}/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "personal_token",
                    "send": {
                        "header": "Authorization",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /spaces/{space_id}",
                "account": "{space.id}"
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Storyblok space region",
                "default": "eu",
                "choices": [
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "api": "mapi.storyblok.com"
                        }
                    },
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "api": "api-us.storyblok.com"
                        }
                    },
                    {
                        "value": "ca",
                        "label": "Canada",
                        "hosts": {
                            "api": "api-ca.storyblok.com"
                        }
                    },
                    {
                        "value": "ap",
                        "label": "Australia",
                        "hosts": {
                            "api": "api-ap.storyblok.com"
                        }
                    },
                    {
                        "value": "cn",
                        "label": "China",
                        "hosts": {
                            "api": "app.storyblokchina.cn"
                        }
                    }
                ]
            },
            {
                "id": "space_id",
                "label": "Space ID",
                "placeholder": "288868932106293",
                "pattern": "^[1-9][0-9]{0,19}$",
                "help": "Copy the numeric ID of the Storyblok space in the selected region."
            }
        ],
        "credentialLabels": {
            "personal_token": "Storyblok personal access token"
        }
    },
    "strapi": {
        "api": {
            "type": "actions",
            "url": "https://docs.strapi.io/cms/features/users-permissions/rest-api",
            "base_url": "https://{host}/api",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "user_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /users/me",
                "account": "{id}"
            }
        },
        "settings": [
            {
                "id": "host",
                "label": "Strapi instance host",
                "placeholder": "cms.example.com",
                "help": "Enter the public hostname of your Strapi installation.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {
            "user_token": "Strapi end-user JWT"
        }
    },
    "strava": {
        "api": {
            "type": "actions",
            "url": "https://developers.strava.com/docs/reference/#api-Athletes-getLoggedInAthlete",
            "base_url": "https://www.strava.com/api/v3",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "athlete_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /athlete",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "get_authenticated_athlete",
                    "request": "GET /athlete",
                    "summary": "Read the authenticated athlete profile within the granted scopes.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "credentialLabels": {
            "athlete_token": "Strava athlete OAuth access token"
        }
    },
    "stripe": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/stripe/openapi/master/openapi/spec3.json",
            "document_operations": [
                "GetBalance"
            ],
            "base_url": "https://api.stripe.com",
            "body": "form",
            "reads": [
                "PostInvoicesCreatePreview"
            ],
            "accepts": [
                {
                    "credential": "agent_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                },
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/account",
                "account": "{id}",
                "expect": {
                    "object": "account"
                }
            },
            "actions": [
                {
                    "name": "list_customers",
                    "request": "GET /v1/customers",
                    "summary": "List the first ten customers, newest first."
                },
                {
                    "name": "get_customer",
                    "request": "GET /v1/customers/{customer}",
                    "summary": "Read the customer with the given ID."
                }
            ]
        },
        "credentialLabels": {
            "agent_key": "Agent API key",
            "api_key": "Restricted or secret API key"
        }
    },
    "stytch": {
        "api": {
            "type": "actions",
            "url": "https://stytch.com/docs/api-reference/consumer/api/users/get-user",
            "base_url": "https://{environment.api}/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "project_secret",
                    "send": {
                        "basic": {
                            "username": "{project_id}",
                            "password": "{secret}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /users/{user_id}",
                "account": "{user_id}"
            }
        },
        "settings": [
            {
                "id": "environment",
                "label": "Stytch project environment",
                "default": "test",
                "choices": [
                    {
                        "value": "test",
                        "label": "Test",
                        "hosts": {
                            "api": "test.stytch.com"
                        }
                    },
                    {
                        "value": "live",
                        "label": "Live",
                        "hosts": {
                            "api": "api.stytch.com"
                        }
                    }
                ]
            },
            {
                "id": "user_id",
                "label": "Consumer user ID",
                "placeholder": "user-test-00000000-0000-4000-8000-000000000000",
                "pattern": "^user-(test|live)-[A-Za-z0-9-]{8,80}$",
                "help": "Copy a Stytch Consumer user ID from the same project environment."
            }
        ],
        "credentialLabels": {}
    },
    "supabase": {
        "api": {
            "type": "openapi",
            "description": "https://api.supabase.com/api/v1-json",
            "document_operations": [
                "v1_get_profile"
            ],
            "base_url": "https://api.supabase.com",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "own_app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {access_token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v1/organizations"
            }
        },
        "credentialLabels": {
            "access_token": "Personal access token"
        }
    },
    "surveymonkey": {
        "api": {
            "type": "actions",
            "base_url": "https://{api_host}",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "headers": {
                "Accept": "application/json"
            },
            "check": {
                "request": "GET /v3/users/me",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "list_surveys",
                    "request": "GET /v3/surveys?page=1&per_page=5",
                    "summary": "List the first five surveys available to the signed-in account."
                }
            ]
        },
        "settings": [
            {
                "id": "api_host",
                "label": "SurveyMonkey API hostname",
                "default": "api.surveymonkey.com",
                "help": "Use your account's API hostname. The default is for US accounts.",
                "host": {
                    "suffixes": [
                        "api.surveymonkey.com",
                        "api.eu.surveymonkey.com",
                        "api.surveymonkey.ca"
                    ]
                },
                "pattern": "^api\\.(?:surveymonkey\\.(?:com|ca)|eu\\.surveymonkey\\.com)$"
            }
        ],
        "credentialLabels": {
            "access_token": "SurveyMonkey access token"
        }
    },
    "synthesia": {
        "api": {
            "type": "actions",
            "url": "https://developers.synthesia.io/docs/video-api-reference/videos/list-videos",
            "base_url": "https://api.synthesia.io/v2",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /videos?limit=1",
                "response_fields": [
                    "videos"
                ]
            },
            "actions": [
                {
                    "name": "list_first_video",
                    "request": "GET /videos?limit=1",
                    "response_media_type": "application/json",
                    "summary": "Read metadata for up to one accessible video."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Synthesia Video API key"
        }
    },
    "tableau": {
        "api": {
            "type": "actions",
            "url": "https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_projects.htm",
            "base_url": "https://{host}/api/3.30",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "session_token",
                    "send": {
                        "header": "X-Tableau-Auth",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /sites/{site_id}/projects?pageSize=1&pageNumber=1",
                "response_fields": [
                    "pagination",
                    "projects"
                ]
            },
            "actions": [
                {
                    "name": "list_first_project",
                    "request": "GET /sites/{site_id}/projects?pageSize=1&pageNumber=1",
                    "response_media_type": "application/json",
                    "summary": "Read up to one project available to the signed-in user."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Tableau Cloud pod",
                "placeholder": "prod-ca-a.online.tableau.com",
                "host": {
                    "suffixes": [
                        "online.tableau.com"
                    ]
                },
                "help": "Enter the hostname of the Tableau Cloud pod where your site resides."
            },
            {
                "id": "site_id",
                "label": "Tableau site ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Use the site ID returned by the REST API sign-in response."
            }
        ],
        "credentialLabels": {
            "session_token": "Tableau REST session token"
        }
    },
    "tailscale": {
        "api": {
            "type": "actions",
            "url": "https://tailscale.com/api#tag/dns",
            "base_url": "https://api.tailscale.com/api/v2",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /tailnet/-/dns/nameservers",
                "response_fields": [
                    "dns"
                ]
            },
            "actions": [
                {
                    "name": "list_nameservers",
                    "request": "GET /tailnet/-/dns/nameservers",
                    "response_media_type": "application/json",
                    "summary": "Read global DNS nameservers in the token's tailnet."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Tailscale API access token"
        }
    },
    "tally": {
        "api": {
            "type": "openapi",
            "description": "https://developers.tally.so/api-reference/openapi.json",
            "document_operations": [
                "get_users_me"
            ],
            "base_url": "https://api.tally.so",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /users/me",
                "account": "{fullName}"
            }
        },
        "credentialLabels": {
            "api_key": "API key"
        }
    },
    "tapfiliate": {
        "api": {
            "type": "actions",
            "base_url": "https://api.tapfiliate.com/1.6",
            "url": "https://developers.tapfiliate.com/",
            "accepts": [
                {
                    "credential": "advertiser_key",
                    "send": {
                        "header": "X-Api-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /programs/{program_id}/",
                "response_fields": [
                    "id"
                ]
            },
            "actions": [
                {
                    "name": "get_program",
                    "request": "GET /programs/{program_id}/",
                    "summary": "Read the configured Tapfiliate program, including archived status where applicable."
                }
            ]
        },
        "settings": [
            {
                "id": "program_id",
                "label": "Tapfiliate program ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$",
                "help": "Enter the program identifier from the URL of its dashboard page."
            }
        ],
        "credentialLabels": {
            "advertiser_key": "Tapfiliate advertiser API key"
        }
    },
    "tavily": {
        "api": {
            "type": "actions",
            "base_url": "https://api.tavily.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /usage",
                "response_fields": [
                    "key.usage",
                    "account.current_plan"
                ]
            },
            "actions": [
                {
                    "name": "get_api_usage",
                    "request": "GET /usage",
                    "summary": "Read current-cycle credits for the selected key and the account's plan and pay-as-you-go usage and limits, including endpoint-level counters."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Tavily API key"
        }
    },
    "teachable": {
        "api": {
            "type": "actions",
            "url": "https://docs.teachable.com/reference/listcourses",
            "base_url": "https://developers.teachable.com/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "apiKey",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /courses?per=1",
                "response_fields": [
                    "courses",
                    "meta"
                ]
            },
            "actions": [
                {
                    "name": "list_first_course",
                    "request": "GET /courses?per=1",
                    "response_media_type": "application/json",
                    "summary": "Read metadata for up to one course in the school."
                }
            ]
        },
        "credentialLabels": {
            "api_key": "Teachable school API key"
        }
    },
    "teamwork": {
        "api": {
            "type": "actions",
            "url": "https://apidocs.teamwork.com/docs/teamwork/v3/people/get-projects-api-v3-me-json",
            "base_url": "https://{host}/projects/api/v3",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /me.json",
                "account": "{person.id}"
            },
            "actions": [
                {
                    "name": "get_current_person",
                    "request": "GET /me.json",
                    "response_media_type": "application/json",
                    "summary": "Read the authenticated Teamwork user's profile and site settings."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Teamwork site hostname",
                "placeholder": "example.teamwork.com",
                "host": {
                    "suffixes": [
                        "teamwork.com"
                    ]
                },
                "help": "Use the Teamwork hostname of the site that authorized the REST token."
            }
        ],
        "credentialLabels": {
            "access_token": "Teamwork API OAuth access token"
        }
    },
    "telegram": {
        "api": {
            "type": "actions",
            "base_url": "https://api.telegram.org",
            "body": "form",
            "accepts": [
                {
                    "credential": "bot_token",
                    "send": {
                        "path": "/bot{token}"
                    }
                }
            ],
            "actions": [
                {
                    "name": "getMe",
                    "request": "GET /getMe",
                    "summary": "A simple method for testing your bot's authentication token. Returns the bot's own details."
                },
                {
                    "name": "sendMessage",
                    "request": "POST /sendMessage",
                    "summary": "Sends a text message (1 to 4096 characters) to a chat, optionally into a forum topic (message_thread_id). Returns the sent message.",
                    "input": {
                        "chat_id": {
                            "type": "string",
                            "required": true,
                            "description": "The chat to send to: its id, or a channel's @username."
                        },
                        "text": {
                            "type": "string",
                            "required": true,
                            "description": "Text of the message to be sent, 1 to 4096 characters."
                        },
                        "message_thread_id": {
                            "type": "integer",
                            "description": "Unique identifier for the target message thread (topic) of a forum; for forum supergroups only."
                        }
                    }
                },
                {
                    "name": "getWebhookInfo",
                    "request": "GET /getWebhookInfo",
                    "summary": "Gets the current webhook status."
                }
            ],
            "check": {
                "request": "GET /getMe",
                "expect": {
                    "ok": true
                },
                "account": "{result.username}"
            }
        },
        "credentialLabels": {
            "bot_token": "Bot token"
        }
    },
    "telnyx": {
        "api": {
            "type": "actions",
            "base_url": "https://api.telnyx.com/v2",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /messaging_profiles/{profile_id}",
                "account": "{data.id}"
            }
        },
        "settings": [
            {
                "id": "profile_id",
                "label": "Messaging profile ID",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "pattern": "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$",
                "help": "Enter the ID of the messaging profile you manage."
            }
        ],
        "credentialLabels": {
            "api_key": "Telnyx API v2 key"
        }
    },
    "temporal": {
        "api": {
            "type": "actions",
            "url": "https://docs.temporal.io/cloud/namespaces",
            "base_url": "https://saas-api.tmprl.cloud",
            "headers": {
                "Accept": "application/json",
                "temporal-cloud-api-version": "v0.27.0"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /cloud/namespaces/{namespace}",
                "account": "{namespace.namespace}"
            },
            "actions": [
                {
                    "name": "get_namespace",
                    "request": "GET /cloud/namespaces/{namespace}",
                    "response_media_type": "application/json",
                    "summary": "Read metadata for the owner-selected Temporal Cloud namespace."
                }
            ]
        },
        "settings": [
            {
                "id": "namespace",
                "label": "Temporal Cloud namespace ID",
                "placeholder": "example.account",
                "pattern": "^[a-z0-9][a-z0-9-]{0,62}\\.[a-z0-9][a-z0-9-]{0,62}$",
                "help": "Copy the full namespace ID including the account suffix from Temporal Cloud."
            }
        ],
        "credentialLabels": {
            "api_key": "Temporal Cloud API key"
        }
    },
    "thinkific": {
        "api": {
            "type": "actions",
            "url": "https://developers.thinkific.com/api/api-documentation/",
            "base_url": "https://api.thinkific.com/api/public/v1",
            "headers": {
                "Accept": "application/json",
                "X-Auth-Subdomain": "{subdomain}"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-Auth-API-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /courses?limit=1",
                "response_fields": [
                    "items",
                    "meta"
                ]
            },
            "actions": [
                {
                    "name": "list_first_course",
                    "request": "GET /courses?limit=1",
                    "response_media_type": "application/json",
                    "summary": "Read metadata for up to one course in the selected school."
                }
            ]
        },
        "settings": [
            {
                "id": "subdomain",
                "label": "Thinkific school subdomain",
                "placeholder": "example-school",
                "pattern": "^[a-z0-9][a-z0-9-]{0,62}$",
                "help": "Enter the school subdomain shown in the Thinkific API settings."
            }
        ],
        "credentialLabels": {
            "api_key": "Thinkific school API key"
        }
    },
    "ticktick": {
        "api": {
            "type": "actions",
            "url": "https://developer.ticktick.com/docs/openapi.md",
            "base_url": "https://api.ticktick.com/open/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /project/{project_id}",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "get_project",
                    "request": "GET /project/{project_id}",
                    "response_media_type": "application/json",
                    "summary": "Read the configured project's metadata."
                }
            ]
        },
        "settings": [
            {
                "id": "project_id",
                "label": "TickTick project ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$",
                "placeholder": "6226ff9877acee87727f6bca",
                "help": "Copy the ID of the project the token may read."
            }
        ],
        "credentialLabels": {
            "access_token": "TickTick OAuth access token"
        }
    },
    "tiktok": {
        "api": {
            "type": "actions",
            "url": "https://developers.tiktok.com/docs/en/tiktok-api-v2-get-user-info",
            "base_url": "https://open.tiktokapis.com",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v2/user/info/?fields=open_id",
                "expect": {
                    "error.code": "ok"
                },
                "account": "{data.user.open_id}"
            },
            "actions": [
                {
                    "name": "get_authorized_user",
                    "request": "GET /v2/user/info/?fields=open_id",
                    "response_media_type": "application/json",
                    "summary": "Read the consenting user's app-scoped ID."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "TikTok user access token"
        }
    },
    "todoist": {
        "api": {
            "type": "openapi",
            "description": "https://developer.todoist.com/openapi.json",
            "document_operations": [
                "user_info_api_v1_user_get"
            ],
            "base_url": "https://api.todoist.com",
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
                "request": "GET /api/v1/user",
                "account": "{full_name}"
            }
        },
        "credentialLabels": {
            "token": "Personal API token"
        }
    },
    "toggl-track": {
        "api": {
            "type": "actions",
            "base_url": "https://api.track.toggl.com/api/v9",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "basic": {
                            "username": "{token}",
                            "password": "api_token"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /me?with_related_data=false",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "read_current_time_entry",
                    "request": "GET /me/time_entries/current",
                    "summary": "Read the authenticated user's single running time entry when one exists."
                }
            ]
        },
        "credentialLabels": {
            "api_token": "Toggl Track API token"
        }
    },
    "trello": {
        "api": {
            "type": "actions",
            "base_url": "https://api.trello.com",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "OAuth oauth_consumer_key=\"{key}\", oauth_token=\"{token}\""
                    }
                }
            ],
            "check": {
                "request": "GET /1/members/me",
                "account": "{username}"
            },
            "actions": [
                {
                    "name": "get_me",
                    "request": "GET /1/members/me",
                    "summary": "Get the member the token belongs to."
                }
            ]
        },
        "credentialLabels": {}
    },
    "trigger-dev": {
        "api": {
            "type": "actions",
            "url": "https://trigger.dev/docs/management/runs/list",
            "base_url": "https://api.trigger.dev",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "environment_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v1/runs?page[size]=10",
                "response_fields": [
                    "data",
                    "pagination"
                ]
            },
            "actions": [
                {
                    "name": "list_recent_runs",
                    "request": "GET /api/v1/runs?page[size]=10",
                    "response_media_type": "application/json",
                    "summary": "Read the first page of up to ten recent runs in the selected environment."
                }
            ]
        },
        "credentialLabels": {
            "environment_key": "Trigger.dev environment key"
        }
    },
    "trustpilot": {
        "api": {
            "type": "actions",
            "url": "https://developers.trustpilot.com/business-units-api",
            "base_url": "https://api.trustpilot.com/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "apikey",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /business-units/{business_unit_id}/categories",
                "response_fields": [
                    "categories"
                ]
            },
            "actions": [
                {
                    "name": "get_business_categories",
                    "request": "GET /business-units/{business_unit_id}/categories",
                    "response_media_type": "application/json",
                    "summary": "Read categories for the selected Trustpilot business unit."
                }
            ]
        },
        "settings": [
            {
                "id": "business_unit_id",
                "label": "Trustpilot business unit ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$",
                "placeholder": "4bf2b69100006400050ce5ee",
                "help": "Obtain the ID for the business unit using the documented domain lookup."
            }
        ],
        "credentialLabels": {
            "api_key": "Trustpilot API key"
        }
    },
    "twilio": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_api_v2010.json",
            "document_operations": [
                "ListAvailablePhoneNumberCountry"
            ],
            "base_url": "https://api.twilio.com",
            "body": "form",
            "accepts": [
                {
                    "credential": "basic",
                    "send": {
                        "basic": {
                            "username": "{sid}",
                            "password": "{secret}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /2010-04-01/Accounts.json"
            }
        },
        "settings": [
            {
                "id": "account_sid",
                "label": "Account SID",
                "pattern": "^AC[0-9a-fA-F]{32}$",
                "placeholder": "AC00000000000000000000000000000000",
                "help": "Your account's SID, on the Twilio Console dashboard. Replies are sent as messages of this account."
            }
        ],
        "credentialLabels": {}
    },
    "twitch": {
        "api": {
            "type": "actions",
            "base_url": "https://api.twitch.tv",
            "accepts": [
                {
                    "credential": "app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {access_token}",
                        "headers": {
                            "Client-Id": "{client_id}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /helix/eventsub/subscriptions"
            },
            "actions": [
                {
                    "name": "list_eventsub_subscriptions",
                    "request": "GET /helix/eventsub/subscriptions",
                    "summary": "List the EventSub webhook and conduit subscriptions the app created. Optional query parameters: status, type, user_id, subscription_id, conduit_id, after; only one filter may be used per request."
                },
                {
                    "name": "create_eventsub_subscription",
                    "request": "POST /helix/eventsub/subscriptions",
                    "summary": "Create one EventSub subscription. The JSON body needs type, version, condition and transport (method webhook with callback and a secret of 10 to 100 ASCII characters); an app access token is required for the webhook transport.",
                    "input": {
                        "type": {
                            "type": "string",
                            "required": true,
                            "description": "The subscription type to create."
                        },
                        "version": {
                            "type": "string",
                            "required": true,
                            "description": "The version of the subscription type definition to use."
                        },
                        "condition": {
                            "type": "object",
                            "required": true,
                            "description": "Parameter values specific to the subscription type."
                        },
                        "transport": {
                            "type": "object",
                            "required": true,
                            "description": "Details for how Twitch sends notifications: method (required; one of webhook, websocket, conduit), callback (HTTPS URL on port 443, webhook only), secret (10 to 100 ASCII characters, webhook only), session_id (websocket only), conduit_id (conduit only)."
                        },
                        "is_batching_enabled": {
                            "type": "boolean",
                            "description": "Must be true for drop.entitlement.grant and false or omitted for other types."
                        }
                    }
                },
                {
                    "name": "delete_eventsub_subscription",
                    "request": "DELETE /helix/eventsub/subscriptions",
                    "summary": "Delete an EventSub subscription; the required query parameter id names it.",
                    "input": {
                        "id": {
                            "type": "string",
                            "required": true,
                            "description": "The ID of the subscription to delete.",
                            "in": "query"
                        }
                    }
                }
            ]
        },
        "credentialLabels": {}
    },
    "typeform": {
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
        "credentialLabels": {
            "token": "Typeform personal access token"
        }
    },
    "typesense": {
        "api": {
            "type": "actions",
            "url": "https://typesense.org/docs/latest/api/collections.html#retrieve-a-collection",
            "base_url": "https://{host}",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-TYPESENSE-API-KEY",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /collections/{collection}",
                "response_fields": [
                    "name",
                    "num_documents"
                ]
            },
            "actions": [
                {
                    "name": "get_collection",
                    "request": "GET /collections/{collection}",
                    "response_media_type": "application/json",
                    "summary": "Read the selected collection's schema and metadata."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Typesense Cloud nearest-node hostname",
                "placeholder": "example.a1.typesense.net",
                "host": {
                    "suffixes": [
                        "a1.typesense.net"
                    ]
                },
                "help": "Copy the HTTPS nearest-node hostname from the Typesense Cloud cluster."
            },
            {
                "id": "collection",
                "label": "Collection name",
                "placeholder": "products",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$",
                "help": "Enter the name of the one collection the API key is allowed to read."
            }
        ],
        "credentialLabels": {
            "api_key": "Typesense collection API key"
        }
    },
    "unbounce": {
        "api": {
            "type": "actions",
            "url": "https://developer.unbounce.com/api_reference/",
            "base_url": "https://api.unbounce.com",
            "headers": {
                "Accept": "application/vnd.unbounce.api.v0.4+json"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /users/self",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "get_current_user",
                    "request": "GET /users/self",
                    "response_media_type": "application/vnd.unbounce.api.v0.4+json",
                    "summary": "Read the authenticated Unbounce user's profile."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Unbounce OAuth access token"
        }
    },
    "upstash": {
        "api": {
            "type": "actions",
            "base_url": "https://{endpoint}",
            "url": "https://upstash.com/docs/redis/features/restapi",
            "accepts": [
                {
                    "credential": "rest_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /ping",
                "expect": {
                    "result": "PONG"
                }
            },
            "actions": [
                {
                    "name": "ping",
                    "request": "GET /ping",
                    "response_media_type": "application/json",
                    "summary": "Check the connection to this Redis database and return PONG."
                }
            ]
        },
        "settings": [
            {
                "id": "endpoint",
                "label": "Upstash Redis REST hostname",
                "host": {
                    "suffixes": [
                        "upstash.io"
                    ]
                },
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.upstash\\.io$",
                "placeholder": "fixture.upstash.io",
                "help": "Copy the hostname alone from your database's HTTPS REST endpoint."
            }
        ],
        "credentialLabels": {
            "rest_token": "Upstash Redis REST token"
        }
    },
    "uptimerobot": {
        "api": {
            "type": "actions",
            "base_url": "https://api.uptimerobot.com/v3",
            "accepts": [
                {
                    "credential": "read_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /tags?limit=1"
            },
            "actions": [
                {
                    "name": "get_monitor_uptime",
                    "request": "GET /monitors/{monitor_id}/stats/uptime",
                    "summary": "Read one monitor's uptime statistics for the last 24 hours."
                }
            ]
        },
        "credentialLabels": {
            "read_key": "UptimeRobot read-only API key"
        }
    },
    "vanta": {
        "api": {
            "type": "actions",
            "url": "https://developer.vanta.com/api-reference/controls/list-controls",
            "base_url": "https://{region.api}/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /controls?pageSize=1",
                "expect": {
                    "results.pageInfo.hasNextPage": [
                        false,
                        true
                    ]
                },
                "response_fields": [
                    "results.data",
                    "results.totalCount"
                ]
            },
            "actions": [
                {
                    "name": "list_first_control",
                    "request": "GET /controls?pageSize=1",
                    "response_media_type": "application/json",
                    "summary": "Read the first page of at most one Vanta control."
                }
            ]
        },
        "settings": [
            {
                "id": "region",
                "label": "Vanta region",
                "default": "us",
                "choices": [
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "api": "api.vanta.com"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "api": "api.eu.vanta.com"
                        }
                    },
                    {
                        "value": "au",
                        "label": "Australia",
                        "hosts": {
                            "api": "api.aus.vanta.com"
                        }
                    },
                    {
                        "value": "gov",
                        "label": "Government cloud",
                        "hosts": {
                            "api": "api.vanta-gov.com"
                        }
                    }
                ]
            }
        ],
        "credentialLabels": {
            "access_token": "Vanta OAuth access token"
        }
    },
    "vapi": {
        "api": {
            "type": "actions",
            "url": "https://docs.vapi.ai/api-reference/assistants/get",
            "base_url": "https://api.vapi.ai",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /assistant/{assistant_id}",
                "response_fields": [
                    "id"
                ],
                "account": "{orgId}"
            },
            "actions": [
                {
                    "name": "get_assistant",
                    "request": "GET /assistant/{assistant_id}",
                    "response_media_type": "application/json",
                    "summary": "Read the configuration of the selected assistant."
                }
            ]
        },
        "settings": [
            {
                "id": "assistant_id",
                "label": "Vapi assistant ID",
                "pattern": "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$",
                "placeholder": "00000000-0000-4000-8000-000000000000",
                "help": "Copy the assistant ID from the Vapi Dashboard."
            }
        ],
        "credentialLabels": {
            "api_key": "Vapi private API key"
        }
    },
    "vercel": {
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
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "vero": {
        "api": {
            "type": "actions",
            "base_url": "https://api.getvero.com/api/v2",
            "accepts": [
                {
                    "credential": "campaigns_api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ],
            "check": {
                "request": "GET /broadcasts?limit=1",
                "expect": {
                    "has_more": [
                        true,
                        false
                    ]
                },
                "response_fields": [
                    "data"
                ]
            },
            "actions": [
                {
                    "name": "get_broadcast",
                    "request": "GET /broadcasts/{id}",
                    "response_media_type": "application/json",
                    "input": {
                        "id": {
                            "type": "integer",
                            "required": true,
                            "description": "The numeric ID of the broadcast."
                        }
                    },
                    "summary": "Read one Vero broadcast's metadata by ID."
                }
            ]
        },
        "credentialLabels": {
            "campaigns_api_key": "Vero Campaigns API key"
        }
    },
    "viber": {
        "api": {
            "type": "actions",
            "base_url": "https://chatapi.viber.com/pa",
            "accepts": [
                {
                    "credential": "bot_token",
                    "send": {
                        "header": "X-Viber-Auth-Token",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "POST /get_account_info",
                "body": {},
                "account": "{id}",
                "response_fields": [
                    "id"
                ],
                "expect": {
                    "status": 0
                }
            }
        },
        "credentialLabels": {
            "bot_token": "Bot token"
        }
    },
    "vimeo": {
        "api": {
            "type": "actions",
            "url": "https://developer.vimeo.com/api/reference/",
            "base_url": "https://api.vimeo.com",
            "headers": {
                "Accept": "application/vnd.vimeo.user+json;version=3.4"
            },
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /me?fields=uri",
                "account": "{uri}"
            },
            "actions": [
                {
                    "name": "get_authorized_user",
                    "request": "GET /me?fields=uri",
                    "summary": "Read the authenticated member's Vimeo user URI."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Vimeo authenticated access token"
        }
    },
    "vonage": {
        "api": {
            "type": "actions",
            "base_url": "https://rest.nexmo.com",
            "accepts": [
                {
                    "credential": "account",
                    "send": {
                        "basic": {
                            "username": "{api_key}",
                            "password": "{api_secret}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /account/get-balance",
                "response_fields": [
                    "value",
                    "autoReload"
                ]
            },
            "actions": [
                {
                    "name": "get_balance",
                    "request": "GET /account/get-balance",
                    "summary": "Read the account balance and auto-reload setting."
                }
            ]
        },
        "credentialLabels": {}
    },
    "vtex": {
        "api": {
            "type": "actions",
            "url": "https://developers.vtex.com/docs/api-reference/catalog-api#product",
            "base_url": "https://{store}.vtexcommercestable.com.br",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "app_key_pair",
                    "send": {
                        "header": "X-VTEX-API-AppToken",
                        "value": "{app_token}",
                        "headers": {
                            "X-VTEX-API-AppKey": "{app_key}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /api/catalog/pvt/product/{product_id}",
                "response_fields": [
                    "Id",
                    "Name"
                ]
            },
            "actions": [
                {
                    "name": "get_product",
                    "request": "GET /api/catalog/pvt/product/{product_id}",
                    "response_media_type": "application/json",
                    "summary": "Read one product in the selected account's private catalog."
                }
            ]
        },
        "settings": [
            {
                "id": "store",
                "label": "VTEX account name",
                "placeholder": "example",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Enter the account name from the production VTEX hostname."
            },
            {
                "id": "product_id",
                "label": "Catalog product ID",
                "placeholder": "42",
                "pattern": "^[1-9][0-9]{0,9}$",
                "help": "Enter an existing product ID readable by the application key."
            }
        ],
        "credentialLabels": {}
    },
    "wave": {
        "api": {
            "type": "graphql",
            "url": "https://developer.waveapps.com/hc/en-us/articles/50682329964564-4-Making-API-calls",
            "base_url": "https://gql.waveapps.com",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "POST /graphql/public",
                "body": {
                    "query": "query { businesses(page: 1, pageSize: 1) { edges { node { id } } } }"
                },
                "account": "{data.businesses.edges.0.node.id}"
            }
        },
        "credentialLabels": {
            "access_token": "Wave access token"
        }
    },
    "wealthbox": {
        "api": {
            "type": "actions",
            "url": "https://dev.wealthbox.com/"
        },
        "credentialLabels": {}
    },
    "weaviate": {
        "api": {
            "type": "actions",
            "url": "https://docs.weaviate.io/weaviate/api/rest",
            "base_url": "https://{host}/v1",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /schema/{collection}",
                "response_fields": [
                    "class",
                    "properties"
                ]
            },
            "actions": [
                {
                    "name": "get_collection",
                    "request": "GET /schema/{collection}",
                    "response_media_type": "application/json",
                    "summary": "Read the selected collection definition from Weaviate Cloud."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "Weaviate Cloud REST hostname",
                "placeholder": "example.weaviate.cloud",
                "host": {
                    "suffixes": [
                        "weaviate.cloud"
                    ]
                },
                "help": "Copy the REST hostname from the Weaviate Cloud console."
            },
            {
                "id": "collection",
                "label": "Collection name",
                "placeholder": "Products",
                "pattern": "^[A-Z][A-Za-z0-9_]{0,127}$",
                "help": "Enter a collection whose definition the API key can read."
            }
        ],
        "credentialLabels": {
            "api_key": "Weaviate Cloud API key"
        }
    },
    "webex": {
        "api": {
            "type": "actions",
            "url": "https://developer.webex.com/messaging/docs/api/v1/people",
            "base_url": "https://webexapis.com/v1",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /people/me",
                "account": "{id}"
            },
            "actions": [
                {
                    "name": "get_my_profile",
                    "request": "GET /people/me",
                    "summary": "Read the signed-in Webex user's profile."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Webex REST bearer token"
        }
    },
    "webflow": {
        "api": {
            "type": "openapi",
            "description": "https://raw.githubusercontent.com/webflow/openapi-spec/main/openapi/v2.yml",
            "document_operations": [
                "list_sites"
            ],
            "base_url": "https://api.webflow.com",
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                },
                {
                    "credential": "app",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /v2/sites"
            }
        },
        "credentialLabels": {
            "token": "Site token or workspace token"
        }
    },
    "wechat": {
        "api": {
            "type": "discovery",
            "url": "https://pay.wechatpay.cn/doc/v3/partner/4012715700"
        },
        "credentialLabels": {}
    },
    "whatsapp": {
        "api": {
            "type": "actions",
            "base_url": "https://graph.facebook.com",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "actions": [
                {
                    "name": "get_phone_number",
                    "request": "GET /v27.0/{phone_number_id}",
                    "summary": "Gets the business phone number's display number, verified name and quality rating."
                }
            ],
            "check": {
                "request": "GET /v27.0/{phone_number_id}",
                "account": "{verified_name} ({display_phone_number})"
            }
        },
        "settings": [
            {
                "id": "phone_number_id",
                "label": "Phone number ID",
                "pattern": "^[0-9]+$",
                "placeholder": "106540352242922",
                "help": "The business phone number's ID, shown in the Meta App Dashboard under WhatsApp, API Setup. It is not the phone number itself."
            }
        ],
        "credentialLabels": {
            "access_token": "System user access token"
        }
    },
    "wikipedia": {
        "api": {
            "type": "actions",
            "base_url": "https://en.wikipedia.org/w/rest.php/v1",
            "headers": {
                "Accept": "application/json",
                "User-Agent": "{client_name}/1.0 ({contact_url})"
            },
            "actions": [
                {
                    "name": "read_page_metadata",
                    "request": "GET /page/{title}/bare",
                    "summary": "Read one public English Wikipedia page's title, latest revision, license, and HTML link. The response contains metadata without the article text.",
                    "input": {
                        "title": {
                            "type": "string",
                            "in": "path",
                            "required": true,
                            "description": "Enter the normalized Wikipedia page title without a slash."
                        }
                    },
                    "response_media_type": "application/json"
                }
            ]
        },
        "settings": [
            {
                "id": "client_name",
                "label": "Wikimedia client name",
                "placeholder": "MetadataReader",
                "pattern": "^[A-Za-z][A-Za-z0-9._-]{1,47}$",
                "help": "Enter a name that identifies the application making requests."
            },
            {
                "id": "contact_url",
                "label": "Wikimedia operator contact URL",
                "placeholder": "https://example.com/contact",
                "pattern": "^https://[a-zA-Z0-9][a-zA-Z0-9.-]{0,252}(?:/[a-zA-Z0-9./_~%+-]{0,160})?$",
                "help": "Give a public HTTPS page where Wikimedia can contact the client operator."
            }
        ],
        "credentialLabels": {}
    },
    "wise": {
        "api": {
            "type": "actions",
            "url": "https://docs.wise.com/api-reference/2026q3/profile/profileget",
            "base_url": "https://api.wise.com/2026Q3",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "personal_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /profiles/{profile_id}",
                "account": "{id}",
                "response_fields": [
                    "type"
                ]
            },
            "actions": [
                {
                    "name": "get_profile",
                    "request": "GET /profiles/{profile_id}",
                    "response_media_type": "application/json",
                    "summary": "Read the configured Wise profile using its authorized token."
                }
            ]
        },
        "settings": [
            {
                "id": "profile_id",
                "label": "Wise profile ID",
                "placeholder": "1234",
                "pattern": "^[1-9][0-9]{0,18}$",
                "help": "Enter the numeric ID of an authorized Wise profile."
            }
        ],
        "credentialLabels": {
            "personal_token": "Wise personal API token"
        }
    },
    "wistia": {
        "api": {
            "type": "actions",
            "url": "https://docs.wistia.com/reference/getaccountdetails",
            "base_url": "https://api.wistia.com/modern",
            "headers": {
                "Accept": "application/json",
                "X-Wistia-API-Version": "2026-11"
            },
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /account",
                "account": "{id}",
                "response_fields": [
                    "name"
                ]
            },
            "actions": [
                {
                    "name": "get_current_account",
                    "request": "GET /account",
                    "response_media_type": "application/json",
                    "summary": "Read the authorized Wistia account's name, URL, and media counts."
                }
            ]
        },
        "credentialLabels": {
            "api_token": "Wistia Data API token"
        }
    },
    "wix": {
        "api": {
            "type": "actions",
            "base_url": "https://www.wixapis.com",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /site-properties/v4/properties?fields.paths=locale",
                "response_fields": [
                    "version",
                    "properties.locale.languageCode"
                ]
            },
            "actions": [
                {
                    "name": "get_site_locale",
                    "request": "GET /site-properties/v4/properties?fields.paths=locale",
                    "summary": "Read the Wix site's language and country settings."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "wiz": {
        "api": {
            "type": "discovery",
            "url": "https://docs.wiz.io/docs/set-up-wiz-mcp-server"
        },
        "credentialLabels": {}
    },
    "woocommerce": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "read_key",
                    "send": {
                        "basic": {
                            "username": "{consumer_key}",
                            "password": "{consumer_secret}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /wp-json/wc/v3/products?per_page=1&status=publish&_fields=id"
            },
            "actions": [
                {
                    "name": "list_published_products",
                    "request": "GET /wp-json/wc/v3/products?per_page=10&status=publish",
                    "summary": "List up to ten published products in this store."
                }
            ]
        },
        "settings": [
            {
                "id": "host",
                "label": "WooCommerce store hostname",
                "placeholder": "store.example.com",
                "help": "Use a store serving /wp-json at the site root. Select a WordPress permalink structure other than Plain.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {}
    },
    "wordpress-site": {
        "api": {
            "type": "actions",
            "base_url": "https://{host}",
            "accepts": [
                {
                    "credential": "application_password",
                    "send": {
                        "basic": {
                            "username": "{username}",
                            "password": "{password}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /wp-json/wp/v2/users/me",
                "account": "{name}"
            }
        },
        "settings": [
            {
                "id": "host",
                "label": "Site host",
                "placeholder": "example.com",
                "help": "The host name of your WordPress site, without https:// and without a path.",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "credentialLabels": {}
    },
    "wordpress": {
        "api": {
            "type": "actions",
            "base_url": "https://public-api.wordpress.com",
            "accepts": [
                {
                    "credential": "app"
                }
            ],
            "check": {
                "request": "GET /rest/v1.1/me"
            }
        },
        "credentialLabels": {}
    },
    "workable": {
        "api": {
            "type": "actions",
            "url": "https://workable.readme.io/reference/jobs",
            "base_url": "https://{subdomain}.workable.com/spi/v3",
            "accepts": [
                {
                    "credential": "spi_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /jobs?state=published&limit=1",
                "response_fields": [
                    "jobs"
                ]
            },
            "actions": [
                {
                    "name": "get_job",
                    "request": "GET /jobs/{shortcode}",
                    "summary": "Read one job visible to the access token by its system-generated shortcode.",
                    "input": {
                        "shortcode": {
                            "type": "string",
                            "required": true,
                            "description": "System-generated job shortcode from Workable, such as AE84C38EE2."
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "subdomain",
                "label": "Workable account subdomain",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Enter the account label before .workable.com without the scheme, domain, or path."
            }
        ],
        "credentialLabels": {
            "spi_token": "Workable SPI access token"
        }
    },
    "workday": {
        "api": {
            "type": "discovery",
            "url": "https://developer.workday.com/rest-api-explorer/"
        },
        "credentialLabels": {}
    },
    "workos": {
        "api": {
            "type": "actions",
            "base_url": "https://api.workos.com",
            "accepts": [
                {
                    "credential": "environment_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {api_key}"
                    }
                }
            ],
            "check": {
                "request": "GET /events?events=dsync.user.created,dsync.user.updated&limit=1",
                "expect": {
                    "object": "list"
                },
                "response_fields": [
                    "data",
                    "list_metadata"
                ]
            }
        },
        "credentialLabels": {
            "environment_key": "WorkOS environment API key"
        }
    },
    "wrike": {
        "api": {
            "type": "openapi",
            "description": "https://developers.wrike.com/openapi/wrike_api_v4_ver154.yaml",
            "document_operations": [
                "GET_account_empty"
            ],
            "base_url": "https://{api_host}/api/v4",
            "headers": {
                "Accept": "application/json"
            },
            "accepts": [
                {
                    "credential": "permanent_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /contacts?me=true",
                "expect": {
                    "kind": "contacts",
                    "data.0.me": true
                },
                "account": "{data.0.id}"
            },
            "actions": [
                {
                    "name": "get_current_account",
                    "request": "GET /account",
                    "summary": "Read the current Wrike account."
                }
            ]
        },
        "settings": [
            {
                "id": "api_host",
                "label": "Wrike account hostname",
                "help": "Copy the hostname from your Wrike account URL. Use the hostname where the token's account is hosted.",
                "placeholder": "www.wrike.com",
                "pattern": "^(?:www|app-(?:eu|us2|ap))\\.wrike\\.com$",
                "host": {
                    "suffixes": [
                        "wrike.com"
                    ]
                }
            }
        ],
        "credentialLabels": {
            "permanent_token": "Wrike Permanent Access Token"
        }
    },
    "wufoo": {
        "api": {
            "type": "actions",
            "url": "https://wufoo.github.io/docs/",
            "base_url": "https://{subdomain}.wufoo.com/api/v3",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{token}",
                            "password": "wufoo"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /forms.json?limit=1&page=1",
                "response_fields": [
                    "Forms"
                ]
            },
            "actions": [
                {
                    "name": "get_form",
                    "request": "GET /forms/{form_hash}.json",
                    "summary": "Read metadata for one form by its Wufoo form hash.",
                    "input": {
                        "form_hash": {
                            "type": "string",
                            "required": true,
                            "description": "The form hash shown in its API Information page."
                        }
                    }
                }
            ]
        },
        "settings": [
            {
                "id": "subdomain",
                "label": "Wufoo account subdomain",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Enter your Wufoo account label before .wufoo.com without a scheme or path."
            }
        ],
        "credentialLabels": {
            "api_key": "Wufoo API key"
        }
    },
    "x": {
        "api": {
            "type": "openapi",
            "description": "https://docs.x.com/openapi.json",
            "document_operations": [
                "getUsersMe"
            ],
            "document_response_schemas": false,
            "base_url": "https://api.x.com",
            "accepts": [
                {
                    "credential": "oauth_app"
                }
            ],
            "check": {
                "request": "GET /2/users/me",
                "account": "{data.username}"
            }
        },
        "credentialLabels": {}
    },
    "xero": {
        "api": {
            "type": "actions",
            "base_url": "https://api.xero.com",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ],
            "check": {
                "request": "GET /connections",
                "account": "{0.tenantName}"
            },
            "actions": [
                {
                    "name": "list_connections",
                    "request": "GET /connections",
                    "summary": "List the tenants (organisations and Practice Manager accounts) the signed-in person has connected to the app: id, tenantId, tenantType, tenantName, createdDateUtc and updatedDateUtc. Optional query authEventId keeps only those connected in one sign-in."
                }
            ]
        },
        "credentialLabels": {}
    },
    "yotpo": {
        "api": {
            "type": "actions",
            "base_url": "https://api.yotpo.com/core/v3",
            "accepts": [
                {
                    "credential": "store_token",
                    "send": {
                        "header": "X-Yotpo-Token",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "GET /stores/{store_id}/products?limit=1",
                "response_fields": [
                    "products"
                ]
            },
            "actions": [
                {
                    "name": "list_first_product",
                    "request": "GET /stores/{store_id}/products?limit=1",
                    "summary": "Read at most one product and its pagination metadata from the selected merchant store.",
                    "response_media_type": "application/json"
                }
            ]
        },
        "settings": [
            {
                "id": "store_id",
                "label": "Yotpo store ID",
                "pattern": "^[A-Za-z0-9_-]{1,128}$",
                "placeholder": "fixture-store",
                "help": "Copy the store ID, also called the app key, from Yotpo admin."
            }
        ],
        "credentialLabels": {
            "store_token": "Yotpo store access token"
        }
    },
    "you-com": {
        "api": {
            "type": "actions",
            "base_url": "https://ydc-index.io",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "X-API-Key",
                        "value": "{token}"
                    }
                }
            ],
            "check": {
                "request": "POST /v1/search",
                "body": {
                    "query": "what is distributed tracing",
                    "count": 1
                },
                "response_fields": [
                    "results",
                    "metadata.search_uuid"
                ]
            }
        },
        "credentialLabels": {
            "api_key": "API key"
        }
    },
    "youtrack": {
        "api": {
            "type": "actions",
            "base_url": "https://{site_host}",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/users/me?fields=id%2Clogin",
                "account": "{id}",
                "response_fields": [
                    "id"
                ]
            },
            "actions": [
                {
                    "name": "read_current_user",
                    "request": "GET /api/users/me?fields=id%2Clogin",
                    "summary": "Read the current YouTrack user's ID and login."
                }
            ]
        },
        "settings": [
            {
                "id": "site_host",
                "label": "YouTrack Cloud host",
                "placeholder": "example.youtrack.cloud",
                "host": {
                    "suffixes": [
                        "youtrack.cloud"
                    ]
                },
                "help": "Enter your YouTrack Cloud instance hostname."
            }
        ],
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "youtube": {
        "api": {
            "type": "discovery",
            "description": "https://youtube.googleapis.com/$discovery/rest?version=v3",
            "base_url": "https://youtube.googleapis.com",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ],
            "check": {
                "request": "GET /youtube/v3/channels?part=snippet&mine=true",
                "account": "{items.0.snippet.title}"
            }
        },
        "credentialLabels": {}
    },
    "zendesk-sell": {
        "api": {
            "type": "actions",
            "base_url": "https://api.getbase.com/v2",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /users/self",
                "account": "{data.id}",
                "response_fields": [
                    "data.id"
                ]
            },
            "actions": [
                {
                    "name": "read_current_user",
                    "request": "GET /users/self",
                    "summary": "Read the Zendesk Sell user associated with the access token."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "zendesk": {
        "api": {
            "type": "openapi",
            "description": "https://developer.zendesk.com/zendesk/oas.yaml",
            "document_operations": [
                "ShowCurrentUser"
            ],
            "base_url": "https://{subdomain}.zendesk.com",
            "reads": [
                "ValidateTrigger"
            ],
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "basic": {
                            "username": "{email}/token",
                            "password": "{api_token}"
                        }
                    }
                },
                {
                    "credential": "app"
                }
            ],
            "check": {
                "request": "GET /api/v2/users/me",
                "account": "{user.name}"
            }
        },
        "settings": [
            {
                "id": "subdomain",
                "label": "Zendesk subdomain",
                "placeholder": "mondocam",
                "help": "The first part of your Zendesk address. If the address is https://mondocam.zendesk.com, enter mondocam. Use your Zendesk core subdomain, not a host-mapped one.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "credentialLabels": {}
    },
    "zep": {
        "api": {
            "type": "actions",
            "url": "https://help.getzep.com/v4/sdk-reference/project/get",
            "base_url": "https://api.getzep.com/api/v4",
            "accepts": [
                {
                    "credential": "project_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Api-Key {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /project",
                "account": "{uuid}",
                "response_fields": [
                    "uuid"
                ]
            },
            "actions": [
                {
                    "name": "get_project",
                    "request": "GET /project",
                    "summary": "Read metadata for the key's project, including its UUID, name, description, creation time, default time zone, and graph configuration flags when present."
                }
            ]
        },
        "credentialLabels": {
            "project_key": "Zep Cloud project API key"
        }
    },
    "zerobounce": {
        "api": {
            "type": "actions",
            "url": "https://www.zerobounce.net/docs/email-validation-api-quickstart/v2-credit-balance"
        },
        "credentialLabels": {}
    },
    "zoho-books": {
        "api": {
            "type": "actions",
            "base_url": "https://www.zohoapis.com/books/v3",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Zoho-oauthtoken {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /organizations",
                "expect": {
                    "code": 0
                },
                "response_fields": [
                    "organizations"
                ]
            },
            "actions": [
                {
                    "name": "list_organizations",
                    "request": "GET /organizations",
                    "summary": "List the organizations available to the authenticated Zoho Books user."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "US access token"
        }
    },
    "zoho-campaigns": {
        "api": {
            "type": "actions",
            "base_url": "https://campaigns.zoho.com/api/v1.1",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Zoho-oauthtoken {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /getmailinglists?resfmt=JSON&sort=asc&fromindex=1&range=1",
                "expect": {
                    "code": "0",
                    "status": "success"
                },
                "response_fields": [
                    "list_of_details"
                ]
            }
        },
        "credentialLabels": {
            "access_token": "US access token"
        }
    },
    "zoho-crm": {
        "api": {
            "type": "actions",
            "base_url": "https://{api_host}",
            "accepts": [
                {
                    "credential": "sign_in",
                    "send": {
                        "header": "Authorization",
                        "value": "Zoho-oauthtoken {access_token}"
                    }
                }
            ],
            "check": {
                "request": "GET /crm/v8/users?type=CurrentUser"
            },
            "actions": [
                {
                    "name": "get_current_user",
                    "request": "GET /crm/v8/users?type=CurrentUser",
                    "summary": "Retrieves the currently logged-in CRM user, including full_name and contact details such as email."
                }
            ]
        },
        "settings": [
            {
                "id": "accounts_host",
                "label": "Zoho accounts host",
                "placeholder": "accounts.zoho.com",
                "help": "The accounts address of the data center your Zoho account is in, such as accounts.zoho.com (US) or accounts.zoho.eu (EU).",
                "host": {
                    "suffixes": [
                        "accounts.zoho.com",
                        "accounts.zoho.com.au",
                        "accounts.zoho.eu",
                        "accounts.zoho.in",
                        "accounts.zoho.com.cn",
                        "accounts.zoho.jp",
                        "accounts.zoho.sa",
                        "accounts.zohocloud.ca"
                    ]
                }
            },
            {
                "id": "api_host",
                "label": "Zoho API host",
                "placeholder": "www.zohoapis.com",
                "help": "The API domain of your data center. Zoho's pages give www.zohoapis.com (the sample api_domain), www.zohoapis.eu and www.zohoapis.com.cn; for another data center, use the api_domain Zoho returns with the token, if it is one of these.",
                "host": {
                    "suffixes": [
                        "www.zohoapis.com",
                        "www.zohoapis.eu",
                        "www.zohoapis.com.cn"
                    ]
                }
            }
        ],
        "credentialLabels": {}
    },
    "zoho-desk": {
        "api": {
            "type": "actions",
            "url": "https://desk.zoho.com/DeskAPIDocument"
        },
        "credentialLabels": {}
    },
    "zoho-invoice": {
        "api": {
            "type": "actions",
            "base_url": "https://www.zohoapis.com/invoice/v3",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Zoho-oauthtoken {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /organizations",
                "expect": {
                    "code": 0
                },
                "response_fields": [
                    "organizations"
                ]
            },
            "actions": [
                {
                    "name": "list_organizations",
                    "request": "GET /organizations",
                    "summary": "List the organizations available to the authenticated Zoho Invoice user."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "US access token"
        }
    },
    "zoho-mail": {
        "api": {
            "type": "actions",
            "base_url": "https://mail.zoho.com/api",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Zoho-oauthtoken {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /accounts",
                "expect": {
                    "status.code": 200
                },
                "response_fields": [
                    "data"
                ]
            },
            "actions": [
                {
                    "name": "list_accounts",
                    "request": "GET /accounts",
                    "summary": "List the mail accounts visible to the current user."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "US access token"
        }
    },
    "zoho-people": {
        "api": {
            "type": "actions",
            "base_url": "https://people.zoho.com",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Zoho-oauthtoken {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/forms/employee/views",
                "response_fields": [
                    "response.result"
                ],
                "expect": {
                    "response.status": 0
                }
            },
            "actions": [
                {
                    "name": "list_employee_form_views",
                    "request": "GET /api/forms/employee/views",
                    "summary": "List available views of the Employee form."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "zoho-projects": {
        "api": {
            "type": "actions",
            "base_url": "https://projects.zoho.com",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /api/v3.1/portals",
                "response_fields": [
                    "portals"
                ]
            },
            "actions": [
                {
                    "name": "list_portals",
                    "request": "GET /api/v3.1/portals",
                    "summary": "Read the portals available to the current Zoho Projects user."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Access token"
        }
    },
    "zoom": {
        "api": {
            "type": "openapi",
            "description": "https://developers.zoom.us/api/zoap/meetings/methods/",
            "document_base_url": "https://{region.api}/v2",
            "document_operations": [
                "meetings"
            ],
            "more_descriptions": [
                "https://developers.zoom.us/api/zoap/users/methods/",
                "https://developers.zoom.us/api/zoap/accounts/methods/",
                "https://developers.zoom.us/api/zoap/chat/methods/",
                "https://developers.zoom.us/api/zoap/phone/methods/",
                "https://developers.zoom.us/api/zoap/calendar/methods/",
                "https://developers.zoom.us/api/zoap/mail/methods/",
                "https://developers.zoom.us/api/zoap/scheduler/methods/",
                "https://developers.zoom.us/api/zoap/whiteboard/methods/",
                "https://developers.zoom.us/api/zoap/tasks/methods/"
            ],
            "base_url": "https://{region.api}",
            "accepts": [
                {
                    "credential": "oauth_app"
                }
            ],
            "check": {
                "request": "GET /v2/users/me"
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "Region",
                "choices": [
                    {
                        "value": "global",
                        "label": "Global",
                        "hosts": {
                            "mcp": "mcp.zoom.us",
                            "api": "api.zoom.us"
                        }
                    },
                    {
                        "value": "au",
                        "label": "Australia",
                        "hosts": {
                            "mcp": "mcp-au.zoom.us",
                            "api": "api-au.zoom.us"
                        }
                    },
                    {
                        "value": "ca",
                        "label": "Canada",
                        "hosts": {
                            "mcp": "mcp-ca.zoom.us",
                            "api": "api-ca.zoom.us"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "European Union",
                        "hosts": {
                            "mcp": "mcp-eu.zoom.us",
                            "api": "api-eu.zoom.us"
                        }
                    },
                    {
                        "value": "in",
                        "label": "India",
                        "hosts": {
                            "mcp": "mcp-in.zoom.us",
                            "api": "api-in.zoom.us"
                        }
                    },
                    {
                        "value": "sa",
                        "label": "Saudi Arabia",
                        "hosts": {
                            "mcp": "mcp-sa.zoom.us",
                            "api": "api-sa.zoom.us"
                        }
                    },
                    {
                        "value": "sg",
                        "label": "Singapore",
                        "hosts": {
                            "mcp": "mcp-sg.zoom.us",
                            "api": "api-sg.zoom.us"
                        }
                    },
                    {
                        "value": "us",
                        "label": "United States",
                        "hosts": {
                            "mcp": "mcp-us.zoom.us",
                            "api": "api-us.zoom.us"
                        }
                    },
                    {
                        "value": "uk",
                        "label": "UK",
                        "hosts": {
                            "api": "api-uk.zoom.us"
                        },
                        "surfaces": [
                            "api",
                            "events"
                        ]
                    }
                ]
            }
        ],
        "credentialLabels": {}
    },
    "zulip": {
        "api": {
            "type": "actions",
            "base_url": "https://{realm}.zulipchat.com/api/v1",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "basic": {
                            "username": "{email}",
                            "password": "{token}"
                        }
                    }
                }
            ],
            "check": {
                "request": "GET /users/me",
                "response_fields": [
                    "user_id"
                ],
                "expect": {
                    "result": "success"
                },
                "account": "{user_id}"
            },
            "actions": [
                {
                    "name": "get_current_user",
                    "request": "GET /users/me",
                    "response_media_type": "application/json",
                    "summary": "Read the profile of the credential's Zulip user or bot."
                }
            ]
        },
        "settings": [
            {
                "id": "realm",
                "label": "Zulip Cloud organization",
                "placeholder": "fixture",
                "pattern": "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$",
                "help": "Use the organization label before zulipchat.com."
            }
        ],
        "credentialLabels": {}
    },
    "zuora": {
        "api": {
            "type": "actions",
            "base_url": "https://rest.zuora.com",
            "accepts": [
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ],
            "check": {
                "request": "GET /object-metadata/Account?context=OQ",
                "response_fields": [
                    "type",
                    "title"
                ],
                "expect": {
                    "type": "object"
                }
            },
            "actions": [
                {
                    "name": "get_account_schema",
                    "request": "GET /object-metadata/Account?context=OQ",
                    "summary": "Read the Account Object Query schema, including tenant field definitions."
                }
            ]
        },
        "credentialLabels": {
            "access_token": "Access token"
        }
    }
};
