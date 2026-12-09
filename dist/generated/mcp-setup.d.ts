export declare const mcp_setup: {
    readonly affinity: {
        readonly name: "Affinity";
        readonly url: "https://mcp.affinity.co/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Affinity account OAuth";
            readonly permissions: "Requires Scale, Advanced, or Enterprise and an organization policy that permits the client. An Enterprise organization can control which roles manage MCP clients. Affinity provides mcp.read for reads and mcp for reads and writes.";
            readonly clientSetup: readonly ["Add this client's OAuth metadata URL under Settings, Manage Apps, Client URL (CIMD).", "For read-only use, decline write access on the Affinity consent screen."];
        }];
    };
    readonly agentmail: {
        readonly name: "AgentMail";
        readonly url: "https://mcp.agentmail.to/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to AgentMail";
            readonly permissions: "OAuth uses your console identity and asks you to select an organization if you belong to several. Review the selected organization and the read and write tools granted to the client.";
        }, {
            readonly kind: "header";
            readonly label: "AgentMail API key";
            readonly permissions: "Use an organization-scoped API key with permission to read organization metadata and the required inbox. The inbox action reads one inbox record.";
            readonly header: "x-api-key";
            readonly format: "raw";
        }];
    };
    readonly airbyte: {
        readonly name: "Airbyte";
        readonly url: "https://airbyte.mcp.kapa.ai/";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Connect to Airbyte's documentation MCP";
            readonly permissions: "The Airbyte Knowledge MCP searches public Airbyte documentation, API specifications, videos, issues, and pull requests. It uses Kapa's OAuth issuer and does not access Airbyte workspace data or connector credentials.";
        }];
    };
    readonly aircall: {
        readonly name: "Aircall";
        readonly url: "https://mcp.aircall.io/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Aircall MCP (beta)";
            readonly permissions: "An Aircall account enrolled in the MCP beta and a user who can create API keys are required. The OAuth grant reads calls and available conversation intelligence across the Aircall account. Aircall offers no per-user restrictions on the grant. Conversation intelligence requires the Aircall AI add-on.";
        }];
    };
    readonly airtable: {
        readonly name: "Airtable";
        readonly url: "https://mcp.airtable.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Airtable";
            readonly permissions: "What the signed-in person can already do in Airtable, narrowed to the scopes they approve. Owners, Creators and Editors can read and update records; Commenters and read-only users can only read. This sign-in works on the MCP server only.";
        }];
    };
    readonly airwallex: {
        readonly name: "Airwallex";
        readonly url: "https://mcp.sandbox.airwallex.com/docs";
        readonly settings: readonly [];
        readonly authentication: readonly [];
    };
    readonly amplitude: {
        readonly name: "Amplitude";
        readonly url: "https://{region.mcp}/mcp";
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Amplitude data region";
            readonly help: "Select the data residency of the organization that granted access.";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "developer-api.amplitude.com";
                    readonly mcp: "mcp.amplitude.com";
                };
                readonly surfaces: readonly ["api", "mcp"];
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "developer-api.eu.amplitude.com";
                    readonly mcp: "mcp.eu.amplitude.com";
                };
                readonly surfaces: readonly ["api", "mcp"];
            }];
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Amplitude MCP";
            readonly permissions: "An active Amplitude account and permission for the selected projects are required. Discovery advertises all:read and all:write. Available tools can read behavioral analytics, and write features depend on Amplitude roles and settings.";
        }];
    };
    readonly apify: {
        readonly name: "Apify";
        readonly url: "https://mcp.apify.com";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Apify MCP";
            readonly permissions: "Sign in with an Apify account and approve access in the browser. The advertised OAuth scopes include full_api_access. Hosted tools can run Actors, and runs can incur platform usage or Actor charges depending on the Actor's pricing. Each Actor declares its own required permissions.";
        }, {
            readonly kind: "header";
            readonly label: "Apify personal API token";
            readonly permissions: "Use a scoped token for the account and Actors you need. The API check and action read the token's account and owned Actor metadata without starting a run.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly asana: {
        readonly name: "Asana";
        readonly url: "https://mcp.asana.com/v2/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with your Asana MCP app";
            readonly permissions: "Everything the signed-in person can already see and do in Asana, through any tool the MCP server offers now or adds later. Asana has no narrower permissions for MCP. Actions appear in Asana as made by that person. The token works on the MCP server only, not on the API.";
            readonly clientSetup: readonly ["Open Asana's developer console at app.asana.com/0/my-apps and choose Create new app.", "Enter an app name, select \"MCP app\" as the app type, and choose Create app.", "In the sidebar, open OAuth and add this redirect URL: {redirect_url}", "In the sidebar, open Manage distribution. Choose Specific workspaces and add each workspace that will use the app, or choose Any workspace. Save changes.", "Copy the app's client ID and client secret into the boxes below.", "If your organization blocks the app in Asana's app management, Asana asks you at sign-in to send your admin a request to unblock it."];
        }];
    };
    readonly assemblyai: {
        readonly name: "AssemblyAI";
        readonly url: "https://mcp.assemblyai.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to AssemblyAI MCP";
            readonly permissions: "Sign in to an AssemblyAI account and approve the app. Calls can read transcripts, submit paid processing or delete transcripts under the account's permissions.";
        }, {
            readonly kind: "header";
            readonly label: "AssemblyAI API key";
            readonly permissions: "Use a key from the intended AssemblyAI project. Hosted MCP can read full transcripts, submit paid processing and delete transcripts. Tools should be allowed for each task.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly attentive: {
        readonly name: "Attentive";
        readonly url: "https://attentive-ui-mcp.attentivemobile.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Attentive MCP";
            readonly permissions: "Uses the vendor's default read-only business-data mode. The signed-in user's company access and enabled features govern the results. The server can switch among companies accessible to that user, and account reads can contain sensitive marketing data.";
        }];
    };
    readonly attio: {
        readonly name: "Attio";
        readonly url: "https://mcp.attio.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Attio";
            readonly permissions: "What the signed-in person can see and do in Attio, as their own Attio permissions allow. This sign-in works on the MCP server only.";
        }];
    };
    readonly bamboohr: {
        readonly name: "BambooHR";
        readonly url: "https://{subdomain}.bamboohr.com/api/mcp";
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "BambooHR company domain";
            readonly placeholder: "mycompany";
            readonly help: "The text before .bamboohr.com in your company's BambooHR address. If the address is https://mycompany.bamboohr.com, enter mycompany.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "BambooHR access token for the MCP server";
            readonly permissions: "What the token's scopes and its user's own permissions allow on the MCP server. BambooHR says the server cannot grant access a user does not already have.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly bannerbear: {
        readonly name: "Bannerbear";
        readonly url: "https://mcp.bannerbear.com/";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Bannerbear";
            readonly permissions: "The default hosted profile includes tools to manage templates, publications, generation, and workflows. Review the requested access before connecting.";
        }];
    };
    readonly baserow: {
        readonly name: "Baserow";
        readonly url: "https://api.baserow.io/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Baserow MCP";
            readonly permissions: "Choose one workspace and grant only the needed tools. The documented direct integrations select read tools by default.";
        }];
    };
    readonly beehiiv: {
        readonly name: "Beehiiv";
        readonly url: "https://developers.beehiiv.com/_mcp/server";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Connect to Beehiiv developer documentation";
            readonly permissions: "The documentation server lists four discovery tools for searching, querying, and fetching developer documentation. Publication API credentials and scopes are separate.";
        }];
    };
    readonly bigcommerce: {
        readonly name: "BigCommerce";
        readonly url: "https://docs.bigcommerce.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [];
    };
    readonly bird: {
        readonly name: "Bird (MessageBird)";
        readonly url: "https://mcp.bird.com";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Bird MCP";
            readonly permissions: "The hosted MCP server requests a separate Bird OAuth grant limited by the signed-in user's permissions and the scopes they approve.";
        }];
    };
    readonly bitbucket: {
        readonly name: "Bitbucket Cloud";
        readonly url: "https://mcp.atlassian.com/v2/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "basic";
            readonly label: "Atlassian API token";
            readonly permissions: "Set when the token is created: Bitbucket API tokens must have scopes. It acts as the Atlassian account that created it.";
        }];
    };
    readonly bitly: {
        readonly name: "Bitly";
        readonly url: "https://api-ssl.bitly.com/v4/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Bitly access token";
            readonly permissions: "The token acts as the Bitly user who generated it. The credential check and group action use read endpoints.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly box: {
        readonly name: "Box";
        readonly url: "https://mcp.box.com";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with your own Box MCP integration";
            readonly permissions: "The Box files and folders the signed-in person can already view or edit, read and changed through the MCP tools, limited to the access scopes the administrator chose when creating the integration credentials. Box says users can only reach content they already have permission to view or edit. This sign-in is for the MCP server; the docgen scope needs an Enterprise Advanced license.";
            readonly clientSetup: readonly ["A Box administrator turns on MCP in the Admin Console.", "In the Admin Console, open Integrations, search for Box MCP server and click Configure.", "Under Additional Configuration, click Add Integration Credentials and save the integration.", "Copy the generated Client ID and Client Secret into the boxes below.", "Enter this as the Redirect URI: {redirect_url}", "Select the access scopes root_readwrite, ai.readwrite and docgen.readwrite (docgen needs an Enterprise Advanced license). Box says the scopes define the maximum set of actions."];
        }];
    };
    readonly brandfetch: {
        readonly name: "Brandfetch";
        readonly url: "https://mcp.brandfetch.io/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Brandfetch";
            readonly permissions: "Brandfetch issues the read scope. Some tools consume credits from the selected API key, and send_feedback sends feedback to Brandfetch.";
            readonly clientSetup: readonly ["Create an API key and public client ID in Keys and MCP if the Brandfetch workspace needs them.", "In Brandfetch's consent screen, choose the workspace's existing API key and client ID and approve access."];
        }];
    };
    readonly brevo: {
        readonly name: "Brevo";
        readonly url: "https://mcp.brevo.com/v1/brevo/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Brevo MCP key";
            readonly permissions: "Brevo says this key grants full read and write access to your account through the MCP server. It works on the MCP server only.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly browserless: {
        readonly name: "Browserless";
        readonly url: "https://mcp.browserless.io/mcp/connector";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Browserless API token";
            readonly permissions: "A Browserless API token grants access to the account's Browserless services. The read-only Connector exposes public web reads, text exports, search, site maps, and performance audits. Browser-backed calls consume account units. Free plans reject new requests after the allowance is exhausted, and paid plans can incur overage charges.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly buffer: {
        readonly name: "Buffer";
        readonly url: "https://mcp.buffer.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Buffer";
            readonly permissions: "Uses the scopes approved by the Buffer user for the MCP server. The server advertises permissions that can allow creating or changing content.";
        }, {
            readonly kind: "header";
            readonly label: "Buffer personal API key";
            readonly permissions: "Acts as the Buffer account across the organizations and channels that account can access. The key's selected API permissions limit operations.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly buildkite: {
        readonly name: "Buildkite";
        readonly url: "https://mcp.buildkite.com/direct";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Buildkite scoped API access token";
            readonly permissions: "Select the intended organization and only read_user and read_pipelines for the catalog check and pipeline read. The remote MCP endpoint forwards the token with its full configured scopes.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly calcom: {
        readonly name: "Cal.com";
        readonly url: "https://mcp.cal.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Cal.com";
            readonly permissions: "What the signed-in person grants on Cal.com's consent screen, which the MCP page says also asks for team, organization and contact scopes. This sign-in works on the MCP server only.";
        }];
    };
    readonly calendly: {
        readonly name: "Calendly";
        readonly url: "https://mcp.calendly.com";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Calendly";
            readonly permissions: "What the signed-in person can see and do in Calendly scheduling through the MCP tools, limited to the scopes mcp:scheduling:read and mcp:scheduling:write. This sign-in works on the MCP server only, not on the API.";
        }];
    };
    readonly canny: {
        readonly name: "Canny";
        readonly url: "https://api.canny.io/api/mcp/v1";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Canny";
            readonly permissions: "Tools follow the signed-in user's Canny role. Canny requires a workspace owner to connect the first client.";
            readonly clientSetup: readonly ["Add the Canny MCP URL and complete OAuth in the browser with the intended workspace.", "MCP is included on current Free, Pro, and Business plans. Legacy plans require an add-on."];
        }];
    };
    readonly canva: {
        readonly name: "Canva";
        readonly url: "https://api.canva.com/connect/v1/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Canva MCP app";
            readonly permissions: "Canva MCP authenticates each user. Its tools can act on designs or assets according to that user's rights, the authorized scopes and their Canva plan.";
            readonly clientSetup: readonly ["In the Canva Developer Portal, create an app with Canva MCP enabled.", "Add {redirect_url} to the app's Redirect URLs and copy its client ID and client secret."];
        }];
    };
    readonly checkr: {
        readonly name: "Checkr";
        readonly url: "https://mcp.checkr.com/customer/";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Checkr";
            readonly permissions: "What the signed-in person can see through the Customer MCP server: report and candidate details with full SSN, date of birth, address and record-level detail redacted.";
        }];
    };
    readonly chroma: {
        readonly name: "Chroma";
        readonly url: "https://mcp.trychroma.com/package-search/v1";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Chroma Package Search API key";
            readonly permissions: "Use the key issued specifically for Package Search. Its tools search and retrieve code from supported public packages.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly circleci: {
        readonly name: "CircleCI";
        readonly url: "https://mcp.circleci.com/v1/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Personal API token";
            readonly permissions: "Everything its owner can do in CircleCI: tokens created manually in the web app grant full read and write permissions. Works on the API and on the hosted MCP server.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly clerk: {
        readonly name: "Clerk";
        readonly url: "https://mcp.clerk.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Clerk";
            readonly permissions: "You sign in with the Clerk account you use for the Dashboard and choose the workspace the agent can reach. The server acts as you, so it can do only what your role in that workspace allows, including reading and managing applications, users, Organizations and domains. This sign-in works on the MCP server only, not on the API.";
        }];
    };
    readonly clickup: {
        readonly name: "ClickUp";
        readonly url: "https://mcp.clickup.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with ClickUp";
            readonly permissions: "What the signed-in person can already do in ClickUp, in the Workspaces they choose to authorize at sign-in, through any tool the MCP server offers. This sign-in works on the MCP server only.";
        }];
    };
    readonly clockify: {
        readonly name: "Clockify";
        readonly url: "https://api.clockify.me/mcp-server/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Clockify API key";
            readonly permissions: "The key acts with its owner's Clockify roles and access. The credential check and project action use read endpoints.";
            readonly header: "X-Api-Key";
            readonly format: "raw";
        }];
    };
    readonly cloudflare: {
        readonly name: "Cloudflare";
        readonly url: "https://mcp.cloudflare.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Cloudflare";
            readonly permissions: "Cloudflare says connecting to its API MCP server redirects you to Cloudflare, where you choose the permissions granted to your agent. The agent can then act on your Cloudflare account within those permissions. This sign-in works on the MCP server only.";
        }, {
            readonly kind: "header";
            readonly label: "API token";
            readonly permissions: "Set by the permissions chosen when the token is created. Cloudflare supports both user tokens and account tokens on its API MCP server. The token acts only within those permissions.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly coda: {
        readonly name: "Coda";
        readonly url: "https://docs.superhuman.com/apis/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Personal access token";
            readonly permissions: "Acts as the account the token was made for, with the access the token was given (the help page says to select the MCP option when generating it).";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly confluence: {
        readonly name: "Confluence";
        readonly url: "https://mcp.atlassian.com/v2/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Atlassian";
            readonly permissions: "What the signed-in person can see and do in Confluence and the other Atlassian products the Rovo MCP server reaches; Atlassian says actions respect the person's existing permissions. This sign-in works on the MCP server only, not on the REST API.";
        }, {
            readonly kind: "basic";
            readonly label: "Personal API token (MCP server)";
            readonly permissions: "What the token's owner can do, limited to the scopes chosen when the token was created. An organization admin must have API token authentication turned on for the Atlassian Rovo MCP server. Sent to the MCP server only.";
        }];
    };
    readonly contentful: {
        readonly name: "Contentful";
        readonly url: "https://mcp.contentful.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Contentful";
            readonly permissions: "What the signed-in person can already do in Contentful. This sign-in works on the MCP server only.";
        }];
    };
    readonly crunchbase: {
        readonly name: "Crunchbase";
        readonly url: "https://mcp.crunchbase.com";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Crunchbase MCP";
            readonly permissions: "Each user grants access from their own Crunchbase account. Their account tier and data-token allowance apply. Shared or unattended access requires separate arrangements with Crunchbase.";
            readonly clientSetup: readonly ["Use a client with a published Client ID Metadata Document and complete the browser consent flow.", "For a manually registered client, add your exact callback URLs under Account Settings > Integrations > MCP."];
        }];
    };
    readonly "customer-io": {
        readonly name: "Customer.io";
        readonly url: "https://{region.mcp}/mcp";
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Customer.io data region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "United States";
                readonly hosts: {
                    readonly api: "api.customer.io";
                    readonly mcp: "mcp.customer.io";
                };
            }, {
                readonly value: "eu";
                readonly label: "European Union";
                readonly hosts: {
                    readonly api: "api-eu.customer.io";
                    readonly mcp: "mcp-eu.customer.io";
                };
            }];
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Customer.io MCP sign-in";
            readonly permissions: "Sign in to the account that has access to the intended workspace. MCP tools can use account data according to granted access and workspace AI settings.";
        }];
    };
    readonly datadog: {
        readonly name: "Datadog";
        readonly url: "https://mcp.{site}/v1/mcp";
        readonly settings: readonly [{
            readonly id: "site";
            readonly label: "Datadog site";
            readonly placeholder: "datadoghq.com";
            readonly help: "The site parameter of your Datadog organization, such as datadoghq.com (US1), us3.datadoghq.com or datadoghq.eu. In Datadog, your site is listed at the top of the My Preferences page. The US1-FED and US2-FED sites are not supported by the MCP server.";
            readonly host: {
                readonly suffixes: readonly ["datadoghq.com", "datadoghq.eu"];
            };
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Datadog";
            readonly permissions: "Whatever the Datadog user who signs in can do through the MCP server. Datadog says the server forwards the signed-in user's credentials. This sign-in works on the MCP server only.";
        }, {
            readonly kind: "header";
            readonly label: "Personal or Service Access Token";
            readonly permissions: "The access of the token itself: a personal access token acts as its user, a service access token as its service account, limited to the scopes chosen when it was created. Datadog says an AI client's OAuth application scopes do not apply to token connections. This token works on the MCP server only.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly deepl: {
        readonly name: "DeepL";
        readonly url: "https://mcp.deepl.com/v1/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "DeepL account OAuth";
            readonly permissions: "Signing in connects as the DeepL account user, with that user's individual permissions.";
        }];
    };
    readonly digitalocean: {
        readonly name: "DigitalOcean";
        readonly url: "https://mcp.digitalocean.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Personal access token";
            readonly permissions: "Lets the holder do what the token's scopes allow on the account or team it was made for, up to full read and write access to every team resource. The token page says tokens function like passwords.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly discourse: {
        readonly name: "Discourse";
        readonly url: "https://{host}/mcp";
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Discourse forum hostname";
            readonly placeholder: "forum.example.com";
            readonly help: "Enter the hostname of your forum. Your administrator can enable MCP and control which OAuth clients may connect to that forum.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Discourse MCP";
            readonly permissions: "MCP tools operate with the signed-in Discourse user's forum permissions and the forum's enabled MCP policies.";
            readonly clientSetup: readonly ["Ask your forum administrator to enable MCP and allow your OAuth client before signing in."];
        }];
    };
    readonly docusign: {
        readonly name: "Docusign eSignature";
        readonly url: "https://{environment.mcp}/mcp";
        readonly settings: readonly [{
            readonly id: "environment";
            readonly label: "Environment";
            readonly choices: readonly [{
                readonly value: "production";
                readonly label: "Production";
                readonly hosts: {
                    readonly account: "account.docusign.com";
                    readonly mcp: "mcp.docusign.com";
                    readonly api: "www.docusign.net";
                };
            }, {
                readonly value: "demo";
                readonly label: "Demo";
                readonly hosts: {
                    readonly account: "account-d.docusign.com";
                    readonly mcp: "mcp-d.docusign.com";
                    readonly api: "demo.docusign.net";
                };
            }];
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with your own Docusign integration key";
            readonly permissions: "Access to Docusign eSignature as the person who signs in, through the MCP tools and the API, within the scopes requested. Docusign says the integration key is the client ID and the secret key proves the app. The signature scope covers eSignature.";
            readonly clientSetup: readonly ["In the Docusign developer account, open Apps and Keys and add an app. Its integration key is the client ID.", "Under Authentication, add a secret key and copy it when it is shown. Docusign shows its full value only once.", "Add this as a redirect URI on the app: {redirect_url}", "Copy the integration key and the secret key into the boxes below.", "For the MCP server, Docusign says a production account must request that the integration key be allowed before it can connect."];
        }];
    };
    readonly dropbox: {
        readonly name: "Dropbox";
        readonly url: "https://mcp.dropbox.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Dropbox";
            readonly permissions: "The files, sharing links, file requests and Paper docs the signed-in person can already reach in Dropbox, read and changed through the MCP tools. Dropbox says the server acts through the authenticated account. This sign-in works on the MCP server only. A Dropbox admin may restrict which apps people can register or connect.";
            readonly clientSetup: readonly ["In the Dropbox App Console (dropbox.com/developers/apps), create an app with Scoped access and Full Dropbox access.", "Enable the file, sharing, account and file request permissions.", "Add this as a redirect URI in the app's OAuth 2 settings: {redirect_url}", "Copy the app key and app secret into the boxes below. If you add a scope later, reconnect to the server."];
        }];
    };
    readonly dropcontact: {
        readonly name: "Dropcontact";
        readonly url: "https://mcp.dropcontact.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Dropcontact MCP OAuth";
            readonly permissions: "Connects the chosen Dropcontact account. Using enrichment or verification MCP tools can consume its credits.";
        }, {
            readonly kind: "header";
            readonly label: "Dropcontact API key";
            readonly permissions: "The key grants access to the account and its credits. Enrichment and email verification can consume credits.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly exa: {
        readonly name: "Exa";
        readonly url: "https://mcp.exa.ai/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [];
    };
    readonly fathom: {
        readonly name: "Fathom";
        readonly url: "https://api.fathom.ai/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Fathom MCP";
            readonly permissions: "OAuth uses the signed-in user's viewing permissions. Available tools can read meeting summaries, full transcripts, and action items. The hosted server is available on all Fathom plans for work-email accounts. The semantic meeting search tools require Teams in Fathom.";
        }];
    };
    readonly figma: {
        readonly name: "Figma";
        readonly url: "https://{version.mcp}/mcp";
        readonly settings: readonly [{
            readonly id: "version";
            readonly label: "Version";
            readonly choices: readonly [{
                readonly value: "common";
                readonly label: "Figma";
                readonly hosts: {
                    readonly api: "api.figma.com";
                    readonly mcp: "mcp.figma.com";
                };
            }, {
                readonly value: "government";
                readonly label: "Figma for Government";
                readonly hosts: {
                    readonly api: "api.figma-gov.com";
                    readonly mcp: "mcp.figma-gov.com";
                };
            }];
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Figma";
            readonly permissions: "The Figma files the signed-in person can already open, read and, where their seat and file access allow, changed through the MCP tools. This sign-in works on the MCP server only, not on the API. Figma says only clients listed in its MCP catalog can connect to the server, so Figma may refuse this sign-in for a client it has not listed.";
            readonly clientSetup: readonly ["Figma's MCP server accepts only apps listed in the Figma MCP catalog. Enter the client ID of an app Figma has listed."];
        }];
    };
    readonly firecrawl: {
        readonly name: "Firecrawl";
        readonly url: "https://mcp.firecrawl.dev/v2/mcp-oauth";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Firecrawl";
            readonly permissions: "The user signs in and approves a Firecrawl team. Each MCP connection gets its own team key, which the client does not see. Available tools and credit usage follow the selected team's plan.";
        }];
    };
    readonly freshdesk: {
        readonly name: "Freshdesk";
        readonly url: "https://{subdomain}.freshdesk.com/mcp";
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Freshdesk subdomain";
            readonly placeholder: "acme";
            readonly help: "The first part of your Freshdesk address. If the address is https://acme.freshdesk.com, enter acme. Freshdesk says custom domains are not supported for the MCP endpoint, so use the freshdesk.com address.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Freshdesk API key";
            readonly permissions: "Everything the key's owner can do in Freshdesk through the MCP server: Freshdesk says actions performed through MCP inherit the permissions of the API key, that the server has no authorization layer of its own, and that only users with the administrator or agent role can use it. A key belonging to a limited role restricts the tools accordingly.";
            readonly header: "Authorization";
            readonly format: "raw";
        }];
    };
    readonly freshservice: {
        readonly name: "Freshservice";
        readonly url: "https://{subdomain}.freshservice.com/mcp";
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Freshservice subdomain";
            readonly placeholder: "acme";
            readonly pattern: "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$";
            readonly help: "Enter the first label of your original Freshservice hostname. For acme.freshservice.com, enter acme.";
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Freshservice";
            readonly permissions: "Available on Growth, Pro, and Enterprise. MCP tools use the signed-in role and the server configuration selected by an administrator. Enabled tools can read or write the account.";
            readonly clientSetup: readonly ["Use a Freshworks Developer account. Ask your organization administrator to provision one if needed.", "In Freshservice, open Admin Settings, MCP, MCP Details and confirm the server URL and enabled tools."];
        }, {
            readonly kind: "header";
            readonly label: "Freshservice individual agent API key";
            readonly permissions: "For agents using clients without OAuth. Requesters use OAuth.";
            readonly header: "Authorization";
            readonly format: "raw";
        }];
    };
    readonly front: {
        readonly name: "Front";
        readonly url: "https://mcp.frontapp.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Front, using your own Front app (MCP server)";
            readonly permissions: "What the signed-in teammate's Front role allows, limited by the read, write and send scopes of the app. This sign-in works on the MCP server only.";
            readonly clientSetup: readonly ["In Front, open Settings, then Company, then Developer, and create an app.", "Add the Front MCP feature to the app and note its client ID and client secret.", "Add this redirect URL: {redirect_url}", "Request only the resource permissions the use needs.", "Copy the client ID and client secret into the boxes below."];
        }];
    };
    readonly fullstory: {
        readonly name: "Fullstory";
        readonly url: "https://{region.mcp}/mcp/fullstory";
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Fullstory MCP data region";
            readonly help: "Select the data region of the organization that issued your API key. The REST API uses its global host for both regions.";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly mcp: "api.fullstory.com";
                };
                readonly surfaces: readonly ["mcp"];
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly mcp: "api.eu1.fullstory.com";
                };
                readonly surfaces: readonly ["mcp"];
            }];
        }];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Fullstory API key";
            readonly permissions: "Start with a Standard key. Broader roles can retrieve more user data or change privacy rules. MCP is available on every plan when StoryAI and Fullstory MCP are enabled for the organization. Some tools require additional plan features.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly getresponse: {
        readonly name: "GetResponse";
        readonly url: "https://mcp.getresponse.com/";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to GetResponse MCP";
            readonly permissions: "MCP actions run with the permissions of the GetResponse account you authorize. The server includes tools that can create or update account data.";
        }];
    };
    readonly github: {
        readonly name: "GitHub";
        readonly url: "https://api.githubcopilot.com/mcp/";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Personal access token";
            readonly permissions: "Chosen when the token is created. A fine-grained token lists the repositories it can reach and read or write access for each area.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }, {
            readonly kind: "oauth";
            readonly label: "Sign in with your GitHub App";
            readonly permissions: "Set on the GitHub App itself, not requested at sign-in. The person signing in can only grant what both they and the app are allowed to do.";
            readonly clientSetup: readonly ["Register a GitHub App at github.com/settings/apps/new.", "Set its callback URL to: {redirect_url}", "Choose the repository and account permissions the agent should have.", "Generate a client secret, then copy the client ID and secret into the boxes below."];
        }];
    };
    readonly gitlab: {
        readonly name: "GitLab";
        readonly url: "https://{host}/api/v4/mcp";
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "GitLab host";
            readonly placeholder: "gitlab.com";
            readonly help: "The host of your GitLab: gitlab.com for GitLab.com, or the host name of your GitLab Self-Managed or GitLab Dedicated instance (your instance URL without https://).";
            readonly host: {
                readonly suffixes: readonly ["gitlab.com"];
                readonly owner_named: true;
            };
            readonly default: "gitlab.com";
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with GitLab";
            readonly permissions: "Read and write access to the GitLab MCP server's tools as the person who signs in (GitLab's mcp scope). Each tool still checks that person's own project and group permissions when it is called. This sign-in is used on the MCP server only.";
        }, {
            readonly kind: "header";
            readonly label: "Fine-grained personal access token";
            readonly permissions: "Only the resources and permissions chosen when the token was created, and only where its owner is allowed to act. The MCP server takes it only if it has the MCP tool resource with the Execute permission.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly gmail: {
        readonly name: "Gmail";
        readonly url: "https://gmailmcp.googleapis.com/mcp/v1";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with your Google Cloud OAuth client";
            readonly permissions: "Whatever the Google account that signs in has allowed, among the Gmail scopes the server lists: read, compose, modify (read, write and send mail, but not permanent deletion) and, for create_filter only, basic settings. Gmail classes readonly, compose and modify as restricted scopes. This sign-in works on the MCP server only.";
            readonly clientSetup: readonly ["Open the Google Cloud console and select or create a project.", "Enable the Gmail API (gmail.googleapis.com) and the Gmail MCP API (gmailmcp.googleapis.com).", "Under Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). Name the app \"Gmail MCP Server\". If the audience is External, add yourself as a test user.", "Under Data Access, add the scopes gmail.readonly, gmail.compose and gmail.modify, and gmail.settings.basic if the agent should create filters.", "Under Clients choose Create Client, select the Web application type, and select \"Use this client for an AI-powered agent\".", "Add this authorized redirect URI: {redirect_url}", "Copy the client ID and secret into the boxes below."];
        }];
    };
    readonly gong: {
        readonly name: "Gong";
        readonly url: "https://mcp.gong.io/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Gong";
            readonly permissions: "Lets the agent use the Gong MCP server as the person who signs in: find calls, read call transcripts and get AI-generated insights about accounts, deals and contacts. Gong says the server is read-only. With personal access it sees only what that person may view in Gong; with shared access it sees all the company's Gong data, through fewer tools.";
        }];
    };
    readonly "google-calendar": {
        readonly name: "Google Calendar";
        readonly url: "https://calendarmcp.googleapis.com/mcp/v1";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Google, using your own OAuth client";
            readonly permissions: "Through the Calendar MCP server, as the person who signs in: list their calendars, read their events and availability, and create, change, answer and (on the main endpoint) delete events. Google's configuration page asks for four scopes: calendar.calendarlist.readonly, calendar.events.freebusy, calendar.events.readonly and calendar.events. This sign-in works on the MCP server only.";
            readonly clientSetup: readonly ["In Google Cloud, create or choose a project, and enable the Google Calendar API and the Calendar MCP API.", "In Google Auth Platform, configure the OAuth consent screen, set the audience to Internal, or to External with test users added, and under Data Access add the scopes calendar.calendarlist.readonly, calendar.events.freebusy, calendar.events.readonly and calendar.events (each under https://www.googleapis.com/auth/).", "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}", "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."];
        }];
    };
    readonly "google-chat": {
        readonly name: "Google Chat";
        readonly url: "https://chatmcp.googleapis.com/mcp/v1";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with your Google Cloud OAuth client";
            readonly permissions: "Through the Chat MCP server, as the person who signs in: list and search their conversations, read messages and members, send messages, mark conversations read or unread and change their notification settings, within the scopes granted (chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly, chat.messages.create, chat.users.readstate, chat.users.spacesettings). This sign-in works on the MCP server only.";
            readonly clientSetup: readonly ["Open the Google Cloud console and select or create a project.", "Enable the Google Chat API (chat.googleapis.com) and the Chat MCP API (chatmcp.googleapis.com).", "To send messages, also configure a Chat app: on the Google Chat API Configuration page enter an app name, avatar URL and description, turn Enable interactive features off, and save.", "Under Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). If the audience is External, add yourself as a test user.", "Under Data Access, add the scopes chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly, chat.messages.create, chat.users.readstate and chat.users.spacesettings (each under https://www.googleapis.com/auth/).", "Under Clients choose Create Client, select the Web application type, and select \"Use this client for an AI-powered agent\".", "Add this authorized redirect URI: {redirect_url}", "Copy the client ID and secret into the boxes below."];
        }];
    };
    readonly "google-cloud-pubsub": {
        readonly name: "Google Cloud Pub/Sub";
        readonly url: "https://pubsub.googleapis.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with your own Google OAuth client";
            readonly permissions: "Allows tool calls with mcp.tools.call. Pub/Sub IAM permissions determine which calls can read or change topics, subscriptions and snapshots, or publish messages.";
            readonly clientSetup: readonly ["Enable the Pub/Sub API in the project. Ask its administrator for MCP Tool User and only the Pub/Sub IAM permissions needed for the intended operations.", "Create a Web application OAuth client in Google Auth Platform and configure consent for the Google account and Pub/Sub scope.", "Register this authorized redirect URI: {redirect_url}", "Copy the client ID and client secret into the boxes below."];
        }];
    };
    readonly "google-cloud-storage": {
        readonly name: "Google Cloud Storage";
        readonly url: "https://storage.googleapis.com/storage/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Cloud Storage MCP";
            readonly permissions: "Requires the Cloud Storage API, roles/mcp.toolUser in the Google Cloud project, and the permissions for the chosen operation. Review the consent scope and use an identity with only the intended operation permissions.";
            readonly clientSetup: readonly ["Create a Google OAuth client for the MCP host.", "Register the MCP host callback in that client: {redirect_url}"];
        }];
    };
    readonly "google-contacts": {
        readonly name: "Google Contacts";
        readonly url: "https://people.googleapis.com/mcp/v1";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with your Google Cloud OAuth client";
            readonly permissions: "Request https://www.googleapis.com/auth/contacts.readonly to search the signed-in person's contacts.";
            readonly clientSetup: readonly ["Enable People API and the People MCP server for the project.", "Create a web OAuth client and select Use this client for an AI-powered agent.", "Register this authorized redirect URI: {redirect_url}", "Select the scope https://www.googleapis.com/auth/contacts.readonly."];
        }];
    };
    readonly "google-docs": {
        readonly name: "Google Docs";
        readonly url: "https://docsmcp.googleapis.com/mcp/v1";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Google, using your own OAuth client";
            readonly permissions: "Through the Docs MCP server, as the person who signs in: read a document and update it (the server has two tools, read_doc and update_doc). Google's configuration page asks for four scopes: drive.readonly, drive.file, documents.readonly and documents. This sign-in works on the MCP server only.";
            readonly clientSetup: readonly ["In Google Cloud, create or choose a project, and enable the Google Docs API (docs.googleapis.com) and the Docs MCP API (docsmcp.googleapis.com).", "In Google Auth Platform, create the OAuth consent screen (Google's example app name is Docs MCP Server), set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly, drive.file, documents.readonly and documents (each under https://www.googleapis.com/auth/).", "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}", "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."];
        }];
    };
    readonly "google-drive": {
        readonly name: "Google Drive";
        readonly url: "https://drivemcp.googleapis.com/mcp/v1";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Google, using your own OAuth client";
            readonly permissions: "Through the Drive MCP server, as the person who signs in: search, read, download, create, copy, update and trash files, read their permissions and revisions, and list shared drives. Google's configuration page asks for two scopes: drive.readonly and drive.file (files the app creates or opens). The server's own metadata also lists the full drive scope. This sign-in works on the MCP server only.";
            readonly clientSetup: readonly ["In Google Cloud, create or choose a project, and enable the Google Drive API (drive.googleapis.com) and the Drive MCP API (drivemcp.googleapis.com).", "In Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). Name the app \"Drive MCP Server\", set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly and drive.file (each under https://www.googleapis.com/auth/).", "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}", "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."];
        }];
    };
    readonly "google-sheets": {
        readonly name: "Google Sheets";
        readonly url: "https://sheetsmcp.googleapis.com/mcp/v1";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Google, using your own OAuth client";
            readonly permissions: "Through the Sheets MCP server, as the person who signs in: read spreadsheet values and structure, write values and formulas, append rows, insert rows or columns, clear ranges, copy a sheet to another spreadsheet and apply batch changes. Google's configuration page asks for four scopes: drive.readonly, drive.file, spreadsheets.readonly and spreadsheets. This sign-in works on the MCP server only.";
            readonly clientSetup: readonly ["In Google Cloud, create or choose a project, and enable the Google Sheets API (sheets.googleapis.com) and the Sheets MCP API (sheetsmcp.googleapis.com).", "In Google Auth Platform, create the OAuth consent screen (Google's example app name is Sheets MCP Server), set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly, drive.file, spreadsheets.readonly and spreadsheets (each under https://www.googleapis.com/auth/).", "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}", "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."];
        }];
    };
    readonly "google-slides": {
        readonly name: "Google Slides";
        readonly url: "https://slidesmcp.googleapis.com/mcp/v1self";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Slides MCP with your own OAuth client";
            readonly permissions: "Select the presentations.readonly scope for read-only access.";
            readonly clientSetup: readonly ["Enable the Google Slides MCP server and configure the OAuth consent screen.", "Create a Web application client with this authorized redirect URI: {redirect_url}", "Select Use this client for an AI-powered agent and copy the client ID and secret."];
        }];
    };
    readonly "google-tasks": {
        readonly name: "Google Tasks";
        readonly url: "https://tasksmcp.googleapis.com/mcp/v1";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with your Google Cloud OAuth client";
            readonly permissions: "Whatever the Google account that signs in has allowed, among the two Tasks scopes the server lists: view tasks (tasks.readonly) and create, edit, organize and delete all tasks (tasks). This sign-in works on the MCP server only.";
            readonly clientSetup: readonly ["In the Google Cloud console, go to Google Auth Platform, then Clients, then Create Client.", "Select Web application as the application type and enter a name.", "Under Authorized redirect URIs choose Add URI and add this address: {redirect_url}", "Check that \"Use this client for an AI-powered agent\" is selected.", "Choose Create and copy the client ID and client secret into the boxes below."];
        }];
    };
    readonly grafana: {
        readonly name: "Grafana";
        readonly url: "https://mcp.grafana.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Grafana Cloud MCP";
            readonly permissions: "The connection acts as the Grafana Cloud user with the stack, tool areas, and access level approved during consent. Leave Read access selected and clear both Query any data source and Write access to omit raw SQL and write tools. A stack without tool-area controls grants all tool areas allowed by the selected access level.";
            readonly clientSetup: readonly ["Enable Grafana Cloud MCP for the stack and complete the browser consent flow with a user who has the required Grafana Assistant permissions."];
        }];
    };
    readonly "gravity-forms": {
        readonly name: "Gravity Forms";
        readonly url: "https://{host}/wp-json/mcp/gravityforms";
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "WordPress host";
            readonly placeholder: "forms.example.org";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly authentication: readonly [{
            readonly kind: "basic";
            readonly label: "WordPress Application Password";
        }];
    };
    readonly heap: {
        readonly name: "Heap";
        readonly url: "https://mcp.heapanalytics.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Heap MCP";
            readonly permissions: "Heap MCP is in Early Access. A Heap Admin must sign its Beta Agreement, and the user needs MCP Read Access and access to the chosen project. The connection can search event, property, and segment definitions and run analyses within the user's existing Heap permissions.";
        }];
    };
    readonly helpscout: {
        readonly name: "Help Scout";
        readonly url: "https://mcp.helpscout.net/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Help Scout (MCP server)";
            readonly permissions: "What the signed-in Help Scout user can view: the connector acts as that user, and Help Scout says it is read-only.";
        }];
    };
    readonly highlevel: {
        readonly name: "HighLevel";
        readonly url: "https://services.leadconnectorhq.com/mcp/openai/v2";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to HighLevel MCP";
        }];
    };
    readonly honeycomb: {
        readonly name: "Honeycomb";
        readonly url: "https://{region.mcp}/mcp";
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Honeycomb region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "United States";
                readonly hosts: {
                    readonly api: "api.honeycomb.io";
                    readonly mcp: "mcp.honeycomb.io";
                };
            }, {
                readonly value: "eu";
                readonly label: "European Union";
                readonly hosts: {
                    readonly api: "api.eu1.honeycomb.io";
                    readonly mcp: "mcp.eu1.honeycomb.io";
                };
            }];
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Honeycomb MCP";
            readonly permissions: "OAuth advertises mcp:read and mcp:write. The approved team, scope, and plan govern which telemetry and tools the client can access.";
            readonly clientSetup: readonly ["Choose the same region as your Honeycomb team and complete browser consent."];
        }];
    };
    readonly hubspot: {
        readonly name: "HubSpot";
        readonly url: "https://mcp.hubspot.com";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with your HubSpot MCP connector";
            readonly permissions: "What the signed-in person can already see and change in HubSpot, narrowed to the permissions they grant on HubSpot's consent screen. This entry uses it for the MCP server only.";
            readonly clientSetup: readonly ["In your HubSpot account, open Development, then MCP Connectors in the left sidebar, and choose Create MCP connector.", "Enter a name for the connector and, as its Redirect URL, this address: {redirect_url}", "Choose Create. HubSpot then shows the connector's details page.", "Copy the Client ID and Client secret from that page into the boxes below.", "While signing in, select the HubSpot account to connect and the permissions to grant."];
        }];
    };
    readonly "hugging-face": {
        readonly name: "Hugging Face";
        readonly url: "https://huggingface.co/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Hugging Face Hub read token";
            readonly permissions: "Use a read or fine-grained token limited to the repositories you need.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly hunter: {
        readonly name: "Hunter";
        readonly url: "https://mcp.hunter.io/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Hunter MCP";
        }, {
            readonly kind: "header";
            readonly label: "Hunter personal API key";
            readonly header: "X-API-Key";
            readonly format: "raw";
        }];
    };
    readonly incidentio: {
        readonly name: "incident.io";
        readonly url: "https://mcp.incident.io/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with incident.io";
            readonly permissions: "What the signed-in person can see and do in incident.io. Actions are attributed to that person's own user. The connection lasts 28 days, then must be approved again.";
        }, {
            readonly kind: "header";
            readonly label: "API key";
            readonly permissions: "What the key was given when it was created in incident.io: permissions are chosen at creation and cannot be changed later. The key acts as a service actor and works until it is deleted.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly insightly: {
        readonly name: "Insightly CRM";
        readonly url: "https://mcp.insightly.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Insightly CRM MCP";
            readonly permissions: "Access follows the signed-in user's permissions in the selected CRM instance. The server can read, create, and update records within those permissions.";
        }];
    };
    readonly intercom: {
        readonly name: "Intercom";
        readonly url: "https://{region.mcp}/mcp";
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Region";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly mcp: "mcp.intercom.com";
                    readonly api: "api.intercom.io";
                    readonly app: "app.intercom.com";
                };
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly mcp: "mcp.eu.intercom.com";
                    readonly api: "api.eu.intercom.io";
                    readonly app: "app.eu.intercom.com";
                };
            }, {
                readonly value: "au";
                readonly label: "Australia";
                readonly surfaces: readonly ["api", "events"];
                readonly hosts: {
                    readonly api: "api.au.intercom.io";
                    readonly app: "app.au.intercom.com";
                };
            }];
            readonly default: "us";
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Intercom";
            readonly permissions: "What Intercom's consent page lists: view conversations and add internal notes to them, view contacts and companies, view, create and update articles, view Fin audiences, and use Fin Operator. You act as the teammate who signs in. This sign-in works on the MCP server only, not on the API.";
        }, {
            readonly kind: "header";
            readonly label: "Access token";
            readonly permissions: "The permissions selected for the Intercom app the token belongs to, in the workspace where that app is installed. The token is issued to the teammate who installed the app or last regenerated the token, and it reaches only the conversations that teammate can access.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly "jina-ai": {
        readonly name: "Jina AI";
        readonly url: "https://mcp.jina.ai/v1";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Jina AI API key";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly jira: {
        readonly name: "Jira";
        readonly url: "https://mcp.atlassian.com/v2/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Atlassian";
            readonly permissions: "What the signed-in person can see and do in Jira and the other Atlassian products the Rovo MCP server reaches; Atlassian says actions respect the person's existing permissions. This sign-in works on the MCP server only, not on the REST API.";
        }, {
            readonly kind: "basic";
            readonly label: "Personal API token (MCP server)";
            readonly permissions: "What the token's owner can do, limited to the scopes chosen when the token was created. An organization admin must have API token authentication turned on for the Atlassian Rovo MCP server. Sent to the MCP server only.";
        }, {
            readonly kind: "header";
            readonly label: "Service account API key (MCP server)";
            readonly permissions: "What the service account can do, limited to the scopes chosen when the key was created. Atlassian says the key should include read:me and read:account, or the server cannot identify the account or find its sites.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly jotform: {
        readonly name: "Jotform";
        readonly url: "https://mcp.jotform.com";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Jotform";
            readonly permissions: "What you approve on Jotform's consent screen: access to your forms and submissions for the assistant you connect, governed by scopes. Protected health information is reachable only on a HIPAA-enabled plan, and only when the scopes granted include it. You can review or end each connection in your account under Connected Apps, Jotform MCP, Clients.";
        }];
    };
    readonly kit: {
        readonly name: "Kit";
        readonly url: "https://app.kit.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Kit";
            readonly permissions: "Reads and changes account data within the signed-in Kit user's permissions. Kit documents tool execution on Creator and Pro plans.";
        }];
    };
    readonly klaviyo: {
        readonly name: "Klaviyo";
        readonly url: "https://mcp.klaviyo.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Klaviyo";
            readonly permissions: "What the signed-in person can see and do in Klaviyo. This sign-in works on the MCP server only, not on the API.";
        }];
    };
    readonly launchdarkly: {
        readonly name: "LaunchDarkly";
        readonly url: "https://mcp.launchdarkly.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with LaunchDarkly";
            readonly permissions: "Acts in your LaunchDarkly account as you, through the hosted MCP server, with whatever your member role allows. LaunchDarkly says the toolsets and writes options only narrow which tools your AI client sees and do not limit what the connection can do; use a limited member role for that. The pass lasts two hours and is renewed for you; you re-authorize every 90 days. It works on the MCP server only.";
        }];
    };
    readonly lemlist: {
        readonly name: "Lemlist";
        readonly url: "https://app.lemlist.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Lemlist MCP";
            readonly clientSetup: readonly ["Use a client name other than the reserved Lemlist name."];
        }, {
            readonly kind: "header";
            readonly label: "Lemlist API key";
            readonly header: "X-API-Key";
            readonly format: "raw";
        }];
    };
    readonly linear: {
        readonly name: "Linear";
        readonly url: "https://mcp.linear.app/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Linear";
            readonly permissions: "What the signed-in person can see and do in Linear. This sign-in works on the MCP server only, not on the API.";
        }, {
            readonly kind: "header";
            readonly label: "Personal API key";
            readonly permissions: "Everything the key's owner can do in Linear, unless the key was created with narrower access.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly linkup: {
        readonly name: "Linkup";
        readonly url: "https://mcp.linkup.so/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Linkup API key";
            readonly permissions: "Uses the Linkup account belonging to the key. The named API request reads the current credit balance. The hosted MCP tools can consume credits for search, fetch, and long-running research.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly mailerlite: {
        readonly name: "MailerLite";
        readonly url: "https://mcp.mailerlite.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to MailerLite";
            readonly permissions: "Authorizes the MCP client to read and manage MailerLite account data, including subscribers, campaigns, and groups. Available operations depend on account access.";
        }];
    };
    readonly mailjet: {
        readonly name: "Mailjet";
        readonly url: "https://dev.mailjet.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [];
    };
    readonly mattermost: {
        readonly name: "Mattermost";
        readonly url: "https://{host}/plugins/mattermost-ai/mcp-server/mcp";
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Mattermost host";
            readonly placeholder: "chat.example.com";
            readonly help: "The host name of your Mattermost server's Site URL, without https:// and without a path.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Mattermost";
            readonly permissions: "What the person who signs in can do in Mattermost, through the MCP server's tools. Channel, team and role permissions apply to every call. This sign-in is used on the MCP server only.";
        }, {
            readonly kind: "header";
            readonly label: "Personal access token";
            readonly permissions: "Everything the Mattermost account it belongs to can do through the REST API and the MCP server, until it is revoked. A token made for a System Admin account has System Admin privileges.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly mindee: {
        readonly name: "Mindee";
        readonly url: "https://docs.mindee.com/~gitbook/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [];
    };
    readonly miro: {
        readonly name: "Miro";
        readonly url: "https://mcp.miro.com/";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Miro";
            readonly permissions: "The boards the signed-in person can open in the team they choose during sign-in. This sign-in works on the MCP server only, not on the API.";
        }];
    };
    readonly mixpanel: {
        readonly name: "Mixpanel";
        readonly url: "https://{region.mcp}/mcp";
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Region";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly mcp: "mcp.mixpanel.com";
                };
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly mcp: "mcp-eu.mixpanel.com";
                };
            }, {
                readonly value: "in";
                readonly label: "IN";
                readonly hosts: {
                    readonly mcp: "mcp-in.mixpanel.com";
                };
            }];
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Mixpanel";
            readonly permissions: "What the signed-in person can see and do in Mixpanel through the MCP server. Users sign in through a browser with their Mixpanel credentials.";
        }];
    };
    readonly monday: {
        readonly name: "monday.com";
        readonly url: "https://mcp.monday.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with monday.com";
            readonly permissions: "What the signed-in person can see and do in monday.com, narrowed to the permissions they approve on the consent screen. This sign-in is documented for the MCP server only.";
        }, {
            readonly kind: "header";
            readonly label: "Personal API token";
            readonly permissions: "Everything the token's owner can do in monday.com.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly netlify: {
        readonly name: "Netlify";
        readonly url: "https://mcp.netlify.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Netlify";
            readonly permissions: "What the signed-in person can see and do in Netlify through the MCP server. This sign-in works on the MCP server only, not on the API.";
        }];
    };
    readonly nocodb: {
        readonly name: "NocoDB";
        readonly url: "https://app.nocodb.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to NocoDB MCP";
            readonly permissions: "On the authorization screen, restrict access to the intended projects and select only the needed read tools.";
        }];
    };
    readonly notion: {
        readonly name: "Notion";
        readonly url: "https://mcp.notion.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Notion";
            readonly permissions: "The pages and databases the signed-in person chooses to share. This sign-in works on the MCP server only, not on the API.";
        }];
    };
    readonly outreach: {
        readonly name: "Outreach";
        readonly url: "https://api.outreach.io/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Outreach";
            readonly permissions: "Tools act with the signed-in user's permissions. The organization must enable the MCP server and have Amplify with active credits. The user needs a licensed seat.";
        }];
    };
    readonly paddle: {
        readonly name: "Paddle";
        readonly url: "https://mcp.paddle.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Paddle API key";
            readonly permissions: "Only the permissions chosen when the key was created; a request without the permission it needs is refused with 403. Paddle recommends the minimum the integration needs. A key belongs to either a live or a sandbox account and works only there. Creating a webhook destination needs notification_setting.write.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly pagerduty: {
        readonly name: "PagerDuty";
        readonly url: "https://mcp.{host}/mcp";
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "PagerDuty service region";
            readonly placeholder: "pagerduty.com";
            readonly pattern: "^(?:eu\\.)?pagerduty\\.com$";
            readonly help: "Enter pagerduty.com if your PagerDuty account is in the US service region, or eu.pagerduty.com if it is in the EU service region. EU-based accounts have eu in their web address, such as your-subdomain.eu.pagerduty.com.";
            readonly host: {
                readonly suffixes: readonly ["pagerduty.com", "eu.pagerduty.com"];
            };
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with PagerDuty";
            readonly permissions: "Whatever the PagerDuty user who signs in can do: PagerDuty says agents act with the permissions of that user. Scopes are those of the OAuth app registered in PagerDuty. This sign-in works on the MCP server only.";
            readonly clientSetup: readonly ["Register an OAuth app in PagerDuty, following PagerDuty's OAuth Functionality page.", "Add this redirect URL to the app: {redirect_url}", "Choose the scopes the agent needs. To use the ai-agents tool group, include pd_advance.write (Scoped OAuth), or enable write access (Classic User OAuth).", "Copy the app's client ID and client secret into the boxes below."];
        }];
    };
    readonly pandadoc: {
        readonly name: "PandaDoc";
        readonly url: "https://{region.mcp}/v1/mcp";
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "PandaDoc region";
            readonly help: "Select the region where your PandaDoc account is hosted. Choose Europe if you sign in at app.pandadoc.eu.";
            readonly choices: readonly [{
                readonly value: "global";
                readonly label: "Global";
                readonly hosts: {
                    readonly api: "api.pandadoc.com";
                    readonly mcp: "mcp.pandadoc.com";
                };
                readonly surfaces: readonly ["api", "mcp"];
            }, {
                readonly value: "eu";
                readonly label: "Europe";
                readonly hosts: {
                    readonly api: "api.pandadoc.eu";
                    readonly mcp: "mcp.pandadoc.eu";
                };
                readonly surfaces: readonly ["api", "mcp"];
            }];
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to PandaDoc MCP";
            readonly permissions: "Each connection authorizes one PandaDoc workspace under the signed-in user's role. The server advertises read, write, documents:read, documents:edit, and documents:send scopes. Authorized tools can read, create, edit and send documents. Creating production documents uses usage credits.";
            readonly clientSetup: readonly ["Choose the PandaDoc account's region and consent to the intended workspace in the browser."];
        }];
    };
    readonly persona: {
        readonly name: "Persona";
        readonly url: "https://docs.withpersona.com/_mcp/server";
        readonly settings: readonly [];
        readonly authentication: readonly [];
    };
    readonly phantombuster: {
        readonly name: "PhantomBuster";
        readonly url: "https://mcp.phantombuster.com";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "PhantomBuster MCP OAuth";
            readonly permissions: "The sign-in grants MCP access to the selected workspace, including documented write tools. Choose the intended workspace when authorizing.";
        }];
    };
    readonly pipedrive: {
        readonly name: "Pipedrive";
        readonly url: "https://mcp.pipedrive.ai/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Pipedrive";
            readonly permissions: "Whatever the Pipedrive user who signs in is allowed to do: the support page says access follows the user's existing permissions in Pipedrive.";
        }];
    };
    readonly planetscale: {
        readonly name: "PlanetScale";
        readonly url: "https://mcp.pscale.dev/mcp/planetscale-insights-only";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to PlanetScale Insights";
            readonly permissions: "Sign in to PlanetScale and grant access only to the organizations, databases, and branches needed for Insights or schema recommendations. A member can grant only what their role allows. Insights can reveal database metadata and query patterns.";
        }];
    };
    readonly polar: {
        readonly name: "Polar";
        readonly url: "https://mcp.polar.sh/mcp/polar-mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Polar";
            readonly permissions: "What the signed-in person authorizes for one Polar organization, within the scopes the server asks for. This sign-in works on the MCP server only, not on the API.";
        }, {
            readonly kind: "header";
            readonly label: "Organization access token";
            readonly permissions: "Only the scopes chosen when the token was created, on one organization. Creating or deleting a webhook endpoint needs the webhooks:write scope; the connection check needs organizations:read. A token belongs to either production or the sandbox and works only there.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly posthog: {
        readonly name: "PostHog";
        readonly url: "https://mcp.posthog.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Personal API key";
            readonly permissions: "Whatever the scopes chosen when the key was created allow, for its owner's account (the MCP Server preset limits it to the tools of the MCP server and one project).";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly prismic: {
        readonly name: "Prismic";
        readonly url: "https://mcp.prismic.io/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Prismic";
            readonly permissions: "Access follows the signed-in user's repository memberships and roles.";
        }, {
            readonly kind: "header";
            readonly label: "Prismic machine user token";
            readonly permissions: "Access follows the machine user's role in the repository for which support has been enabled.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly readwise: {
        readonly name: "Readwise";
        readonly url: "https://mcp2.readwise.io/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Readwise";
            readonly permissions: "Choose the access granted to your Readwise library and Reader documents during consent.";
        }];
    };
    readonly render: {
        readonly name: "Render";
        readonly url: "https://mcp.render.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Render API key";
            readonly permissions: "Lets the holder call the Render API and its MCP server within the one workspace the key was created for, with the permissions chosen when it was created (a classic key carries the creator's full member-role permissions in every workspace they belong to).";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly resend: {
        readonly name: "Resend";
        readonly url: "https://mcp.resend.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Resend";
            readonly permissions: "Whatever the Resend account you sign in to allows through the hosted MCP server. This sign-in works on the MCP server only, not on the API.";
        }, {
            readonly kind: "header";
            readonly label: "Resend API key";
            readonly permissions: "A key with full access can manage everything on the account (emails, domains, contacts, webhooks and more); a key limited to sending can only send email. Resend's MCP page says the hosted server also accepts a key as a bearer token.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly "respond-io": {
        readonly name: "Respond.io";
        readonly url: "https://mcp.respond.io/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Respond.io";
            readonly permissions: "Authorize one workspace. The hosted server uses the signed-in user's workspace role.";
        }];
    };
    readonly ringcentral: {
        readonly name: "RingCentral RingEX";
        readonly url: "https://mcp.labs.ringcentral.com/ringex/phone";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to RingEX Phone MCP";
            readonly permissions: "The preview server advertises read permissions and SMS. Review the granted permissions before using the connection.";
        }];
    };
    readonly rudderstack: {
        readonly name: "RudderStack";
        readonly url: "https://mcp.rudderstack.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to RudderStack";
            readonly permissions: "Access follows the signed-in user's role and workspace permissions. Some available tools write configuration or execute warehouse work.";
        }];
    };
    readonly salesforce: {
        readonly name: "Salesforce";
        readonly url: "https://api.salesforce.com/platform/mcp/v1/d/{my_domain}/platform/sobject-all";
        readonly settings: readonly [{
            readonly id: "my_domain";
            readonly label: "My Domain name";
            readonly placeholder: "mycompany";
            readonly help: "The first part of your org's My Domain address. If your org is at mycompany.my.salesforce.com, enter mycompany. In Setup, search for My Domain to see it.";
            readonly pattern: "^[a-zA-Z0-9][a-zA-Z0-9-]*$";
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with your external client app";
            readonly permissions: "What the signed-in Salesforce user can already see and change, limited by the app's OAuth scopes (Access MCP servers, and Perform requests at any time for renewal). Salesforce applies the user's field-level security, object permissions and sharing rules to every tool call.";
            readonly clientSetup: readonly ["In Salesforce, open Setup, search for External Client App Manager, and choose New External Client App. Connected apps cannot be used for the MCP servers.", "Fill in the basic information, expand API (Enable OAuth Settings), and check Enable OAuth.", "Enter this address as the Callback URL: {redirect_url}", "Add the OAuth scopes Access MCP servers (mcp_api) and Perform requests at any time (refresh_token).", "In the Security section, select Issue JSON Web Token (JWT)-based access tokens for named users, and deselect the other options that do not need Salesforce support to change.", "Choose Create. The app can take up to 30 minutes to start working.", "Under Settings, then OAuth Settings, choose Consumer Key and Secret. Copy the consumer key into the Client ID box below. If you turned on Require Secret for Web Server Flow, copy the consumer secret too.", "In Setup, search for MCP Servers and enable the SObject server you want. Standard servers are disabled until an administrator enables them."];
        }];
    };
    readonly salesloft: {
        readonly name: "Salesloft";
        readonly url: "https://mcp.salesloft.com/sse";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Salesloft MCP";
            readonly permissions: "Uses the permissions of the signed-in Salesloft user and the scopes approved for the MCP client. The issuer advertises read scopes and ai_feedback:write.";
            readonly clientSetup: readonly ["Use a Salesloft team with an Agent package and have a team admin enable the MCP server.", "Sign in with your Salesloft user and review the requested permissions."];
        }];
    };
    readonly sanity: {
        readonly name: "Sanity";
        readonly url: "https://mcp.sanity.io";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Sanity";
            readonly permissions: "What the signed-in person can already do in Sanity. This sign-in works on the MCP server only.";
        }, {
            readonly kind: "header";
            readonly label: "Sanity API token";
            readonly permissions: "What the roles given to the token allow. A robot token acts for one project or, if organization-wide, for several; a personal token has the full access of the person who made it. On the MCP server, tool calls are limited to the token's role and permissions. Creating a webhook needs the token's webhooks create permission, and deleting one the delete permission.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly sentry: {
        readonly name: "Sentry";
        readonly url: "https://mcp.sentry.dev/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Sentry";
            readonly permissions: "What you approve on the consent screen: your Sentry account, reached through the MCP server, limited to the skills (groups of tools: inspect, seer, triage, project-management) you choose there. This sign-in works on the MCP server only, not on the API.";
        }];
    };
    readonly serpapi: {
        readonly name: "SerpApi";
        readonly url: "https://mcp.serpapi.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "SerpApi API key";
            readonly permissions: "Hosted MCP uses the key to search and extract pages on the SerpApi account. Live searches and extraction can consume the account's search quota or credits.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly seven: {
        readonly name: "seven";
        readonly url: "https://mcp.seven.io/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to seven MCP";
            readonly permissions: "The hosted MCP can use the seven account scopes approved during sign-in.";
        }];
    };
    readonly shippo: {
        readonly name: "Shippo";
        readonly url: "https://mcp.shippo.com";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Shippo MCP";
            readonly permissions: "Uses the signed-in Shippo account. Available tools include reads and operations that can purchase shipping labels. Review the requested access before consenting.";
        }];
    };
    readonly signnow: {
        readonly name: "SignNow";
        readonly url: "https://mcp-server.signnow.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to SignNow MCP";
            readonly permissions: "The hosted tools act within the authorized SignNow account and include reading documents and sending invites. Review the consent before connecting.";
        }];
    };
    readonly sinch: {
        readonly name: "Sinch";
        readonly url: "https://developers.sinch.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [];
    };
    readonly slack: {
        readonly name: "Slack";
        readonly url: "https://mcp.slack.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with your Slack app";
            readonly permissions: "Acts as the person who signs in: it sees the channels, conversations, users and files that person can see, and what it writes appears as written by them. It is limited to the scopes listed in the setup steps: searching messages, files, users and channels; reading channel, group and direct message history; sending messages; listing and creating conversations and listing their members; adding and reading reactions; reading and writing canvases and lists; reading and uploading files; reading user profiles and email addresses; listing custom emoji. The same pass works on the MCP server and on the Web API, where it can call only the methods those scopes cover. A workspace admin can approve and manage the app's use of MCP.";
            readonly clientSetup: readonly ["Create a Slack app at api.slack.com/apps, or open one you already have. Slack lets only internal apps and apps published in the Slack Marketplace use its MCP server.", "In the app's settings, open Agents in the sidebar and switch on Slack Model Context Protocol (MCP) Server.", "Open OAuth & Permissions and, under Redirect URLs, add this address and save: {redirect_url}", "On the same page, under Scopes, add these as user scopes: canvases:read, canvases:write, channels:history, channels:read, channels:write, chat:write, emoji:read, files:read, files:write, groups:history, groups:read, groups:write, im:history, im:read, im:write, lists:read, lists:write, mpim:history, mpim:read, mpim:write, reactions:read, reactions:write, search:read.files, search:read.im, search:read.mpim, search:read.private, search:read.public, search:read.users, users:read, users:read.email.", "Open Basic Information and, under App Credentials, copy the Client ID and Client Secret into the boxes below."];
        }];
    };
    readonly smartlead: {
        readonly name: "Smartlead";
        readonly url: "https://mcp.smartlead.ai/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Smartlead MCP";
            readonly permissions: "Authorizing creates a dedicated MCP API key in the approving account. Available tools can read outreach and inbox data, change campaigns, send mail, and spend credits. Delete that key in Smartlead to revoke the connection.";
            readonly clientSetup: readonly ["Use a paid Smartlead account and sign in to Smartlead to approve the connection.", "Register a public OAuth client dynamically and use S256 PKCE with this connection's callback URL."];
        }, {
            readonly kind: "header";
            readonly label: "Smartlead admin API key";
            readonly permissions: "Has full account API access, including actions that change campaigns or send mail. The account key check accepts main account keys. Client API keys have separate access and return 404 from that check.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly smartsheet: {
        readonly name: "Smartsheet";
        readonly url: "https://mcp.smartsheet.com";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Smartsheet API access token";
            readonly permissions: "Act as the Smartsheet user who owns the token, with everything that user can do. Sent as a bearer token to the Smartsheet API and to its MCP server.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly smartsuite: {
        readonly name: "SmartSuite";
        readonly url: "https://app.smartsuite.com/v1/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to SmartSuite MCP";
            readonly permissions: "Workspace administrators control whether MCP can read or write. The server uses the signed-in member's permissions.";
        }];
    };
    readonly sparkpost: {
        readonly name: "SparkPost";
        readonly url: "https://{region.mcp}/mcp";
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "SparkPost account region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "United States";
                readonly hosts: {
                    readonly api: "api.sparkpost.com";
                    readonly mcp: "mcp.sparkpost.com";
                };
            }, {
                readonly value: "eu";
                readonly label: "European Union";
                readonly hosts: {
                    readonly api: "api.eu.sparkpost.com";
                    readonly mcp: "mcp.eu.sparkpost.com";
                };
            }];
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to SparkPost MCP";
            readonly permissions: "Select the permissions to grant during SparkPost consent. The vendor limits those permissions to the capabilities of the signed-in user.";
        }];
    };
    readonly square: {
        readonly name: "Square";
        readonly url: "https://mcp.squareup.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Square";
            readonly permissions: "The Square permissions you approve on Square's sign-in page, for the seller account you sign in to. This sign-in works on the MCP server only, not on the API. Square's hosted server reaches production data only, never the sandbox.";
        }];
    };
    readonly squarespace: {
        readonly name: "Squarespace";
        readonly url: "https://mcp.squarespace.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [];
    };
    readonly strapi: {
        readonly name: "Strapi";
        readonly url: "https://strapi-docs.mcp.kapa.ai/";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Strapi Docs MCP";
            readonly permissions: "Grants access to the hosted documentation search and carries no permission to your Strapi instance.";
        }];
    };
    readonly stripe: {
        readonly name: "Stripe";
        readonly url: "https://mcp.stripe.com";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Stripe";
            readonly permissions: "What you grant on Stripe's consent page: one or more live mode accounts or sandboxes, with permissions set for each. This sign-in works on the MCP server only, not on the API. Stripe ends the session 14 days after you sign in; after that you sign in again.";
        }, {
            readonly kind: "header";
            readonly label: "Agent API key";
            readonly permissions: "Only what was chosen for the key when it was created: no access, read or write for each kind of data. Because the key is tagged as an agent's, Stripe also applies the account's approval rules, which hold sensitive actions such as payouts and refunds for a reviewer.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly supabase: {
        readonly name: "Supabase";
        readonly url: "https://mcp.supabase.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Supabase";
            readonly permissions: "What the signed-in person can see and do in the Supabase organization they choose when they authorize, through the MCP tools. This sign-in works on the MCP server only.";
        }, {
            readonly kind: "header";
            readonly label: "Personal access token";
            readonly permissions: "Everything the token's owner can do through the Supabase Management API and the MCP server, unless the token was created with narrower access.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly synthesia: {
        readonly name: "Synthesia";
        readonly url: "https://mcp.synthesia.io/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Synthesia MCP";
            readonly permissions: "The hosted tools can act on videos in your authorized workspace. Review the consent before connecting.";
        }];
    };
    readonly tally: {
        readonly name: "Tally";
        readonly url: "https://api.tally.so/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Tally";
            readonly permissions: "What the signed-in person can see and do in Tally through the MCP server. This sign-in works on the MCP server only, not on the API.";
        }, {
            readonly kind: "header";
            readonly label: "API key";
            readonly permissions: "Everything the key's owner can do in Tally. A key is created in the context of the owner's own user.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly tavily: {
        readonly name: "Tavily";
        readonly url: "https://mcp.tavily.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Tavily";
            readonly permissions: "Calls Tavily tools using the selected personal or organization account's mcp_auth_default key. Members can use the organization key outside its workspace and under restrictive key visibility policies. Tavily can create it in the Default workspace when needed. Organizations can disable the personal account option.";
        }, {
            readonly kind: "header";
            readonly label: "Tavily API key";
            readonly permissions: "Uses the account and workspace assigned to the key, under its credit limits. The usage endpoint returns both key counters and account plan and pay-as-you-go counters.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly teamwork: {
        readonly name: "Teamwork";
        readonly url: "https://mcp.ai.teamwork.com/project-manager";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Teamwork Project Manager";
            readonly permissions: "Acts as the signed-in user on Projects. Review the requested permissions before connecting.";
        }];
    };
    readonly telnyx: {
        readonly name: "Telnyx";
        readonly url: "https://api.telnyx.com/v2/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Telnyx API v2 key";
            readonly permissions: "Access depends on the key's organization and grants. The check reads one messaging profile. MCP tools can perform writes within the key's permissions.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly todoist: {
        readonly name: "Todoist";
        readonly url: "https://ai.todoist.net/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Todoist";
            readonly permissions: "What the signed-in person can see and do in Todoist, through any tool the MCP server offers. This sign-in works on the MCP server only, not on the API.";
        }];
    };
    readonly "trigger-dev": {
        readonly name: "Trigger.dev";
        readonly url: "https://mcp.trigger.dev/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Trigger.dev";
            readonly permissions: "Reads or manages project resources with the signed-in user's access and organization policy.";
        }, {
            readonly kind: "header";
            readonly label: "Trigger.dev personal access token";
            readonly permissions: "The hosted MCP server uses the account's organization and project grants. Review tool permissions before connecting.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly typeform: {
        readonly name: "Typeform";
        readonly url: "https://api.typeform.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Typeform";
            readonly permissions: "What the signed-in person can see and do in their Typeform accounts through the MCP tools: forms, pages, themes, response insights, automations and contacts. Typeform says the person cannot choose scopes and must grant all of them. This sign-in works on the MCP server only.";
        }];
    };
    readonly upstash: {
        readonly name: "Upstash";
        readonly url: "https://mcp.upstash.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Upstash";
            readonly permissions: "Choose a read-only grant and the intended account or team during consent.";
        }];
    };
    readonly uptimerobot: {
        readonly name: "UptimeRobot";
        readonly url: "https://mcp.uptimerobot.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to UptimeRobot MCP";
            readonly permissions: "Select mcp:read for monitoring queries.";
            readonly clientSetup: readonly ["Select mcp:read to limit the connection to read access."];
        }, {
            readonly kind: "header";
            readonly label: "UptimeRobot read-only API key";
            readonly permissions: "Read the account's monitoring status.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly vercel: {
        readonly name: "Vercel";
        readonly url: "https://mcp.vercel.com";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with Vercel";
            readonly permissions: "Vercel says a connection to its MCP server has the same access as your Vercel user account, in the teams you grant it during sign-in. Your existing Vercel permissions still apply. This sign-in works on the MCP server only, not on the API.";
        }];
    };
    readonly vero: {
        readonly name: "Vero";
        readonly url: "https://mcp.getvero.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Vero MCP";
            readonly permissions: "Request MCP access for the account and sign in through Vero. Use the MCP page under account settings to limit which projects the connection can access or remove the connection. The vendor connection can expose write tools in addition to reads.";
        }];
    };
    readonly webex: {
        readonly name: "Webex";
        readonly url: "https://mcp.webexapis.com/mcp/webex-messaging";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Webex Messaging MCP";
            readonly permissions: "An organization administrator must enable the server in Control Hub. OAuth clients register spark:mcp and the required tool scopes up front. Messaging advertises read and write scopes for messages, rooms, memberships, and webhooks.";
            readonly clientSetup: readonly ["Register a Webex integration with your callback, spark:mcp, and the scopes needed for the selected tools. Enable the Messaging MCP server before connecting."];
        }];
    };
    readonly webflow: {
        readonly name: "Webflow";
        readonly url: "https://mcp.webflow.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with your Webflow app";
            readonly permissions: "Limited to the scopes the app is configured with and the person signing in grants, on the sites or workspaces they authorize.";
            readonly clientSetup: readonly ["Register a Data Client App in your Webflow workspace.", "Set its redirect URI to: {redirect_url}", "Choose the scopes the agent should have.", "Copy the client ID and client secret into the boxes below."];
        }];
    };
    readonly wordpress: {
        readonly name: "WordPress.com";
        readonly url: "https://public-api.wordpress.com/wpcom/v2/mcp/v1";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with WordPress.com";
            readonly permissions: "What the signed-in person allows when they approve: full access enables all read and write tools, read only disables the write tools. This sign-in works on the MCP server only.";
        }];
    };
    readonly workable: {
        readonly name: "Workable";
        readonly url: "https://mcp.workable.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to Workable";
            readonly permissions: "The hosted server offers recruitment and HR reads and writes within the signed-in user's Workable permissions. Review the consent scopes. A callback URI outside the approved list fails until Workable Support adds it.";
        }];
    };
    readonly wrike: {
        readonly name: "Wrike";
        readonly url: "https://mcp.wrike.com/v2";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "header";
            readonly label: "Wrike Permanent Access Token";
            readonly permissions: "The token inherits the permissions of the user who creates it. The REST credential check and account action use read endpoints.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly x: {
        readonly name: "X";
        readonly url: "https://api.x.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with your X app (MCP server)";
            readonly permissions: "What the signed-in X account can do through the tools the MCP server offers, limited to the scopes the sign-in is granted. X keeps one live grant per app and user, so signing in from a second client with the same app revokes the first client's tokens. This sign-in works on the MCP server only.";
            readonly clientSetup: readonly ["In the X Developer Console, create an app (or open an existing one).", "In the app's authentication settings, turn on OAuth 2.0.", "Add this callback URL: {redirect_url}", "Copy the app's OAuth 2.0 Client ID (and, for a confidential app, its Client Secret) into the boxes below."];
        }, {
            readonly kind: "header";
            readonly label: "App-only Bearer token";
            readonly permissions: "Read access to publicly available information on X as the app, with no user context. It cannot act as any account. On the MCP server it gives read-only access.";
            readonly header: "Authorization";
            readonly format: "bearer";
        }];
    };
    readonly zendesk: {
        readonly name: "Zendesk";
        readonly url: "https://{subdomain}.zendesk.com/mcp";
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Zendesk subdomain";
            readonly placeholder: "mondocam";
            readonly help: "The first part of your Zendesk address. If the address is https://mondocam.zendesk.com, enter mondocam. Use your Zendesk core subdomain, not a host-mapped one.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to the Zendesk MCP server (early access)";
            readonly permissions: "The tools an admin assigned to this connection under External AI in Admin Center, used as the Zendesk user who signs in, and only if that user is among the people the admin gave access to the connection. Zendesk says the tools can search, read and analyze Zendesk data and can create or update objects such as tickets and triggers. The sign-in asks for the read and write scopes the server names. This sign-in is used on the MCP server only.";
            readonly clientSetup: readonly ["The Zendesk MCP server is reached through Zendesk Bridge, which is in an early access program. Join the External AI EAP first.", "In Zendesk Admin Center, click Apps and integrations in the sidebar, then select APIs > OAuth clients, and click Add OAuth client. Enter a Name and leave Scopes empty. Zendesk's article names no Client kind; it has a custom agent use the client's secret, which a Confidential client has.", "Under Redirect URLs enter: {redirect_url}", "Click Save. A Secret field appears; copy its value now, because Zendesk shows it in full only once. Then click Save again.", "In Admin Center, click AI in the sidebar, then select External AI, and click Add connection. Choose Bring your own provider and click Next.", "On the Connection details page, select the OAuth client you created under Authentication, enter a Provider, a Connection name and a Description, and choose who has access. Click Next.", "On the Tools and Zendesk AI agents page, click Add tools and select the tools the agent may use. Click Next, review, and click Save.", "Open the connection's Setup tab and check that the MCP server URL under Tools is https://(your subdomain).zendesk.com/mcp, the address this connection uses.", "Copy the OAuth client's Identifier (the client ID) and Secret into the boxes below."];
        }];
    };
    readonly zoom: {
        readonly name: "Zoom";
        readonly url: "https://{region.mcp}/mcp/zoom/streamable";
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Region";
            readonly choices: readonly [{
                readonly value: "global";
                readonly label: "Global";
                readonly hosts: {
                    readonly mcp: "mcp.zoom.us";
                    readonly api: "api.zoom.us";
                };
            }, {
                readonly value: "au";
                readonly label: "Australia";
                readonly hosts: {
                    readonly mcp: "mcp-au.zoom.us";
                    readonly api: "api-au.zoom.us";
                };
            }, {
                readonly value: "ca";
                readonly label: "Canada";
                readonly hosts: {
                    readonly mcp: "mcp-ca.zoom.us";
                    readonly api: "api-ca.zoom.us";
                };
            }, {
                readonly value: "eu";
                readonly label: "European Union";
                readonly hosts: {
                    readonly mcp: "mcp-eu.zoom.us";
                    readonly api: "api-eu.zoom.us";
                };
            }, {
                readonly value: "in";
                readonly label: "India";
                readonly hosts: {
                    readonly mcp: "mcp-in.zoom.us";
                    readonly api: "api-in.zoom.us";
                };
            }, {
                readonly value: "sa";
                readonly label: "Saudi Arabia";
                readonly hosts: {
                    readonly mcp: "mcp-sa.zoom.us";
                    readonly api: "api-sa.zoom.us";
                };
            }, {
                readonly value: "sg";
                readonly label: "Singapore";
                readonly hosts: {
                    readonly mcp: "mcp-sg.zoom.us";
                    readonly api: "api-sg.zoom.us";
                };
            }, {
                readonly value: "us";
                readonly label: "United States";
                readonly hosts: {
                    readonly mcp: "mcp-us.zoom.us";
                    readonly api: "api-us.zoom.us";
                };
            }, {
                readonly value: "uk";
                readonly label: "UK";
                readonly hosts: {
                    readonly api: "api-uk.zoom.us";
                };
                readonly surfaces: readonly ["api", "events"];
            }];
        }];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in with your own Zoom app";
            readonly permissions: "Access to Zoom as the person who signs in, limited to the scopes added to the app in the Zoom App Marketplace. Zoom's authorization address carries no scope list, so what the app may do is what its Scopes page grants. This sign-in works on both the MCP server and the API.";
            readonly clientSetup: readonly ["In the Zoom App Marketplace, choose Develop, then Build app, choose General app and create it.", "Under Basic Information, open OAuth Information and add {redirect_url} as the OAuth redirect URL.", "Under Scopes, add the scopes for the Zoom tools and API operations the agent will use.", "Copy the app's client ID and client secret into the boxes below."];
        }];
    };
    readonly zoominfo: {
        readonly name: "ZoomInfo";
        readonly url: "https://mcp.zoominfo.com/mcp";
        readonly settings: readonly [];
        readonly authentication: readonly [{
            readonly kind: "oauth";
            readonly label: "Sign in to ZoomInfo";
            readonly permissions: "Access depends on the signed-in account and its ZoomInfo GTM.AI entitlements.";
        }];
    };
};
