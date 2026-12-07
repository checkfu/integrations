export const connectors = {
    "airtable": {
        "name": "Airtable",
        "mcp": {
            "url": "https://mcp.airtable.com/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Airtable",
                "permissions": "What the signed-in person can already do in Airtable, narrowed to the scopes they approve. Owners, Creators and Editors can read and update records; Commenters and read-only users can only read. This sign-in works on the MCP server only.",
                "discover": "https://mcp.airtable.com/mcp",
                "registration": "dynamic"
            }
        }
    },
    "asana": {
        "name": "Asana",
        "mcp": {
            "url": "https://mcp.asana.com/v2/mcp",
            "registration": "preregistered",
            "accepts": [
                {
                    "credential": "mcp_app"
                }
            ]
        },
        "credentials": {
            "mcp_app": {
                "type": "oauth_discovered",
                "label": "Sign in with your Asana MCP app",
                "permissions": "Everything the signed-in person can already see and do in Asana, through any tool the MCP server offers now or adds later. Asana has no narrower permissions for MCP. Actions appear in Asana as made by that person. The token works on the MCP server only, not on the API.",
                "discover": "https://mcp.asana.com/v2/mcp",
                "client": {
                    "setup": [
                        "Open Asana's developer console at app.asana.com/0/my-apps and choose Create new app.",
                        "Enter an app name, select \"MCP app\" as the app type, and choose Create app.",
                        "In the sidebar, open OAuth and add this redirect URL: {redirect_url}",
                        "In the sidebar, open Manage distribution. Choose Specific workspaces and add each workspace that will use the app, or choose Any workspace. Save changes.",
                        "Copy the app's client ID and client secret into the boxes below.",
                        "If your organization blocks the app in Asana's app management, Asana asks you at sign-in to send your admin a request to unblock it."
                    ]
                }
            }
        }
    },
    "attio": {
        "name": "Attio",
        "mcp": {
            "url": "https://mcp.attio.com/mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Attio",
                "permissions": "What the signed-in person can see and do in Attio, as their own Attio permissions allow. This sign-in works on the MCP server only.",
                "discover": "https://mcp.attio.com/mcp"
            }
        }
    },
    "bamboohr": {
        "name": "BambooHR",
        "mcp": {
            "url": "https://{subdomain}.bamboohr.com/api/mcp",
            "accepts": [
                {
                    "credential": "mcp_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "mcp_token": {
                "type": "secret",
                "label": "BambooHR access token for the MCP server",
                "permissions": "What the token's scopes and its user's own permissions allow on the MCP server. BambooHR says the server cannot grant access a user does not already have.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "A token sent as a bearer token. BambooHR says such a token expires after an hour, so paste a fresh one when it stops working."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "subdomain",
                "label": "BambooHR company domain",
                "placeholder": "mycompany",
                "help": "The text before .bamboohr.com in your company's BambooHR address. If the address is https://mycompany.bamboohr.com, enter mycompany.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ]
    },
    "bitbucket": {
        "name": "Bitbucket Cloud",
        "mcp": {
            "url": "https://mcp.atlassian.com/v2/mcp",
            "registration": "client_id_document",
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
            ]
        },
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Atlassian API token",
                "permissions": "Set when the token is created: Bitbucket API tokens must have scopes. It acts as the Atlassian account that created it.",
                "fields": [
                    {
                        "id": "email",
                        "label": "Atlassian account email",
                        "placeholder": "you@example.com",
                        "help": "The email address of the Atlassian account that owns the token."
                    },
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Create an API token with the scopes the agent needs, including the webhook scopes to create webhooks."
                    }
                ]
            }
        }
    },
    "box": {
        "name": "Box",
        "mcp": {
            "url": "https://mcp.box.com",
            "registration": "preregistered",
            "accepts": [
                {
                    "credential": "mcp_app"
                }
            ]
        },
        "credentials": {
            "mcp_app": {
                "type": "oauth",
                "label": "Sign in with your own Box MCP integration",
                "permissions": "The Box files and folders the signed-in person can already view or edit, read and changed through the MCP tools, limited to the access scopes the administrator chose when creating the integration credentials. Box says users can only reach content they already have permission to view or edit. This sign-in is for the MCP server; the docgen scope needs an Enterprise Advanced license.",
                "authorization_url": "https://account.box.com/api/oauth2/authorize",
                "token_url": "https://api.box.com/oauth2/token",
                "scopes": [
                    "root_readwrite",
                    "ai.readwrite",
                    "docgen.readwrite"
                ],
                "client": {
                    "setup": [
                        "A Box administrator turns on MCP in the Admin Console.",
                        "In the Admin Console, open Integrations, search for Box MCP server and click Configure.",
                        "Under Additional Configuration, click Add Integration Credentials and save the integration.",
                        "Copy the generated Client ID and Client Secret into the boxes below.",
                        "Enter this as the Redirect URI: {redirect_url}",
                        "Select the access scopes root_readwrite, ai.readwrite and docgen.readwrite (docgen needs an Enterprise Advanced license). Box says the scopes define the maximum set of actions."
                    ]
                }
            }
        }
    },
    "brevo": {
        "name": "Brevo",
        "mcp": {
            "url": "https://mcp.brevo.com/v1/brevo/mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "mcp_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "mcp_key": {
                "type": "secret",
                "label": "Brevo MCP key",
                "permissions": "Brevo says this key grants full read and write access to your account through the MCP server. It works on the MCP server only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "MCP key",
                        "secret": true,
                        "help": "In Brevo go to Account, then SMTP & API, then API Keys. Click Generate a new API key and turn on Create MCP server API key. Copy the key right away."
                    }
                ]
            }
        }
    },
    "calcom": {
        "name": "Cal.com",
        "mcp": {
            "url": "https://mcp.cal.com/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Cal.com",
                "permissions": "What the signed-in person grants on Cal.com's consent screen, which the MCP page says also asks for team, organization and contact scopes. This sign-in works on the MCP server only.",
                "discover": "https://mcp.cal.com/mcp",
                "registration": "dynamic"
            }
        }
    },
    "calendly": {
        "name": "Calendly",
        "mcp": {
            "url": "https://mcp.calendly.com",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "mcp"
                }
            ]
        },
        "credentials": {
            "mcp": {
                "type": "oauth_discovered",
                "label": "Sign in with Calendly",
                "permissions": "What the signed-in person can see and do in Calendly scheduling through the MCP tools, limited to the scopes mcp:scheduling:read and mcp:scheduling:write. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.calendly.com",
                "registration": "dynamic"
            }
        }
    },
    "checkr": {
        "name": "Checkr",
        "mcp": {
            "url": "https://mcp.checkr.com/customer/",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Checkr",
                "permissions": "What the signed-in person can see through the Customer MCP server: report and candidate details with full SSN, date of birth, address and record-level detail redacted.",
                "discover": "https://mcp.checkr.com/customer/"
            }
        }
    },
    "circleci": {
        "name": "CircleCI",
        "mcp": {
            "url": "https://mcp.circleci.com/v1/mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Personal API token",
                "permissions": "Everything its owner can do in CircleCI: tokens created manually in the web app grant full read and write permissions. Works on the API and on the hosted MCP server.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal API token",
                        "secret": true,
                        "help": "In the CircleCI application open User settings, then Personal API Tokens, and select Create New Token. Copy it at once, it cannot be shown again."
                    }
                ]
            }
        }
    },
    "clerk": {
        "name": "Clerk",
        "mcp": {
            "url": "https://mcp.clerk.com/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Clerk",
                "permissions": "You sign in with the Clerk account you use for the Dashboard and choose the workspace the agent can reach. The server acts as you, so it can do only what your role in that workspace allows, including reading and managing applications, users, Organizations and domains. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.clerk.com/mcp"
            }
        }
    },
    "clickup": {
        "name": "ClickUp",
        "mcp": {
            "url": "https://mcp.clickup.com/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with ClickUp",
                "permissions": "What the signed-in person can already do in ClickUp, in the Workspaces they choose to authorize at sign-in, through any tool the MCP server offers. This sign-in works on the MCP server only.",
                "discover": "https://mcp.clickup.com/mcp",
                "registration": "dynamic"
            }
        }
    },
    "cloudflare": {
        "name": "Cloudflare",
        "mcp": {
            "url": "https://mcp.cloudflare.com/mcp",
            "registration": "client_id_document",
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
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Cloudflare",
                "permissions": "Cloudflare says connecting to its API MCP server redirects you to Cloudflare, where you choose the permissions granted to your agent. The agent can then act on your Cloudflare account within those permissions. This sign-in works on the MCP server only.",
                "discover": "https://mcp.cloudflare.com"
            },
            "api_token": {
                "type": "secret",
                "label": "API token",
                "permissions": "Set by the permissions chosen when the token is created. Cloudflare supports both user tokens and account tokens on its API MCP server. The token acts only within those permissions.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "placeholder": "cfut_...",
                        "help": "Create a Cloudflare API token with the permissions you need (Cloudflare dashboard, API tokens). It is sent as a bearer token. The connection check calls the user token verification request, so use a user token."
                    }
                ]
            }
        }
    },
    "coda": {
        "name": "Coda",
        "mcp": {
            "url": "https://docs.superhuman.com/apis/mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "token": {
                "type": "secret",
                "label": "Personal access token",
                "permissions": "Acts as the account the token was made for, with the access the token was given (the help page says to select the MCP option when generating it).",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "Generate it from your Superhuman Docs account page with the MCP option selected."
                    }
                ]
            }
        }
    },
    "confluence": {
        "name": "Confluence",
        "mcp": {
            "url": "https://mcp.atlassian.com/v2/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "mcp_sign_in"
                },
                {
                    "credential": "mcp_api_token",
                    "send": {
                        "basic": {
                            "username": "{email}",
                            "password": "{token}"
                        }
                    }
                }
            ]
        },
        "credentials": {
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Atlassian",
                "permissions": "What the signed-in person can see and do in Confluence and the other Atlassian products the Rovo MCP server reaches; Atlassian says actions respect the person's existing permissions. This sign-in works on the MCP server only, not on the REST API.",
                "discover": "https://mcp.atlassian.com/v2/mcp"
            },
            "mcp_api_token": {
                "type": "secret",
                "label": "Personal API token (MCP server)",
                "permissions": "What the token's owner can do, limited to the scopes chosen when the token was created. An organization admin must have API token authentication turned on for the Atlassian Rovo MCP server. Sent to the MCP server only.",
                "fields": [
                    {
                        "id": "email",
                        "label": "Atlassian account email",
                        "placeholder": "you@example.com",
                        "help": "The email address of the Atlassian account that owns the token."
                    },
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Create one at id.atlassian.com/manage/api-tokens, with the scopes the agent needs."
                    }
                ]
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
        ]
    },
    "contentful": {
        "name": "Contentful",
        "mcp": {
            "url": "https://mcp.contentful.com/mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Contentful",
                "permissions": "What the signed-in person can already do in Contentful. This sign-in works on the MCP server only.",
                "discover": "https://mcp.contentful.com/mcp"
            }
        }
    },
    "datadog": {
        "name": "Datadog",
        "mcp": {
            "url": "https://mcp.{site}/v1/mcp",
            "accepts": [
                {
                    "credential": "sign_in"
                },
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Datadog",
                "permissions": "Whatever the Datadog user who signs in can do through the MCP server. Datadog says the server forwards the signed-in user's credentials. This sign-in works on the MCP server only.",
                "discover": "https://mcp.{site}/v1/mcp"
            },
            "access_token": {
                "type": "secret",
                "label": "Personal or Service Access Token",
                "permissions": "The access of the token itself: a personal access token acts as its user, a service access token as its service account, limited to the scopes chosen when it was created. Datadog says an AI client's OAuth application scopes do not apply to token connections. This token works on the MCP server only.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "In Datadog, create a personal access token (for yourself) or a service access token (for a shared or automated workflow, from a service account), select only the scopes the agent needs, and set an expiration date."
                    }
                ]
            }
        },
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
        ]
    },
    "digitalocean": {
        "name": "DigitalOcean",
        "mcp": {
            "url": "https://mcp.digitalocean.com/mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "token": {
                "type": "secret",
                "label": "Personal access token",
                "permissions": "Lets the holder do what the token's scopes allow on the account or team it was made for, up to full read and write access to every team resource. The token page says tokens function like passwords.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true
                    }
                ]
            }
        }
    },
    "docusign": {
        "name": "Docusign eSignature",
        "mcp": {
            "url": "https://{environment.mcp}/mcp",
            "accepts": [
                {
                    "credential": "oauth_app"
                }
            ]
        },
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
        ]
    },
    "dropbox": {
        "name": "Dropbox",
        "mcp": {
            "url": "https://mcp.dropbox.com/mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Dropbox",
                "permissions": "The files, sharing links, file requests and Paper docs the signed-in person can already reach in Dropbox, read and changed through the MCP tools. Dropbox says the server acts through the authenticated account. This sign-in works on the MCP server only. A Dropbox admin may restrict which apps people can register or connect.",
                "discover": "https://mcp.dropbox.com/mcp",
                "token_url": "https://api.dropboxapi.com/oauth2/token",
                "client": {
                    "setup": [
                        "In the Dropbox App Console (dropbox.com/developers/apps), create an app with Scoped access and Full Dropbox access.",
                        "Enable the file, sharing, account and file request permissions.",
                        "Add this as a redirect URI in the app's OAuth 2 settings: {redirect_url}",
                        "Copy the app key and app secret into the boxes below. If you add a scope later, reconnect to the server."
                    ]
                }
            }
        }
    },
    "figma": {
        "name": "Figma",
        "mcp": {
            "url": "https://{version.mcp}/mcp",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Figma",
                "permissions": "The Figma files the signed-in person can already open, read and, where their seat and file access allow, changed through the MCP tools. This sign-in works on the MCP server only, not on the API. Figma says only clients listed in its MCP catalog can connect to the server, so Figma may refuse this sign-in for a client it has not listed.",
                "discover": "https://{version.mcp}/mcp",
                "client": {
                    "setup": [
                        "Figma's MCP server accepts only apps listed in the Figma MCP catalog. Enter the client ID of an app Figma has listed."
                    ]
                }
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
        ]
    },
    "freshdesk": {
        "name": "Freshdesk",
        "mcp": {
            "url": "https://{subdomain}.freshdesk.com/mcp",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "{token}"
                    }
                }
            ]
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Freshdesk API key",
                "permissions": "Everything the key's owner can do in Freshdesk through the MCP server: Freshdesk says actions performed through MCP inherit the permissions of the API key, that the server has no authorization layer of its own, and that only users with the administrator or agent role can use it. A key belonging to a limited role restricts the tools accordingly.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Your personal API key, shown below the change-password section of your profile settings in the Freshdesk support portal."
                    }
                ]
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
        ]
    },
    "front": {
        "name": "Front",
        "mcp": {
            "url": "https://mcp.frontapp.com/mcp",
            "registration": "preregistered",
            "accepts": [
                {
                    "credential": "mcp_oauth"
                }
            ]
        },
        "credentials": {
            "mcp_oauth": {
                "type": "oauth",
                "label": "Sign in with Front, using your own Front app (MCP server)",
                "permissions": "What the signed-in teammate's Front role allows, limited by the read, write and send scopes of the app. This sign-in works on the MCP server only.",
                "authorization_url": "https://app.frontapp.com/oauth/authorize",
                "token_url": "https://app.frontapp.com/oauth/token",
                "client_auth": "client_secret_basic",
                "scopes": [
                    "feature:mcp"
                ],
                "client": {
                    "setup": [
                        "In Front, open Settings, then Company, then Developer, and create an app.",
                        "Add the Front MCP feature to the app and note its client ID and client secret.",
                        "Add this redirect URL: {redirect_url}",
                        "Request only the resource permissions the use needs.",
                        "Copy the client ID and client secret into the boxes below."
                    ]
                }
            }
        }
    },
    "github": {
        "name": "GitHub",
        "mcp": {
            "url": "https://api.githubcopilot.com/mcp/",
            "registration": "preregistered",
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
            ]
        },
        "credentials": {
            "token": {
                "type": "secret",
                "label": "Personal access token",
                "permissions": "Chosen when the token is created. A fine-grained token lists the repositories it can reach and read or write access for each area.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "placeholder": "github_pat_...",
                        "help": "Create a fine-grained token at github.com/settings/personal-access-tokens."
                    }
                ]
            },
            "app": {
                "type": "oauth",
                "label": "Sign in with your GitHub App",
                "permissions": "Set on the GitHub App itself, not requested at sign-in. The person signing in can only grant what both they and the app are allowed to do.",
                "authorization_url": "https://github.com/login/oauth/authorize",
                "token_url": "https://github.com/login/oauth/access_token",
                "scopes": [],
                "client": {
                    "setup": [
                        "Register a GitHub App at github.com/settings/apps/new.",
                        "Set its callback URL to: {redirect_url}",
                        "Choose the repository and account permissions the agent should have.",
                        "Generate a client secret, then copy the client ID and secret into the boxes below."
                    ]
                },
                "refresh": {
                    "rotates": true
                }
            }
        }
    },
    "gitlab": {
        "name": "GitLab",
        "mcp": {
            "url": "https://{host}/api/v4/mcp",
            "accepts": [
                {
                    "credential": "sign_in"
                },
                {
                    "credential": "fine_grained_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with GitLab",
                "permissions": "Read and write access to the GitLab MCP server's tools as the person who signs in (GitLab's mcp scope). Each tool still checks that person's own project and group permissions when it is called. This sign-in is used on the MCP server only.",
                "discover": "https://{host}/api/v4/mcp"
            },
            "fine_grained_token": {
                "type": "secret",
                "label": "Fine-grained personal access token",
                "permissions": "Only the resources and permissions chosen when the token was created, and only where its owner is allowed to act. The MCP server takes it only if it has the MCP tool resource with the Execute permission.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Fine-grained personal access token",
                        "secret": true,
                        "help": "In GitLab, select your avatar, then Edit profile, then Access > Personal access tokens, and from Generate token choose Fine-grained token. For the MCP server add the MCP tool resource with Execute. For the API add the User resource with Read, which the connection check (GET /user) needs. Then add each resource the agent should reach; MCP tools need those permissions too. Save the token: GitLab does not show it again after you leave the page."
                    }
                ]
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
        ]
    },
    "gmail": {
        "name": "Gmail",
        "mcp": {
            "url": "https://gmailmcp.googleapis.com/mcp/v1",
            "registration": "preregistered",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with your Google Cloud OAuth client",
                "permissions": "Whatever the Google account that signs in has allowed, among the Gmail scopes the server lists: read, compose, modify (read, write and send mail, but not permanent deletion) and, for create_filter only, basic settings. Gmail classes readonly, compose and modify as restricted scopes. This sign-in works on the MCP server only.",
                "discover": "https://gmailmcp.googleapis.com/mcp/v1",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "Open the Google Cloud console and select or create a project.",
                        "Enable the Gmail API (gmail.googleapis.com) and the Gmail MCP API (gmailmcp.googleapis.com).",
                        "Under Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). Name the app \"Gmail MCP Server\". If the audience is External, add yourself as a test user.",
                        "Under Data Access, add the scopes gmail.readonly, gmail.compose and gmail.modify, and gmail.settings.basic if the agent should create filters.",
                        "Under Clients choose Create Client, select the Web application type, and select \"Use this client for an AI-powered agent\".",
                        "Add this authorized redirect URI: {redirect_url}",
                        "Copy the client ID and secret into the boxes below."
                    ]
                }
            }
        }
    },
    "gong": {
        "name": "Gong",
        "mcp": {
            "url": "https://mcp.gong.io/mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Gong",
                "permissions": "Lets the agent use the Gong MCP server as the person who signs in: find calls, read call transcripts and get AI-generated insights about accounts, deals and contacts. Gong says the server is read-only. With personal access it sees only what that person may view in Gong; with shared access it sees all the company's Gong data, through fewer tools.",
                "discover": "https://mcp.gong.io/mcp"
            }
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
        ]
    },
    "google-calendar": {
        "name": "Google Calendar",
        "mcp": {
            "url": "https://calendarmcp.googleapis.com/mcp/v1",
            "registration": "preregistered",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Google, using your own OAuth client",
                "permissions": "Through the Calendar MCP server, as the person who signs in: list their calendars, read their events and availability, and create, change, answer and (on the main endpoint) delete events. Google's configuration page asks for four scopes: calendar.calendarlist.readonly, calendar.events.freebusy, calendar.events.readonly and calendar.events. This sign-in works on the MCP server only.",
                "discover": "https://calendarmcp.googleapis.com/mcp/v1",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "In Google Cloud, create or choose a project, and enable the Google Calendar API and the Calendar MCP API.",
                        "In Google Auth Platform, configure the OAuth consent screen, set the audience to Internal, or to External with test users added, and under Data Access add the scopes calendar.calendarlist.readonly, calendar.events.freebusy, calendar.events.readonly and calendar.events (each under https://www.googleapis.com/auth/).",
                        "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}",
                        "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."
                    ]
                }
            }
        }
    },
    "google-chat": {
        "name": "Google Chat",
        "mcp": {
            "url": "https://chatmcp.googleapis.com/mcp/v1",
            "registration": "preregistered",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with your Google Cloud OAuth client",
                "permissions": "Through the Chat MCP server, as the person who signs in: list and search their conversations, read messages and members, send messages, mark conversations read or unread and change their notification settings, within the scopes granted (chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly, chat.messages.create, chat.users.readstate, chat.users.spacesettings). This sign-in works on the MCP server only.",
                "discover": "https://chatmcp.googleapis.com/mcp/v1",
                "registration": "pre_registered",
                "client": {
                    "setup": [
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
            }
        }
    },
    "google-docs": {
        "name": "Google Docs",
        "mcp": {
            "url": "https://docsmcp.googleapis.com/mcp/v1",
            "registration": "preregistered",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Google, using your own OAuth client",
                "permissions": "Through the Docs MCP server, as the person who signs in: read a document and update it (the server has two tools, read_doc and update_doc). Google's configuration page asks for four scopes: drive.readonly, drive.file, documents.readonly and documents. This sign-in works on the MCP server only.",
                "discover": "https://docsmcp.googleapis.com/mcp/v1",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "In Google Cloud, create or choose a project, and enable the Google Docs API (docs.googleapis.com) and the Docs MCP API (docsmcp.googleapis.com).",
                        "In Google Auth Platform, create the OAuth consent screen (Google's example app name is Docs MCP Server), set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly, drive.file, documents.readonly and documents (each under https://www.googleapis.com/auth/).",
                        "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}",
                        "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."
                    ]
                }
            }
        }
    },
    "google-drive": {
        "name": "Google Drive",
        "mcp": {
            "url": "https://drivemcp.googleapis.com/mcp/v1",
            "registration": "preregistered",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Google, using your own OAuth client",
                "permissions": "Through the Drive MCP server, as the person who signs in: search, read, download, create, copy, update and trash files, read their permissions and revisions, and list shared drives. Google's configuration page asks for two scopes: drive.readonly and drive.file (files the app creates or opens). The server's own metadata also lists the full drive scope. This sign-in works on the MCP server only.",
                "discover": "https://drivemcp.googleapis.com/mcp/v1",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "In Google Cloud, create or choose a project, and enable the Google Drive API (drive.googleapis.com) and the Drive MCP API (drivemcp.googleapis.com).",
                        "In Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). Name the app \"Drive MCP Server\", set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly and drive.file (each under https://www.googleapis.com/auth/).",
                        "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}",
                        "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."
                    ]
                }
            }
        }
    },
    "google-sheets": {
        "name": "Google Sheets",
        "mcp": {
            "url": "https://sheetsmcp.googleapis.com/mcp/v1",
            "registration": "preregistered",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Google, using your own OAuth client",
                "permissions": "Through the Sheets MCP server, as the person who signs in: read spreadsheet values and structure, write values and formulas, append rows, insert rows or columns, clear ranges, copy a sheet to another spreadsheet and apply batch changes. Google's configuration page asks for four scopes: drive.readonly, drive.file, spreadsheets.readonly and spreadsheets. This sign-in works on the MCP server only.",
                "discover": "https://sheetsmcp.googleapis.com/mcp/v1",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "In Google Cloud, create or choose a project, and enable the Google Sheets API (sheets.googleapis.com) and the Sheets MCP API (sheetsmcp.googleapis.com).",
                        "In Google Auth Platform, create the OAuth consent screen (Google's example app name is Sheets MCP Server), set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly, drive.file, spreadsheets.readonly and spreadsheets (each under https://www.googleapis.com/auth/).",
                        "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}",
                        "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."
                    ]
                }
            }
        }
    },
    "google-tasks": {
        "name": "Google Tasks",
        "mcp": {
            "url": "https://tasksmcp.googleapis.com/mcp/v1",
            "registration": "preregistered",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with your Google Cloud OAuth client",
                "permissions": "Whatever the Google account that signs in has allowed, among the two Tasks scopes the server lists: view tasks (tasks.readonly) and create, edit, organize and delete all tasks (tasks). This sign-in works on the MCP server only.",
                "discover": "https://tasksmcp.googleapis.com/mcp/v1",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "In the Google Cloud console, go to Google Auth Platform, then Clients, then Create Client.",
                        "Select Web application as the application type and enter a name.",
                        "Under Authorized redirect URIs choose Add URI and add this address: {redirect_url}",
                        "Check that \"Use this client for an AI-powered agent\" is selected.",
                        "Choose Create and copy the client ID and client secret into the boxes below."
                    ]
                }
            }
        }
    },
    "helpscout": {
        "name": "Help Scout",
        "mcp": {
            "url": "https://mcp.helpscout.net/mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "mcp_oauth"
                }
            ]
        },
        "credentials": {
            "mcp_oauth": {
                "type": "oauth_discovered",
                "label": "Sign in with Help Scout (MCP server)",
                "permissions": "What the signed-in Help Scout user can view: the connector acts as that user, and Help Scout says it is read-only.",
                "discover": "https://mcp.helpscout.net/mcp",
                "registration": "dynamic"
            }
        }
    },
    "hubspot": {
        "name": "HubSpot",
        "mcp": {
            "url": "https://mcp.hubspot.com",
            "registration": "preregistered",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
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
            }
        }
    },
    "incidentio": {
        "name": "incident.io",
        "mcp": {
            "url": "https://mcp.incident.io/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                },
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with incident.io",
                "permissions": "What the signed-in person can see and do in incident.io. Actions are attributed to that person's own user. The connection lasts 28 days, then must be approved again.",
                "discover": "https://mcp.incident.io/mcp"
            },
            "api_key": {
                "type": "secret",
                "label": "API key",
                "permissions": "What the key was given when it was created in incident.io: permissions are chosen at creation and cannot be changed later. The key acts as a service actor and works until it is deleted.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "Create one under Settings, then API keys, in incident.io. The token is shown only once."
                    }
                ]
            }
        }
    },
    "intercom": {
        "name": "Intercom",
        "mcp": {
            "url": "https://{region.mcp}/mcp",
            "accepts": [
                {
                    "credential": "sign_in"
                },
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Intercom",
                "permissions": "What Intercom's consent page lists: view conversations and add internal notes to them, view contacts and companies, view, create and update articles, view Fin audiences, and use Fin Operator. You act as the teammate who signs in. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://{region.mcp}/mcp"
            },
            "access_token": {
                "type": "secret",
                "label": "Access token",
                "permissions": "The permissions selected for the Intercom app the token belongs to, in the workspace where that app is installed. The token is issued to the teammate who installed the app or last regenerated the token, and it reaches only the conversations that teammate can access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Access token",
                        "secret": true,
                        "help": "In the Developer Hub (app.intercom.com/a/apps/_/developer-hub), open your app, then Configure, then Authentication, and copy the Access Token. Intercom says to treat it like a password and not to give it to a third party."
                    }
                ]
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
        ]
    },
    "jira": {
        "name": "Jira",
        "mcp": {
            "url": "https://mcp.atlassian.com/v2/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "mcp_sign_in"
                },
                {
                    "credential": "mcp_api_token",
                    "send": {
                        "basic": {
                            "username": "{email}",
                            "password": "{token}"
                        }
                    }
                },
                {
                    "credential": "service_account_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Atlassian",
                "permissions": "What the signed-in person can see and do in Jira and the other Atlassian products the Rovo MCP server reaches; Atlassian says actions respect the person's existing permissions. This sign-in works on the MCP server only, not on the REST API.",
                "discover": "https://mcp.atlassian.com/v2/mcp"
            },
            "mcp_api_token": {
                "type": "secret",
                "label": "Personal API token (MCP server)",
                "permissions": "What the token's owner can do, limited to the scopes chosen when the token was created. An organization admin must have API token authentication turned on for the Atlassian Rovo MCP server. Sent to the MCP server only.",
                "fields": [
                    {
                        "id": "email",
                        "label": "Atlassian account email",
                        "placeholder": "you@example.com",
                        "help": "The email address of the Atlassian account that owns the token."
                    },
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Create one at id.atlassian.com/manage/api-tokens, with the scopes the agent needs."
                    }
                ]
            },
            "service_account_key": {
                "type": "secret",
                "label": "Service account API key (MCP server)",
                "permissions": "What the service account can do, limited to the scopes chosen when the key was created. Atlassian says the key should include read:me and read:account, or the server cannot identify the account or find its sites.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Service account API key",
                        "secret": true,
                        "help": "An Atlassian admin creates a service account and generates an API key with the required scopes."
                    }
                ]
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
        ]
    },
    "jotform": {
        "name": "Jotform",
        "mcp": {
            "url": "https://mcp.jotform.com",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Jotform",
                "permissions": "What you approve on Jotform's consent screen: access to your forms and submissions for the assistant you connect, governed by scopes. Protected health information is reachable only on a HIPAA-enabled plan, and only when the scopes granted include it. You can review or end each connection in your account under Connected Apps, Jotform MCP, Clients.",
                "discover": "https://mcp.jotform.com"
            }
        }
    },
    "klaviyo": {
        "name": "Klaviyo",
        "mcp": {
            "url": "https://mcp.klaviyo.com/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Klaviyo",
                "permissions": "What the signed-in person can see and do in Klaviyo. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.klaviyo.com/mcp",
                "registration": "dynamic"
            }
        }
    },
    "launchdarkly": {
        "name": "LaunchDarkly",
        "mcp": {
            "url": "https://mcp.launchdarkly.com/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with LaunchDarkly",
                "permissions": "Acts in your LaunchDarkly account as you, through the hosted MCP server, with whatever your member role allows. LaunchDarkly says the toolsets and writes options only narrow which tools your AI client sees and do not limit what the connection can do; use a limited member role for that. The pass lasts two hours and is renewed for you; you re-authorize every 90 days. It works on the MCP server only.",
                "discover": "https://mcp.launchdarkly.com/mcp"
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
        ]
    },
    "linear": {
        "name": "Linear",
        "mcp": {
            "url": "https://mcp.linear.app/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                },
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Linear",
                "permissions": "What the signed-in person can see and do in Linear. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.linear.app/mcp"
            },
            "api_key": {
                "type": "secret",
                "label": "Personal API key",
                "permissions": "Everything the key's owner can do in Linear, unless the key was created with narrower access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal API key",
                        "secret": true,
                        "placeholder": "lin_api_...",
                        "help": "Create one in Linear's settings."
                    }
                ]
            }
        }
    },
    "mattermost": {
        "name": "Mattermost",
        "mcp": {
            "url": "https://{host}/plugins/mattermost-ai/mcp-server/mcp",
            "accepts": [
                {
                    "credential": "sign_in"
                },
                {
                    "credential": "personal_access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Mattermost",
                "permissions": "What the person who signs in can do in Mattermost, through the MCP server's tools. Channel, team and role permissions apply to every call. This sign-in is used on the MCP server only.",
                "discover": "https://{host}/plugins/mattermost-ai/mcp-server/mcp"
            },
            "personal_access_token": {
                "type": "secret",
                "label": "Personal access token",
                "permissions": "Everything the Mattermost account it belongs to can do through the REST API and the MCP server, until it is revoked. A token made for a System Admin account has System Admin privileges.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "help": "A System Admin first enables personal access tokens in System Console > Integrations > Integration Management; by default only System Admins may create them. Sign in as the account the agent should act as, go to Profile > Security > Personal Access Tokens, select Create Token, enter a description and select Save. Copy the token now: Mattermost does not show it again. A bot account's access token, copied when the bot is created under Integrations > Bot Accounts, works the same way."
                    }
                ]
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
        ]
    },
    "miro": {
        "name": "Miro",
        "mcp": {
            "url": "https://mcp.miro.com/",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Miro",
                "permissions": "The boards the signed-in person can open in the team they choose during sign-in. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.miro.com/",
                "registration": "dynamic"
            }
        }
    },
    "mixpanel": {
        "name": "Mixpanel",
        "mcp": {
            "url": "https://{region.mcp}/mcp",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Mixpanel",
                "permissions": "What the signed-in person can see and do in Mixpanel through the MCP server. Users sign in through a browser with their Mixpanel credentials.",
                "discover": "https://{region.mcp}/mcp"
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
        ]
    },
    "monday": {
        "name": "monday.com",
        "mcp": {
            "url": "https://mcp.monday.com/mcp",
            "registration": "client_id_document",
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
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with monday.com",
                "permissions": "What the signed-in person can see and do in monday.com, narrowed to the permissions they approve on the consent screen. This sign-in is documented for the MCP server only.",
                "discover": "https://mcp.monday.com/mcp"
            },
            "api_token": {
                "type": "secret",
                "label": "Personal API token",
                "permissions": "Everything the token's owner can do in monday.com.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal API token",
                        "secret": true,
                        "help": "In monday.com, click your profile picture, choose Developers, then API token and Show. Account admins can also use Administration, Connections, Personal API token."
                    }
                ]
            }
        }
    },
    "netlify": {
        "name": "Netlify",
        "mcp": {
            "url": "https://mcp.netlify.com/mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Netlify",
                "permissions": "What the signed-in person can see and do in Netlify through the MCP server. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.netlify.com/mcp"
            }
        }
    },
    "notion": {
        "name": "Notion",
        "mcp": {
            "url": "https://mcp.notion.com/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Notion",
                "permissions": "The pages and databases the signed-in person chooses to share. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.notion.com/mcp"
            }
        }
    },
    "paddle": {
        "name": "Paddle",
        "mcp": {
            "url": "https://mcp.paddle.com/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ]
        },
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Paddle API key",
                "permissions": "Only the permissions chosen when the key was created; a request without the permission it needs is refused with 403. Paddle recommends the minimum the integration needs. A key belongs to either a live or a sandbox account and works only there. Creating a webhook destination needs notification_setting.write.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "placeholder": "pdl_live_apikey_...",
                        "help": "In Paddle, open My account > Settings > Authentication, choose the API keys tab and New API key. The key is shown once. A sandbox account has its own keys and its own addresses; this entry covers live."
                    }
                ]
            }
        }
    },
    "pagerduty": {
        "name": "PagerDuty",
        "mcp": {
            "url": "https://mcp.{host}/mcp",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with PagerDuty",
                "permissions": "Whatever the PagerDuty user who signs in can do: PagerDuty says agents act with the permissions of that user. Scopes are those of the OAuth app registered in PagerDuty. This sign-in works on the MCP server only.",
                "discover": "https://mcp.{host}/mcp",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "Register an OAuth app in PagerDuty, following PagerDuty's OAuth Functionality page.",
                        "Add this redirect URL to the app: {redirect_url}",
                        "Choose the scopes the agent needs. To use the ai-agents tool group, include pd_advance.write (Scoped OAuth), or enable write access (Classic User OAuth).",
                        "Copy the app's client ID and client secret into the boxes below."
                    ]
                }
            }
        },
        "settings": [
            {
                "id": "host",
                "label": "PagerDuty service region",
                "placeholder": "pagerduty.com",
                "help": "Enter pagerduty.com if your PagerDuty account is in the US service region, or eu.pagerduty.com if it is in the EU service region. EU-based accounts have eu in their web address, such as your-subdomain.eu.pagerduty.com.",
                "host": {
                    "suffixes": [
                        "pagerduty.com",
                        "eu.pagerduty.com"
                    ]
                }
            }
        ]
    },
    "persona": {
        "name": "Persona",
        "mcp": {
            "url": "https://docs.withpersona.com/_mcp/server",
            "registration": "client_id_document",
            "accepts": []
        },
        "credentials": {}
    },
    "pipedrive": {
        "name": "Pipedrive",
        "mcp": {
            "url": "https://mcp.pipedrive.ai/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "mcp_login"
                }
            ]
        },
        "credentials": {
            "mcp_login": {
                "type": "oauth_discovered",
                "label": "Sign in to Pipedrive",
                "discover": "https://mcp.pipedrive.ai/mcp",
                "permissions": "Whatever the Pipedrive user who signs in is allowed to do: the support page says access follows the user's existing permissions in Pipedrive."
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
        ]
    },
    "polar": {
        "name": "Polar",
        "mcp": {
            "url": "https://mcp.polar.sh/mcp/polar-mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "sign_in"
                },
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Polar",
                "permissions": "What the signed-in person authorizes for one Polar organization, within the scopes the server asks for. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.polar.sh/mcp/polar-mcp"
            },
            "access_token": {
                "type": "secret",
                "label": "Organization access token",
                "permissions": "Only the scopes chosen when the token was created, on one organization. Creating or deleting a webhook endpoint needs the webhooks:write scope; the connection check needs organizations:read. A token belongs to either production or the sandbox and works only there.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Organization access token",
                        "secret": true,
                        "placeholder": "polar_oat_...",
                        "help": "Create one in your organization's settings in Polar. A sandbox token is separate from a production token; this entry covers production."
                    }
                ]
            }
        }
    },
    "posthog": {
        "name": "PostHog",
        "mcp": {
            "url": "https://mcp.posthog.com/mcp",
            "registration": "client_id_document",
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
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Personal API key",
                "permissions": "Whatever the scopes chosen when the key was created allow, for its owner's account (the MCP Server preset limits it to the tools of the MCP server and one project).",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal API key",
                        "secret": true,
                        "help": "Create one under Personal API keys in your PostHog account settings, choosing only the scopes you need (the MCP Server preset for the MCP server). The value is shown once. Needs the user:read scope for the connection check."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "region",
                "label": "PostHog Cloud region",
                "placeholder": "us",
                "help": "Enter us for US Cloud (us.posthog.com) or eu for EU Cloud (eu.posthog.com). Self-hosted installations are not covered.",
                "pattern": "^(us|eu)$"
            }
        ]
    },
    "render": {
        "name": "Render",
        "mcp": {
            "url": "https://mcp.render.com/mcp",
            "registration": "preregistered",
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
        "credentials": {
            "api_key": {
                "type": "secret",
                "label": "Render API key",
                "permissions": "Lets the holder call the Render API and its MCP server within the one workspace the key was created for, with the permissions chosen when it was created (a classic key carries the creator's full member-role permissions in every workspace they belong to).",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "help": "In the Render Dashboard open Account Settings and choose Create API key; the full key is shown only once."
                    }
                ]
            }
        }
    },
    "resend": {
        "name": "Resend",
        "mcp": {
            "url": "https://mcp.resend.com/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                },
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Resend",
                "permissions": "Whatever the Resend account you sign in to allows through the hosted MCP server. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.resend.com/mcp"
            },
            "api_key": {
                "type": "secret",
                "label": "Resend API key",
                "permissions": "A key with full access can manage everything on the account (emails, domains, contacts, webhooks and more); a key limited to sending can only send email. Resend's MCP page says the hosted server also accepts a key as a bearer token.",
                "fields": [
                    {
                        "id": "key",
                        "label": "API key",
                        "secret": true,
                        "placeholder": "re_...",
                        "help": "Create a key under API Keys in the Resend dashboard. Listing domains, which the connection check does, needs a key that is not limited to sending."
                    }
                ]
            }
        }
    },
    "salesforce": {
        "name": "Salesforce",
        "mcp": {
            "url": "https://api.salesforce.com/platform/mcp/v1/d/{my_domain}/platform/sobject-all",
            "accepts": [
                {
                    "credential": "app"
                }
            ]
        },
        "credentials": {
            "app": {
                "type": "oauth",
                "label": "Sign in with your external client app",
                "permissions": "What the signed-in Salesforce user can already see and change, limited by the app's OAuth scopes (Access MCP servers, and Perform requests at any time for renewal). Salesforce applies the user's field-level security, object permissions and sharing rules to every tool call.",
                "authorization_url": "https://{my_domain}.my.salesforce.com/services/oauth2/authorize",
                "token_url": "https://{my_domain}.my.salesforce.com/services/oauth2/token",
                "scopes": [
                    "mcp_api",
                    "refresh_token"
                ],
                "client": {
                    "setup": [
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
            }
        },
        "settings": [
            {
                "id": "my_domain",
                "label": "My Domain name",
                "placeholder": "mycompany",
                "help": "The first part of your org's My Domain address. If your org is at mycompany.my.salesforce.com, enter mycompany. In Setup, search for My Domain to see it.",
                "pattern": "^[a-zA-Z0-9][a-zA-Z0-9-]*$"
            }
        ]
    },
    "sanity": {
        "name": "Sanity",
        "mcp": {
            "url": "https://mcp.sanity.io",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "sign_in"
                },
                {
                    "credential": "token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Sanity",
                "permissions": "What the signed-in person can already do in Sanity. This sign-in works on the MCP server only.",
                "discover": "https://mcp.sanity.io"
            },
            "token": {
                "type": "secret",
                "label": "Sanity API token",
                "permissions": "What the roles given to the token allow. A robot token acts for one project or, if organization-wide, for several; a personal token has the full access of the person who made it. On the MCP server, tool calls are limited to the token's role and permissions. Creating a webhook needs the token's webhooks create permission, and deleting one the delete permission.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API token",
                        "secret": true,
                        "help": "Create a robot token in the project's API settings at sanity.io/manage, with a role that can manage webhooks if you want triggers set up for you."
                    }
                ]
            }
        },
        "settings": [
            {
                "id": "project_id",
                "label": "Sanity project ID",
                "placeholder": "abc123xy",
                "help": "The ID of the Sanity project, shown in the project's settings at sanity.io/manage. Webhooks are created per project, at an address that starts with this ID.",
                "pattern": "^[A-Za-z0-9-]+$"
            }
        ]
    },
    "sentry": {
        "name": "Sentry",
        "mcp": {
            "url": "https://mcp.sentry.dev/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Sentry",
                "permissions": "What you approve on the consent screen: your Sentry account, reached through the MCP server, limited to the skills (groups of tools: inspect, seer, triage, project-management) you choose there. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.sentry.dev/mcp"
            }
        }
    },
    "slack": {
        "name": "Slack",
        "mcp": {
            "url": "https://mcp.slack.com/mcp",
            "registration": "preregistered",
            "accepts": [
                {
                    "credential": "app"
                }
            ]
        },
        "credentials": {
            "app": {
                "type": "oauth",
                "label": "Sign in with your Slack app",
                "permissions": "Acts as the person who signs in: it sees the channels, conversations, users and files that person can see, and what it writes appears as written by them. It is limited to the scopes listed in the setup steps: searching messages, files, users and channels; reading channel, group and direct message history; sending messages; listing and creating conversations and listing their members; adding and reading reactions; reading and writing canvases and lists; reading and uploading files; reading user profiles and email addresses; listing custom emoji. The same pass works on the MCP server and on the Web API, where it can call only the methods those scopes cover. A workspace admin can approve and manage the app's use of MCP.",
                "authorization_url": "https://slack.com/oauth/v2_user/authorize",
                "token_url": "https://slack.com/api/oauth.v2.user.access",
                "scopes": [
                    "canvases:read",
                    "canvases:write",
                    "channels:history",
                    "channels:read",
                    "channels:write",
                    "chat:write",
                    "emoji:read",
                    "files:read",
                    "files:write",
                    "groups:history",
                    "groups:read",
                    "groups:write",
                    "im:history",
                    "im:read",
                    "im:write",
                    "lists:read",
                    "lists:write",
                    "mpim:history",
                    "mpim:read",
                    "mpim:write",
                    "reactions:read",
                    "reactions:write",
                    "search:read.files",
                    "search:read.im",
                    "search:read.mpim",
                    "search:read.private",
                    "search:read.public",
                    "search:read.users",
                    "users:read",
                    "users:read.email"
                ],
                "scope_separator": ",",
                "client": {
                    "setup": [
                        "Create a Slack app at api.slack.com/apps, or open one you already have. Slack lets only internal apps and apps published in the Slack Marketplace use its MCP server.",
                        "In the app's settings, open Agents in the sidebar and switch on Slack Model Context Protocol (MCP) Server.",
                        "Open OAuth & Permissions and, under Redirect URLs, add this address and save: {redirect_url}",
                        "On the same page, under Scopes, add these as user scopes: canvases:read, canvases:write, channels:history, channels:read, channels:write, chat:write, emoji:read, files:read, files:write, groups:history, groups:read, groups:write, im:history, im:read, im:write, lists:read, lists:write, mpim:history, mpim:read, mpim:write, reactions:read, reactions:write, search:read.files, search:read.im, search:read.mpim, search:read.private, search:read.public, search:read.users, users:read, users:read.email.",
                        "Open Basic Information and, under App Credentials, copy the Client ID and Client Secret into the boxes below."
                    ]
                },
                "refresh": {
                    "rotates": true
                }
            }
        }
    },
    "smartsheet": {
        "name": "Smartsheet",
        "mcp": {
            "url": "https://mcp.smartsheet.com",
            "accepts": [
                {
                    "credential": "api_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "api_token": {
                "type": "secret",
                "label": "Smartsheet API access token",
                "permissions": "Act as the Smartsheet user who owns the token, with everything that user can do. Sent as a bearer token to the Smartsheet API and to its MCP server.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API access token",
                        "secret": true,
                        "help": "Generate it in Smartsheet as described at https://help.smartsheet.com/articles/2482389-generate-API-key"
                    }
                ]
            }
        }
    },
    "square": {
        "name": "Square",
        "mcp": {
            "url": "https://mcp.squareup.com/mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Square",
                "permissions": "The Square permissions you approve on Square's sign-in page, for the seller account you sign in to. This sign-in works on the MCP server only, not on the API. Square's hosted server reaches production data only, never the sandbox.",
                "discover": "https://mcp.squareup.com/mcp",
                "registration": "dynamic"
            }
        }
    },
    "stripe": {
        "name": "Stripe",
        "mcp": {
            "url": "https://mcp.stripe.com",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "sign_in"
                },
                {
                    "credential": "agent_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {key}"
                    }
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Stripe",
                "permissions": "What you grant on Stripe's consent page: one or more live mode accounts or sandboxes, with permissions set for each. This sign-in works on the MCP server only, not on the API. Stripe ends the session 14 days after you sign in; after that you sign in again.",
                "discover": "https://mcp.stripe.com"
            },
            "agent_key": {
                "type": "secret",
                "label": "Agent API key",
                "permissions": "Only what was chosen for the key when it was created: no access, read or write for each kind of data. Because the key is tagged as an agent's, Stripe also applies the account's approval rules, which hold sensitive actions such as payouts and refunds for a reviewer.",
                "fields": [
                    {
                        "id": "key",
                        "label": "Agent API key",
                        "secret": true,
                        "placeholder": "rk_live_...",
                        "help": "Create a restricted key at dashboard.stripe.com/apikeys and, when Stripe asks what the key is for, choose \"Authorizing agent access to your account\". A key made in a sandbox reaches test data only."
                    }
                ]
            }
        }
    },
    "supabase": {
        "name": "Supabase",
        "mcp": {
            "url": "https://mcp.supabase.com/mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "sign_in"
                },
                {
                    "credential": "access_token",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Supabase",
                "permissions": "What the signed-in person can see and do in the Supabase organization they choose when they authorize, through the MCP tools. This sign-in works on the MCP server only.",
                "discover": "https://mcp.supabase.com/mcp",
                "registration": "dynamic"
            },
            "access_token": {
                "type": "secret",
                "label": "Personal access token",
                "permissions": "Everything the token's owner can do through the Supabase Management API and the MCP server, unless the token was created with narrower access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Personal access token",
                        "secret": true,
                        "placeholder": "sbp_...",
                        "help": "Create one on the access tokens page of the Supabase dashboard."
                    }
                ]
            }
        }
    },
    "tally": {
        "name": "Tally",
        "mcp": {
            "url": "https://api.tally.so/mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "sign_in"
                },
                {
                    "credential": "api_key",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Tally",
                "permissions": "What the signed-in person can see and do in Tally through the MCP server. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://api.tally.so/mcp"
            },
            "api_key": {
                "type": "secret",
                "label": "API key",
                "permissions": "Everything the key's owner can do in Tally. A key is created in the context of the owner's own user.",
                "fields": [
                    {
                        "id": "token",
                        "label": "API key",
                        "secret": true,
                        "placeholder": "tly-...",
                        "help": "Create one in Tally under Settings, then API keys (tally.so/settings/api-keys). It is shown once."
                    }
                ]
            }
        }
    },
    "todoist": {
        "name": "Todoist",
        "mcp": {
            "url": "https://ai.todoist.net/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Todoist",
                "permissions": "What the signed-in person can see and do in Todoist, through any tool the MCP server offers. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://ai.todoist.net/mcp"
            }
        }
    },
    "typeform": {
        "name": "Typeform",
        "mcp": {
            "url": "https://api.typeform.com/mcp",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Typeform",
                "permissions": "What the signed-in person can see and do in their Typeform accounts through the MCP tools: forms, pages, themes, response insights, automations and contacts. Typeform says the person cannot choose scopes and must grant all of them. This sign-in works on the MCP server only.",
                "discover": "https://api.typeform.com/mcp",
                "registration": "metadata_document"
            }
        }
    },
    "vercel": {
        "name": "Vercel",
        "mcp": {
            "url": "https://mcp.vercel.com",
            "registration": "client_id_document",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with Vercel",
                "permissions": "Vercel says a connection to its MCP server has the same access as your Vercel user account, in the teams you grant it during sign-in. Your existing Vercel permissions still apply. This sign-in works on the MCP server only, not on the API.",
                "discover": "https://mcp.vercel.com"
            }
        }
    },
    "webflow": {
        "name": "Webflow",
        "mcp": {
            "url": "https://mcp.webflow.com/mcp",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "app"
                }
            ]
        },
        "credentials": {
            "app": {
                "type": "oauth",
                "label": "Sign in with your Webflow app",
                "permissions": "Limited to the scopes the app is configured with and the person signing in grants, on the sites or workspaces they authorize.",
                "authorization_url": "https://webflow.com/oauth/authorize",
                "token_url": "https://api.webflow.com/oauth/access_token",
                "scopes": [
                    "sites:read"
                ],
                "client": {
                    "setup": [
                        "Register a Data Client App in your Webflow workspace.",
                        "Set its redirect URI to: {redirect_url}",
                        "Choose the scopes the agent should have.",
                        "Copy the client ID and client secret into the boxes below."
                    ]
                }
            }
        }
    },
    "wordpress": {
        "name": "WordPress.com",
        "mcp": {
            "url": "https://public-api.wordpress.com/wpcom/v2/mcp/v1",
            "registration": "dynamic",
            "accepts": [
                {
                    "credential": "sign_in"
                }
            ]
        },
        "credentials": {
            "sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with WordPress.com",
                "permissions": "What the signed-in person allows when they approve: full access enables all read and write tools, read only disables the write tools. This sign-in works on the MCP server only.",
                "registration": "dynamic",
                "discover": "https://public-api.wordpress.com/wpcom/v2/mcp/v1"
            }
        }
    },
    "x": {
        "name": "X",
        "mcp": {
            "url": "https://api.x.com/mcp",
            "registration": "preregistered",
            "accepts": [
                {
                    "credential": "mcp_sign_in"
                },
                {
                    "credential": "app_bearer",
                    "send": {
                        "header": "Authorization",
                        "value": "Bearer {token}"
                    }
                }
            ]
        },
        "credentials": {
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in with your X app (MCP server)",
                "permissions": "What the signed-in X account can do through the tools the MCP server offers, limited to the scopes the sign-in is granted. X keeps one live grant per app and user, so signing in from a second client with the same app revokes the first client's tokens. This sign-in works on the MCP server only.",
                "discover": "https://api.x.com/mcp",
                "registration": "pre_registered",
                "client": {
                    "setup": [
                        "In the X Developer Console, create an app (or open an existing one).",
                        "In the app's authentication settings, turn on OAuth 2.0.",
                        "Add this callback URL: {redirect_url}",
                        "Copy the app's OAuth 2.0 Client ID (and, for a confidential app, its Client Secret) into the boxes below."
                    ]
                }
            },
            "app_bearer": {
                "type": "secret",
                "label": "App-only Bearer token",
                "permissions": "Read access to publicly available information on X as the app, with no user context. It cannot act as any account. On the MCP server it gives read-only access.",
                "fields": [
                    {
                        "id": "token",
                        "label": "Bearer token",
                        "secret": true,
                        "help": "Generated for your app in the X Developer Console."
                    }
                ]
            }
        }
    },
    "zendesk": {
        "name": "Zendesk",
        "mcp": {
            "url": "https://{subdomain}.zendesk.com/mcp",
            "accepts": [
                {
                    "credential": "mcp_sign_in"
                }
            ]
        },
        "credentials": {
            "mcp_sign_in": {
                "type": "oauth_discovered",
                "label": "Sign in to the Zendesk MCP server (early access)",
                "permissions": "The tools an admin assigned to this connection under External AI in Admin Center, used as the Zendesk user who signs in, and only if that user is among the people the admin gave access to the connection. Zendesk says the tools can search, read and analyze Zendesk data and can create or update objects such as tickets and triggers. The sign-in asks for the read and write scopes the server names. This sign-in is used on the MCP server only.",
                "discover": "https://{subdomain}.zendesk.com/mcp",
                "client": {
                    "setup": [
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
        ]
    },
    "zoom": {
        "name": "Zoom",
        "mcp": {
            "url": "https://{region.mcp}/mcp/zoom/streamable",
            "accepts": [
                {
                    "credential": "oauth_app"
                }
            ]
        },
        "credentials": {
            "oauth_app": {
                "type": "oauth",
                "label": "Sign in with your own Zoom app",
                "permissions": "Access to Zoom as the person who signs in, limited to the scopes added to the app in the Zoom App Marketplace. Zoom's authorization address carries no scope list, so what the app may do is what its Scopes page grants. This sign-in works on both the MCP server and the API.",
                "authorization_url": "https://zoom.us/oauth/authorize",
                "token_url": "https://zoom.us/oauth/token",
                "scopes": [],
                "client_auth": "client_secret_basic",
                "refresh": {
                    "rotates": true
                },
                "client": {
                    "setup": [
                        "In the Zoom App Marketplace, choose Develop, then Build app, choose General app and create it.",
                        "Under Basic Information, open OAuth Information and add {redirect_url} as the OAuth redirect URL.",
                        "Under Scopes, add the scopes for the Zoom tools and API operations the agent will use.",
                        "Copy the app's client ID and client secret into the boxes below."
                    ]
                }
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
        ]
    }
};
