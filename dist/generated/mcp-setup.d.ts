export declare const mcp_setup: {
    readonly airtable: {
        readonly name: "Airtable";
        readonly url: "https://mcp.airtable.com/mcp";
        readonly settings: readonly [];
    };
    readonly asana: {
        readonly name: "Asana";
        readonly url: "https://mcp.asana.com/v2/mcp";
        readonly settings: readonly [];
    };
    readonly attio: {
        readonly name: "Attio";
        readonly url: "https://mcp.attio.com/mcp";
        readonly settings: readonly [];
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
    };
    readonly baserow: {
        readonly name: "Baserow";
        readonly url: "https://api.baserow.io/mcp";
        readonly settings: readonly [];
    };
    readonly bitbucket: {
        readonly name: "Bitbucket Cloud";
        readonly url: "https://mcp.atlassian.com/v2/mcp";
        readonly settings: readonly [];
    };
    readonly bitly: {
        readonly name: "Bitly";
        readonly url: "https://api-ssl.bitly.com/v4/mcp";
        readonly settings: readonly [];
    };
    readonly box: {
        readonly name: "Box";
        readonly url: "https://mcp.box.com";
        readonly settings: readonly [];
    };
    readonly brevo: {
        readonly name: "Brevo";
        readonly url: "https://mcp.brevo.com/v1/brevo/mcp";
        readonly settings: readonly [];
    };
    readonly calcom: {
        readonly name: "Cal.com";
        readonly url: "https://mcp.cal.com/mcp";
        readonly settings: readonly [];
    };
    readonly calendly: {
        readonly name: "Calendly";
        readonly url: "https://mcp.calendly.com";
        readonly settings: readonly [];
    };
    readonly checkr: {
        readonly name: "Checkr";
        readonly url: "https://mcp.checkr.com/customer/";
        readonly settings: readonly [];
    };
    readonly circleci: {
        readonly name: "CircleCI";
        readonly url: "https://mcp.circleci.com/v1/mcp";
        readonly settings: readonly [];
    };
    readonly clerk: {
        readonly name: "Clerk";
        readonly url: "https://mcp.clerk.com/mcp";
        readonly settings: readonly [];
    };
    readonly clickup: {
        readonly name: "ClickUp";
        readonly url: "https://mcp.clickup.com/mcp";
        readonly settings: readonly [];
    };
    readonly clockify: {
        readonly name: "Clockify";
        readonly url: "https://api.clockify.me/mcp-server/mcp";
        readonly settings: readonly [];
    };
    readonly cloudflare: {
        readonly name: "Cloudflare";
        readonly url: "https://mcp.cloudflare.com/mcp";
        readonly settings: readonly [];
    };
    readonly coda: {
        readonly name: "Coda";
        readonly url: "https://docs.superhuman.com/apis/mcp";
        readonly settings: readonly [];
    };
    readonly confluence: {
        readonly name: "Confluence";
        readonly url: "https://mcp.atlassian.com/v2/mcp";
        readonly settings: readonly [];
    };
    readonly contentful: {
        readonly name: "Contentful";
        readonly url: "https://mcp.contentful.com/mcp";
        readonly settings: readonly [];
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
    };
    readonly deepl: {
        readonly name: "DeepL";
        readonly url: "https://mcp.deepl.com/v1/mcp";
        readonly settings: readonly [];
    };
    readonly digitalocean: {
        readonly name: "DigitalOcean";
        readonly url: "https://mcp.digitalocean.com/mcp";
        readonly settings: readonly [];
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
    };
    readonly dropbox: {
        readonly name: "Dropbox";
        readonly url: "https://mcp.dropbox.com/mcp";
        readonly settings: readonly [];
    };
    readonly dropcontact: {
        readonly name: "Dropcontact";
        readonly url: "https://mcp.dropcontact.com/mcp";
        readonly settings: readonly [];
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
    };
    readonly front: {
        readonly name: "Front";
        readonly url: "https://mcp.frontapp.com/mcp";
        readonly settings: readonly [];
    };
    readonly github: {
        readonly name: "GitHub";
        readonly url: "https://api.githubcopilot.com/mcp/";
        readonly settings: readonly [];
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
    };
    readonly gmail: {
        readonly name: "Gmail";
        readonly url: "https://gmailmcp.googleapis.com/mcp/v1";
        readonly settings: readonly [];
    };
    readonly gong: {
        readonly name: "Gong";
        readonly url: "https://mcp.gong.io/mcp";
        readonly settings: readonly [];
    };
    readonly "google-calendar": {
        readonly name: "Google Calendar";
        readonly url: "https://calendarmcp.googleapis.com/mcp/v1";
        readonly settings: readonly [];
    };
    readonly "google-chat": {
        readonly name: "Google Chat";
        readonly url: "https://chatmcp.googleapis.com/mcp/v1";
        readonly settings: readonly [];
    };
    readonly "google-contacts": {
        readonly name: "Google Contacts";
        readonly url: "https://people.googleapis.com/mcp/v1";
        readonly settings: readonly [];
    };
    readonly "google-docs": {
        readonly name: "Google Docs";
        readonly url: "https://docsmcp.googleapis.com/mcp/v1";
        readonly settings: readonly [];
    };
    readonly "google-drive": {
        readonly name: "Google Drive";
        readonly url: "https://drivemcp.googleapis.com/mcp/v1";
        readonly settings: readonly [];
    };
    readonly "google-sheets": {
        readonly name: "Google Sheets";
        readonly url: "https://sheetsmcp.googleapis.com/mcp/v1";
        readonly settings: readonly [];
    };
    readonly "google-slides": {
        readonly name: "Google Slides";
        readonly url: "https://slidesmcp.googleapis.com/mcp/v1self";
        readonly settings: readonly [];
    };
    readonly "google-tasks": {
        readonly name: "Google Tasks";
        readonly url: "https://tasksmcp.googleapis.com/mcp/v1";
        readonly settings: readonly [];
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
    };
    readonly helpscout: {
        readonly name: "Help Scout";
        readonly url: "https://mcp.helpscout.net/mcp";
        readonly settings: readonly [];
    };
    readonly highlevel: {
        readonly name: "HighLevel";
        readonly url: "https://services.leadconnectorhq.com/mcp/openai/v2";
        readonly settings: readonly [];
    };
    readonly hubspot: {
        readonly name: "HubSpot";
        readonly url: "https://mcp.hubspot.com";
        readonly settings: readonly [];
    };
    readonly "hugging-face": {
        readonly name: "Hugging Face";
        readonly url: "https://huggingface.co/mcp";
        readonly settings: readonly [];
    };
    readonly hunter: {
        readonly name: "Hunter";
        readonly url: "https://mcp.hunter.io/mcp";
        readonly settings: readonly [];
    };
    readonly incidentio: {
        readonly name: "incident.io";
        readonly url: "https://mcp.incident.io/mcp";
        readonly settings: readonly [];
    };
    readonly insightly: {
        readonly name: "Insightly CRM";
        readonly url: "https://mcp.insightly.com/mcp";
        readonly settings: readonly [];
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
    };
    readonly "jina-ai": {
        readonly name: "Jina AI";
        readonly url: "https://mcp.jina.ai/v1";
        readonly settings: readonly [];
    };
    readonly jira: {
        readonly name: "Jira";
        readonly url: "https://mcp.atlassian.com/v2/mcp";
        readonly settings: readonly [];
    };
    readonly jotform: {
        readonly name: "Jotform";
        readonly url: "https://mcp.jotform.com";
        readonly settings: readonly [];
    };
    readonly klaviyo: {
        readonly name: "Klaviyo";
        readonly url: "https://mcp.klaviyo.com/mcp";
        readonly settings: readonly [];
    };
    readonly launchdarkly: {
        readonly name: "LaunchDarkly";
        readonly url: "https://mcp.launchdarkly.com/mcp";
        readonly settings: readonly [];
    };
    readonly lemlist: {
        readonly name: "Lemlist";
        readonly url: "https://app.lemlist.com/mcp";
        readonly settings: readonly [];
    };
    readonly linear: {
        readonly name: "Linear";
        readonly url: "https://mcp.linear.app/mcp";
        readonly settings: readonly [];
    };
    readonly mailjet: {
        readonly name: "Mailjet";
        readonly url: "https://dev.mailjet.com/mcp";
        readonly settings: readonly [];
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
    };
    readonly miro: {
        readonly name: "Miro";
        readonly url: "https://mcp.miro.com/";
        readonly settings: readonly [];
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
    };
    readonly monday: {
        readonly name: "monday.com";
        readonly url: "https://mcp.monday.com/mcp";
        readonly settings: readonly [];
    };
    readonly netlify: {
        readonly name: "Netlify";
        readonly url: "https://mcp.netlify.com/mcp";
        readonly settings: readonly [];
    };
    readonly nocodb: {
        readonly name: "NocoDB";
        readonly url: "https://app.nocodb.com/mcp";
        readonly settings: readonly [];
    };
    readonly notion: {
        readonly name: "Notion";
        readonly url: "https://mcp.notion.com/mcp";
        readonly settings: readonly [];
    };
    readonly paddle: {
        readonly name: "Paddle";
        readonly url: "https://mcp.paddle.com/mcp";
        readonly settings: readonly [];
    };
    readonly pagerduty: {
        readonly name: "PagerDuty";
        readonly url: "https://mcp.{host}/mcp";
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "PagerDuty service region";
            readonly placeholder: "pagerduty.com";
            readonly help: "Enter pagerduty.com if your PagerDuty account is in the US service region, or eu.pagerduty.com if it is in the EU service region. EU-based accounts have eu in their web address, such as your-subdomain.eu.pagerduty.com.";
            readonly host: {
                readonly suffixes: readonly ["pagerduty.com", "eu.pagerduty.com"];
            };
        }];
    };
    readonly persona: {
        readonly name: "Persona";
        readonly url: "https://docs.withpersona.com/_mcp/server";
        readonly settings: readonly [];
    };
    readonly phantombuster: {
        readonly name: "PhantomBuster";
        readonly url: "https://mcp.phantombuster.com";
        readonly settings: readonly [];
    };
    readonly pipedrive: {
        readonly name: "Pipedrive";
        readonly url: "https://mcp.pipedrive.ai/mcp";
        readonly settings: readonly [];
    };
    readonly polar: {
        readonly name: "Polar";
        readonly url: "https://mcp.polar.sh/mcp/polar-mcp";
        readonly settings: readonly [];
    };
    readonly posthog: {
        readonly name: "PostHog";
        readonly url: "https://mcp.posthog.com/mcp";
        readonly settings: readonly [];
    };
    readonly render: {
        readonly name: "Render";
        readonly url: "https://mcp.render.com/mcp";
        readonly settings: readonly [];
    };
    readonly resend: {
        readonly name: "Resend";
        readonly url: "https://mcp.resend.com/mcp";
        readonly settings: readonly [];
    };
    readonly ringcentral: {
        readonly name: "RingCentral RingEX";
        readonly url: "https://mcp.labs.ringcentral.com/ringex/phone";
        readonly settings: readonly [];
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
    };
    readonly sanity: {
        readonly name: "Sanity";
        readonly url: "https://mcp.sanity.io";
        readonly settings: readonly [];
    };
    readonly sentry: {
        readonly name: "Sentry";
        readonly url: "https://mcp.sentry.dev/mcp";
        readonly settings: readonly [];
    };
    readonly slack: {
        readonly name: "Slack";
        readonly url: "https://mcp.slack.com/mcp";
        readonly settings: readonly [];
    };
    readonly smartsheet: {
        readonly name: "Smartsheet";
        readonly url: "https://mcp.smartsheet.com";
        readonly settings: readonly [];
    };
    readonly square: {
        readonly name: "Square";
        readonly url: "https://mcp.squareup.com/mcp";
        readonly settings: readonly [];
    };
    readonly stripe: {
        readonly name: "Stripe";
        readonly url: "https://mcp.stripe.com";
        readonly settings: readonly [];
    };
    readonly supabase: {
        readonly name: "Supabase";
        readonly url: "https://mcp.supabase.com/mcp";
        readonly settings: readonly [];
    };
    readonly tally: {
        readonly name: "Tally";
        readonly url: "https://api.tally.so/mcp";
        readonly settings: readonly [];
    };
    readonly todoist: {
        readonly name: "Todoist";
        readonly url: "https://ai.todoist.net/mcp";
        readonly settings: readonly [];
    };
    readonly typeform: {
        readonly name: "Typeform";
        readonly url: "https://api.typeform.com/mcp";
        readonly settings: readonly [];
    };
    readonly uptimerobot: {
        readonly name: "UptimeRobot";
        readonly url: "https://mcp.uptimerobot.com/mcp";
        readonly settings: readonly [];
    };
    readonly vercel: {
        readonly name: "Vercel";
        readonly url: "https://mcp.vercel.com";
        readonly settings: readonly [];
    };
    readonly webflow: {
        readonly name: "Webflow";
        readonly url: "https://mcp.webflow.com/mcp";
        readonly settings: readonly [];
    };
    readonly wordpress: {
        readonly name: "WordPress.com";
        readonly url: "https://public-api.wordpress.com/wpcom/v2/mcp/v1";
        readonly settings: readonly [];
    };
    readonly wrike: {
        readonly name: "Wrike";
        readonly url: "https://mcp.wrike.com/v2";
        readonly settings: readonly [];
    };
    readonly x: {
        readonly name: "X";
        readonly url: "https://api.x.com/mcp";
        readonly settings: readonly [];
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
    };
};
