export default {
    "format": 1,
    "id": "amazon-bedrock",
    "name": "Amazon Bedrock",
    "reference": {
        "domain": "aws.amazon.com",
        "categories": [
            "infrastructure"
        ],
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
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Amazon Bedrock API key",
                "permissions": "Grant bedrock:CallWithBearerToken on *. Scope bedrock:GetFoundationModel to the regional Nova Lite model ARN for the credential check and to the Nova Micro model ARN if needed. Short-term keys inherit the issuing IAM principal's permissions. Long-term keys use their IAM user's policies. Console-created long-term keys attach AmazonBedrockLimitedAccess by default. Replace that policy with the required IAM grants for a bounded metadata read.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Bedrock API key",
                        "secret": true,
                        "help": "Generate a key in the Amazon Bedrock console under API keys. Short-term keys expire with the issuing session or after 12 hours, whichever comes first. Long-term keys have a configured expiration."
                    }
                ]
            }
        },
        "surfaces": {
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
            }
        },
        "sources": {
            "credentials": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys.html",
                    "https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-use.html",
                    "https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-modify.html",
                    "https://docs.aws.amazon.com/service-authorization/latest/reference/list_bedrock.html"
                ],
                "quote": "Authorization: Bearer $AWS_BEARER_TOKEN_BEDROCK"
            },
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_GetFoundationModel.md",
                    "https://docs.aws.amazon.com/general/latest/gr/bedrock.html",
                    "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-lite.html",
                    "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-micro.html"
                ],
                "quote": "If you omit this parameter or specify `default`, Amazon Bedrock uses your account's participation, including organization inheritance."
            },
            "inference": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/bedrock/latest/userguide/endpoints.html",
                    "https://docs.aws.amazon.com/bedrock/latest/userguide/models-get-info.html",
                    "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-eventbridge.html"
                ]
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-gateway-target.html",
                    "https://docs.aws.amazon.com/agent-toolkit/latest/userguide/oauth-authentication.html",
                    "https://docs.aws.amazon.com/context/latest/userguide/authentication-and-identity-for-mcp.html"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.bedrock_owner_key",
                "detail": "Anonymous metadata requests returned 403 for both model IDs in all three configured Regions. An owner-issued key is needed to confirm the permitted read. With no projectIdentifier, AWS uses the account's trusted access program participation, including organization inheritance, to determine model visibility."
            },
            {
                "surface": "api",
                "needs": "api.bedrock_sigv4_and_inference",
                "detail": "The metadata check uses a Bedrock bearer API key. Native IAM credentials use SigV4. Inference stays reference-only. Bedrock Runtime at bedrock-runtime.{region}.amazonaws.com offers native InvokeModel and Converse, plus OpenAI-compatible inference under /openai/v1. Bedrock Mantle at bedrock-mantle.{region}.api.aws uses separate IAM actions and publishes its OpenAI-compatible model discovery at /v1/models."
            },
            {
                "surface": "events",
                "needs": "events.bedrock_eventbridge",
                "detail": "Bedrock job changes publish best-effort events to EventBridge. A direct, vendor-signed Bedrock HTTP callback remains unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.bedrock_managed_gateway",
                "detail": "Managed Knowledge Bases can be exposed through an owner-configured AgentCore Gateway with IAM outbound authentication. The separate AWS Context MCP server uses SigV4 for knowledge-base retrieval, and the general AWS MCP server uses AWS sign-in or signed requests. A Bedrock-specific shared endpoint for the catalog's bearer credential remains unverified."
            }
        ]
    }
};
