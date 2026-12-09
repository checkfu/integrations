export default {
    "format": 1,
    "id": "meta-ads",
    "name": "Meta Ads",
    "reference": {
        "domain": "facebook.com",
        "categories": [
            "marketing",
            "analytics"
        ],
        "settings": [
            {
                "id": "ad_account_id",
                "label": "Meta ad account ID",
                "placeholder": "123456789",
                "pattern": "^[1-9][0-9]{0,28}$",
                "help": "Enter the digits of the selected account's ID from Ads Manager. The request adds the act_ prefix."
            }
        ],
        "credentials": {
            "ads_token": {
                "type": "secret",
                "label": "Meta Marketing API access token",
                "permissions": "Request ads_read for this metadata read and grant the user or system user access to the selected ad account. Prefer an Analyze assignment for the selected account. Meta also documents Conversions API access under ads_read.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Meta access token",
                        "secret": true,
                        "help": "For a user token, select your Marketing API app and User Token in Graph API Explorer, then request ads_read. A business admin can issue a system user token for an app and assign that system user to the intended ad account."
                    }
                ]
            }
        },
        "surfaces": {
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
                    ],
                    "examples": [
                        {
                            "credential": "ads_token",
                            "credential_values": {
                                "token": "fixture"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://graph.facebook.com/v27.0/act_123456789?fields=id%2Caccount_id"
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture"
                            },
                            "response": {
                                "body": {
                                    "id": "act_123456789",
                                    "account_id": "123456789"
                                },
                                "account": "123456789"
                            },
                            "settings": {
                                "ad_account_id": "123456789"
                            },
                            "refused_responses": [
                                {
                                    "id": "act_123456789",
                                    "error": {
                                        "code": 100
                                    }
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "get_ad_account_identity",
                        "request": "GET /act_{ad_account_id}?fields=id,account_id",
                        "summary": "Read the selected ad account's Graph object ID and its decimal ad account ID."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.facebook.com/docs/graph-api/reference/ad-account/",
                    "https://developers.facebook.com/docs/marketing-api/reference/v27.0/",
                    "https://developers.facebook.com/docs/graph-api/guides/field-expansion"
                ],
                "quote": "The ID of the Ad Account."
            },
            "credentials": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/authentication",
                    "https://developers.facebook.com/documentation/development/permissions",
                    "https://developers.facebook.com/docs/business-management-apis/business-asset-management/overview",
                    "https://developers.facebook.com/docs/business-management-apis/system-users/install-apps-and-generate-tokens"
                ],
                "quote": "Every Marketing API call requires an access token as a parameter."
            },
            "bearer": {
                "read": "2026-12-08",
                "from": [
                    "https://www.postman.com/meta/facebook-marketing-api/documentation/0zr4mes/facebook-marketing-api-mapi?entity=request-31691153-9c033ce2-c955-4e1c-8503-4903d9468089"
                ]
            },
            "app_review": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/authorization",
                    "https://developers.facebook.com/docs/resp-plat-initiatives/app-review/introduction/"
                ],
                "quote": "Permissions that have been approved through App Review can be requested from any app user"
            },
            "proof": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.facebook.com/docs/graph-api/guides/secure-requests"
                ],
                "quote": "You add the result as an appsecret_proof parameter to each call you make"
            },
            "events": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.facebook.com/docs/graph-api/webhooks/reference/ad-account/",
                    "https://developers.facebook.com/docs/graph-api/webhooks/getting-started/",
                    "https://developers.facebook.com/docs/business-management-apis/2tier-bm-solution/support/"
                ],
                "quote": "include the signature in the request's X-Hub-Signature-256 header, preceded with sha256=."
            },
            "mcp": {
                "read": "2026-12-08",
                "from": [
                    "https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-get-started",
                    "https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-overview",
                    "https://secure.facebook.com/business/tools/ads-mcp-server"
                ],
                "quote": "https://mcp.facebook.com/ads"
            },
            "mcp_discovery": {
                "read": "2026-12-08",
                "from": [
                    "https://mcp.facebook.com/.well-known/oauth-protected-resource/ads",
                    "https://www.facebook.com/.well-known/oauth-authorization-server/ads"
                ]
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.meta_ads_owner_identity",
                "detail": "Confirm the exact bearer-only v27.0 read with ads_read and the Analyze assignment on an eligible owner test account. Both response IDs should identify the selected account. The token's permission set is not established by this receipt. The anonymous synthetic act_0 probe returned HTTP 400 and reported v27.0. Confirm anonymous denial for the same owner fixture. Meta's rendered GetAdAccount request uses Bearer Token authentication."
            },
            {
                "surface": "api",
                "needs": "api.meta_ads_appsecret_proof",
                "detail": "Apps that enable Require App Secret must also supply appsecret_proof, an HMAC-SHA256 of the token keyed by the app secret. The catalog describes the bearer-only flow. The host must support that separate proof before connecting an app that requires it."
            },
            {
                "surface": "api",
                "needs": "api.meta_ads_openapi",
                "detail": "Meta publishes an interactive Graph API reference and an official Postman collection. A vendor OpenAPI document for the exact Ad Account read could not be verified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.meta_ads_app_review",
                "detail": "Ordinary Graph permissions distinguish Standard and Advanced access. An external app user without an app role needs the relevant permission approved through App Review. Marketing API Access Tier is separate and now calls its tiers Limited and Full. Confirm an approved external-user flow and its asset assignments before offering integrated sign-in."
            },
            {
                "surface": "events",
                "needs": "events.meta_ads_owner_ad_account",
                "detail": "Graph Webhooks documents ad_account fields including ads_async_creation_request, creative_fatigue, ad_recommendations, and in_process_ad_objects. General delivery uses a callback challenge and X-Hub-Signature-256 over the payload with the app secret. Meta documents automatic retry for up to 36 hours and no historical event query. The published generic example lacks signature bytes, and the two-tier Business Manager instructions cover a specific setup. Confirm ordinary app subscription and asset binding, signed deliveries, and stable retry identity before enabling an ad-account trigger."
            },
            {
                "surface": "mcp",
                "needs": "mcp.meta_ads_client_registration",
                "detail": "Anonymous initialize returned HTTP 401 and pointed to the protected-resource document. It and the issuer document agree on https://www.facebook.com/ads. It advertises authorization code with S256, https://www.facebook.com/v27.0/dialog/oauth, the token endpoint https://graph.facebook.com/v27.0/oauth/access_token with client authentication none, and https://mcp.facebook.com/.well-known/register/ads. Meta's general-client guide uses a Meta App ID, the Ads MCP use case and the exact Facebook Login for Business callback. Public discovery does not establish an accepted generic registration or callback."
            },
            {
                "surface": "mcp",
                "needs": "mcp.meta_ads_owner_tool_access",
                "detail": "Verify account eligibility, OAuth consent and a read tool independently. Meta also documents user or Employee-role system user bearer tokens with ads_mcp_management plus ads_read or ads_management. Use ads_read for the least permissive documented Ads MCP token and confirm the tools available under that combination."
            }
        ]
    }
};
