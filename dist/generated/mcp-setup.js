export const mcp_setup = {
    "airtable": {
        "name": "Airtable",
        "url": "https://mcp.airtable.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Airtable"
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
                "label": "Sign in with your Asana MCP app"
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
                "label": "Sign in with Attio"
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
                "label": "Sign in to Bannerbear"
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
                "label": "Sign in to Baserow MCP"
            }
        ]
    },
    "bird": {
        "name": "Bird (MessageBird)",
        "url": "https://mcp.bird.com",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in to Bird MCP"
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
                "label": "Atlassian API token"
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
                "label": "Sign in with your own Box MCP integration"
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
                "label": "Sign in with Cal.com"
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
                "label": "Sign in with Calendly"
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
                "label": "Sign in with Checkr"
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
                "label": "Sign in with Clerk"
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
                "label": "Sign in with ClickUp"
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
                "label": "Sign in with Cloudflare"
            },
            {
                "kind": "header",
                "label": "API token",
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
                "label": "Sign in with Atlassian"
            },
            {
                "kind": "basic",
                "label": "Personal API token (MCP server)"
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
                "label": "Sign in with Contentful"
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
                "label": "Customer.io MCP sign-in"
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
                "label": "Sign in with Datadog"
            },
            {
                "kind": "header",
                "label": "Personal or Service Access Token",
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
                "label": "DeepL account OAuth"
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
                "label": "Sign in to Discourse MCP"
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
                "label": "Sign in with your own Docusign integration key"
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
                "label": "Sign in with Dropbox"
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
                "label": "Dropcontact MCP OAuth"
            },
            {
                "kind": "header",
                "label": "Dropcontact API key",
                "header": "Authorization",
                "format": "bearer"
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
                "label": "Sign in with Figma"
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
                "label": "Sign in to Freshservice"
            },
            {
                "kind": "header",
                "label": "Freshservice individual agent API key",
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
                "label": "Sign in with Front, using your own Front app (MCP server)"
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
                "header": "Authorization",
                "format": "bearer"
            },
            {
                "kind": "oauth",
                "label": "Sign in with your GitHub App"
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
                "label": "Sign in with GitLab"
            },
            {
                "kind": "header",
                "label": "Fine-grained personal access token",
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
                "label": "Sign in with your Google Cloud OAuth client"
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
                "label": "Sign in with Gong"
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
                "label": "Sign in with Google, using your own OAuth client"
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
                "label": "Sign in with your Google Cloud OAuth client"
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
                "label": "Sign in to Cloud Storage MCP"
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
                "label": "Sign in with your Google Cloud OAuth client"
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
                "label": "Sign in with Google, using your own OAuth client"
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
                "label": "Sign in with Google, using your own OAuth client"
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
                "label": "Sign in with Google, using your own OAuth client"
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
                "label": "Sign in to Slides MCP with your own OAuth client"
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
                "label": "Sign in with your Google Cloud OAuth client"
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
                "label": "Sign in to Grafana Cloud MCP"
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
    "helpscout": {
        "name": "Help Scout",
        "url": "https://mcp.helpscout.net/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with Help Scout (MCP server)"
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
    "hubspot": {
        "name": "HubSpot",
        "url": "https://mcp.hubspot.com",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your HubSpot MCP connector"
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
                "label": "Sign in with incident.io"
            },
            {
                "kind": "header",
                "label": "API key",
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
                "label": "Sign in to Insightly CRM MCP"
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
                "label": "Sign in with Intercom"
            },
            {
                "kind": "header",
                "label": "Access token",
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
                "label": "Sign in with Atlassian"
            },
            {
                "kind": "basic",
                "label": "Personal API token (MCP server)"
            },
            {
                "kind": "header",
                "label": "Service account API key (MCP server)",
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
                "label": "Sign in with Jotform"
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
                "label": "Sign in to Kit"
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
                "label": "Sign in with Klaviyo"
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
                "label": "Sign in with LaunchDarkly"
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
                "label": "Sign in to Lemlist MCP"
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
                "label": "Sign in with Linear"
            },
            {
                "kind": "header",
                "label": "Personal API key",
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
                "label": "Sign in to MailerLite"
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
                "label": "Sign in with Mattermost"
            },
            {
                "kind": "header",
                "label": "Personal access token",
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
                "label": "Sign in with Miro"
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
                "label": "Sign in with Mixpanel"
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
                "label": "Sign in with monday.com"
            },
            {
                "kind": "header",
                "label": "Personal API token",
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
                "label": "Sign in with Netlify"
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
                "label": "Sign in to NocoDB MCP"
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
                "label": "Sign in with Notion"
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
                "label": "Sign in with PagerDuty"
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
                "label": "PhantomBuster MCP OAuth"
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
                "label": "Sign in to Pipedrive"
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
                "label": "Sign in with Polar"
            },
            {
                "kind": "header",
                "label": "Organization access token",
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
                "header": "Authorization",
                "format": "bearer"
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
                "label": "Sign in with Resend"
            },
            {
                "kind": "header",
                "label": "Resend API key",
                "header": "Authorization",
                "format": "bearer"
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
                "label": "Sign in to RingEX Phone MCP"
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
                "label": "Sign in with your external client app"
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
                "label": "Sign in with Sanity"
            },
            {
                "kind": "header",
                "label": "Sanity API token",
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
                "label": "Sign in with Sentry"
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
                "label": "Sign in to seven MCP"
            }
        ]
    },
    "slack": {
        "name": "Slack",
        "url": "https://mcp.slack.com/mcp",
        "settings": [],
        "authentication": [
            {
                "kind": "oauth",
                "label": "Sign in with your Slack app"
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
                "header": "Authorization",
                "format": "bearer"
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
                "label": "Sign in with Square"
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
                "label": "Sign in with Stripe"
            },
            {
                "kind": "header",
                "label": "Agent API key",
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
                "label": "Sign in with Supabase"
            },
            {
                "kind": "header",
                "label": "Personal access token",
                "header": "Authorization",
                "format": "bearer"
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
                "label": "Sign in with Tally"
            },
            {
                "kind": "header",
                "label": "API key",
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
                "label": "Sign in with Todoist"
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
                "label": "Sign in with Typeform"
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
                "label": "Sign in to UptimeRobot MCP"
            },
            {
                "kind": "header",
                "label": "UptimeRobot read-only API key",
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
                "label": "Sign in with Vercel"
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
                "label": "Sign in to Webex Messaging MCP"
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
                "label": "Sign in with your Webflow app"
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
                "label": "Sign in with WordPress.com"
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
                "label": "Sign in to Workable"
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
                "label": "Sign in with your X app (MCP server)"
            },
            {
                "kind": "header",
                "label": "App-only Bearer token",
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
                "label": "Sign in to the Zendesk MCP server (early access)"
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
                "label": "Sign in with your own Zoom app"
            }
        ]
    }
};
