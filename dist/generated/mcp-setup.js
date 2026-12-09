export const mcp_setup = {
    "affinity": {
        "name": "Affinity",
        "url": "https://mcp.affinity.co/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Affinity account OAuth",
                "permissions": "Requires Scale, Advanced, or Enterprise and an organization policy that permits the client. An Enterprise organization can control which roles manage MCP clients. Affinity provides mcp.read for reads and mcp for reads and writes.",
                "clientSetup": [
                    "Add this client's OAuth metadata URL under Settings, Manage Apps, Client URL (CIMD).",
                    "For read-only use, decline write access on the Affinity consent screen."
                ]
            }
        ]
    },
    "agentmail": {
        "name": "AgentMail",
        "url": "https://mcp.agentmail.to/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to AgentMail",
                "permissions": "OAuth uses your console identity and asks you to select an organization if you belong to several. Review the selected organization and the read and write tools granted to the client."
            },
            {
                "kind": "header",
                "label": "AgentMail API key",
                "permissions": "Use an organization-scoped API key with permission to read organization metadata and the required inbox. The inbox action reads one inbox record.",
                "header": "x-api-key",
                "format": "raw"
            }
        ]
    },
    "airbyte": {
        "name": "Airbyte",
        "url": "https://airbyte.mcp.kapa.ai/",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Connect to Airbyte's documentation MCP",
                "permissions": "The Airbyte Knowledge MCP searches public Airbyte documentation, API specifications, videos, issues, and pull requests. It uses Kapa's OAuth issuer and does not access Airbyte workspace data or connector credentials."
            }
        ]
    },
    "aircall": {
        "name": "Aircall",
        "url": "https://mcp.aircall.io/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Aircall MCP (beta)",
                "permissions": "An Aircall account enrolled in the MCP beta and a user who can create API keys are required. The OAuth grant reads calls and available conversation intelligence across the Aircall account. Aircall offers no per-user restrictions on the grant. Conversation intelligence requires the Aircall AI add-on."
            }
        ]
    },
    "airtable": {
        "name": "Airtable",
        "url": "https://mcp.airtable.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Airtable",
                "permissions": "What the signed-in person can already do in Airtable, narrowed to the scopes they approve. Owners, Creators and Editors can read and update records; Commenters and read-only users can only read. This sign-in works on the MCP server only."
            }
        ]
    },
    "airwallex": {
        "name": "Airwallex",
        "url": "https://mcp.sandbox.airwallex.com/docs",
        "settings": [],
        "authentication": []
    },
    "amplitude": {
        "name": "Amplitude",
        "url": "https://{region.mcp}/mcp",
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
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Amplitude MCP",
                "permissions": "An active Amplitude account and permission for the selected projects are required. Discovery advertises all:read and all:write. Available tools can read behavioral analytics, and write features depend on Amplitude roles and settings."
            }
        ]
    },
    "apify": {
        "name": "Apify",
        "url": "https://mcp.apify.com",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Apify MCP",
                "permissions": "Sign in with an Apify account and approve access in the browser. The advertised OAuth scopes include full_api_access. Hosted tools can run Actors, and runs can incur platform usage or Actor charges depending on the Actor's pricing. Each Actor declares its own required permissions."
            },
            {
                "kind": "header",
                "label": "Apify personal API token",
                "permissions": "Use a scoped token for the account and Actors you need. The API check and action read the token's account and owned Actor metadata without starting a run.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "asana": {
        "name": "Asana",
        "url": "https://mcp.asana.com/v2/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your Asana MCP app",
                "permissions": "Everything the signed-in person can already see and do in Asana, through any tool the MCP server offers now or adds later. Asana has no narrower permissions for MCP. Actions appear in Asana as made by that person. The token works on the MCP server only, not on the API.",
                "clientSetup": [
                    "Open Asana's developer console at app.asana.com/0/my-apps and choose Create new app.",
                    "Enter an app name, select \"MCP app\" as the app type, and choose Create app.",
                    "In the sidebar, open OAuth and add this redirect URL: {redirect_url}",
                    "In the sidebar, open Manage distribution. Choose Specific workspaces and add each workspace that will use the app, or choose Any workspace. Save changes.",
                    "Copy the app's client ID and client secret into the boxes below.",
                    "If your organization blocks the app in Asana's app management, Asana asks you at sign-in to send your admin a request to unblock it."
                ]
            }
        ]
    },
    "assemblyai": {
        "name": "AssemblyAI",
        "url": "https://mcp.assemblyai.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to AssemblyAI MCP",
                "permissions": "Sign in to an AssemblyAI account and approve the app. Calls can read transcripts, submit paid processing or delete transcripts under the account's permissions."
            },
            {
                "kind": "header",
                "label": "AssemblyAI API key",
                "permissions": "Use a key from the intended AssemblyAI project. Hosted MCP can read full transcripts, submit paid processing and delete transcripts. Tools should be allowed for each task.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "attentive": {
        "name": "Attentive",
        "url": "https://attentive-ui-mcp.attentivemobile.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Attentive MCP",
                "permissions": "Uses the vendor's default read-only business-data mode. The signed-in user's company access and enabled features govern the results. The server can switch among companies accessible to that user, and account reads can contain sensitive marketing data."
            }
        ]
    },
    "attio": {
        "name": "Attio",
        "url": "https://mcp.attio.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Attio",
                "permissions": "What the signed-in person can see and do in Attio, as their own Attio permissions allow. This sign-in works on the MCP server only."
            }
        ]
    },
    "bamboohr": {
        "name": "BambooHR",
        "url": "https://{subdomain}.bamboohr.com/api/mcp",
        "settings": [
            {
                "id": "subdomain",
                "label": "BambooHR company domain",
                "placeholder": "mycompany",
                "help": "The text before .bamboohr.com in your company's BambooHR address. If the address is https://mycompany.bamboohr.com, enter mycompany.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "authentication": [
            {
                "kind": "header",
                "label": "BambooHR access token for the MCP server",
                "permissions": "What the token's scopes and its user's own permissions allow on the MCP server. BambooHR says the server cannot grant access a user does not already have.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "bannerbear": {
        "name": "Bannerbear",
        "url": "https://mcp.bannerbear.com/",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Bannerbear",
                "permissions": "The default hosted profile includes tools to manage templates, publications, generation, and workflows. Review the requested access before connecting."
            }
        ]
    },
    "baserow": {
        "name": "Baserow",
        "url": "https://api.baserow.io/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Baserow MCP",
                "permissions": "Choose one workspace and grant only the needed tools. The documented direct integrations select read tools by default."
            }
        ]
    },
    "beehiiv": {
        "name": "Beehiiv",
        "url": "https://developers.beehiiv.com/_mcp/server",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Connect to Beehiiv developer documentation",
                "permissions": "The documentation server lists four discovery tools for searching, querying, and fetching developer documentation. Publication API credentials and scopes are separate."
            }
        ]
    },
    "bigcommerce": {
        "name": "BigCommerce",
        "url": "https://docs.bigcommerce.com/mcp",
        "settings": [],
        "authentication": []
    },
    "bird": {
        "name": "Bird (MessageBird)",
        "url": "https://mcp.bird.com",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Bird MCP",
                "permissions": "The hosted MCP server requests a separate Bird OAuth grant limited by the signed-in user's permissions and the scopes they approve."
            }
        ]
    },
    "bitbucket": {
        "name": "Bitbucket Cloud",
        "url": "https://mcp.atlassian.com/v2/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "basic",
                "label": "Atlassian API token",
                "permissions": "Set when the token is created: Bitbucket API tokens must have scopes. It acts as the Atlassian account that created it."
            }
        ]
    },
    "bitly": {
        "name": "Bitly",
        "url": "https://api-ssl.bitly.com/v4/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Bitly access token",
                "permissions": "The token acts as the Bitly user who generated it. The credential check and group action use read endpoints.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "box": {
        "name": "Box",
        "url": "https://mcp.box.com",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your own Box MCP integration",
                "permissions": "The Box files and folders the signed-in person can already view or edit, read and changed through the MCP tools, limited to the access scopes the administrator chose when creating the integration credentials. Box says users can only reach content they already have permission to view or edit. This sign-in is for the MCP server; the docgen scope needs an Enterprise Advanced license.",
                "clientSetup": [
                    "A Box administrator turns on MCP in the Admin Console.",
                    "In the Admin Console, open Integrations, search for Box MCP server and click Configure.",
                    "Under Additional Configuration, click Add Integration Credentials and save the integration.",
                    "Copy the generated Client ID and Client Secret into the boxes below.",
                    "Enter this as the Redirect URI: {redirect_url}",
                    "Select the access scopes root_readwrite, ai.readwrite and docgen.readwrite (docgen needs an Enterprise Advanced license). Box says the scopes define the maximum set of actions."
                ]
            }
        ]
    },
    "brandfetch": {
        "name": "Brandfetch",
        "url": "https://mcp.brandfetch.io/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Brandfetch",
                "permissions": "Brandfetch issues the read scope. Some tools consume credits from the selected API key, and send_feedback sends feedback to Brandfetch.",
                "clientSetup": [
                    "Create an API key and public client ID in Keys and MCP if the Brandfetch workspace needs them.",
                    "In Brandfetch's consent screen, choose the workspace's existing API key and client ID and approve access."
                ]
            }
        ]
    },
    "brevo": {
        "name": "Brevo",
        "url": "https://mcp.brevo.com/v1/brevo/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Brevo MCP key",
                "permissions": "Brevo says this key grants full read and write access to your account through the MCP server. It works on the MCP server only.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "browserless": {
        "name": "Browserless",
        "url": "https://mcp.browserless.io/mcp/connector",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Browserless API token",
                "permissions": "A Browserless API token grants access to the account's Browserless services. The read-only Connector exposes public web reads, text exports, search, site maps, and performance audits. Browser-backed calls consume account units. Free plans reject new requests after the allowance is exhausted, and paid plans can incur overage charges.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "buffer": {
        "name": "Buffer",
        "url": "https://mcp.buffer.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Buffer",
                "permissions": "Uses the scopes approved by the Buffer user for the MCP server. The server advertises permissions that can allow creating or changing content."
            },
            {
                "kind": "header",
                "label": "Buffer personal API key",
                "permissions": "Acts as the Buffer account across the organizations and channels that account can access. The key's selected API permissions limit operations.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "buildkite": {
        "name": "Buildkite",
        "url": "https://mcp.buildkite.com/direct",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Buildkite scoped API access token",
                "permissions": "Select the intended organization and only read_user and read_pipelines for the catalog check and pipeline read. The remote MCP endpoint forwards the token with its full configured scopes.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "calcom": {
        "name": "Cal.com",
        "url": "https://mcp.cal.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Cal.com",
                "permissions": "What the signed-in person grants on Cal.com's consent screen, which the MCP page says also asks for team, organization and contact scopes. This sign-in works on the MCP server only."
            }
        ]
    },
    "calendly": {
        "name": "Calendly",
        "url": "https://mcp.calendly.com",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Calendly",
                "permissions": "What the signed-in person can see and do in Calendly scheduling through the MCP tools, limited to the scopes mcp:scheduling:read and mcp:scheduling:write. This sign-in works on the MCP server only, not on the API."
            }
        ]
    },
    "canny": {
        "name": "Canny",
        "url": "https://api.canny.io/api/mcp/v1",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Canny",
                "permissions": "Tools follow the signed-in user's Canny role. Canny requires a workspace owner to connect the first client.",
                "clientSetup": [
                    "Add the Canny MCP URL and complete OAuth in the browser with the intended workspace.",
                    "MCP is included on current Free, Pro, and Business plans. Legacy plans require an add-on."
                ]
            }
        ]
    },
    "canva": {
        "name": "Canva",
        "url": "https://api.canva.com/connect/v1/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Canva MCP app",
                "permissions": "Canva MCP authenticates each user. Its tools can act on designs or assets according to that user's rights, the authorized scopes and their Canva plan.",
                "clientSetup": [
                    "In the Canva Developer Portal, create an app with Canva MCP enabled.",
                    "Add {redirect_url} to the app's Redirect URLs and copy its client ID and client secret."
                ]
            }
        ]
    },
    "checkr": {
        "name": "Checkr",
        "url": "https://mcp.checkr.com/customer/",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Checkr",
                "permissions": "What the signed-in person can see through the Customer MCP server: report and candidate details with full SSN, date of birth, address and record-level detail redacted."
            }
        ]
    },
    "chroma": {
        "name": "Chroma",
        "url": "https://mcp.trychroma.com/package-search/v1",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Chroma Package Search API key",
                "permissions": "Use the key issued specifically for Package Search. Its tools search and retrieve code from supported public packages.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "circleci": {
        "name": "CircleCI",
        "url": "https://mcp.circleci.com/v1/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Personal API token",
                "permissions": "Everything its owner can do in CircleCI: tokens created manually in the web app grant full read and write permissions. Works on the API and on the hosted MCP server.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "clerk": {
        "name": "Clerk",
        "url": "https://mcp.clerk.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Clerk",
                "permissions": "You sign in with the Clerk account you use for the Dashboard and choose the workspace the agent can reach. The server acts as you, so it can do only what your role in that workspace allows, including reading and managing applications, users, Organizations and domains. This sign-in works on the MCP server only, not on the API."
            }
        ]
    },
    "clickup": {
        "name": "ClickUp",
        "url": "https://mcp.clickup.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with ClickUp",
                "permissions": "What the signed-in person can already do in ClickUp, in the Workspaces they choose to authorize at sign-in, through any tool the MCP server offers. This sign-in works on the MCP server only."
            }
        ]
    },
    "clockify": {
        "name": "Clockify",
        "url": "https://api.clockify.me/mcp-server/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Clockify API key",
                "permissions": "The key acts with its owner's Clockify roles and access. The credential check and project action use read endpoints.",
                "header": "X-Api-Key",
                "format": "raw"
            }
        ]
    },
    "cloudflare": {
        "name": "Cloudflare",
        "url": "https://mcp.cloudflare.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Cloudflare",
                "permissions": "Cloudflare says connecting to its API MCP server redirects you to Cloudflare, where you choose the permissions granted to your agent. The agent can then act on your Cloudflare account within those permissions. This sign-in works on the MCP server only."
            },
            {
                "kind": "header",
                "label": "API token",
                "permissions": "Set by the permissions chosen when the token is created. Cloudflare supports both user tokens and account tokens on its API MCP server. The token acts only within those permissions.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "coda": {
        "name": "Coda",
        "url": "https://docs.superhuman.com/apis/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Personal access token",
                "permissions": "Acts as the account the token was made for, with the access the token was given (the help page says to select the MCP option when generating it).",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "confluence": {
        "name": "Confluence",
        "url": "https://mcp.atlassian.com/v2/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Atlassian",
                "permissions": "What the signed-in person can see and do in Confluence and the other Atlassian products the Rovo MCP server reaches; Atlassian says actions respect the person's existing permissions. This sign-in works on the MCP server only, not on the REST API."
            },
            {
                "kind": "basic",
                "label": "Personal API token (MCP server)",
                "permissions": "What the token's owner can do, limited to the scopes chosen when the token was created. An organization admin must have API token authentication turned on for the Atlassian Rovo MCP server. Sent to the MCP server only."
            }
        ]
    },
    "contentful": {
        "name": "Contentful",
        "url": "https://mcp.contentful.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Contentful",
                "permissions": "What the signed-in person can already do in Contentful. This sign-in works on the MCP server only."
            }
        ]
    },
    "crunchbase": {
        "name": "Crunchbase",
        "url": "https://mcp.crunchbase.com",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Crunchbase MCP",
                "permissions": "Each user grants access from their own Crunchbase account. Their account tier and data-token allowance apply. Shared or unattended access requires separate arrangements with Crunchbase.",
                "clientSetup": [
                    "Use a client with a published Client ID Metadata Document and complete the browser consent flow.",
                    "For a manually registered client, add your exact callback URLs under Account Settings > Integrations > MCP."
                ]
            }
        ]
    },
    "customer-io": {
        "name": "Customer.io",
        "url": "https://{region.mcp}/mcp",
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
            }
        ],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Customer.io MCP sign-in",
                "permissions": "Sign in to the account that has access to the intended workspace. MCP tools can use account data according to granted access and workspace AI settings."
            }
        ]
    },
    "datadog": {
        "name": "Datadog",
        "url": "https://mcp.{site}/v1/mcp",
        "settings": [
            {
                "id": "site",
                "label": "Datadog site",
                "placeholder": "datadoghq.com",
                "help": "The site parameter of your Datadog organization, such as datadoghq.com (US1), us3.datadoghq.com or datadoghq.eu. In Datadog, your site is listed at the top of the My Preferences page. The US1-FED and US2-FED sites are not supported by the MCP server.",
                "host": {
                    "suffixes": [
                        "datadoghq.com",
                        "datadoghq.eu"
                    ]
                }
            }
        ],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Datadog",
                "permissions": "Whatever the Datadog user who signs in can do through the MCP server. Datadog says the server forwards the signed-in user's credentials. This sign-in works on the MCP server only."
            },
            {
                "kind": "header",
                "label": "Personal or Service Access Token",
                "permissions": "The access of the token itself: a personal access token acts as its user, a service access token as its service account, limited to the scopes chosen when it was created. Datadog says an AI client's OAuth application scopes do not apply to token connections. This token works on the MCP server only.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "deepl": {
        "name": "DeepL",
        "url": "https://mcp.deepl.com/v1/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "DeepL account OAuth",
                "permissions": "Signing in connects as the DeepL account user, with that user's individual permissions."
            }
        ]
    },
    "digitalocean": {
        "name": "DigitalOcean",
        "url": "https://mcp.digitalocean.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Personal access token",
                "permissions": "Lets the holder do what the token's scopes allow on the account or team it was made for, up to full read and write access to every team resource. The token page says tokens function like passwords.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "discourse": {
        "name": "Discourse",
        "url": "https://{host}/mcp",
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
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Discourse MCP",
                "permissions": "MCP tools operate with the signed-in Discourse user's forum permissions and the forum's enabled MCP policies.",
                "clientSetup": [
                    "Ask your forum administrator to enable MCP and allow your OAuth client before signing in."
                ]
            }
        ]
    },
    "docusign": {
        "name": "Docusign eSignature",
        "url": "https://{environment.mcp}/mcp",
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
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your own Docusign integration key",
                "permissions": "Access to Docusign eSignature as the person who signs in, through the MCP tools and the API, within the scopes requested. Docusign says the integration key is the client ID and the secret key proves the app. The signature scope covers eSignature.",
                "clientSetup": [
                    "In the Docusign developer account, open Apps and Keys and add an app. Its integration key is the client ID.",
                    "Under Authentication, add a secret key and copy it when it is shown. Docusign shows its full value only once.",
                    "Add this as a redirect URI on the app: {redirect_url}",
                    "Copy the integration key and the secret key into the boxes below.",
                    "For the MCP server, Docusign says a production account must request that the integration key be allowed before it can connect."
                ]
            }
        ]
    },
    "dropbox": {
        "name": "Dropbox",
        "url": "https://mcp.dropbox.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Dropbox",
                "permissions": "The files, sharing links, file requests and Paper docs the signed-in person can already reach in Dropbox, read and changed through the MCP tools. Dropbox says the server acts through the authenticated account. This sign-in works on the MCP server only. A Dropbox admin may restrict which apps people can register or connect.",
                "clientSetup": [
                    "In the Dropbox App Console (dropbox.com/developers/apps), create an app with Scoped access and Full Dropbox access.",
                    "Enable the file, sharing, account and file request permissions.",
                    "Add this as a redirect URI in the app's OAuth 2 settings: {redirect_url}",
                    "Copy the app key and app secret into the boxes below. If you add a scope later, reconnect to the server."
                ]
            }
        ]
    },
    "dropcontact": {
        "name": "Dropcontact",
        "url": "https://mcp.dropcontact.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Dropcontact MCP OAuth",
                "permissions": "Connects the chosen Dropcontact account. Using enrichment or verification MCP tools can consume its credits."
            },
            {
                "kind": "header",
                "label": "Dropcontact API key",
                "permissions": "The key grants access to the account and its credits. Enrichment and email verification can consume credits.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "exa": {
        "name": "Exa",
        "url": "https://mcp.exa.ai/mcp",
        "settings": [],
        "authentication": []
    },
    "fathom": {
        "name": "Fathom",
        "url": "https://api.fathom.ai/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Fathom MCP",
                "permissions": "OAuth uses the signed-in user's viewing permissions. Available tools can read meeting summaries, full transcripts, and action items. The hosted server is available on all Fathom plans for work-email accounts. The semantic meeting search tools require Teams in Fathom."
            }
        ]
    },
    "figma": {
        "name": "Figma",
        "url": "https://{version.mcp}/mcp",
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
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Figma",
                "permissions": "The Figma files the signed-in person can already open, read and, where their seat and file access allow, changed through the MCP tools. This sign-in works on the MCP server only, not on the API. Figma says only clients listed in its MCP catalog can connect to the server, so Figma may refuse this sign-in for a client it has not listed.",
                "clientSetup": [
                    "Figma's MCP server accepts only apps listed in the Figma MCP catalog. Enter the client ID of an app Figma has listed."
                ]
            }
        ]
    },
    "firecrawl": {
        "name": "Firecrawl",
        "url": "https://mcp.firecrawl.dev/v2/mcp-oauth",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Firecrawl",
                "permissions": "The user signs in and approves a Firecrawl team. Each MCP connection gets its own team key, which the client does not see. Available tools and credit usage follow the selected team's plan."
            }
        ]
    },
    "freshdesk": {
        "name": "Freshdesk",
        "url": "https://{subdomain}.freshdesk.com/mcp",
        "settings": [
            {
                "id": "subdomain",
                "label": "Freshdesk subdomain",
                "placeholder": "acme",
                "help": "The first part of your Freshdesk address. If the address is https://acme.freshdesk.com, enter acme. Freshdesk says custom domains are not supported for the MCP endpoint, so use the freshdesk.com address.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "authentication": [
            {
                "kind": "header",
                "label": "Freshdesk API key",
                "permissions": "Everything the key's owner can do in Freshdesk through the MCP server: Freshdesk says actions performed through MCP inherit the permissions of the API key, that the server has no authorization layer of its own, and that only users with the administrator or agent role can use it. A key belonging to a limited role restricts the tools accordingly.",
                "header": "Authorization",
                "format": "raw"
            }
        ]
    },
    "freshservice": {
        "name": "Freshservice",
        "url": "https://{subdomain}.freshservice.com/mcp",
        "settings": [
            {
                "id": "subdomain",
                "label": "Freshservice subdomain",
                "placeholder": "acme",
                "pattern": "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$",
                "help": "Enter the first label of your original Freshservice hostname. For acme.freshservice.com, enter acme."
            }
        ],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Freshservice",
                "permissions": "Available on Growth, Pro, and Enterprise. MCP tools use the signed-in role and the server configuration selected by an administrator. Enabled tools can read or write the account.",
                "clientSetup": [
                    "Use a Freshworks Developer account. Ask your organization administrator to provision one if needed.",
                    "In Freshservice, open Admin Settings, MCP, MCP Details and confirm the server URL and enabled tools."
                ]
            },
            {
                "kind": "header",
                "label": "Freshservice individual agent API key",
                "permissions": "For agents using clients without OAuth. Requesters use OAuth.",
                "header": "Authorization",
                "format": "raw"
            }
        ]
    },
    "front": {
        "name": "Front",
        "url": "https://mcp.frontapp.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Front, using your own Front app (MCP server)",
                "permissions": "What the signed-in teammate's Front role allows, limited by the read, write and send scopes of the app. This sign-in works on the MCP server only.",
                "clientSetup": [
                    "In Front, open Settings, then Company, then Developer, and create an app.",
                    "Add the Front MCP feature to the app and note its client ID and client secret.",
                    "Add this redirect URL: {redirect_url}",
                    "Request only the resource permissions the use needs.",
                    "Copy the client ID and client secret into the boxes below."
                ]
            }
        ]
    },
    "fullstory": {
        "name": "Fullstory",
        "url": "https://{region.mcp}/mcp/fullstory",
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
        "authentication": [
            {
                "kind": "header",
                "label": "Fullstory API key",
                "permissions": "Start with a Standard key. Broader roles can retrieve more user data or change privacy rules. MCP is available on every plan when StoryAI and Fullstory MCP are enabled for the organization. Some tools require additional plan features.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "getresponse": {
        "name": "GetResponse",
        "url": "https://mcp.getresponse.com/",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to GetResponse MCP",
                "permissions": "MCP actions run with the permissions of the GetResponse account you authorize. The server includes tools that can create or update account data."
            }
        ]
    },
    "github": {
        "name": "GitHub",
        "url": "https://api.githubcopilot.com/mcp/",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Personal access token",
                "permissions": "Chosen when the token is created. A fine-grained token lists the repositories it can reach and read or write access for each area.",
                "header": "Authorization",
                "format": "bearer"
            },
            {
                "kind": "oauth",
                "label": "Sign in with your GitHub App",
                "permissions": "Set on the GitHub App itself, not requested at sign-in. The person signing in can only grant what both they and the app are allowed to do.",
                "clientSetup": [
                    "Register a GitHub App at github.com/settings/apps/new.",
                    "Set its callback URL to: {redirect_url}",
                    "Choose the repository and account permissions the agent should have.",
                    "Generate a client secret, then copy the client ID and secret into the boxes below."
                ]
            }
        ]
    },
    "gitlab": {
        "name": "GitLab",
        "url": "https://{host}/api/v4/mcp",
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
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with GitLab",
                "permissions": "Read and write access to the GitLab MCP server's tools as the person who signs in (GitLab's mcp scope). Each tool still checks that person's own project and group permissions when it is called. This sign-in is used on the MCP server only."
            },
            {
                "kind": "header",
                "label": "Fine-grained personal access token",
                "permissions": "Only the resources and permissions chosen when the token was created, and only where its owner is allowed to act. The MCP server takes it only if it has the MCP tool resource with the Execute permission.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "gmail": {
        "name": "Gmail",
        "url": "https://gmailmcp.googleapis.com/mcp/v1",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your Google Cloud OAuth client",
                "permissions": "Whatever the Google account that signs in has allowed, among the Gmail scopes the server lists: read, compose, modify (read, write and send mail, but not permanent deletion) and, for create_filter only, basic settings. Gmail classes readonly, compose and modify as restricted scopes. This sign-in works on the MCP server only.",
                "clientSetup": [
                    "Open the Google Cloud console and select or create a project.",
                    "Enable the Gmail API (gmail.googleapis.com) and the Gmail MCP API (gmailmcp.googleapis.com).",
                    "Under Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). Name the app \"Gmail MCP Server\". If the audience is External, add yourself as a test user.",
                    "Under Data Access, add the scopes gmail.readonly, gmail.compose and gmail.modify, and gmail.settings.basic if the agent should create filters.",
                    "Under Clients choose Create Client, select the Web application type, and select \"Use this client for an AI-powered agent\".",
                    "Add this authorized redirect URI: {redirect_url}",
                    "Copy the client ID and secret into the boxes below."
                ]
            }
        ]
    },
    "gong": {
        "name": "Gong",
        "url": "https://mcp.gong.io/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Gong",
                "permissions": "Lets the agent use the Gong MCP server as the person who signs in: find calls, read call transcripts and get AI-generated insights about accounts, deals and contacts. Gong says the server is read-only. With personal access it sees only what that person may view in Gong; with shared access it sees all the company's Gong data, through fewer tools."
            }
        ]
    },
    "google-calendar": {
        "name": "Google Calendar",
        "url": "https://calendarmcp.googleapis.com/mcp/v1",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Google, using your own OAuth client",
                "permissions": "Through the Calendar MCP server, as the person who signs in: list their calendars, read their events and availability, and create, change, answer and (on the main endpoint) delete events. Google's configuration page asks for four scopes: calendar.calendarlist.readonly, calendar.events.freebusy, calendar.events.readonly and calendar.events. This sign-in works on the MCP server only.",
                "clientSetup": [
                    "In Google Cloud, create or choose a project, and enable the Google Calendar API and the Calendar MCP API.",
                    "In Google Auth Platform, configure the OAuth consent screen, set the audience to Internal, or to External with test users added, and under Data Access add the scopes calendar.calendarlist.readonly, calendar.events.freebusy, calendar.events.readonly and calendar.events (each under https://www.googleapis.com/auth/).",
                    "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}",
                    "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."
                ]
            }
        ]
    },
    "google-chat": {
        "name": "Google Chat",
        "url": "https://chatmcp.googleapis.com/mcp/v1",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your Google Cloud OAuth client",
                "permissions": "Through the Chat MCP server, as the person who signs in: list and search their conversations, read messages and members, send messages, mark conversations read or unread and change their notification settings, within the scopes granted (chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly, chat.messages.create, chat.users.readstate, chat.users.spacesettings). This sign-in works on the MCP server only.",
                "clientSetup": [
                    "Open the Google Cloud console and select or create a project.",
                    "Enable the Google Chat API (chat.googleapis.com) and the Chat MCP API (chatmcp.googleapis.com).",
                    "To send messages, also configure a Chat app: on the Google Chat API Configuration page enter an app name, avatar URL and description, turn Enable interactive features off, and save.",
                    "Under Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). If the audience is External, add yourself as a test user.",
                    "Under Data Access, add the scopes chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly, chat.messages.create, chat.users.readstate and chat.users.spacesettings (each under https://www.googleapis.com/auth/).",
                    "Under Clients choose Create Client, select the Web application type, and select \"Use this client for an AI-powered agent\".",
                    "Add this authorized redirect URI: {redirect_url}",
                    "Copy the client ID and secret into the boxes below."
                ]
            }
        ]
    },
    "google-cloud-pubsub": {
        "name": "Google Cloud Pub/Sub",
        "url": "https://pubsub.googleapis.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your own Google OAuth client",
                "permissions": "Allows tool calls with mcp.tools.call. Pub/Sub IAM permissions determine which calls can read or change topics, subscriptions and snapshots, or publish messages.",
                "clientSetup": [
                    "Enable the Pub/Sub API in the project. Ask its administrator for MCP Tool User and only the Pub/Sub IAM permissions needed for the intended operations.",
                    "Create a Web application OAuth client in Google Auth Platform and configure consent for the Google account and Pub/Sub scope.",
                    "Register this authorized redirect URI: {redirect_url}",
                    "Copy the client ID and client secret into the boxes below."
                ]
            }
        ]
    },
    "google-cloud-storage": {
        "name": "Google Cloud Storage",
        "url": "https://storage.googleapis.com/storage/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Cloud Storage MCP",
                "permissions": "Requires the Cloud Storage API, roles/mcp.toolUser in the Google Cloud project, and the permissions for the chosen operation. Review the consent scope and use an identity with only the intended operation permissions.",
                "clientSetup": [
                    "Create a Google OAuth client for the MCP host.",
                    "Register the MCP host callback in that client: {redirect_url}"
                ]
            }
        ]
    },
    "google-contacts": {
        "name": "Google Contacts",
        "url": "https://people.googleapis.com/mcp/v1",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your Google Cloud OAuth client",
                "permissions": "Request https://www.googleapis.com/auth/contacts.readonly to search the signed-in person's contacts.",
                "clientSetup": [
                    "Enable People API and the People MCP server for the project.",
                    "Create a web OAuth client and select Use this client for an AI-powered agent.",
                    "Register this authorized redirect URI: {redirect_url}",
                    "Select the scope https://www.googleapis.com/auth/contacts.readonly."
                ]
            }
        ]
    },
    "google-docs": {
        "name": "Google Docs",
        "url": "https://docsmcp.googleapis.com/mcp/v1",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Google, using your own OAuth client",
                "permissions": "Through the Docs MCP server, as the person who signs in: read a document and update it (the server has two tools, read_doc and update_doc). Google's configuration page asks for four scopes: drive.readonly, drive.file, documents.readonly and documents. This sign-in works on the MCP server only.",
                "clientSetup": [
                    "In Google Cloud, create or choose a project, and enable the Google Docs API (docs.googleapis.com) and the Docs MCP API (docsmcp.googleapis.com).",
                    "In Google Auth Platform, create the OAuth consent screen (Google's example app name is Docs MCP Server), set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly, drive.file, documents.readonly and documents (each under https://www.googleapis.com/auth/).",
                    "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}",
                    "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."
                ]
            }
        ]
    },
    "google-drive": {
        "name": "Google Drive",
        "url": "https://drivemcp.googleapis.com/mcp/v1",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Google, using your own OAuth client",
                "permissions": "Through the Drive MCP server, as the person who signs in: search, read, download, create, copy, update and trash files, read their permissions and revisions, and list shared drives. Google's configuration page asks for two scopes: drive.readonly and drive.file (files the app creates or opens). The server's own metadata also lists the full drive scope. This sign-in works on the MCP server only.",
                "clientSetup": [
                    "In Google Cloud, create or choose a project, and enable the Google Drive API (drive.googleapis.com) and the Drive MCP API (drivemcp.googleapis.com).",
                    "In Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). Name the app \"Drive MCP Server\", set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly and drive.file (each under https://www.googleapis.com/auth/).",
                    "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}",
                    "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."
                ]
            }
        ]
    },
    "google-sheets": {
        "name": "Google Sheets",
        "url": "https://sheetsmcp.googleapis.com/mcp/v1",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Google, using your own OAuth client",
                "permissions": "Through the Sheets MCP server, as the person who signs in: read spreadsheet values and structure, write values and formulas, append rows, insert rows or columns, clear ranges, copy a sheet to another spreadsheet and apply batch changes. Google's configuration page asks for four scopes: drive.readonly, drive.file, spreadsheets.readonly and spreadsheets. This sign-in works on the MCP server only.",
                "clientSetup": [
                    "In Google Cloud, create or choose a project, and enable the Google Sheets API (sheets.googleapis.com) and the Sheets MCP API (sheetsmcp.googleapis.com).",
                    "In Google Auth Platform, create the OAuth consent screen (Google's example app name is Sheets MCP Server), set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly, drive.file, spreadsheets.readonly and spreadsheets (each under https://www.googleapis.com/auth/).",
                    "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}",
                    "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."
                ]
            }
        ]
    },
    "google-slides": {
        "name": "Google Slides",
        "url": "https://slidesmcp.googleapis.com/mcp/v1self",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Slides MCP with your own OAuth client",
                "permissions": "Select the presentations.readonly scope for read-only access.",
                "clientSetup": [
                    "Enable the Google Slides MCP server and configure the OAuth consent screen.",
                    "Create a Web application client with this authorized redirect URI: {redirect_url}",
                    "Select Use this client for an AI-powered agent and copy the client ID and secret."
                ]
            }
        ]
    },
    "google-tasks": {
        "name": "Google Tasks",
        "url": "https://tasksmcp.googleapis.com/mcp/v1",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your Google Cloud OAuth client",
                "permissions": "Whatever the Google account that signs in has allowed, among the two Tasks scopes the server lists: view tasks (tasks.readonly) and create, edit, organize and delete all tasks (tasks). This sign-in works on the MCP server only.",
                "clientSetup": [
                    "In the Google Cloud console, go to Google Auth Platform, then Clients, then Create Client.",
                    "Select Web application as the application type and enter a name.",
                    "Under Authorized redirect URIs choose Add URI and add this address: {redirect_url}",
                    "Check that \"Use this client for an AI-powered agent\" is selected.",
                    "Choose Create and copy the client ID and client secret into the boxes below."
                ]
            }
        ]
    },
    "grafana": {
        "name": "Grafana",
        "url": "https://mcp.grafana.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Grafana Cloud MCP",
                "permissions": "The connection acts as the Grafana Cloud user with the stack, tool areas, and access level approved during consent. Leave Read access selected and clear both Query any data source and Write access to omit raw SQL and write tools. A stack without tool-area controls grants all tool areas allowed by the selected access level.",
                "clientSetup": [
                    "Enable Grafana Cloud MCP for the stack and complete the browser consent flow with a user who has the required Grafana Assistant permissions."
                ]
            }
        ]
    },
    "gravity-forms": {
        "name": "Gravity Forms",
        "url": "https://{host}/wp-json/mcp/gravityforms",
        "settings": [
            {
                "id": "host",
                "label": "WordPress host",
                "placeholder": "forms.example.org",
                "host": {
                    "owner_named": true
                }
            }
        ],
        "authentication": [
            {
                "kind": "basic",
                "label": "WordPress Application Password"
            }
        ]
    },
    "heap": {
        "name": "Heap",
        "url": "https://mcp.heapanalytics.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Heap MCP",
                "permissions": "Heap MCP is in Early Access. A Heap Admin must sign its Beta Agreement, and the user needs MCP Read Access and access to the chosen project. The connection can search event, property, and segment definitions and run analyses within the user's existing Heap permissions."
            }
        ]
    },
    "helpscout": {
        "name": "Help Scout",
        "url": "https://mcp.helpscout.net/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Help Scout (MCP server)",
                "permissions": "What the signed-in Help Scout user can view: the connector acts as that user, and Help Scout says it is read-only."
            }
        ]
    },
    "highlevel": {
        "name": "HighLevel",
        "url": "https://services.leadconnectorhq.com/mcp/openai/v2",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to HighLevel MCP"
            }
        ]
    },
    "honeycomb": {
        "name": "Honeycomb",
        "url": "https://{region.mcp}/mcp",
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
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Honeycomb MCP",
                "permissions": "OAuth advertises mcp:read and mcp:write. The approved team, scope, and plan govern which telemetry and tools the client can access.",
                "clientSetup": [
                    "Choose the same region as your Honeycomb team and complete browser consent."
                ]
            }
        ]
    },
    "hubspot": {
        "name": "HubSpot",
        "url": "https://mcp.hubspot.com",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your HubSpot MCP connector",
                "permissions": "What the signed-in person can already see and change in HubSpot, narrowed to the permissions they grant on HubSpot's consent screen. This entry uses it for the MCP server only.",
                "clientSetup": [
                    "In your HubSpot account, open Development, then MCP Connectors in the left sidebar, and choose Create MCP connector.",
                    "Enter a name for the connector and, as its Redirect URL, this address: {redirect_url}",
                    "Choose Create. HubSpot then shows the connector's details page.",
                    "Copy the Client ID and Client secret from that page into the boxes below.",
                    "While signing in, select the HubSpot account to connect and the permissions to grant."
                ]
            }
        ]
    },
    "hugging-face": {
        "name": "Hugging Face",
        "url": "https://huggingface.co/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Hugging Face Hub read token",
                "permissions": "Use a read or fine-grained token limited to the repositories you need.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "hunter": {
        "name": "Hunter",
        "url": "https://mcp.hunter.io/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Hunter MCP"
            },
            {
                "kind": "header",
                "label": "Hunter personal API key",
                "header": "X-API-Key",
                "format": "raw"
            }
        ]
    },
    "incidentio": {
        "name": "incident.io",
        "url": "https://mcp.incident.io/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with incident.io",
                "permissions": "What the signed-in person can see and do in incident.io. Actions are attributed to that person's own user. The connection lasts 28 days, then must be approved again."
            },
            {
                "kind": "header",
                "label": "API key",
                "permissions": "What the key was given when it was created in incident.io: permissions are chosen at creation and cannot be changed later. The key acts as a service actor and works until it is deleted.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "insightly": {
        "name": "Insightly CRM",
        "url": "https://mcp.insightly.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Insightly CRM MCP",
                "permissions": "Access follows the signed-in user's permissions in the selected CRM instance. The server can read, create, and update records within those permissions."
            }
        ]
    },
    "intercom": {
        "name": "Intercom",
        "url": "https://{region.mcp}/mcp",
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
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Intercom",
                "permissions": "What Intercom's consent page lists: view conversations and add internal notes to them, view contacts and companies, view, create and update articles, view Fin audiences, and use Fin Operator. You act as the teammate who signs in. This sign-in works on the MCP server only, not on the API."
            },
            {
                "kind": "header",
                "label": "Access token",
                "permissions": "The permissions selected for the Intercom app the token belongs to, in the workspace where that app is installed. The token is issued to the teammate who installed the app or last regenerated the token, and it reaches only the conversations that teammate can access.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "jina-ai": {
        "name": "Jina AI",
        "url": "https://mcp.jina.ai/v1",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Jina AI API key",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "jira": {
        "name": "Jira",
        "url": "https://mcp.atlassian.com/v2/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Atlassian",
                "permissions": "What the signed-in person can see and do in Jira and the other Atlassian products the Rovo MCP server reaches; Atlassian says actions respect the person's existing permissions. This sign-in works on the MCP server only, not on the REST API."
            },
            {
                "kind": "basic",
                "label": "Personal API token (MCP server)",
                "permissions": "What the token's owner can do, limited to the scopes chosen when the token was created. An organization admin must have API token authentication turned on for the Atlassian Rovo MCP server. Sent to the MCP server only."
            },
            {
                "kind": "header",
                "label": "Service account API key (MCP server)",
                "permissions": "What the service account can do, limited to the scopes chosen when the key was created. Atlassian says the key should include read:me and read:account, or the server cannot identify the account or find its sites.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "jotform": {
        "name": "Jotform",
        "url": "https://mcp.jotform.com",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Jotform",
                "permissions": "What you approve on Jotform's consent screen: access to your forms and submissions for the assistant you connect, governed by scopes. Protected health information is reachable only on a HIPAA-enabled plan, and only when the scopes granted include it. You can review or end each connection in your account under Connected Apps, Jotform MCP, Clients."
            }
        ]
    },
    "kit": {
        "name": "Kit",
        "url": "https://app.kit.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Kit",
                "permissions": "Reads and changes account data within the signed-in Kit user's permissions. Kit documents tool execution on Creator and Pro plans."
            }
        ]
    },
    "klaviyo": {
        "name": "Klaviyo",
        "url": "https://mcp.klaviyo.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Klaviyo",
                "permissions": "What the signed-in person can see and do in Klaviyo. This sign-in works on the MCP server only, not on the API."
            }
        ]
    },
    "launchdarkly": {
        "name": "LaunchDarkly",
        "url": "https://mcp.launchdarkly.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with LaunchDarkly",
                "permissions": "Acts in your LaunchDarkly account as you, through the hosted MCP server, with whatever your member role allows. LaunchDarkly says the toolsets and writes options only narrow which tools your AI client sees and do not limit what the connection can do; use a limited member role for that. The pass lasts two hours and is renewed for you; you re-authorize every 90 days. It works on the MCP server only."
            }
        ]
    },
    "lemlist": {
        "name": "Lemlist",
        "url": "https://app.lemlist.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Lemlist MCP",
                "clientSetup": [
                    "Use a client name other than the reserved Lemlist name."
                ]
            },
            {
                "kind": "header",
                "label": "Lemlist API key",
                "header": "X-API-Key",
                "format": "raw"
            }
        ]
    },
    "linear": {
        "name": "Linear",
        "url": "https://mcp.linear.app/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Linear",
                "permissions": "What the signed-in person can see and do in Linear. This sign-in works on the MCP server only, not on the API."
            },
            {
                "kind": "header",
                "label": "Personal API key",
                "permissions": "Everything the key's owner can do in Linear, unless the key was created with narrower access.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "linkup": {
        "name": "Linkup",
        "url": "https://mcp.linkup.so/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Linkup API key",
                "permissions": "Uses the Linkup account belonging to the key. The named API request reads the current credit balance. The hosted MCP tools can consume credits for search, fetch, and long-running research.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "mailerlite": {
        "name": "MailerLite",
        "url": "https://mcp.mailerlite.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to MailerLite",
                "permissions": "Authorizes the MCP client to read and manage MailerLite account data, including subscribers, campaigns, and groups. Available operations depend on account access."
            }
        ]
    },
    "mailjet": {
        "name": "Mailjet",
        "url": "https://dev.mailjet.com/mcp",
        "settings": [],
        "authentication": []
    },
    "mattermost": {
        "name": "Mattermost",
        "url": "https://{host}/plugins/mattermost-ai/mcp-server/mcp",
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
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Mattermost",
                "permissions": "What the person who signs in can do in Mattermost, through the MCP server's tools. Channel, team and role permissions apply to every call. This sign-in is used on the MCP server only."
            },
            {
                "kind": "header",
                "label": "Personal access token",
                "permissions": "Everything the Mattermost account it belongs to can do through the REST API and the MCP server, until it is revoked. A token made for a System Admin account has System Admin privileges.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "mindee": {
        "name": "Mindee",
        "url": "https://docs.mindee.com/~gitbook/mcp",
        "settings": [],
        "authentication": []
    },
    "miro": {
        "name": "Miro",
        "url": "https://mcp.miro.com/",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Miro",
                "permissions": "The boards the signed-in person can open in the team they choose during sign-in. This sign-in works on the MCP server only, not on the API."
            }
        ]
    },
    "mixpanel": {
        "name": "Mixpanel",
        "url": "https://{region.mcp}/mcp",
        "settings": [
            {
                "id": "region",
                "label": "Region",
                "choices": [
                    {
                        "value": "us",
                        "label": "US",
                        "hosts": {
                            "mcp": "mcp.mixpanel.com"
                        }
                    },
                    {
                        "value": "eu",
                        "label": "EU",
                        "hosts": {
                            "mcp": "mcp-eu.mixpanel.com"
                        }
                    },
                    {
                        "value": "in",
                        "label": "IN",
                        "hosts": {
                            "mcp": "mcp-in.mixpanel.com"
                        }
                    }
                ]
            }
        ],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Mixpanel",
                "permissions": "What the signed-in person can see and do in Mixpanel through the MCP server. Users sign in through a browser with their Mixpanel credentials."
            }
        ]
    },
    "monday": {
        "name": "monday.com",
        "url": "https://mcp.monday.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with monday.com",
                "permissions": "What the signed-in person can see and do in monday.com, narrowed to the permissions they approve on the consent screen. This sign-in is documented for the MCP server only."
            },
            {
                "kind": "header",
                "label": "Personal API token",
                "permissions": "Everything the token's owner can do in monday.com.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "netlify": {
        "name": "Netlify",
        "url": "https://mcp.netlify.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Netlify",
                "permissions": "What the signed-in person can see and do in Netlify through the MCP server. This sign-in works on the MCP server only, not on the API."
            }
        ]
    },
    "nocodb": {
        "name": "NocoDB",
        "url": "https://app.nocodb.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to NocoDB MCP",
                "permissions": "On the authorization screen, restrict access to the intended projects and select only the needed read tools."
            }
        ]
    },
    "notion": {
        "name": "Notion",
        "url": "https://mcp.notion.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Notion",
                "permissions": "The pages and databases the signed-in person chooses to share. This sign-in works on the MCP server only, not on the API."
            }
        ]
    },
    "outreach": {
        "name": "Outreach",
        "url": "https://api.outreach.io/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Outreach",
                "permissions": "Tools act with the signed-in user's permissions. The organization must enable the MCP server and have Amplify with active credits. The user needs a licensed seat."
            }
        ]
    },
    "paddle": {
        "name": "Paddle",
        "url": "https://mcp.paddle.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Paddle API key",
                "permissions": "Only the permissions chosen when the key was created; a request without the permission it needs is refused with 403. Paddle recommends the minimum the integration needs. A key belongs to either a live or a sandbox account and works only there. Creating a webhook destination needs notification_setting.write.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "pagerduty": {
        "name": "PagerDuty",
        "url": "https://mcp.{host}/mcp",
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
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with PagerDuty",
                "permissions": "Whatever the PagerDuty user who signs in can do: PagerDuty says agents act with the permissions of that user. Scopes are those of the OAuth app registered in PagerDuty. This sign-in works on the MCP server only.",
                "clientSetup": [
                    "Register an OAuth app in PagerDuty, following PagerDuty's OAuth Functionality page.",
                    "Add this redirect URL to the app: {redirect_url}",
                    "Choose the scopes the agent needs. To use the ai-agents tool group, include pd_advance.write (Scoped OAuth), or enable write access (Classic User OAuth).",
                    "Copy the app's client ID and client secret into the boxes below."
                ]
            }
        ]
    },
    "pandadoc": {
        "name": "PandaDoc",
        "url": "https://{region.mcp}/v1/mcp",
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
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to PandaDoc MCP",
                "permissions": "Each connection authorizes one PandaDoc workspace under the signed-in user's role. The server advertises read, write, documents:read, documents:edit, and documents:send scopes. Authorized tools can read, create, edit and send documents. Creating production documents uses usage credits.",
                "clientSetup": [
                    "Choose the PandaDoc account's region and consent to the intended workspace in the browser."
                ]
            }
        ]
    },
    "persona": {
        "name": "Persona",
        "url": "https://docs.withpersona.com/_mcp/server",
        "settings": [],
        "authentication": []
    },
    "phantombuster": {
        "name": "PhantomBuster",
        "url": "https://mcp.phantombuster.com",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "PhantomBuster MCP OAuth",
                "permissions": "The sign-in grants MCP access to the selected workspace, including documented write tools. Choose the intended workspace when authorizing."
            }
        ]
    },
    "pipedrive": {
        "name": "Pipedrive",
        "url": "https://mcp.pipedrive.ai/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Pipedrive",
                "permissions": "Whatever the Pipedrive user who signs in is allowed to do: the support page says access follows the user's existing permissions in Pipedrive."
            }
        ]
    },
    "planetscale": {
        "name": "PlanetScale",
        "url": "https://mcp.pscale.dev/mcp/planetscale-insights-only",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to PlanetScale Insights",
                "permissions": "Sign in to PlanetScale and grant access only to the organizations, databases, and branches needed for Insights or schema recommendations. A member can grant only what their role allows. Insights can reveal database metadata and query patterns."
            }
        ]
    },
    "polar": {
        "name": "Polar",
        "url": "https://mcp.polar.sh/mcp/polar-mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Polar",
                "permissions": "What the signed-in person authorizes for one Polar organization, within the scopes the server asks for. This sign-in works on the MCP server only, not on the API."
            },
            {
                "kind": "header",
                "label": "Organization access token",
                "permissions": "Only the scopes chosen when the token was created, on one organization. Creating or deleting a webhook endpoint needs the webhooks:write scope; the connection check needs organizations:read. A token belongs to either production or the sandbox and works only there.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "posthog": {
        "name": "PostHog",
        "url": "https://mcp.posthog.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Personal API key",
                "permissions": "Whatever the scopes chosen when the key was created allow, for its owner's account (the MCP Server preset limits it to the tools of the MCP server and one project).",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "prismic": {
        "name": "Prismic",
        "url": "https://mcp.prismic.io/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Prismic",
                "permissions": "Access follows the signed-in user's repository memberships and roles."
            },
            {
                "kind": "header",
                "label": "Prismic machine user token",
                "permissions": "Access follows the machine user's role in the repository for which support has been enabled.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "readwise": {
        "name": "Readwise",
        "url": "https://mcp2.readwise.io/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Readwise",
                "permissions": "Choose the access granted to your Readwise library and Reader documents during consent."
            }
        ]
    },
    "render": {
        "name": "Render",
        "url": "https://mcp.render.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Render API key",
                "permissions": "Lets the holder call the Render API and its MCP server within the one workspace the key was created for, with the permissions chosen when it was created (a classic key carries the creator's full member-role permissions in every workspace they belong to).",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "resend": {
        "name": "Resend",
        "url": "https://mcp.resend.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Resend",
                "permissions": "Whatever the Resend account you sign in to allows through the hosted MCP server. This sign-in works on the MCP server only, not on the API."
            },
            {
                "kind": "header",
                "label": "Resend API key",
                "permissions": "A key with full access can manage everything on the account (emails, domains, contacts, webhooks and more); a key limited to sending can only send email. Resend's MCP page says the hosted server also accepts a key as a bearer token.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "respond-io": {
        "name": "Respond.io",
        "url": "https://mcp.respond.io/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Respond.io",
                "permissions": "Authorize one workspace. The hosted server uses the signed-in user's workspace role."
            }
        ]
    },
    "ringcentral": {
        "name": "RingCentral RingEX",
        "url": "https://mcp.labs.ringcentral.com/ringex/phone",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to RingEX Phone MCP",
                "permissions": "The preview server advertises read permissions and SMS. Review the granted permissions before using the connection."
            }
        ]
    },
    "rudderstack": {
        "name": "RudderStack",
        "url": "https://mcp.rudderstack.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to RudderStack",
                "permissions": "Access follows the signed-in user's role and workspace permissions. Some available tools write configuration or execute warehouse work."
            }
        ]
    },
    "salesforce": {
        "name": "Salesforce",
        "url": "https://api.salesforce.com/platform/mcp/v1/d/{my_domain}/platform/sobject-all",
        "settings": [
            {
                "id": "my_domain",
                "label": "My Domain name",
                "placeholder": "mycompany",
                "help": "The first part of your org's My Domain address. If your org is at mycompany.my.salesforce.com, enter mycompany. In Setup, search for My Domain to see it.",
                "pattern": "^[a-zA-Z0-9][a-zA-Z0-9-]*$"
            }
        ],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your external client app",
                "permissions": "What the signed-in Salesforce user can already see and change, limited by the app's OAuth scopes (Access MCP servers, and Perform requests at any time for renewal). Salesforce applies the user's field-level security, object permissions and sharing rules to every tool call.",
                "clientSetup": [
                    "In Salesforce, open Setup, search for External Client App Manager, and choose New External Client App. Connected apps cannot be used for the MCP servers.",
                    "Fill in the basic information, expand API (Enable OAuth Settings), and check Enable OAuth.",
                    "Enter this address as the Callback URL: {redirect_url}",
                    "Add the OAuth scopes Access MCP servers (mcp_api) and Perform requests at any time (refresh_token).",
                    "In the Security section, select Issue JSON Web Token (JWT)-based access tokens for named users, and deselect the other options that do not need Salesforce support to change.",
                    "Choose Create. The app can take up to 30 minutes to start working.",
                    "Under Settings, then OAuth Settings, choose Consumer Key and Secret. Copy the consumer key into the Client ID box below. If you turned on Require Secret for Web Server Flow, copy the consumer secret too.",
                    "In Setup, search for MCP Servers and enable the SObject server you want. Standard servers are disabled until an administrator enables them."
                ]
            }
        ]
    },
    "salesloft": {
        "name": "Salesloft",
        "url": "https://mcp.salesloft.com/sse",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Salesloft MCP",
                "permissions": "Uses the permissions of the signed-in Salesloft user and the scopes approved for the MCP client. The issuer advertises read scopes and ai_feedback:write.",
                "clientSetup": [
                    "Use a Salesloft team with an Agent package and have a team admin enable the MCP server.",
                    "Sign in with your Salesloft user and review the requested permissions."
                ]
            }
        ]
    },
    "sanity": {
        "name": "Sanity",
        "url": "https://mcp.sanity.io",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Sanity",
                "permissions": "What the signed-in person can already do in Sanity. This sign-in works on the MCP server only."
            },
            {
                "kind": "header",
                "label": "Sanity API token",
                "permissions": "What the roles given to the token allow. A robot token acts for one project or, if organization-wide, for several; a personal token has the full access of the person who made it. On the MCP server, tool calls are limited to the token's role and permissions. Creating a webhook needs the token's webhooks create permission, and deleting one the delete permission.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "sentry": {
        "name": "Sentry",
        "url": "https://mcp.sentry.dev/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Sentry",
                "permissions": "What you approve on the consent screen: your Sentry account, reached through the MCP server, limited to the skills (groups of tools: inspect, seer, triage, project-management) you choose there. This sign-in works on the MCP server only, not on the API."
            }
        ]
    },
    "serpapi": {
        "name": "SerpApi",
        "url": "https://mcp.serpapi.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "SerpApi API key",
                "permissions": "Hosted MCP uses the key to search and extract pages on the SerpApi account. Live searches and extraction can consume the account's search quota or credits.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "seven": {
        "name": "seven",
        "url": "https://mcp.seven.io/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to seven MCP",
                "permissions": "The hosted MCP can use the seven account scopes approved during sign-in."
            }
        ]
    },
    "shippo": {
        "name": "Shippo",
        "url": "https://mcp.shippo.com",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Shippo MCP",
                "permissions": "Uses the signed-in Shippo account. Available tools include reads and operations that can purchase shipping labels. Review the requested access before consenting."
            }
        ]
    },
    "signnow": {
        "name": "SignNow",
        "url": "https://mcp-server.signnow.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to SignNow MCP",
                "permissions": "The hosted tools act within the authorized SignNow account and include reading documents and sending invites. Review the consent before connecting."
            }
        ]
    },
    "sinch": {
        "name": "Sinch",
        "url": "https://developers.sinch.com/mcp",
        "settings": [],
        "authentication": []
    },
    "slack": {
        "name": "Slack",
        "url": "https://mcp.slack.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your Slack app",
                "permissions": "Acts as the person who signs in: it sees the channels, conversations, users and files that person can see, and what it writes appears as written by them. It is limited to the scopes listed in the setup steps: searching messages, files, users and channels; reading channel, group and direct message history; sending messages; listing and creating conversations and listing their members; adding and reading reactions; reading and writing canvases and lists; reading and uploading files; reading user profiles and email addresses; listing custom emoji. The same pass works on the MCP server and on the Web API, where it can call only the methods those scopes cover. A workspace admin can approve and manage the app's use of MCP.",
                "clientSetup": [
                    "Create a Slack app at api.slack.com/apps, or open one you already have. Slack lets only internal apps and apps published in the Slack Marketplace use its MCP server.",
                    "In the app's settings, open Agents in the sidebar and switch on Slack Model Context Protocol (MCP) Server.",
                    "Open OAuth & Permissions and, under Redirect URLs, add this address and save: {redirect_url}",
                    "On the same page, under Scopes, add these as user scopes: canvases:read, canvases:write, channels:history, channels:read, channels:write, chat:write, emoji:read, files:read, files:write, groups:history, groups:read, groups:write, im:history, im:read, im:write, lists:read, lists:write, mpim:history, mpim:read, mpim:write, reactions:read, reactions:write, search:read.files, search:read.im, search:read.mpim, search:read.private, search:read.public, search:read.users, users:read, users:read.email.",
                    "Open Basic Information and, under App Credentials, copy the Client ID and Client Secret into the boxes below."
                ]
            }
        ]
    },
    "smartlead": {
        "name": "Smartlead",
        "url": "https://mcp.smartlead.ai/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Smartlead MCP",
                "permissions": "Authorizing creates a dedicated MCP API key in the approving account. Available tools can read outreach and inbox data, change campaigns, send mail, and spend credits. Delete that key in Smartlead to revoke the connection.",
                "clientSetup": [
                    "Use a paid Smartlead account and sign in to Smartlead to approve the connection.",
                    "Register a public OAuth client dynamically and use S256 PKCE with this connection's callback URL."
                ]
            },
            {
                "kind": "header",
                "label": "Smartlead admin API key",
                "permissions": "Has full account API access, including actions that change campaigns or send mail. The account key check accepts main account keys. Client API keys have separate access and return 404 from that check.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "smartsheet": {
        "name": "Smartsheet",
        "url": "https://mcp.smartsheet.com",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Smartsheet API access token",
                "permissions": "Act as the Smartsheet user who owns the token, with everything that user can do. Sent as a bearer token to the Smartsheet API and to its MCP server.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "smartsuite": {
        "name": "SmartSuite",
        "url": "https://app.smartsuite.com/v1/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to SmartSuite MCP",
                "permissions": "Workspace administrators control whether MCP can read or write. The server uses the signed-in member's permissions."
            }
        ]
    },
    "sparkpost": {
        "name": "SparkPost",
        "url": "https://{region.mcp}/mcp",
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
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to SparkPost MCP",
                "permissions": "Select the permissions to grant during SparkPost consent. The vendor limits those permissions to the capabilities of the signed-in user."
            }
        ]
    },
    "square": {
        "name": "Square",
        "url": "https://mcp.squareup.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Square",
                "permissions": "The Square permissions you approve on Square's sign-in page, for the seller account you sign in to. This sign-in works on the MCP server only, not on the API. Square's hosted server reaches production data only, never the sandbox."
            }
        ]
    },
    "squarespace": {
        "name": "Squarespace",
        "url": "https://mcp.squarespace.com/mcp",
        "settings": [],
        "authentication": []
    },
    "strapi": {
        "name": "Strapi",
        "url": "https://strapi-docs.mcp.kapa.ai/",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Strapi Docs MCP",
                "permissions": "Grants access to the hosted documentation search and carries no permission to your Strapi instance."
            }
        ]
    },
    "stripe": {
        "name": "Stripe",
        "url": "https://mcp.stripe.com",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Stripe",
                "permissions": "What you grant on Stripe's consent page: one or more live mode accounts or sandboxes, with permissions set for each. This sign-in works on the MCP server only, not on the API. Stripe ends the session 14 days after you sign in; after that you sign in again."
            },
            {
                "kind": "header",
                "label": "Agent API key",
                "permissions": "Only what was chosen for the key when it was created: no access, read or write for each kind of data. Because the key is tagged as an agent's, Stripe also applies the account's approval rules, which hold sensitive actions such as payouts and refunds for a reviewer.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "supabase": {
        "name": "Supabase",
        "url": "https://mcp.supabase.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Supabase",
                "permissions": "What the signed-in person can see and do in the Supabase organization they choose when they authorize, through the MCP tools. This sign-in works on the MCP server only."
            },
            {
                "kind": "header",
                "label": "Personal access token",
                "permissions": "Everything the token's owner can do through the Supabase Management API and the MCP server, unless the token was created with narrower access.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "synthesia": {
        "name": "Synthesia",
        "url": "https://mcp.synthesia.io/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Synthesia MCP",
                "permissions": "The hosted tools can act on videos in your authorized workspace. Review the consent before connecting."
            }
        ]
    },
    "tally": {
        "name": "Tally",
        "url": "https://api.tally.so/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Tally",
                "permissions": "What the signed-in person can see and do in Tally through the MCP server. This sign-in works on the MCP server only, not on the API."
            },
            {
                "kind": "header",
                "label": "API key",
                "permissions": "Everything the key's owner can do in Tally. A key is created in the context of the owner's own user.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "tavily": {
        "name": "Tavily",
        "url": "https://mcp.tavily.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Tavily",
                "permissions": "Calls Tavily tools using the selected personal or organization account's mcp_auth_default key. Members can use the organization key outside its workspace and under restrictive key visibility policies. Tavily can create it in the Default workspace when needed. Organizations can disable the personal account option."
            },
            {
                "kind": "header",
                "label": "Tavily API key",
                "permissions": "Uses the account and workspace assigned to the key, under its credit limits. The usage endpoint returns both key counters and account plan and pay-as-you-go counters.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "teamwork": {
        "name": "Teamwork",
        "url": "https://mcp.ai.teamwork.com/project-manager",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Teamwork Project Manager",
                "permissions": "Acts as the signed-in user on Projects. Review the requested permissions before connecting."
            }
        ]
    },
    "telnyx": {
        "name": "Telnyx",
        "url": "https://api.telnyx.com/v2/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Telnyx API v2 key",
                "permissions": "Access depends on the key's organization and grants. The check reads one messaging profile. MCP tools can perform writes within the key's permissions.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "todoist": {
        "name": "Todoist",
        "url": "https://ai.todoist.net/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Todoist",
                "permissions": "What the signed-in person can see and do in Todoist, through any tool the MCP server offers. This sign-in works on the MCP server only, not on the API."
            }
        ]
    },
    "trigger-dev": {
        "name": "Trigger.dev",
        "url": "https://mcp.trigger.dev/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Trigger.dev",
                "permissions": "Reads or manages project resources with the signed-in user's access and organization policy."
            },
            {
                "kind": "header",
                "label": "Trigger.dev personal access token",
                "permissions": "The hosted MCP server uses the account's organization and project grants. Review tool permissions before connecting.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "typeform": {
        "name": "Typeform",
        "url": "https://api.typeform.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Typeform",
                "permissions": "What the signed-in person can see and do in their Typeform accounts through the MCP tools: forms, pages, themes, response insights, automations and contacts. Typeform says the person cannot choose scopes and must grant all of them. This sign-in works on the MCP server only."
            }
        ]
    },
    "upstash": {
        "name": "Upstash",
        "url": "https://mcp.upstash.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Upstash",
                "permissions": "Choose a read-only grant and the intended account or team during consent."
            }
        ]
    },
    "uptimerobot": {
        "name": "UptimeRobot",
        "url": "https://mcp.uptimerobot.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to UptimeRobot MCP",
                "permissions": "Select mcp:read for monitoring queries.",
                "clientSetup": [
                    "Select mcp:read to limit the connection to read access."
                ]
            },
            {
                "kind": "header",
                "label": "UptimeRobot read-only API key",
                "permissions": "Read the account's monitoring status.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "vercel": {
        "name": "Vercel",
        "url": "https://mcp.vercel.com",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Vercel",
                "permissions": "Vercel says a connection to its MCP server has the same access as your Vercel user account, in the teams you grant it during sign-in. Your existing Vercel permissions still apply. This sign-in works on the MCP server only, not on the API."
            }
        ]
    },
    "vero": {
        "name": "Vero",
        "url": "https://mcp.getvero.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Vero MCP",
                "permissions": "Request MCP access for the account and sign in through Vero. Use the MCP page under account settings to limit which projects the connection can access or remove the connection. The vendor connection can expose write tools in addition to reads."
            }
        ]
    },
    "webex": {
        "name": "Webex",
        "url": "https://mcp.webexapis.com/mcp/webex-messaging",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Webex Messaging MCP",
                "permissions": "An organization administrator must enable the server in Control Hub. OAuth clients register spark:mcp and the required tool scopes up front. Messaging advertises read and write scopes for messages, rooms, memberships, and webhooks.",
                "clientSetup": [
                    "Register a Webex integration with your callback, spark:mcp, and the scopes needed for the selected tools. Enable the Messaging MCP server before connecting."
                ]
            }
        ]
    },
    "webflow": {
        "name": "Webflow",
        "url": "https://mcp.webflow.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your Webflow app",
                "permissions": "Limited to the scopes the app is configured with and the person signing in grants, on the sites or workspaces they authorize.",
                "clientSetup": [
                    "Register a Data Client App in your Webflow workspace.",
                    "Set its redirect URI to: {redirect_url}",
                    "Choose the scopes the agent should have.",
                    "Copy the client ID and client secret into the boxes below."
                ]
            }
        ]
    },
    "wordpress": {
        "name": "WordPress.com",
        "url": "https://public-api.wordpress.com/wpcom/v2/mcp/v1",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with WordPress.com",
                "permissions": "What the signed-in person allows when they approve: full access enables all read and write tools, read only disables the write tools. This sign-in works on the MCP server only."
            }
        ]
    },
    "workable": {
        "name": "Workable",
        "url": "https://mcp.workable.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Workable",
                "permissions": "The hosted server offers recruitment and HR reads and writes within the signed-in user's Workable permissions. Review the consent scopes. A callback URI outside the approved list fails until Workable Support adds it."
            }
        ]
    },
    "wrike": {
        "name": "Wrike",
        "url": "https://mcp.wrike.com/v2",
        "settings": [],
        "authentication": [
            {
                "kind": "header",
                "label": "Wrike Permanent Access Token",
                "permissions": "The token inherits the permissions of the user who creates it. The REST credential check and account action use read endpoints.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "x": {
        "name": "X",
        "url": "https://api.x.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your X app (MCP server)",
                "permissions": "What the signed-in X account can do through the tools the MCP server offers, limited to the scopes the sign-in is granted. X keeps one live grant per app and user, so signing in from a second client with the same app revokes the first client's tokens. This sign-in works on the MCP server only.",
                "clientSetup": [
                    "In the X Developer Console, create an app (or open an existing one).",
                    "In the app's authentication settings, turn on OAuth 2.0.",
                    "Add this callback URL: {redirect_url}",
                    "Copy the app's OAuth 2.0 Client ID (and, for a confidential app, its Client Secret) into the boxes below."
                ]
            },
            {
                "kind": "header",
                "label": "App-only Bearer token",
                "permissions": "Read access to publicly available information on X as the app, with no user context. It cannot act as any account. On the MCP server it gives read-only access.",
                "header": "Authorization",
                "format": "bearer"
            }
        ]
    },
    "zendesk": {
        "name": "Zendesk",
        "url": "https://{subdomain}.zendesk.com/mcp",
        "settings": [
            {
                "id": "subdomain",
                "label": "Zendesk subdomain",
                "placeholder": "mondocam",
                "help": "The first part of your Zendesk address. If the address is https://mondocam.zendesk.com, enter mondocam. Use your Zendesk core subdomain, not a host-mapped one.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to the Zendesk MCP server (early access)",
                "permissions": "The tools an admin assigned to this connection under External AI in Admin Center, used as the Zendesk user who signs in, and only if that user is among the people the admin gave access to the connection. Zendesk says the tools can search, read and analyze Zendesk data and can create or update objects such as tickets and triggers. The sign-in asks for the read and write scopes the server names. This sign-in is used on the MCP server only.",
                "clientSetup": [
                    "The Zendesk MCP server is reached through Zendesk Bridge, which is in an early access program. Join the External AI EAP first.",
                    "In Zendesk Admin Center, click Apps and integrations in the sidebar, then select APIs > OAuth clients, and click Add OAuth client. Enter a Name and leave Scopes empty. Zendesk's article names no Client kind; it has a custom agent use the client's secret, which a Confidential client has.",
                    "Under Redirect URLs enter: {redirect_url}",
                    "Click Save. A Secret field appears; copy its value now, because Zendesk shows it in full only once. Then click Save again.",
                    "In Admin Center, click AI in the sidebar, then select External AI, and click Add connection. Choose Bring your own provider and click Next.",
                    "On the Connection details page, select the OAuth client you created under Authentication, enter a Provider, a Connection name and a Description, and choose who has access. Click Next.",
                    "On the Tools and Zendesk AI agents page, click Add tools and select the tools the agent may use. Click Next, review, and click Save.",
                    "Open the connection's Setup tab and check that the MCP server URL under Tools is https://(your subdomain).zendesk.com/mcp, the address this connection uses.",
                    "Copy the OAuth client's Identifier (the client ID) and Secret into the boxes below."
                ]
            }
        ]
    },
    "zoom": {
        "name": "Zoom",
        "url": "https://{region.mcp}/mcp/zoom/streamable",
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
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your own Zoom app",
                "permissions": "Access to Zoom as the person who signs in, limited to the scopes added to the app in the Zoom App Marketplace. Zoom's authorization address carries no scope list, so what the app may do is what its Scopes page grants. This sign-in works on both the MCP server and the API.",
                "clientSetup": [
                    "In the Zoom App Marketplace, choose Develop, then Build app, choose General app and create it.",
                    "Under Basic Information, open OAuth Information and add {redirect_url} as the OAuth redirect URL.",
                    "Under Scopes, add the scopes for the Zoom tools and API operations the agent will use.",
                    "Copy the app's client ID and client secret into the boxes below."
                ]
            }
        ]
    },
    "zoominfo": {
        "name": "ZoomInfo",
        "url": "https://mcp.zoominfo.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to ZoomInfo",
                "permissions": "Access depends on the signed-in account and its ZoomInfo GTM.AI entitlements."
            }
        ]
    }
};
