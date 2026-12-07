export const mcp_setup = {
    "airtable": {
        "name": "Airtable",
        "url": "https://mcp.airtable.com/mcp",
        "settings": []
    },
    "asana": {
        "name": "Asana",
        "url": "https://mcp.asana.com/v2/mcp",
        "settings": []
    },
    "attio": {
        "name": "Attio",
        "url": "https://mcp.attio.com/mcp",
        "settings": []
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
        ]
    },
    "baserow": {
        "name": "Baserow",
        "url": "https://api.baserow.io/mcp",
        "settings": []
    },
    "bitbucket": {
        "name": "Bitbucket Cloud",
        "url": "https://mcp.atlassian.com/v2/mcp",
        "settings": []
    },
    "bitly": {
        "name": "Bitly",
        "url": "https://api-ssl.bitly.com/v4/mcp",
        "settings": []
    },
    "box": {
        "name": "Box",
        "url": "https://mcp.box.com",
        "settings": []
    },
    "brevo": {
        "name": "Brevo",
        "url": "https://mcp.brevo.com/v1/brevo/mcp",
        "settings": []
    },
    "calcom": {
        "name": "Cal.com",
        "url": "https://mcp.cal.com/mcp",
        "settings": []
    },
    "calendly": {
        "name": "Calendly",
        "url": "https://mcp.calendly.com",
        "settings": []
    },
    "checkr": {
        "name": "Checkr",
        "url": "https://mcp.checkr.com/customer/",
        "settings": []
    },
    "circleci": {
        "name": "CircleCI",
        "url": "https://mcp.circleci.com/v1/mcp",
        "settings": []
    },
    "clerk": {
        "name": "Clerk",
        "url": "https://mcp.clerk.com/mcp",
        "settings": []
    },
    "clickup": {
        "name": "ClickUp",
        "url": "https://mcp.clickup.com/mcp",
        "settings": []
    },
    "clockify": {
        "name": "Clockify",
        "url": "https://api.clockify.me/mcp-server/mcp",
        "settings": []
    },
    "cloudflare": {
        "name": "Cloudflare",
        "url": "https://mcp.cloudflare.com/mcp",
        "settings": []
    },
    "coda": {
        "name": "Coda",
        "url": "https://docs.superhuman.com/apis/mcp",
        "settings": []
    },
    "confluence": {
        "name": "Confluence",
        "url": "https://mcp.atlassian.com/v2/mcp",
        "settings": []
    },
    "contentful": {
        "name": "Contentful",
        "url": "https://mcp.contentful.com/mcp",
        "settings": []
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
        ]
    },
    "deepl": {
        "name": "DeepL",
        "url": "https://mcp.deepl.com/v1/mcp",
        "settings": []
    },
    "digitalocean": {
        "name": "DigitalOcean",
        "url": "https://mcp.digitalocean.com/mcp",
        "settings": []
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
        ]
    },
    "dropbox": {
        "name": "Dropbox",
        "url": "https://mcp.dropbox.com/mcp",
        "settings": []
    },
    "dropcontact": {
        "name": "Dropcontact",
        "url": "https://mcp.dropcontact.com/mcp",
        "settings": []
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
        ]
    },
    "front": {
        "name": "Front",
        "url": "https://mcp.frontapp.com/mcp",
        "settings": []
    },
    "github": {
        "name": "GitHub",
        "url": "https://api.githubcopilot.com/mcp/",
        "settings": []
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
        ]
    },
    "gmail": {
        "name": "Gmail",
        "url": "https://gmailmcp.googleapis.com/mcp/v1",
        "settings": []
    },
    "gong": {
        "name": "Gong",
        "url": "https://mcp.gong.io/mcp",
        "settings": []
    },
    "google-calendar": {
        "name": "Google Calendar",
        "url": "https://calendarmcp.googleapis.com/mcp/v1",
        "settings": []
    },
    "google-chat": {
        "name": "Google Chat",
        "url": "https://chatmcp.googleapis.com/mcp/v1",
        "settings": []
    },
    "google-contacts": {
        "name": "Google Contacts",
        "url": "https://people.googleapis.com/mcp/v1",
        "settings": []
    },
    "google-docs": {
        "name": "Google Docs",
        "url": "https://docsmcp.googleapis.com/mcp/v1",
        "settings": []
    },
    "google-drive": {
        "name": "Google Drive",
        "url": "https://drivemcp.googleapis.com/mcp/v1",
        "settings": []
    },
    "google-sheets": {
        "name": "Google Sheets",
        "url": "https://sheetsmcp.googleapis.com/mcp/v1",
        "settings": []
    },
    "google-slides": {
        "name": "Google Slides",
        "url": "https://slidesmcp.googleapis.com/mcp/v1self",
        "settings": []
    },
    "google-tasks": {
        "name": "Google Tasks",
        "url": "https://tasksmcp.googleapis.com/mcp/v1",
        "settings": []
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
        ]
    },
    "helpscout": {
        "name": "Help Scout",
        "url": "https://mcp.helpscout.net/mcp",
        "settings": []
    },
    "highlevel": {
        "name": "HighLevel",
        "url": "https://services.leadconnectorhq.com/mcp/openai/v2",
        "settings": []
    },
    "hubspot": {
        "name": "HubSpot",
        "url": "https://mcp.hubspot.com",
        "settings": []
    },
    "hugging-face": {
        "name": "Hugging Face",
        "url": "https://huggingface.co/mcp",
        "settings": []
    },
    "hunter": {
        "name": "Hunter",
        "url": "https://mcp.hunter.io/mcp",
        "settings": []
    },
    "incidentio": {
        "name": "incident.io",
        "url": "https://mcp.incident.io/mcp",
        "settings": []
    },
    "insightly": {
        "name": "Insightly CRM",
        "url": "https://mcp.insightly.com/mcp",
        "settings": []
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
        ]
    },
    "jina-ai": {
        "name": "Jina AI",
        "url": "https://mcp.jina.ai/v1",
        "settings": []
    },
    "jira": {
        "name": "Jira",
        "url": "https://mcp.atlassian.com/v2/mcp",
        "settings": []
    },
    "jotform": {
        "name": "Jotform",
        "url": "https://mcp.jotform.com",
        "settings": []
    },
    "klaviyo": {
        "name": "Klaviyo",
        "url": "https://mcp.klaviyo.com/mcp",
        "settings": []
    },
    "launchdarkly": {
        "name": "LaunchDarkly",
        "url": "https://mcp.launchdarkly.com/mcp",
        "settings": []
    },
    "lemlist": {
        "name": "Lemlist",
        "url": "https://app.lemlist.com/mcp",
        "settings": []
    },
    "linear": {
        "name": "Linear",
        "url": "https://mcp.linear.app/mcp",
        "settings": []
    },
    "mailjet": {
        "name": "Mailjet",
        "url": "https://dev.mailjet.com/mcp",
        "settings": []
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
        ]
    },
    "miro": {
        "name": "Miro",
        "url": "https://mcp.miro.com/",
        "settings": []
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
        ]
    },
    "monday": {
        "name": "monday.com",
        "url": "https://mcp.monday.com/mcp",
        "settings": []
    },
    "netlify": {
        "name": "Netlify",
        "url": "https://mcp.netlify.com/mcp",
        "settings": []
    },
    "nocodb": {
        "name": "NocoDB",
        "url": "https://app.nocodb.com/mcp",
        "settings": []
    },
    "notion": {
        "name": "Notion",
        "url": "https://mcp.notion.com/mcp",
        "settings": []
    },
    "paddle": {
        "name": "Paddle",
        "url": "https://mcp.paddle.com/mcp",
        "settings": []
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
        ]
    },
    "persona": {
        "name": "Persona",
        "url": "https://docs.withpersona.com/_mcp/server",
        "settings": []
    },
    "phantombuster": {
        "name": "PhantomBuster",
        "url": "https://mcp.phantombuster.com",
        "settings": []
    },
    "pipedrive": {
        "name": "Pipedrive",
        "url": "https://mcp.pipedrive.ai/mcp",
        "settings": []
    },
    "polar": {
        "name": "Polar",
        "url": "https://mcp.polar.sh/mcp/polar-mcp",
        "settings": []
    },
    "posthog": {
        "name": "PostHog",
        "url": "https://mcp.posthog.com/mcp",
        "settings": []
    },
    "render": {
        "name": "Render",
        "url": "https://mcp.render.com/mcp",
        "settings": []
    },
    "resend": {
        "name": "Resend",
        "url": "https://mcp.resend.com/mcp",
        "settings": []
    },
    "ringcentral": {
        "name": "RingCentral RingEX",
        "url": "https://mcp.labs.ringcentral.com/ringex/phone",
        "settings": []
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
        ]
    },
    "sanity": {
        "name": "Sanity",
        "url": "https://mcp.sanity.io",
        "settings": []
    },
    "sentry": {
        "name": "Sentry",
        "url": "https://mcp.sentry.dev/mcp",
        "settings": []
    },
    "slack": {
        "name": "Slack",
        "url": "https://mcp.slack.com/mcp",
        "settings": []
    },
    "smartsheet": {
        "name": "Smartsheet",
        "url": "https://mcp.smartsheet.com",
        "settings": []
    },
    "square": {
        "name": "Square",
        "url": "https://mcp.squareup.com/mcp",
        "settings": []
    },
    "stripe": {
        "name": "Stripe",
        "url": "https://mcp.stripe.com",
        "settings": []
    },
    "supabase": {
        "name": "Supabase",
        "url": "https://mcp.supabase.com/mcp",
        "settings": []
    },
    "tally": {
        "name": "Tally",
        "url": "https://api.tally.so/mcp",
        "settings": []
    },
    "todoist": {
        "name": "Todoist",
        "url": "https://ai.todoist.net/mcp",
        "settings": []
    },
    "typeform": {
        "name": "Typeform",
        "url": "https://api.typeform.com/mcp",
        "settings": []
    },
    "uptimerobot": {
        "name": "UptimeRobot",
        "url": "https://mcp.uptimerobot.com/mcp",
        "settings": []
    },
    "vercel": {
        "name": "Vercel",
        "url": "https://mcp.vercel.com",
        "settings": []
    },
    "webflow": {
        "name": "Webflow",
        "url": "https://mcp.webflow.com/mcp",
        "settings": []
    },
    "wordpress": {
        "name": "WordPress.com",
        "url": "https://public-api.wordpress.com/wpcom/v2/mcp/v1",
        "settings": []
    },
    "wrike": {
        "name": "Wrike",
        "url": "https://mcp.wrike.com/v2",
        "settings": []
    },
    "x": {
        "name": "X",
        "url": "https://api.x.com/mcp",
        "settings": []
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
        ]
    }
};
