export default {
    "format": 1,
    "id": "docusign",
    "name": "Docusign eSignature",
    "surfaces": {
        "webhook": {
            "setup": "import"
        }
    },
    "reference": {
        "domain": "docusign.com",
        "categories": [
            "e-signature"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://{environment.mcp}/mcp",
                "accepts": [
                    {
                        "credential": "oauth_app"
                    }
                ]
            },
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
            "events": {
                "accepts": [
                    {
                        "credential": "connect_hmac_key"
                    }
                ],
                "requires": "A Connect configuration with the Include HMAC Signature option on, and at least one HMAC key defined on the Connect Keys tab first. Keys cannot be added through the API.",
                "setup": [
                    "In Docusign, open Admin, then Connect, and on the Connect Keys tab choose Add Secret Key. Copy the key when it is shown.",
                    "On the Configurations tab, open or create a custom configuration.",
                    "Enter this as the URL to publish to: {events_url}",
                    "Choose the JSON SIM event format and the events to send.",
                    "Under Integration and Security Settings select Include HMAC Signature, then save the configuration.",
                    "Copy the key into the box below."
                ],
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "X-DocuSign-Signature-1",
                    "more_headers": [
                        "X-DocuSign-Signature-2",
                        "X-DocuSign-Signature-3",
                        "X-DocuSign-Signature-4",
                        "X-DocuSign-Signature-5",
                        "X-DocuSign-Signature-6",
                        "X-DocuSign-Signature-7",
                        "X-DocuSign-Signature-8",
                        "X-DocuSign-Signature-9",
                        "X-DocuSign-Signature-10",
                        "X-DocuSign-Signature-11",
                        "X-DocuSign-Signature-12",
                        "X-DocuSign-Signature-13",
                        "X-DocuSign-Signature-14",
                        "X-DocuSign-Signature-15",
                        "X-DocuSign-Signature-16",
                        "X-DocuSign-Signature-17",
                        "X-DocuSign-Signature-18",
                        "X-DocuSign-Signature-19",
                        "X-DocuSign-Signature-20",
                        "X-DocuSign-Signature-21",
                        "X-DocuSign-Signature-22",
                        "X-DocuSign-Signature-23",
                        "X-DocuSign-Signature-24",
                        "X-DocuSign-Signature-25",
                        "X-DocuSign-Signature-26",
                        "X-DocuSign-Signature-27",
                        "X-DocuSign-Signature-28",
                        "X-DocuSign-Signature-29",
                        "X-DocuSign-Signature-30",
                        "X-DocuSign-Signature-31",
                        "X-DocuSign-Signature-32",
                        "X-DocuSign-Signature-33",
                        "X-DocuSign-Signature-34",
                        "X-DocuSign-Signature-35",
                        "X-DocuSign-Signature-36",
                        "X-DocuSign-Signature-37",
                        "X-DocuSign-Signature-38",
                        "X-DocuSign-Signature-39",
                        "X-DocuSign-Signature-40",
                        "X-DocuSign-Signature-41",
                        "X-DocuSign-Signature-42",
                        "X-DocuSign-Signature-43",
                        "X-DocuSign-Signature-44",
                        "X-DocuSign-Signature-45",
                        "X-DocuSign-Signature-46",
                        "X-DocuSign-Signature-47",
                        "X-DocuSign-Signature-48",
                        "X-DocuSign-Signature-49",
                        "X-DocuSign-Signature-50",
                        "X-DocuSign-Signature-51",
                        "X-DocuSign-Signature-52",
                        "X-DocuSign-Signature-53",
                        "X-DocuSign-Signature-54",
                        "X-DocuSign-Signature-55",
                        "X-DocuSign-Signature-56",
                        "X-DocuSign-Signature-57",
                        "X-DocuSign-Signature-58",
                        "X-DocuSign-Signature-59",
                        "X-DocuSign-Signature-60",
                        "X-DocuSign-Signature-61",
                        "X-DocuSign-Signature-62",
                        "X-DocuSign-Signature-63",
                        "X-DocuSign-Signature-64",
                        "X-DocuSign-Signature-65",
                        "X-DocuSign-Signature-66",
                        "X-DocuSign-Signature-67",
                        "X-DocuSign-Signature-68",
                        "X-DocuSign-Signature-69",
                        "X-DocuSign-Signature-70",
                        "X-DocuSign-Signature-71",
                        "X-DocuSign-Signature-72",
                        "X-DocuSign-Signature-73",
                        "X-DocuSign-Signature-74",
                        "X-DocuSign-Signature-75",
                        "X-DocuSign-Signature-76",
                        "X-DocuSign-Signature-77",
                        "X-DocuSign-Signature-78",
                        "X-DocuSign-Signature-79",
                        "X-DocuSign-Signature-80",
                        "X-DocuSign-Signature-81",
                        "X-DocuSign-Signature-82",
                        "X-DocuSign-Signature-83",
                        "X-DocuSign-Signature-84",
                        "X-DocuSign-Signature-85",
                        "X-DocuSign-Signature-86",
                        "X-DocuSign-Signature-87",
                        "X-DocuSign-Signature-88",
                        "X-DocuSign-Signature-89",
                        "X-DocuSign-Signature-90",
                        "X-DocuSign-Signature-91",
                        "X-DocuSign-Signature-92",
                        "X-DocuSign-Signature-93",
                        "X-DocuSign-Signature-94",
                        "X-DocuSign-Signature-95",
                        "X-DocuSign-Signature-96",
                        "X-DocuSign-Signature-97",
                        "X-DocuSign-Signature-98",
                        "X-DocuSign-Signature-99",
                        "X-DocuSign-Signature-100"
                    ],
                    "header_format": "{signature}",
                    "signed_content": "{body}"
                },
                "event_type": "{body.event}",
                "types": [
                    {
                        "type": "envelope-sent",
                        "summary": "An email with the envelope link reaches at least one recipient, or it becomes a recipient's turn to sign in embedded signing."
                    },
                    {
                        "type": "envelope-delivered",
                        "summary": "All recipients have opened the envelope on the Docusign signing site; this does not mean the email was delivered."
                    },
                    {
                        "type": "envelope-completed",
                        "summary": "All recipients have finished the envelope."
                    },
                    {
                        "type": "envelope-created",
                        "summary": "An envelope is created in the eSignature UI or its status is set to created via the API."
                    },
                    {
                        "type": "envelope-declined",
                        "summary": "A recipient declined the envelope."
                    },
                    {
                        "type": "envelope-voided",
                        "summary": "The sender voided the envelope or it expired; the void reason indicates which."
                    },
                    {
                        "type": "envelope-resent",
                        "summary": "An envelope is resent in the UI or through the API."
                    },
                    {
                        "type": "envelope-removed",
                        "summary": "Docusign permanently deletes an envelope, either a draft past its retention period or a purge-queue envelope past its retention period."
                    },
                    {
                        "type": "envelope-corrected",
                        "summary": "An envelope is corrected in the UI or through the envelope and recipient APIs."
                    },
                    {
                        "type": "envelope-purge",
                        "summary": "An envelope is queued for purging, or its purge status changes through the API."
                    },
                    {
                        "type": "envelope-deleted",
                        "summary": "An already-sent envelope is deleted; it does not fire for created or draft envelopes."
                    },
                    {
                        "type": "envelope-discard",
                        "summary": "A created or draft envelope is deleted or discarded in the tagging UI."
                    },
                    {
                        "type": "envelope-reminder-sent",
                        "summary": "The automated reminders feature sends a reminder for an envelope."
                    },
                    {
                        "type": "recipient-sent",
                        "summary": "An email tells the recipient it is their turn to sign."
                    },
                    {
                        "type": "recipient-autoresponded",
                        "summary": "Docusign learns that an email to the recipient failed, for example due to a bad address or an auto-reply."
                    },
                    {
                        "type": "recipient-delivered",
                        "summary": "The recipient has viewed the documents on the Docusign signing site."
                    },
                    {
                        "type": "recipient-completed",
                        "summary": "The recipient has finished their actions, usually by signing."
                    },
                    {
                        "type": "recipient-declined",
                        "summary": "The recipient declined to sign the documents."
                    },
                    {
                        "type": "recipient-authenticationfailed",
                        "summary": "The recipient failed an authentication check, including after all retry attempts."
                    },
                    {
                        "type": "recipient-resent",
                        "summary": "An envelope is resent to a recipient in the web app or through the API."
                    },
                    {
                        "type": "recipient-delegate",
                        "summary": "A delegated signer is sent an envelope under a delegation rule."
                    },
                    {
                        "type": "recipient-reassign",
                        "summary": "A recipient reassigns the envelope in the UI."
                    },
                    {
                        "type": "recipient-finish-later",
                        "summary": "The recipient selects Finish Later on an envelope."
                    },
                    {
                        "type": "template-created",
                        "summary": "A template is created in the UI or through the API."
                    },
                    {
                        "type": "template-modified",
                        "summary": "A template is modified in the UI or through the API."
                    },
                    {
                        "type": "template-deleted",
                        "summary": "A template is deleted in the UI or through the recycle bin API."
                    },
                    {
                        "type": "click-agreed",
                        "summary": "A recipient accepts an elastic template."
                    },
                    {
                        "type": "click-declined",
                        "summary": "A recipient declines an elastic template."
                    },
                    {
                        "type": "sms-opt-in",
                        "summary": "A recipient opts in to SMS notifications for an envelope."
                    },
                    {
                        "type": "sms-opt-out",
                        "summary": "A recipient opts out of SMS notifications for an envelope."
                    },
                    {
                        "type": "identity-verification-pending",
                        "summary": "The recipient finishes all EU QES identity verification challenges."
                    },
                    {
                        "type": "identity-verification-completed",
                        "summary": "Docusign receives the final EU QES verification result; a failure includes an errorReason field."
                    },
                    {
                        "type": "workflow-started",
                        "summary": "A participant is enrolled in a workflow."
                    },
                    {
                        "type": "workflow-failed",
                        "summary": "A participant fails one of their workflow steps."
                    },
                    {
                        "type": "workflow-completed",
                        "summary": "A participant completes all workflow steps."
                    },
                    {
                        "type": "extension-executed",
                        "summary": "A data verification extension finishes verifying the recipient."
                    },
                    {
                        "type": "notary-session-completed",
                        "summary": "All participants in a notary group finish signing."
                    },
                    {
                        "type": "notary-session-terminated",
                        "summary": "The notary ends a session that cannot be completed, or the signer refuses to sign."
                    },
                    {
                        "type": "notary-session-signer-locked",
                        "summary": "A participant reaches the knowledge-based authentication attempt limit."
                    },
                    {
                        "type": "notary-session-signer-unlocked",
                        "summary": "The knowledge-based authentication lockout period ends."
                    },
                    {
                        "type": "notary-session-authentication-failed",
                        "summary": "A participant fails a step of the identity verification workflow."
                    },
                    {
                        "type": "notary-session-paused",
                        "summary": "A notary pauses a session."
                    },
                    {
                        "type": "notary-session-status-updated",
                        "summary": "A session's status changes."
                    },
                    {
                        "type": "notary-session-notary-assigned",
                        "summary": "A notary is assigned to a session."
                    },
                    {
                        "type": "notary-session-notary-removed",
                        "summary": "A notary is removed from a session."
                    },
                    {
                        "type": "notary-session-ondemand-witness-joined",
                        "summary": "An on-demand witness joins a session."
                    },
                    {
                        "type": "workspace-upload-request-created",
                        "summary": "A workspace upload request is created."
                    },
                    {
                        "type": "workspace-upload-request-completed",
                        "summary": "A workspace upload request is completed."
                    },
                    {
                        "type": "workspace-upload-request-sent",
                        "summary": "A workspace upload request is sent."
                    }
                ]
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
        "credentials": {
            "oauth_app": {
                "type": "oauth",
                "label": "Sign in with your own Docusign integration key",
                "permissions": "Access to Docusign eSignature as the person who signs in, through the MCP tools and the API, within the scopes requested. Docusign says the integration key is the client ID and the secret key proves the app. The signature scope covers eSignature.",
                "authorization_url": "https://{environment.account}/oauth/auth",
                "token_url": "https://{environment.account}/oauth/token",
                "scopes": [
                    "signature"
                ],
                "client_auth": "client_secret_basic",
                "client": {
                    "setup": [
                        "In the Docusign developer account, open Apps and Keys and add an app. Its integration key is the client ID.",
                        "Under Authentication, add a secret key and copy it when it is shown. Docusign shows its full value only once.",
                        "Add this as a redirect URI on the app: {redirect_url}",
                        "Copy the integration key and the secret key into the boxes below.",
                        "For the MCP server, Docusign says a production account must request that the integration key be allowed before it can connect."
                    ]
                }
            },
            "connect_hmac_key": {
                "type": "secret",
                "label": "Connect HMAC key",
                "permissions": "Shows that a notification came from your Docusign Connect configuration. Grants no access to Docusign. Anyone who holds the key can send notifications that are accepted.",
                "fields": [
                    {
                        "id": "secret",
                        "label": "HMAC secret key",
                        "secret": true,
                        "help": "In Docusign, open Admin, then Connect, then the Connect Keys tab, and choose Add Secret Key. The full key is shown only right after it is created. If the key contains quote characters, Docusign says to remove them before use."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://www.docusign.com/",
                    "https://www.docusign.com/company/news-center",
                    "https://www.docusign.com/ip",
                    "https://developers.docusign.com/",
                    "https://developers.docusign.com/docs/esign-rest-api/reference/"
                ]
            },
            "settings": {
                "read": "2026-11-30",
                "from": [
                    "https://developers.docusign.com/platform/mcp-server/custom-connectors",
                    "https://developers.docusign.com/platform/auth/confidential-authcode-get-token",
                    "https://raw.githubusercontent.com/docusign/OpenAPI-Specifications/master/esignature.rest.swagger-v2.1.json"
                ]
            },
            "credentials": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.docusign.com/platform/auth/confidential-authcode-get-token",
                    "https://developers.docusign.com/platform/mcp-server/custom-connectors",
                    "https://developers.docusign.com/platform/webhooks/connect/setting-up-hmac/"
                ]
            },
            "mcp": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.docusign.com/platform/mcp-server/authentication-scopes",
                    "https://developers.docusign.com/platform/mcp-server/custom-connectors"
                ]
            },
            "api": {
                "read": "2026-11-29",
                "from": [
                    "https://raw.githubusercontent.com/docusign/OpenAPI-Specifications/master/esignature.rest.swagger-v2.1.json",
                    "https://developers.docusign.com/platform/auth/confidential-authcode-get-token"
                ]
            },
            "events": {
                "read": "2026-12-07",
                "from": [
                    "https://developers.docusign.com/platform/webhooks/connect/hmac/",
                    "https://developers.docusign.com/platform/webhooks/connect/validate/",
                    "https://github.com/docusign/code-examples-node/blob/master/lib/connect/examples/validateWebhookMessage.js",
                    "https://developers.docusign.com/platform/webhooks/connect/setting-up-hmac/",
                    "https://developers.docusign.com/platform/webhooks/connect/json-sim-event-model",
                    "https://developers.docusign.com/platform/webhooks/connect/event-triggers"
                ]
            }
        }
    }
};
