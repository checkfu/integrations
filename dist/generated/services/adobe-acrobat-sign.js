export default {
    "format": 1,
    "id": "adobe-acrobat-sign",
    "name": "Adobe Acrobat Sign",
    "reference": {
        "domain": "adobesign.com",
        "categories": [
            "e-signature"
        ],
        "credentials": {
            "access_token": {
                "type": "secret",
                "label": "Adobe Acrobat Sign OAuth access token",
                "permissions": "Use a current user OAuth access token from an approved Acrobat Sign application. The v6 discovery read accepts any valid Sign scope. For an internal app, request only the scope it needs, such as user_read:self. The action reads the API and web access points for the token's account. These addresses can be shared by accounts on the same shard.",
                "fields": [
                    {
                        "id": "token",
                        "label": "OAuth access token",
                        "secret": true,
                        "help": "Supply a current access token from the authorized Acrobat Sign application. That application handles renewal."
                    }
                ]
            }
        },
        "surfaces": {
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
                    ],
                    "examples": [
                        {
                            "credential": "access_token",
                            "credential_values": {
                                "token": "fixture-token"
                            },
                            "request": {
                                "method": "GET",
                                "url": "https://api.adobesign.com/api/rest/v6/baseUris",
                                "headers": {
                                    "Accept": "application/json"
                                }
                            },
                            "auth_headers": {
                                "Authorization": "Bearer fixture-token"
                            },
                            "action": "read_access_points",
                            "response": {
                                "body": {
                                    "apiAccessPoint": "https://api.na1.adobesign.com/",
                                    "webAccessPoint": "https://secure.na1.adobesign.com/"
                                },
                                "account": null
                            },
                            "refused_responses": [
                                {
                                    "code": "NO_AUTHORIZATION_HEADER",
                                    "message": "Authorization header not provided"
                                }
                            ]
                        }
                    ]
                },
                "actions": [
                    {
                        "name": "read_access_points",
                        "request": "GET /baseUris",
                        "summary": "Read the production API and web access point URLs for the OAuth token's Acrobat Sign shard."
                    }
                ]
            }
        },
        "sources": {
            "api": {
                "read": "2026-12-07",
                "from": [
                    "https://secure.adobesign.com/restapijson/v6/restapi.json",
                    "https://developer.adobe.com/acrobat-sign/docs/overview/embedpartner/embedapi2",
                    "https://experienceleague.adobe.com/en/docs/acrobat-services-learn/tutorials/acrobatsign/signapi"
                ],
                "quote": "Gets the base uri to access other APIs."
            },
            "eligibility": {
                "read": "2026-12-07",
                "from": [
                    "https://helpx.adobe.com/sign/web/developers/rest-apis/api.html"
                ],
                "quote": "API access is reserved exclusively for enterprise and developer tier accounts."
            },
            "oauth": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.adobe.com/acrobat-sign/docs/overview/developer_guide/gstarted",
                    "https://developer.adobe.com/acrobat-sign/docs/overview/developer_guide/oauth",
                    "https://helpx.adobe.com/sign/web/integrations/integration-keys/integration-key.html"
                ],
                "quote": "PARTNER applications"
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developer.adobe.com/acrobat-sign/docs/overview/acrobat_sign_events/",
                    "https://developer.adobe.com/acrobat-sign/docs/overview/acrobat_sign_events/webhooks-oauth-2-0"
                ],
                "quote": "X-ADOBESIGN-CLIENTID"
            },
            "mcp": {
                "read": "2026-12-07",
                "from": [
                    "https://helpx.adobe.com/sign/web/what-s-new/sign-release-schedule.html",
                    "https://helpx.adobe.com/sign/web/integrations/ai-assistant-integrations/adobe-acrobat-sign-mcp-server/new.html",
                    "https://helpx.adobe.com/sign/web/integrations/ai-assistant-integrations/getting-started-with-the-adobe-acrobat-sign-mcp-server/new.html"
                ],
                "quote": "This article contains prerelease information."
            }
        },
        "gaps": [
            {
                "surface": "api",
                "needs": "api.adobe_acrobat_sign_owner_access_point_receipt",
                "detail": "The case-sensitive GET /api/rest/v6/baseUris at the global production host returns apiAccessPoint and webAccessPoint. The OpenAPI reserves homeShard and securedUserId for a lookup with an immutableId. The fixed request sends no query and follows neither returned URL. An anonymous request returned 401 NO_AUTHORIZATION_HEADER. An owner token and positive receipt remain unverified. The complete v6 OpenAPI describes agreement and administrative reads and writes. Its import remains unqualified."
            },
            {
                "surface": "sign-in",
                "needs": "oauth.adobe_acrobat_sign_shard_aware_token_flow",
                "detail": "Register a CUSTOMER app for internal account use. PARTNER apps require Adobe certification for full access to customer accounts. Acrobat Sign requires a registered HTTPS redirect and user consent. Group and account scopes require the respective administrator. The OAuth callback gives the API access point. Adobe documents form POST redemption at /oauth/v2/token and renewal at /oauth/v2/refresh on the returned shard. Enterprise integration keys are a separate enabled feature and inherit the creator's permissions. The action accepts an already-minted user token. No guided credential check, token refresh, or tool import is offered."
            },
            {
                "surface": "events",
                "needs": "events.adobe_acrobat_sign_authenticated_delivery",
                "detail": "Adobe documents POST /webhooks and DELETE /webhooks/{webhookId}. The HTTPS GET verification request and subsequent POST acknowledgments must echo the application's client ID in the response header or JSON. The client ID is an application identifier and supplies no payload signature. Adobe separately supports callback mTLS and account-enabled OAuth 2.0 for delivery. Registration, authenticated delivery, and proof that the host can validate the chosen transport and acknowledge exact events remain unverified."
            },
            {
                "surface": "mcp",
                "needs": "mcp.adobe_acrobat_sign_supported_client_and_scope",
                "detail": "Adobe's prerelease documentation describes an OAuth-authorized Microsoft Copilot application for eligible Acrobat Sign Solutions users in Commercial. Supported actions include draft creation, status, reminders, and library templates under the signed-in account's permissions. A general-client URL, discovery metadata, owner consent, and a bounded authenticated tool list remain unqualified."
            }
        ]
    }
};
