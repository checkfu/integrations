declare const _default: {
    readonly format: 1;
    readonly id: "hubspot";
    readonly name: "HubSpot";
    readonly reference: {
        readonly domain: "hubspot.com";
        readonly categories: readonly ["crm"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://mcp.hubspot.com";
                readonly registration: "preregistered";
                readonly accepts: readonly [{
                    readonly credential: "sign_in";
                }];
            };
            readonly api: {
                readonly type: "openapi";
                readonly description: "https://api.hubspot.com/public/api/spec/v2/specs/release/165137/version/2026-09";
                readonly more_descriptions: readonly ["https://api.hubspot.com/public/api/spec/v2/specs/release/138942/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211232/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211234/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/178981/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/160272/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211236/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165138/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165139/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211251/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165141/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165145/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165146/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165147/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211252/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165150/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165152/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211254/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211255/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165157/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165158/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165160/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165161/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165192/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165166/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211231/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165168/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211261/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165170/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165172/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/165173/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211265/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/75320/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211266/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211267/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211268/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211269/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211270/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/143236/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/122230/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211277/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211271/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211272/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211273/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/216499/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211274/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/211275/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/183672/version/2026-09", "https://api.hubspot.com/public/api/spec/v2/specs/release/179638/version/2026-09"];
                readonly base_url: "https://api.hubapi.com";
                readonly reads: readonly ["post-_crm_objects_2026-09_objectType_search__crm_objects_2026-09-beta_objectType_search", "post-_crm_objects_2026-09_objectType_batch_read__crm_objects_2026-09-beta_objectType_batch_read"];
                readonly accepts: readonly [{
                    readonly credential: "token";
                    readonly send: {
                        readonly header: "Authorization";
                        readonly value: "Bearer {token}";
                    };
                }, {
                    readonly credential: "app";
                }];
                readonly check: {
                    readonly request: "GET /crm/objects/2026-09/contacts?limit=1";
                };
            };
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "client_secret";
                }];
                readonly requires: "A HubSpot app built as a project with the HubSpot CLI and installed in the HubSpot account whose events you want. HubSpot says a service key cannot be used for webhooks.";
                readonly setup: readonly ["Use a HubSpot app built as a project with the HubSpot CLI, such as the one made for \"Sign in with your HubSpot app\". In the project, create the folder src/app/webhooks and, inside it, a file whose name ends in -hsmeta.json, for example webhook-hsmeta.json.", "In that file set uid to a name of your choice and type to webhooks. Under config.settings set maxConcurrentRequests (HubSpot's example uses 10) and set targetUrl to this address, exactly as shown and with no query string added: {events_url}", "Under config.subscriptions, list each event to receive with a subscriptionType and active set to true. Events in HubSpot's newer form (object.creation, object.propertyChange and so on, each with an objectType such as contact) go in the crmObjects list. The older types such as contact.creation or deal.propertyChange go in legacyCrmObjects, and contact.privacyDeletion and the conversation types go in hubEvents. A property change subscription also needs a propertyName.", "Check that requiredScopes in the project's app-hsmeta.json holds the scope HubSpot names for each subscription type, for example crm.objects.contacts.read for contact events and crm.objects.deals.read for deal events.", "Run \"hs project upload\".", "In HubSpot, open Development, then Projects, your project, and the app under Project Components. On the Auth tab, under Client credentials, copy the Client secret into the box below."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "X-HubSpot-Signature-v3";
                    readonly header_format: "{signature}";
                    readonly signed_content: "{method}{url}{body}{timestamp}";
                    readonly timestamp: {
                        readonly value: "{header.X-HubSpot-Request-Timestamp}";
                        readonly unit: "ms";
                        readonly tolerance_seconds: 300;
                    };
                };
                readonly batch: "body";
                readonly event_type: "{event.subscriptionType}";
                readonly types: readonly [{
                    readonly type: "contact.creation";
                    readonly summary: "Get notified if any contact is created in a customer's account.";
                }, {
                    readonly type: "contact.deletion";
                    readonly summary: "Get notified if any contact is deleted in a customer's account.";
                }, {
                    readonly type: "contact.merge";
                    readonly summary: "Get notified if a contact is merged with another.";
                }, {
                    readonly type: "contact.associationChange";
                    readonly summary: "Get notified if a contact has an association added or removed between itself and another supported webhook object (contact, company, deal, ticket, line item, or product).";
                }, {
                    readonly type: "contact.restore";
                    readonly summary: "Get notified if a contact is restored from deletion.";
                }, {
                    readonly type: "contact.privacyDeletion";
                    readonly summary: "Get notified if a contact is deleted for privacy compliance reasons.";
                }, {
                    readonly type: "contact.propertyChange";
                    readonly summary: "Get notified if a specified property is changed for any contact in an account.";
                }, {
                    readonly type: "company.creation";
                    readonly summary: "Get notified if any company is created in a customer's account.";
                }, {
                    readonly type: "company.deletion";
                    readonly summary: "Get notified if any company is deleted in a customer's account.";
                }, {
                    readonly type: "company.propertyChange";
                    readonly summary: "Get notified if a specified property is changed for any company in a customer's account.";
                }, {
                    readonly type: "company.associationChange";
                    readonly summary: "Get notified if a company has an association added or removed between itself and another supported webhook object (contact, company, deal, ticket, line item, or product).";
                }, {
                    readonly type: "company.restore";
                    readonly summary: "Get notified if a company is restored from deletion.";
                }, {
                    readonly type: "company.merge";
                    readonly summary: "Get notified if a company is merged with another.";
                }, {
                    readonly type: "deal.creation";
                    readonly summary: "Get notified if any deal is created in a customer's account.";
                }, {
                    readonly type: "deal.deletion";
                    readonly summary: "Get notified if any deal is deleted in a customer's account.";
                }, {
                    readonly type: "deal.associationChange";
                    readonly summary: "Get notified if a deal has an association added or removed between itself and another supported webhook object (contact, company, deal, ticket, line item, or product).";
                }, {
                    readonly type: "deal.restore";
                    readonly summary: "Get notified if a deal is restored from deletion.";
                }, {
                    readonly type: "deal.merge";
                    readonly summary: "Get notified if a deal is merged with another.";
                }, {
                    readonly type: "deal.propertyChange";
                    readonly summary: "Get notified if a specified property is changed for any deal in a customer's account.";
                }, {
                    readonly type: "ticket.creation";
                    readonly summary: "Get notified if a ticket is created in a customer's account.";
                }, {
                    readonly type: "ticket.deletion";
                    readonly summary: "Get notified if any ticket is deleted in a customer's account.";
                }, {
                    readonly type: "ticket.propertyChange";
                    readonly summary: "Get notified if a specified property is changed for any ticket in a customer's account.";
                }, {
                    readonly type: "ticket.associationChange";
                    readonly summary: "Get notified if a ticket has an association added or removed between itself and another supported webhook object (contact, company, deal, ticket, line item, or product).";
                }, {
                    readonly type: "ticket.restore";
                    readonly summary: "Get notified if a ticket is restored from deletion.";
                }, {
                    readonly type: "ticket.merge";
                    readonly summary: "Get notified if a ticket is merged with another.";
                }, {
                    readonly type: "product.creation";
                    readonly summary: "Get notified if any product is created in a customer's account.";
                }, {
                    readonly type: "product.deletion";
                    readonly summary: "Get notified if any product is deleted in a customer's account.";
                }, {
                    readonly type: "product.restore";
                    readonly summary: "Get notified if a product is restored from deletion.";
                }, {
                    readonly type: "product.merge";
                    readonly summary: "Get notified if a product is merged with another.";
                }, {
                    readonly type: "product.propertyChange";
                    readonly summary: "Get notified if a specified product is changed for any product in a customer's account.";
                }, {
                    readonly type: "line_item.creation";
                    readonly summary: "Get notified if any line item is created in a customer's account.";
                }, {
                    readonly type: "line_item.deletion";
                    readonly summary: "Get notified if any line item is deleted in a customer's account.";
                }, {
                    readonly type: "line_item.associationChange";
                    readonly summary: "Get notified if a line item has an association added or removed between itself and another supported webhook object (contact, company, deal, ticket, line item, or product).";
                }, {
                    readonly type: "line_item.restore";
                    readonly summary: "Get notified if a line item is restored from deletion.";
                }, {
                    readonly type: "line_item.merge";
                    readonly summary: "Get notified if a line item is merged with another.";
                }, {
                    readonly type: "line_item.propertyChange";
                    readonly summary: "Get notified if a specified property is changed for any line item in a customer's account.";
                }, {
                    readonly type: "conversation.creation";
                    readonly summary: "Get notified if a new thread is created in an account.";
                }, {
                    readonly type: "conversation.deletion";
                    readonly summary: "Get notified if a thread is archived or soft-deleted in an account.";
                }, {
                    readonly type: "conversation.privacyDeletion";
                    readonly summary: "Get notified if a thread is permanently deleted in an account.";
                }, {
                    readonly type: "conversation.propertyChange";
                    readonly summary: "Get notified if a property on a thread has been changed.";
                }, {
                    readonly type: "conversation.newMessage";
                    readonly summary: "Get notified if a new message on a thread has been received.";
                }, {
                    readonly type: "object.creation";
                    readonly summary: "The generic object.* form of the creation event, for any object type HubSpot supports; objectTypeId names the object type. HubSpot marks generic subscriptions beta.";
                }, {
                    readonly type: "object.deletion";
                    readonly summary: "The generic object.* form of the deletion event, for any object type HubSpot supports; objectTypeId names the object type. HubSpot marks generic subscriptions beta.";
                }, {
                    readonly type: "object.merge";
                    readonly summary: "The generic object.* form of the merge event, for any object type HubSpot supports; objectTypeId names the object type. HubSpot marks generic subscriptions beta.";
                }, {
                    readonly type: "object.restore";
                    readonly summary: "The generic object.* form of the restore event, for any object type HubSpot supports; objectTypeId names the object type. HubSpot marks generic subscriptions beta.";
                }, {
                    readonly type: "object.propertyChange";
                    readonly summary: "The generic object.* form of the property change event, for any object type HubSpot supports; objectTypeId names the object type. HubSpot marks generic subscriptions beta.";
                }, {
                    readonly type: "object.associationChange";
                    readonly summary: "The generic object.* form of the association change event, for any object type HubSpot supports. HubSpot marks generic subscriptions beta.";
                }];
            };
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with your HubSpot MCP connector";
                readonly permissions: "What the signed-in person can already see and change in HubSpot, narrowed to the permissions they grant on HubSpot's consent screen. This entry uses it for the MCP server only.";
                readonly discover: "https://mcp.hubspot.com";
                readonly client: {
                    readonly setup: readonly ["In your HubSpot account, open Development, then MCP Connectors in the left sidebar, and choose Create MCP connector.", "Enter a name for the connector and, as its Redirect URL, this address: {redirect_url}", "Choose Create. HubSpot then shows the connector's details page.", "Copy the Client ID and Client secret from that page into the boxes below.", "While signing in, select the HubSpot account to connect and the permissions to grant."];
                };
            };
            readonly token: {
                readonly type: "secret";
                readonly label: "Service key or app access token";
                readonly permissions: "Only what the scopes chosen for the key allow, for example viewing contacts or changing deals, across the whole HubSpot account. This key works on the API only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Service key";
                    readonly secret: true;
                    readonly help: "In HubSpot, open Development, then Keys, then Service keys, and choose Create service key. Add the scopes for the records the agent should reach. Include crm.objects.contacts.read: the connection is tested by reading one contact. The access token of an app built with static auth, shown on the app's Distribution tab after it is installed, is sent the same way and can be pasted here instead.";
                }];
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your HubSpot app";
                readonly permissions: "View, create, change and delete contacts, companies, deals and tickets. The access reaches every such record in the account, not only the ones the person signing in may see. This sign-in works on the API only.";
                readonly authorization_url: "https://app.hubspot.com/oauth/authorize";
                readonly token_url: "https://api.hubapi.com/oauth/2026-09/token";
                readonly scopes: readonly ["oauth", "crm.objects.contacts.read", "crm.objects.contacts.write", "crm.objects.companies.read", "crm.objects.companies.write", "crm.objects.deals.read", "crm.objects.deals.write", "crm.objects.tickets.read", "crm.objects.tickets.write"];
                readonly client: {
                    readonly setup: readonly ["Install the HubSpot CLI, connect it to your account with \"hs account auth\", then run \"hs project create\" and choose App.", "When asked, restrict installation to specific accounts (private distribution) and choose OAuth as the authentication type.", "In the project's app-hsmeta.json file, set auth.redirectUrls to this one address: {redirect_url}", "In the same file, set auth.requiredScopes to exactly: crm.objects.contacts.read, crm.objects.contacts.write, crm.objects.companies.read, crm.objects.companies.write, crm.objects.deals.read, crm.objects.deals.write, crm.objects.tickets.read, crm.objects.tickets.write. Leave optionalScopes and conditionallyRequiredScopes empty.", "Run \"hs project upload\".", "In HubSpot, open Development, then Projects, your project, and the app under Project Components. On the Distribution tab choose Add approved account(s) and add the account you want to connect.", "On the app's Auth tab, copy the Client ID and Client secret into the boxes below.", "Sign in as a super admin, or as a user with the HubSpot Marketplace access permission. HubSpot lets only those users install an app."];
                };
                readonly refresh: {
                    readonly default_lifetime_seconds: 1800;
                };
            };
            readonly client_secret: {
                readonly type: "secret";
                readonly label: "App client secret, for checking webhooks";
                readonly permissions: "Lets this connection check that an incoming webhook request really comes from HubSpot. HubSpot has no separate webhook secret: it signs with your app's client secret, which HubSpot says is also used for managing the app's OAuth tokens and for generating a client credentials token. It is used here only to check incoming events.";
                readonly fields: readonly [{
                    readonly id: "client_secret";
                    readonly label: "Client secret";
                    readonly secret: true;
                    readonly help: "In HubSpot, open Development, then Projects, your project, and the app under Project Components. The Client secret is on the Auth tab under Client credentials. If you rotate the secret in HubSpot, enter the new one here.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.hubspot.com", "https://status.hubspot.com", "https://www.hubspot.com/pricing/marketing", "https://www.hubspot.com/partners/technology/branding-guidelines", "https://legal.hubspot.com/tm-usage-guidelines"];
            };
            readonly mcp: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://developers.hubspot.com/docs/apps/developer-platform/build-apps/integrate-with-the-remote-hubspot-mcp-server", "https://developers.hubspot.com/docs/build-with-ai/remote-mcp-server.md", "https://mcp.hubspot.com/.well-known/oauth-protected-resource", "https://mcp.hubspot.com/.well-known/oauth-authorization-server"];
            };
            readonly api: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://api.hubspot.com/public/api/spec/v2/specs/release/165137/version/2026-09", "https://api.hubspot.com/public/api/spec/v1/specs", "https://developers.hubspot.com/docs/api-reference/latest/overview", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/overview"];
            };
            readonly credentials: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/account-service-keys", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/manage-apps-in-hubspot", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/scopes.md", "https://api.hubspot.com/public/api/spec/v2/specs/release/165137/version/2026-09"];
            };
            readonly app: {
                readonly read: "2026-11-28";
                readonly from: readonly ["https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/oauth/working-with-oauth", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/oauth/oauth-quickstart-guide", "https://developers.hubspot.com/docs/api-reference/latest/authentication/manage-oauth-tokens", "https://api.hubspot.com/public/api/spec/v2/specs/release/211233/version/2026-09", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/create-an-app", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/manage-apps-in-hubspot"];
            };
            readonly events: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/request-validation", "https://developers.hubspot.com/docs/api-reference/latest/webhooks/guide", "https://developers.hubspot.com/docs/apps/developer-platform/add-features/configure-webhooks.md", "https://developers.hubspot.com/docs/apps/legacy-apps/public-apps/create-generic-webhook-subscriptions", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/manage-apps-in-hubspot", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/create-an-app", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/account-service-keys"];
            };
            readonly cli: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.hubspot.com/docs/developer-tooling/local-development/hubspot-cli/install-the-cli", "https://developers.hubspot.com/docs/developer-tooling/local-development/hubspot-cli/personal-access-key", "https://developers.hubspot.com/docs/developer-tooling/local-development/agent-cli/guide"];
            };
        };
    };
};
export default _default;
