export default {
    "format": 1,
    "id": "hubspot",
    "name": "HubSpot",
    "reference": {
        "domain": "hubspot.com",
        "categories": [
            "crm"
        ],
        "surfaces": {
            "mcp": {
                "url": "https://mcp.hubspot.com",
                "registration": "preregistered",
                "accepts": [
                    {
                        "credential": "sign_in"
                    }
                ]
            },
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
            "events": {
                "accepts": [
                    {
                        "credential": "client_secret"
                    }
                ],
                "requires": "A HubSpot app built as a project with the HubSpot CLI and installed in the HubSpot account whose events you want. HubSpot says a service key cannot be used for webhooks.",
                "setup": [
                    "Use a HubSpot app built as a project with the HubSpot CLI, such as the one made for \"Sign in with your HubSpot app\". In the project, create the folder src/app/webhooks and, inside it, a file whose name ends in -hsmeta.json, for example webhook-hsmeta.json.",
                    "In that file set uid to a name of your choice and type to webhooks. Under config.settings set maxConcurrentRequests (HubSpot's example uses 10) and set targetUrl to this address, exactly as shown and with no query string added: {events_url}",
                    "Under config.subscriptions, list each event to receive with a subscriptionType and active set to true. Events in HubSpot's newer form (object.creation, object.propertyChange and so on, each with an objectType such as contact) go in the crmObjects list. The older types such as contact.creation or deal.propertyChange go in legacyCrmObjects, and contact.privacyDeletion and the conversation types go in hubEvents. A property change subscription also needs a propertyName.",
                    "Check that requiredScopes in the project's app-hsmeta.json holds the scope HubSpot names for each subscription type, for example crm.objects.contacts.read for contact events and crm.objects.deals.read for deal events.",
                    "Run \"hs project upload\".",
                    "In HubSpot, open Development, then Projects, your project, and the app under Project Components. On the Auth tab, under Client credentials, copy the Client secret into the box below."
                ],
                "by_hand": true,
                "verify": {
                    "type": "hmac_sha256",
                    "encoding": "base64",
                    "header": "X-HubSpot-Signature-v3",
                    "header_format": "{signature}",
                    "signed_content": "{method}{url}{body}{timestamp}",
                    "timestamp": {
                        "value": "{header.X-HubSpot-Request-Timestamp}",
                        "unit": "ms",
                        "tolerance_seconds": 300
                    }
                },
                "batch": "body",
                "event_type": "{event.subscriptionType}",
                "types": [
                    {
                        "type": "contact.creation",
                        "summary": "Get notified if any contact is created in a customer's account."
                    },
                    {
                        "type": "contact.deletion",
                        "summary": "Get notified if any contact is deleted in a customer's account."
                    },
                    {
                        "type": "contact.merge",
                        "summary": "Get notified if a contact is merged with another."
                    },
                    {
                        "type": "contact.associationChange",
                        "summary": "Get notified if a contact has an association added or removed between itself and another supported webhook object (contact, company, deal, ticket, line item, or product)."
                    },
                    {
                        "type": "contact.restore",
                        "summary": "Get notified if a contact is restored from deletion."
                    },
                    {
                        "type": "contact.privacyDeletion",
                        "summary": "Get notified if a contact is deleted for privacy compliance reasons."
                    },
                    {
                        "type": "contact.propertyChange",
                        "summary": "Get notified if a specified property is changed for any contact in an account."
                    },
                    {
                        "type": "company.creation",
                        "summary": "Get notified if any company is created in a customer's account."
                    },
                    {
                        "type": "company.deletion",
                        "summary": "Get notified if any company is deleted in a customer's account."
                    },
                    {
                        "type": "company.propertyChange",
                        "summary": "Get notified if a specified property is changed for any company in a customer's account."
                    },
                    {
                        "type": "company.associationChange",
                        "summary": "Get notified if a company has an association added or removed between itself and another supported webhook object (contact, company, deal, ticket, line item, or product)."
                    },
                    {
                        "type": "company.restore",
                        "summary": "Get notified if a company is restored from deletion."
                    },
                    {
                        "type": "company.merge",
                        "summary": "Get notified if a company is merged with another."
                    },
                    {
                        "type": "deal.creation",
                        "summary": "Get notified if any deal is created in a customer's account."
                    },
                    {
                        "type": "deal.deletion",
                        "summary": "Get notified if any deal is deleted in a customer's account."
                    },
                    {
                        "type": "deal.associationChange",
                        "summary": "Get notified if a deal has an association added or removed between itself and another supported webhook object (contact, company, deal, ticket, line item, or product)."
                    },
                    {
                        "type": "deal.restore",
                        "summary": "Get notified if a deal is restored from deletion."
                    },
                    {
                        "type": "deal.merge",
                        "summary": "Get notified if a deal is merged with another."
                    },
                    {
                        "type": "deal.propertyChange",
                        "summary": "Get notified if a specified property is changed for any deal in a customer's account."
                    },
                    {
                        "type": "ticket.creation",
                        "summary": "Get notified if a ticket is created in a customer's account."
                    },
                    {
                        "type": "ticket.deletion",
                        "summary": "Get notified if any ticket is deleted in a customer's account."
                    },
                    {
                        "type": "ticket.propertyChange",
                        "summary": "Get notified if a specified property is changed for any ticket in a customer's account."
                    },
                    {
                        "type": "ticket.associationChange",
                        "summary": "Get notified if a ticket has an association added or removed between itself and another supported webhook object (contact, company, deal, ticket, line item, or product)."
                    },
                    {
                        "type": "ticket.restore",
                        "summary": "Get notified if a ticket is restored from deletion."
                    },
                    {
                        "type": "ticket.merge",
                        "summary": "Get notified if a ticket is merged with another."
                    },
                    {
                        "type": "product.creation",
                        "summary": "Get notified if any product is created in a customer's account."
                    },
                    {
                        "type": "product.deletion",
                        "summary": "Get notified if any product is deleted in a customer's account."
                    },
                    {
                        "type": "product.restore",
                        "summary": "Get notified if a product is restored from deletion."
                    },
                    {
                        "type": "product.merge",
                        "summary": "Get notified if a product is merged with another."
                    },
                    {
                        "type": "product.propertyChange",
                        "summary": "Get notified if a specified product is changed for any product in a customer's account."
                    },
                    {
                        "type": "line_item.creation",
                        "summary": "Get notified if any line item is created in a customer's account."
                    },
                    {
                        "type": "line_item.deletion",
                        "summary": "Get notified if any line item is deleted in a customer's account."
                    },
                    {
                        "type": "line_item.associationChange",
                        "summary": "Get notified if a line item has an association added or removed between itself and another supported webhook object (contact, company, deal, ticket, line item, or product)."
                    },
                    {
                        "type": "line_item.restore",
                        "summary": "Get notified if a line item is restored from deletion."
                    },
                    {
                        "type": "line_item.merge",
                        "summary": "Get notified if a line item is merged with another."
                    },
                    {
                        "type": "line_item.propertyChange",
                        "summary": "Get notified if a specified property is changed for any line item in a customer's account."
                    },
                    {
                        "type": "conversation.creation",
                        "summary": "Get notified if a new thread is created in an account."
                    },
                    {
                        "type": "conversation.deletion",
                        "summary": "Get notified if a thread is archived or soft-deleted in an account."
                    },
                    {
                        "type": "conversation.privacyDeletion",
                        "summary": "Get notified if a thread is permanently deleted in an account."
                    },
                    {
                        "type": "conversation.propertyChange",
                        "summary": "Get notified if a property on a thread has been changed."
                    },
                    {
                        "type": "conversation.newMessage",
                        "summary": "Get notified if a new message on a thread has been received."
                    },
                    {
                        "type": "object.creation",
                        "summary": "The generic object.* form of the creation event, for any object type HubSpot supports; objectTypeId names the object type. HubSpot marks generic subscriptions beta."
                    },
                    {
                        "type": "object.deletion",
                        "summary": "The generic object.* form of the deletion event, for any object type HubSpot supports; objectTypeId names the object type. HubSpot marks generic subscriptions beta."
                    },
                    {
                        "type": "object.merge",
                        "summary": "The generic object.* form of the merge event, for any object type HubSpot supports; objectTypeId names the object type. HubSpot marks generic subscriptions beta."
                    },
                    {
                        "type": "object.restore",
                        "summary": "The generic object.* form of the restore event, for any object type HubSpot supports; objectTypeId names the object type. HubSpot marks generic subscriptions beta."
                    },
                    {
                        "type": "object.propertyChange",
                        "summary": "The generic object.* form of the property change event, for any object type HubSpot supports; objectTypeId names the object type. HubSpot marks generic subscriptions beta."
                    },
                    {
                        "type": "object.associationChange",
                        "summary": "The generic object.* form of the association change event, for any object type HubSpot supports. HubSpot marks generic subscriptions beta."
                    }
                ]
            }
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with your HubSpot MCP connector",
                "permissions": "What the signed-in person can already see and change in HubSpot, narrowed to the permissions they grant on HubSpot's consent screen. This entry uses it for the MCP server only.",
                "discover": "https://mcp.hubspot.com",
                "client": {
                    "setup": [
                        "In your HubSpot account, open Development, then MCP Connectors in the left sidebar, and choose Create MCP connector.",
                        "Enter a name for the connector and, as its Redirect URL, this address: {redirect_url}",
                        "Choose Create. HubSpot then shows the connector's details page.",
                        "Copy the Client ID and Client secret from that page into the boxes below.",
                        "While signing in, select the HubSpot account to connect and the permissions to grant."
                    ]
                }
            },
            "token": {
                "type": "secret",
                "label": "Service key or app access token",
                "permissions": "Only what the scopes chosen for the key allow, for example viewing contacts or changing deals, across the whole HubSpot account. This key works on the API only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Service key",
                        "secret": true,
                        "help": "In HubSpot, open Development, then Keys, then Service keys, and choose Create service key. Add the scopes for the records the agent should reach. Include crm.objects.contacts.read: the connection is tested by reading one contact. The access token of an app built with static auth, shown on the app's Distribution tab after it is installed, is sent the same way and can be pasted here instead."
                    }
                ]
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your HubSpot app",
                "permissions": "View, create, change and delete contacts, companies, deals and tickets. The access reaches every such record in the account, not only the ones the person signing in may see. This sign-in works on the API only.",
                "authorization_url": "https://app.hubspot.com/oauth/authorize",
                "token_url": "https://api.hubapi.com/oauth/2026-09/token",
                "scopes": [
                    "oauth",
                    "crm.objects.contacts.read",
                    "crm.objects.contacts.write",
                    "crm.objects.companies.read",
                    "crm.objects.companies.write",
                    "crm.objects.deals.read",
                    "crm.objects.deals.write",
                    "crm.objects.tickets.read",
                    "crm.objects.tickets.write"
                ],
                "client": {
                    "setup": [
                        "Install the HubSpot CLI, connect it to your account with \"hs account auth\", then run \"hs project create\" and choose App.",
                        "When asked, restrict installation to specific accounts (private distribution) and choose OAuth as the authentication type.",
                        "In the project's app-hsmeta.json file, set auth.redirectUrls to this one address: {redirect_url}",
                        "In the same file, set auth.requiredScopes to exactly: crm.objects.contacts.read, crm.objects.contacts.write, crm.objects.companies.read, crm.objects.companies.write, crm.objects.deals.read, crm.objects.deals.write, crm.objects.tickets.read, crm.objects.tickets.write. Leave optionalScopes and conditionallyRequiredScopes empty.",
                        "Run \"hs project upload\".",
                        "In HubSpot, open Development, then Projects, your project, and the app under Project Components. On the Distribution tab choose Add approved account(s) and add the account you want to connect.",
                        "On the app's Auth tab, copy the Client ID and Client secret into the boxes below.",
                        "Sign in as a super admin, or as a user with the HubSpot Marketplace access permission. HubSpot lets only those users install an app."
                    ]
                },
                "refresh": {
                    "default_lifetime_seconds": 1800
                }
            },
            "client_secret": {
                "type": "secret",
                "label": "App client secret, for checking webhooks",
                "permissions": "Lets this connection check that an incoming webhook request really comes from HubSpot. HubSpot has no separate webhook secret: it signs with your app's client secret, which HubSpot says is also used for managing the app's OAuth tokens and for generating a client credentials token. It is used here only to check incoming events.",
                "fields": [
                    {
                        "id": "client_secret",
                        "label": "Client secret",
                        "secret": true,
                        "help": "In HubSpot, open Development, then Projects, your project, and the app under Project Components. The Client secret is on the Auth tab under Client credentials. If you rotate the secret in HubSpot, enter the new one here."
                    }
                ]
            }
        },
        "sources": {
            "brand": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.hubspot.com",
                    "https://status.hubspot.com",
                    "https://www.hubspot.com/pricing/marketing",
                    "https://www.hubspot.com/partners/technology/branding-guidelines",
                    "https://legal.hubspot.com/tm-usage-guidelines"
                ]
            },
            "mcp": {
                "read": "2026-11-28",
                "from": [
                    "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server",
                    "https://developers.hubspot.com/docs/build-with-ai/remote-mcp-server.md",
                    "https://mcp.hubspot.com/.well-known/oauth-protected-resource",
                    "https://mcp.hubspot.com/.well-known/oauth-authorization-server"
                ]
            },
            "api": {
                "read": "2026-11-28",
                "from": [
                    "https://api.hubspot.com/public/api/spec/v2/specs/release/165137/version/2026-09",
                    "https://api.hubspot.com/public/api/spec/v1/specs",
                    "https://developers.hubspot.com/docs/api-reference/latest/overview",
                    "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/overview"
                ]
            },
            "credentials": {
                "read": "2026-11-28",
                "from": [
                    "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/account-service-keys",
                    "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/manage-apps-in-hubspot",
                    "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/scopes.md",
                    "https://api.hubspot.com/public/api/spec/v2/specs/release/165137/version/2026-09"
                ]
            },
            "app": {
                "read": "2026-11-28",
                "from": [
                    "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/oauth/working-with-oauth",
                    "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/oauth/oauth-quickstart-guide",
                    "https://developers.hubspot.com/docs/api-reference/latest/authentication/manage-oauth-tokens",
                    "https://api.hubspot.com/public/api/spec/v2/specs/release/211233/version/2026-09",
                    "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/create-an-app",
                    "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/manage-apps-in-hubspot"
                ]
            },
            "events": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/request-validation",
                    "https://developers.hubspot.com/docs/api-reference/latest/webhooks/guide",
                    "https://developers.hubspot.com/docs/apps/developer-platform/add-features/configure-webhooks.md",
                    "https://developers.hubspot.com/docs/apps/legacy-apps/public-apps/create-generic-webhook-subscriptions",
                    "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/manage-apps-in-hubspot",
                    "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/create-an-app",
                    "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/account-service-keys"
                ]
            },
            "cli": {
                "read": "2026-11-29",
                "from": [
                    "https://developers.hubspot.com/docs/developer-tooling/local-development/hubspot-cli/install-the-cli",
                    "https://developers.hubspot.com/docs/developer-tooling/local-development/hubspot-cli/personal-access-key",
                    "https://developers.hubspot.com/docs/developer-tooling/local-development/agent-cli/guide"
                ]
            }
        }
    }
};
