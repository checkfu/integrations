export declare const connectors: {
    readonly affinity: {
        readonly name: "Affinity";
        readonly mcp: {
            readonly url: "https://mcp.affinity.co/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_oauth";
            }];
        };
        readonly credentials: {
            readonly mcp_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Affinity account OAuth";
                readonly discover: "https://mcp.affinity.co/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "Requires Scale, Advanced, or Enterprise and an organization policy that permits the client. An Enterprise organization can control which roles manage MCP clients. Affinity provides mcp.read for reads and mcp for reads and writes.";
                readonly client: {
                    readonly setup: readonly ["Add this client's OAuth metadata URL under Settings, Manage Apps, Client URL (CIMD).", "For read-only use, decline write access on the Affinity consent screen."];
                };
            };
        };
    };
    readonly agentmail: {
        readonly name: "AgentMail";
        readonly mcp: {
            readonly url: "https://mcp.agentmail.to/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }, {
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "x-api-key";
                    readonly value: "{token}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to AgentMail";
                readonly discover: "https://mcp.agentmail.to/mcp";
                readonly registration: "dynamic";
                readonly permissions: "OAuth uses your console identity and asks you to select an organization if you belong to several. Review the selected organization and the read and write tools granted to the client.";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "AgentMail API key";
                readonly permissions: "Use an organization-scoped API key with permission to read organization metadata and the required inbox. The inbox action reads one inbox record.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create an organization-scoped key from API Keys in the AgentMail Console.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "AgentMail API region";
            readonly help: "Choose the region that issued your API key. AgentMail offers the EU region on its Enterprise plan. Use https://api.agentmail.eu/v0 with an EU key.";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "United States";
                readonly hosts: {
                    readonly api: "api.agentmail.to";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "European Union";
                readonly hosts: {
                    readonly api: "api.agentmail.eu";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
    };
    readonly airbyte: {
        readonly name: "Airbyte";
        readonly mcp: {
            readonly url: "https://airbyte.mcp.kapa.ai/";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "knowledge_oauth";
            }];
        };
        readonly credentials: {
            readonly knowledge_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Connect to Airbyte's documentation MCP";
                readonly discover: "https://airbyte.mcp.kapa.ai/";
                readonly registration: "dynamic";
                readonly permissions: "The Airbyte Knowledge MCP searches public Airbyte documentation, API specifications, videos, issues, and pull requests. It uses Kapa's OAuth issuer and does not access Airbyte workspace data or connector credentials.";
            };
        };
        readonly settings: readonly [{
            readonly id: "workspace_id";
            readonly label: "Airbyte Cloud workspace UUID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$";
            readonly help: "Use the UUID of the existing workspace you want to check.";
        }];
    };
    readonly aircall: {
        readonly name: "Aircall";
        readonly mcp: {
            readonly url: "https://mcp.aircall.io/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_beta_oauth";
            }];
        };
        readonly credentials: {
            readonly mcp_beta_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Aircall MCP (beta)";
                readonly discover: "https://mcp.aircall.io/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "An Aircall account enrolled in the MCP beta and a user who can create API keys are required. The OAuth grant reads calls and available conversation intelligence across the Aircall account. Aircall offers no per-user restrictions on the grant. Conversation intelligence requires the Aircall AI add-on.";
            };
        };
    };
    readonly airtable: {
        readonly name: "Airtable";
        readonly mcp: {
            readonly url: "https://mcp.airtable.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Airtable";
                readonly permissions: "What the signed-in person can already do in Airtable, narrowed to the scopes they approve. Owners, Creators and Editors can read and update records; Commenters and read-only users can only read. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.airtable.com/mcp";
                readonly registration: "dynamic";
            };
        };
    };
    readonly airwallex: {
        readonly name: "Airwallex";
        readonly mcp: {
            readonly url: "https://mcp.sandbox.airwallex.com/docs";
        };
        readonly credentials: {};
    };
    readonly amplitude: {
        readonly name: "Amplitude";
        readonly mcp: {
            readonly url: "https://{region.mcp}/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Amplitude MCP";
                readonly discover: "https://{region.mcp}/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "An active Amplitude account and permission for the selected projects are required. Discovery advertises all:read and all:write. Available tools can read behavioral analytics, and write features depend on Amplitude roles and settings.";
            };
        };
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
    };
    readonly apify: {
        readonly name: "Apify";
        readonly mcp: {
            readonly url: "https://mcp.apify.com";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }, {
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Apify MCP";
                readonly discover: "https://mcp.apify.com";
                readonly registration: "client_id_document";
                readonly permissions: "Sign in with an Apify account and approve access in the browser. The advertised OAuth scopes include full_api_access. Hosted tools can run Actors, and runs can incur platform usage or Actor charges depending on the Actor's pricing. Each Actor declares its own required permissions.";
            };
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Apify personal API token";
                readonly permissions: "Use a scoped token for the account and Actors you need. The API check and action read the token's account and owned Actor metadata without starting a run.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "In Apify Console, open Settings > API & Integrations. Under Personal API tokens, create a token with the permissions you intend to grant and copy its value.";
                }];
            };
        };
    };
    readonly asana: {
        readonly name: "Asana";
        readonly mcp: {
            readonly url: "https://mcp.asana.com/v2/mcp";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "mcp_app";
            }];
        };
        readonly credentials: {
            readonly mcp_app: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with your Asana MCP app";
                readonly permissions: "Everything the signed-in person can already see and do in Asana, through any tool the MCP server offers now or adds later. Asana has no narrower permissions for MCP. Actions appear in Asana as made by that person. The token works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.asana.com/v2/mcp";
                readonly client: {
                    readonly setup: readonly ["Open Asana's developer console at app.asana.com/0/my-apps and choose Create new app.", "Enter an app name, select \"MCP app\" as the app type, and choose Create app.", "In the sidebar, open OAuth and add this redirect URL: {redirect_url}", "In the sidebar, open Manage distribution. Choose Specific workspaces and add each workspace that will use the app, or choose Any workspace. Save changes.", "Copy the app's client ID and client secret into the boxes below.", "If your organization blocks the app in Asana's app management, Asana asks you at sign-in to send your admin a request to unblock it."];
                };
            };
        };
    };
    readonly assemblyai: {
        readonly name: "AssemblyAI";
        readonly mcp: {
            readonly url: "https://mcp.assemblyai.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }, {
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to AssemblyAI MCP";
                readonly discover: "https://mcp.assemblyai.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Sign in to an AssemblyAI account and approve the app. Calls can read transcripts, submit paid processing or delete transcripts under the account's permissions.";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "AssemblyAI API key";
                readonly permissions: "Use a key from the intended AssemblyAI project. Hosted MCP can read full transcripts, submit paid processing and delete transcripts. Tools should be allowed for each task.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy a key for the intended project from the AssemblyAI dashboard.";
                }];
            };
        };
    };
    readonly attentive: {
        readonly name: "Attentive";
        readonly mcp: {
            readonly url: "https://attentive-ui-mcp.attentivemobile.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Attentive MCP";
                readonly discover: "https://attentive-ui-mcp.attentivemobile.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Uses the vendor's default read-only business-data mode. The signed-in user's company access and enabled features govern the results. The server can switch among companies accessible to that user, and account reads can contain sensitive marketing data.";
            };
        };
    };
    readonly attio: {
        readonly name: "Attio";
        readonly mcp: {
            readonly url: "https://mcp.attio.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Attio";
                readonly permissions: "What the signed-in person can see and do in Attio, as their own Attio permissions allow. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.attio.com/mcp";
            };
        };
    };
    readonly bamboohr: {
        readonly name: "BambooHR";
        readonly mcp: {
            readonly url: "https://{subdomain}.bamboohr.com/api/mcp";
            readonly accepts: readonly [{
                readonly credential: "mcp_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_token: {
                readonly type: "secret";
                readonly label: "BambooHR access token for the MCP server";
                readonly permissions: "What the token's scopes and its user's own permissions allow on the MCP server. BambooHR says the server cannot grant access a user does not already have.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "A token sent as a bearer token. BambooHR says such a token expires after an hour, so paste a fresh one when it stops working.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "BambooHR company domain";
            readonly placeholder: "mycompany";
            readonly help: "The text before .bamboohr.com in your company's BambooHR address. If the address is https://mycompany.bamboohr.com, enter mycompany.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
    };
    readonly bannerbear: {
        readonly name: "Bannerbear";
        readonly mcp: {
            readonly url: "https://mcp.bannerbear.com/";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Bannerbear";
                readonly permissions: "The default hosted profile includes tools to manage templates, publications, generation, and workflows. Review the requested access before connecting.";
                readonly discover: "https://mcp.bannerbear.com/";
                readonly registration: "dynamic";
            };
        };
    };
    readonly baserow: {
        readonly name: "Baserow";
        readonly mcp: {
            readonly url: "https://api.baserow.io/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Baserow MCP";
                readonly discover: "https://api.baserow.io/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "Choose one workspace and grant only the needed tools. The documented direct integrations select read tools by default.";
            };
        };
        readonly settings: readonly [{
            readonly id: "table_id";
            readonly label: "Baserow table ID";
            readonly placeholder: "12345";
            readonly pattern: "^[1-9][0-9]{0,18}$";
            readonly help: "Enter the table ID shown in the table URL or API documentation.";
        }];
    };
    readonly beehiiv: {
        readonly name: "Beehiiv";
        readonly mcp: {
            readonly url: "https://developers.beehiiv.com/_mcp/server";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "docs_oauth";
            }];
        };
        readonly credentials: {
            readonly docs_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Connect to Beehiiv developer documentation";
                readonly discover: "https://developers.beehiiv.com/_mcp/server";
                readonly registration: "client_id_document";
                readonly permissions: "The documentation server lists four discovery tools for searching, querying, and fetching developer documentation. Publication API credentials and scopes are separate.";
            };
        };
        readonly settings: readonly [{
            readonly id: "publication_id";
            readonly label: "Beehiiv publication ID";
            readonly placeholder: "pub_00000000-0000-4000-8000-000000000000";
            readonly pattern: "^pub_[0-9A-Fa-f-]+$";
            readonly help: "Use the prefixed publication ID for the publication that the key is scoped to.";
        }];
    };
    readonly bigcommerce: {
        readonly name: "BigCommerce";
        readonly mcp: {
            readonly url: "https://docs.bigcommerce.com/mcp";
        };
        readonly credentials: {};
        readonly settings: readonly [{
            readonly id: "store_hash";
            readonly label: "BigCommerce store hash";
            readonly pattern: "^[A-Za-z0-9]+$";
            readonly help: "Copy the permanent store ID from the API Path in the store-level API account. Enter only the segment after /stores/.";
        }];
    };
    readonly bird: {
        readonly name: "Bird (MessageBird)";
        readonly mcp: {
            readonly url: "https://mcp.bird.com";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Bird MCP";
                readonly discover: "https://mcp.bird.com";
                readonly registration: "dynamic";
                readonly permissions: "The hosted MCP server requests a separate Bird OAuth grant limited by the signed-in user's permissions and the scopes they approve.";
            };
        };
        readonly settings: readonly [{
            readonly id: "workspace_id";
            readonly label: "Bird Engagement workspace ID";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Enter the workspace ID from the Engagement Platform at app.bird.com.";
        }];
    };
    readonly bitbucket: {
        readonly name: "Bitbucket Cloud";
        readonly mcp: {
            readonly url: "https://mcp.atlassian.com/v2/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly basic: {
                        readonly username: "{email}";
                        readonly password: "{token}";
                    };
                };
            }];
        };
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Atlassian API token";
                readonly permissions: "Set when the token is created: Bitbucket API tokens must have scopes. It acts as the Atlassian account that created it.";
                readonly fields: readonly [{
                    readonly id: "email";
                    readonly label: "Atlassian account email";
                    readonly placeholder: "you@example.com";
                    readonly help: "The email address of the Atlassian account that owns the token.";
                }, {
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Create an API token with the scopes the agent needs, including the webhook scopes to create webhooks.";
                }];
            };
        };
    };
    readonly bitly: {
        readonly name: "Bitly";
        readonly mcp: {
            readonly url: "https://api-ssl.bitly.com/v4/mcp";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Bitly access token";
                readonly permissions: "The token acts as the Bitly user who generated it. The credential check and group action use read endpoints.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "Generate a generic access token in your Bitly API settings.";
                }];
            };
        };
    };
    readonly box: {
        readonly name: "Box";
        readonly mcp: {
            readonly url: "https://mcp.box.com";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "mcp_app";
            }];
        };
        readonly credentials: {
            readonly mcp_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your own Box MCP integration";
                readonly permissions: "The Box files and folders the signed-in person can already view or edit, read and changed through the MCP tools, limited to the access scopes the administrator chose when creating the integration credentials. Box says users can only reach content they already have permission to view or edit. This sign-in is for the MCP server; the docgen scope needs an Enterprise Advanced license.";
                readonly authorization_url: "https://account.box.com/api/oauth2/authorize";
                readonly token_url: "https://api.box.com/oauth2/token";
                readonly scopes: readonly ["root_readwrite", "ai.readwrite", "docgen.readwrite"];
                readonly client: {
                    readonly setup: readonly ["A Box administrator turns on MCP in the Admin Console.", "In the Admin Console, open Integrations, search for Box MCP server and click Configure.", "Under Additional Configuration, click Add Integration Credentials and save the integration.", "Copy the generated Client ID and Client Secret into the boxes below.", "Enter this as the Redirect URI: {redirect_url}", "Select the access scopes root_readwrite, ai.readwrite and docgen.readwrite (docgen needs an Enterprise Advanced license). Box says the scopes define the maximum set of actions."];
                };
            };
        };
    };
    readonly brandfetch: {
        readonly name: "Brandfetch";
        readonly mcp: {
            readonly url: "https://mcp.brandfetch.io/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Brandfetch";
                readonly discover: "https://mcp.brandfetch.io/mcp";
                readonly registration: "dynamic";
                readonly token_url: "https://developers.brandfetch.com/api/oauth/token";
                readonly permissions: "Brandfetch issues the read scope. Some tools consume credits from the selected API key, and send_feedback sends feedback to Brandfetch.";
                readonly client: {
                    readonly setup: readonly ["Create an API key and public client ID in Keys and MCP if the Brandfetch workspace needs them.", "In Brandfetch's consent screen, choose the workspace's existing API key and client ID and approve access."];
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "brand_domain";
            readonly label: "Brand domain";
            readonly placeholder: "brandfetch.com";
            readonly pattern: "^(?=.{1,253}$)(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\\.)+[A-Za-z](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$";
            readonly help: "Enter one fully qualified domain, such as brandfetch.com. Use the ASCII form for an internationalized domain.";
        }];
    };
    readonly brevo: {
        readonly name: "Brevo";
        readonly mcp: {
            readonly url: "https://mcp.brevo.com/v1/brevo/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_key: {
                readonly type: "secret";
                readonly label: "Brevo MCP key";
                readonly permissions: "Brevo says this key grants full read and write access to your account through the MCP server. It works on the MCP server only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "MCP key";
                    readonly secret: true;
                    readonly help: "In Brevo go to Account, then SMTP & API, then API Keys. Click Generate a new API key and turn on Create MCP server API key. Copy the key right away.";
                }];
            };
        };
    };
    readonly browserless: {
        readonly name: "Browserless";
        readonly mcp: {
            readonly url: "https://mcp.browserless.io/mcp/connector";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Browserless API token";
                readonly permissions: "A Browserless API token grants access to the account's Browserless services. The read-only Connector exposes public web reads, text exports, search, site maps, and performance audits. Browser-backed calls consume account units. Free plans reject new requests after the allowance is exhausted, and paid plans can incur overage charges.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Copy your token from the Browserless account dashboard. Account owners and admins can create or revoke additional tokens under API Keys.";
                }];
            };
        };
    };
    readonly buffer: {
        readonly name: "Buffer";
        readonly mcp: {
            readonly url: "https://mcp.buffer.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }, {
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Buffer";
                readonly permissions: "Uses the scopes approved by the Buffer user for the MCP server. The server advertises permissions that can allow creating or changing content.";
                readonly discover: "https://mcp.buffer.com/mcp";
                readonly registration: "dynamic";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Buffer personal API key";
                readonly permissions: "Acts as the Buffer account across the organizations and channels that account can access. The key's selected API permissions limit operations.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Buffer API key";
                    readonly secret: true;
                    readonly help: "In a Buffer organization you own, use a verified account and create a personal key under Settings, then API. Select accountRead and postsRead for the documented read queries.";
                }];
            };
        };
    };
    readonly buildkite: {
        readonly name: "Buildkite";
        readonly mcp: {
            readonly url: "https://mcp.buildkite.com/direct";
            readonly accepts: readonly [{
                readonly credential: "rest_read_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly rest_read_token: {
                readonly type: "secret";
                readonly label: "Buildkite scoped API access token";
                readonly permissions: "Select the intended organization and only read_user and read_pipelines for the catalog check and pipeline read. The remote MCP endpoint forwards the token with its full configured scopes.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Buildkite API access token";
                    readonly secret: true;
                    readonly help: "In Personal Settings, open API Access Tokens, create a token, select the intended organization and choose Read User and Read Pipelines.";
                }];
            };
        };
    };
    readonly calcom: {
        readonly name: "Cal.com";
        readonly mcp: {
            readonly url: "https://mcp.cal.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Cal.com";
                readonly permissions: "What the signed-in person grants on Cal.com's consent screen, which the MCP page says also asks for team, organization and contact scopes. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.cal.com/mcp";
                readonly registration: "dynamic";
            };
        };
    };
    readonly calendly: {
        readonly name: "Calendly";
        readonly mcp: {
            readonly url: "https://mcp.calendly.com";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp";
            }];
        };
        readonly credentials: {
            readonly mcp: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Calendly";
                readonly permissions: "What the signed-in person can see and do in Calendly scheduling through the MCP tools, limited to the scopes mcp:scheduling:read and mcp:scheduling:write. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.calendly.com";
                readonly registration: "dynamic";
            };
        };
    };
    readonly canny: {
        readonly name: "Canny";
        readonly mcp: {
            readonly url: "https://api.canny.io/api/mcp/v1";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Canny";
                readonly discover: "https://api.canny.io/api/mcp/v1";
                readonly registration: "dynamic";
                readonly permissions: "Tools follow the signed-in user's Canny role. Canny requires a workspace owner to connect the first client.";
                readonly client: {
                    readonly setup: readonly ["Add the Canny MCP URL and complete OAuth in the browser with the intended workspace.", "MCP is included on current Free, Pro, and Business plans. Legacy plans require an add-on."];
                };
            };
        };
    };
    readonly canva: {
        readonly name: "Canva";
        readonly mcp: {
            readonly url: "https://api.canva.com/connect/v1/mcp";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "assistant_app";
            }];
        };
        readonly credentials: {
            readonly assistant_app: {
                readonly type: "oauth_discovered";
                readonly label: "Canva MCP app";
                readonly discover: "https://api.canva.com/connect/v1/mcp";
                readonly registration: "preregistered";
                readonly permissions: "Canva MCP authenticates each user. Its tools can act on designs or assets according to that user's rights, the authorized scopes and their Canva plan.";
                readonly client: {
                    readonly setup: readonly ["In the Canva Developer Portal, create an app with Canva MCP enabled.", "Add {redirect_url} to the app's Redirect URLs and copy its client ID and client secret."];
                };
            };
        };
    };
    readonly checkr: {
        readonly name: "Checkr";
        readonly mcp: {
            readonly url: "https://mcp.checkr.com/customer/";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Checkr";
                readonly permissions: "What the signed-in person can see through the Customer MCP server: report and candidate details with full SSN, date of birth, address and record-level detail redacted.";
                readonly discover: "https://mcp.checkr.com/customer/";
            };
        };
    };
    readonly chroma: {
        readonly name: "Chroma";
        readonly mcp: {
            readonly url: "https://mcp.trychroma.com/package-search/v1";
            readonly accepts: readonly [{
                readonly credential: "package_search_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly package_search_key: {
                readonly type: "secret";
                readonly label: "Chroma Package Search API key";
                readonly permissions: "Use the key issued specifically for Package Search. Its tools search and retrieve code from supported public packages.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Package Search API key";
                    readonly secret: true;
                    readonly help: "Sign in from Chroma's Package Search page, choose Get API Key, then use the key shown under Other.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "tenant";
            readonly label: "Chroma Cloud tenant UUID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Copy the tenant UUID from Chroma Cloud.";
        }];
    };
    readonly circleci: {
        readonly name: "CircleCI";
        readonly mcp: {
            readonly url: "https://mcp.circleci.com/v1/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Personal API token";
                readonly permissions: "Everything its owner can do in CircleCI: tokens created manually in the web app grant full read and write permissions. Works on the API and on the hosted MCP server.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal API token";
                    readonly secret: true;
                    readonly help: "In the CircleCI application open User settings, then Personal API Tokens, and select Create New Token. Copy it at once, it cannot be shown again.";
                }];
            };
        };
    };
    readonly clerk: {
        readonly name: "Clerk";
        readonly mcp: {
            readonly url: "https://mcp.clerk.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Clerk";
                readonly permissions: "You sign in with the Clerk account you use for the Dashboard and choose the workspace the agent can reach. The server acts as you, so it can do only what your role in that workspace allows, including reading and managing applications, users, Organizations and domains. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.clerk.com/mcp";
            };
        };
    };
    readonly clickup: {
        readonly name: "ClickUp";
        readonly mcp: {
            readonly url: "https://mcp.clickup.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with ClickUp";
                readonly permissions: "What the signed-in person can already do in ClickUp, in the Workspaces they choose to authorize at sign-in, through any tool the MCP server offers. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.clickup.com/mcp";
                readonly registration: "dynamic";
            };
        };
    };
    readonly clockify: {
        readonly name: "Clockify";
        readonly mcp: {
            readonly url: "https://api.clockify.me/mcp-server/mcp";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Api-Key";
                    readonly value: "{token}";
                };
            }];
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Clockify API key";
                readonly permissions: "The key acts with its owner's Clockify roles and access. The credential check and project action use read endpoints.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Generate the key in your Clockify profile's API settings. Send it as the value of X-Api-Key.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Clockify API data region";
            readonly help: "Select the data region of the workspace for REST API requests.";
            readonly default: "global";
            readonly choices: readonly [{
                readonly value: "global";
                readonly label: "Global";
                readonly hosts: {
                    readonly api: "api.clockify.me";
                };
            }, {
                readonly value: "eu";
                readonly label: "EU (Germany)";
                readonly hosts: {
                    readonly api: "euc1.clockify.me";
                };
            }, {
                readonly value: "us";
                readonly label: "USA";
                readonly hosts: {
                    readonly api: "use2.clockify.me";
                };
            }, {
                readonly value: "uk";
                readonly label: "UK";
                readonly hosts: {
                    readonly api: "euw2.clockify.me";
                };
            }, {
                readonly value: "au";
                readonly label: "Australia";
                readonly hosts: {
                    readonly api: "apse2.clockify.me";
                };
            }];
        }];
    };
    readonly cloudflare: {
        readonly name: "Cloudflare";
        readonly mcp: {
            readonly url: "https://mcp.cloudflare.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Cloudflare";
                readonly permissions: "Cloudflare says connecting to its API MCP server redirects you to Cloudflare, where you choose the permissions granted to your agent. The agent can then act on your Cloudflare account within those permissions. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.cloudflare.com";
            };
            readonly api_token: {
                readonly type: "secret";
                readonly label: "API token";
                readonly permissions: "Set by the permissions chosen when the token is created. Cloudflare supports both user tokens and account tokens on its API MCP server. The token acts only within those permissions.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly placeholder: "cfut_...";
                    readonly help: "Create a Cloudflare API token with the permissions you need (Cloudflare dashboard, API tokens). It is sent as a bearer token. The connection check calls the user token verification request, so use a user token.";
                }];
            };
        };
    };
    readonly coda: {
        readonly name: "Coda";
        readonly mcp: {
            readonly url: "https://docs.superhuman.com/apis/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly token: {
                readonly type: "secret";
                readonly label: "Personal access token";
                readonly permissions: "Acts as the account the token was made for, with the access the token was given (the help page says to select the MCP option when generating it).";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "Generate it from your Superhuman Docs account page with the MCP option selected.";
                }];
            };
        };
    };
    readonly confluence: {
        readonly name: "Confluence";
        readonly mcp: {
            readonly url: "https://mcp.atlassian.com/v2/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }, {
                readonly credential: "mcp_api_token";
                readonly send: {
                    readonly basic: {
                        readonly username: "{email}";
                        readonly password: "{token}";
                    };
                };
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Atlassian";
                readonly permissions: "What the signed-in person can see and do in Confluence and the other Atlassian products the Rovo MCP server reaches; Atlassian says actions respect the person's existing permissions. This sign-in works on the MCP server only, not on the REST API.";
                readonly discover: "https://mcp.atlassian.com/v2/mcp";
            };
            readonly mcp_api_token: {
                readonly type: "secret";
                readonly label: "Personal API token (MCP server)";
                readonly permissions: "What the token's owner can do, limited to the scopes chosen when the token was created. An organization admin must have API token authentication turned on for the Atlassian Rovo MCP server. Sent to the MCP server only.";
                readonly fields: readonly [{
                    readonly id: "email";
                    readonly label: "Atlassian account email";
                    readonly placeholder: "you@example.com";
                    readonly help: "The email address of the Atlassian account that owns the token.";
                }, {
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Create one at id.atlassian.com/manage/api-tokens, with the scopes the agent needs.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "site";
            readonly label: "Confluence site";
            readonly placeholder: "your-domain";
            readonly help: "The first part of your Confluence address. If the address is https://your-domain.atlassian.net, enter your-domain.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
    };
    readonly contentful: {
        readonly name: "Contentful";
        readonly mcp: {
            readonly url: "https://mcp.contentful.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Contentful";
                readonly permissions: "What the signed-in person can already do in Contentful. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.contentful.com/mcp";
            };
        };
    };
    readonly crunchbase: {
        readonly name: "Crunchbase";
        readonly mcp: {
            readonly url: "https://mcp.crunchbase.com";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Crunchbase MCP";
                readonly discover: "https://mcp.crunchbase.com";
                readonly registration: "client_id_document";
                readonly permissions: "Each user grants access from their own Crunchbase account. Their account tier and data-token allowance apply. Shared or unattended access requires separate arrangements with Crunchbase.";
                readonly client: {
                    readonly setup: readonly ["Use a client with a published Client ID Metadata Document and complete the browser consent flow.", "For a manually registered client, add your exact callback URLs under Account Settings > Integrations > MCP."];
                };
            };
        };
    };
    readonly "customer-io": {
        readonly name: "Customer.io";
        readonly mcp: {
            readonly url: "https://{region.mcp}/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_oauth";
            }];
        };
        readonly credentials: {
            readonly mcp_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Customer.io MCP sign-in";
                readonly discover: "https://{region.mcp}/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Sign in to the account that has access to the intended workspace. MCP tools can use account data according to granted access and workspace AI settings.";
            };
        };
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
        }, {
            readonly id: "campaign_id";
            readonly label: "Automation ID";
            readonly help: "Select the numeric ID of an existing automation in the connected workspace.";
            readonly placeholder: "42";
            readonly pattern: "^[1-9][0-9]{0,18}$";
        }];
    };
    readonly datadog: {
        readonly name: "Datadog";
        readonly mcp: {
            readonly url: "https://mcp.{site}/v1/mcp";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Datadog";
                readonly permissions: "Whatever the Datadog user who signs in can do through the MCP server. Datadog says the server forwards the signed-in user's credentials. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.{site}/v1/mcp";
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Personal or Service Access Token";
                readonly permissions: "The access of the token itself: a personal access token acts as its user, a service access token as its service account, limited to the scopes chosen when it was created. Datadog says an AI client's OAuth application scopes do not apply to token connections. This token works on the MCP server only.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "In Datadog, create a personal access token (for yourself) or a service access token (for a shared or automated workflow, from a service account), select only the scopes the agent needs, and set an expiration date.";
                }];
            };
        };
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
        readonly mcp: {
            readonly url: "https://mcp.deepl.com/v1/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_oauth";
            }];
        };
        readonly credentials: {
            readonly mcp_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "DeepL account OAuth";
                readonly discover: "https://mcp.deepl.com/v1/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "Signing in connects as the DeepL account user, with that user's individual permissions.";
            };
        };
        readonly settings: readonly [{
            readonly id: "endpoint";
            readonly label: "DeepL API endpoint";
            readonly help: "Use the standard endpoint for ordinary keys and the Free endpoint for keys ending in :fx. Regional endpoints require a participating plan and setup with DeepL.";
            readonly default: "pro";
            readonly choices: readonly [{
                readonly value: "pro";
                readonly label: "Standard API endpoint";
                readonly hosts: {
                    readonly api: "api.deepl.com";
                };
            }, {
                readonly value: "free";
                readonly label: "Free API endpoint (:fx keys)";
                readonly hosts: {
                    readonly api: "api-free.deepl.com";
                };
            }, {
                readonly value: "united_states";
                readonly label: "United States region";
                readonly hosts: {
                    readonly api: "api-us.deepl.com";
                };
            }, {
                readonly value: "japan";
                readonly label: "Japan region";
                readonly hosts: {
                    readonly api: "api-jp.deepl.com";
                };
            }];
        }];
    };
    readonly digitalocean: {
        readonly name: "DigitalOcean";
        readonly mcp: {
            readonly url: "https://mcp.digitalocean.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly token: {
                readonly type: "secret";
                readonly label: "Personal access token";
                readonly permissions: "Lets the holder do what the token's scopes allow on the account or team it was made for, up to full read and write access to every team resource. The token page says tokens function like passwords.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                }];
            };
        };
    };
    readonly discourse: {
        readonly name: "Discourse";
        readonly mcp: {
            readonly url: "https://{host}/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Discourse MCP";
                readonly permissions: "MCP tools operate with the signed-in Discourse user's forum permissions and the forum's enabled MCP policies.";
                readonly discover: "https://{host}/mcp";
                readonly registration: "client_id_document";
                readonly client: {
                    readonly setup: readonly ["Ask your forum administrator to enable MCP and allow your OAuth client before signing in."];
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Discourse forum hostname";
            readonly placeholder: "forum.example.com";
            readonly help: "Enter the hostname of your forum. Your administrator can enable MCP and control which OAuth clients may connect to that forum.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
    };
    readonly docusign: {
        readonly name: "Docusign eSignature";
        readonly mcp: {
            readonly url: "https://{environment.mcp}/mcp";
            readonly accepts: readonly [{
                readonly credential: "oauth_app";
            }];
        };
        readonly credentials: {
            readonly oauth_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your own Docusign integration key";
                readonly permissions: "Access to Docusign eSignature as the person who signs in, through the MCP tools and the API, within the scopes requested. Docusign says the integration key is the client ID and the secret key proves the app. The signature scope covers eSignature.";
                readonly authorization_url: "https://{environment.account}/oauth/auth";
                readonly token_url: "https://{environment.account}/oauth/token";
                readonly scopes: readonly ["signature"];
                readonly client_auth: "client_secret_basic";
                readonly client: {
                    readonly setup: readonly ["In the Docusign developer account, open Apps and Keys and add an app. Its integration key is the client ID.", "Under Authentication, add a secret key and copy it when it is shown. Docusign shows its full value only once.", "Add this as a redirect URI on the app: {redirect_url}", "Copy the integration key and the secret key into the boxes below.", "For the MCP server, Docusign says a production account must request that the integration key be allowed before it can connect."];
                };
            };
        };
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
        readonly mcp: {
            readonly url: "https://mcp.dropbox.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Dropbox";
                readonly permissions: "The files, sharing links, file requests and Paper docs the signed-in person can already reach in Dropbox, read and changed through the MCP tools. Dropbox says the server acts through the authenticated account. This sign-in works on the MCP server only. A Dropbox admin may restrict which apps people can register or connect.";
                readonly discover: "https://mcp.dropbox.com/mcp";
                readonly token_url: "https://api.dropboxapi.com/oauth2/token";
                readonly client: {
                    readonly setup: readonly ["In the Dropbox App Console (dropbox.com/developers/apps), create an app with Scoped access and Full Dropbox access.", "Enable the file, sharing, account and file request permissions.", "Add this as a redirect URI in the app's OAuth 2 settings: {redirect_url}", "Copy the app key and app secret into the boxes below. If you add a scope later, reconnect to the server."];
                };
            };
        };
    };
    readonly dropcontact: {
        readonly name: "Dropcontact";
        readonly mcp: {
            readonly url: "https://mcp.dropcontact.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_oauth";
            }, {
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Dropcontact MCP OAuth";
                readonly discover: "https://mcp.dropcontact.com/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "Connects the chosen Dropcontact account. Using enrichment or verification MCP tools can consume its credits.";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Dropcontact API key";
                readonly permissions: "The key grants access to the account and its credits. Enrichment and email verification can consume credits.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create an API key in the Dropcontact app.";
                }];
            };
        };
    };
    readonly exa: {
        readonly name: "Exa";
        readonly mcp: {
            readonly url: "https://mcp.exa.ai/mcp";
        };
        readonly credentials: {};
    };
    readonly fathom: {
        readonly name: "Fathom";
        readonly mcp: {
            readonly url: "https://api.fathom.ai/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Fathom MCP";
                readonly discover: "https://api.fathom.ai/mcp";
                readonly registration: "dynamic";
                readonly permissions: "OAuth uses the signed-in user's viewing permissions. Available tools can read meeting summaries, full transcripts, and action items. The hosted server is available on all Fathom plans for work-email accounts. The semantic meeting search tools require Teams in Fathom.";
            };
        };
    };
    readonly figma: {
        readonly name: "Figma";
        readonly mcp: {
            readonly url: "https://{version.mcp}/mcp";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Figma";
                readonly permissions: "The Figma files the signed-in person can already open, read and, where their seat and file access allow, changed through the MCP tools. This sign-in works on the MCP server only, not on the API. Figma says only clients listed in its MCP catalog can connect to the server, so Figma may refuse this sign-in for a client it has not listed.";
                readonly discover: "https://{version.mcp}/mcp";
                readonly client: {
                    readonly setup: readonly ["Figma's MCP server accepts only apps listed in the Figma MCP catalog. Enter the client ID of an app Figma has listed."];
                };
            };
        };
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
    readonly firecrawl: {
        readonly name: "Firecrawl";
        readonly mcp: {
            readonly url: "https://mcp.firecrawl.dev/v2/mcp-oauth";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Firecrawl";
                readonly permissions: "The user signs in and approves a Firecrawl team. Each MCP connection gets its own team key, which the client does not see. Available tools and credit usage follow the selected team's plan.";
                readonly discover: "https://mcp.firecrawl.dev/v2/mcp-oauth";
                readonly registration: "client_id_document";
            };
        };
    };
    readonly freshdesk: {
        readonly name: "Freshdesk";
        readonly mcp: {
            readonly url: "https://{subdomain}.freshdesk.com/mcp";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "{token}";
                };
            }];
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Freshdesk API key";
                readonly permissions: "Everything the key's owner can do in Freshdesk through the MCP server: Freshdesk says actions performed through MCP inherit the permissions of the API key, that the server has no authorization layer of its own, and that only users with the administrator or agent role can use it. A key belonging to a limited role restricts the tools accordingly.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Your personal API key, shown below the change-password section of your profile settings in the Freshdesk support portal.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Freshdesk subdomain";
            readonly placeholder: "acme";
            readonly help: "The first part of your Freshdesk address. If the address is https://acme.freshdesk.com, enter acme. Freshdesk says custom domains are not supported for the MCP endpoint, so use the freshdesk.com address.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
    };
    readonly freshservice: {
        readonly name: "Freshservice";
        readonly mcp: {
            readonly url: "https://{subdomain}.freshservice.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }, {
                readonly credential: "mcp_agent_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "{key}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Freshservice";
                readonly discover: "https://{subdomain}.freshservice.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Available on Growth, Pro, and Enterprise. MCP tools use the signed-in role and the server configuration selected by an administrator. Enabled tools can read or write the account.";
                readonly client: {
                    readonly setup: readonly ["Use a Freshworks Developer account. Ask your organization administrator to provision one if needed.", "In Freshservice, open Admin Settings, MCP, MCP Details and confirm the server URL and enabled tools."];
                };
            };
            readonly mcp_agent_key: {
                readonly type: "secret";
                readonly label: "Freshservice individual agent API key";
                readonly permissions: "For agents using clients without OAuth. Requesters use OAuth.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Individual API key";
                    readonly secret: true;
                    readonly help: "Copy your own Freshservice agent API key from Profile Settings.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Freshservice subdomain";
            readonly placeholder: "acme";
            readonly pattern: "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$";
            readonly help: "Enter the first label of your original Freshservice hostname. For acme.freshservice.com, enter acme.";
        }];
    };
    readonly front: {
        readonly name: "Front";
        readonly mcp: {
            readonly url: "https://mcp.frontapp.com/mcp";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "mcp_oauth";
            }];
        };
        readonly credentials: {
            readonly mcp_oauth: {
                readonly type: "oauth";
                readonly label: "Sign in with Front, using your own Front app (MCP server)";
                readonly permissions: "What the signed-in teammate's Front role allows, limited by the read, write and send scopes of the app. This sign-in works on the MCP server only.";
                readonly authorization_url: "https://app.frontapp.com/oauth/authorize";
                readonly token_url: "https://app.frontapp.com/oauth/token";
                readonly client_auth: "client_secret_basic";
                readonly scopes: readonly ["feature:mcp"];
                readonly client: {
                    readonly setup: readonly ["In Front, open Settings, then Company, then Developer, and create an app.", "Add the Front MCP feature to the app and note its client ID and client secret.", "Add this redirect URL: {redirect_url}", "Request only the resource permissions the use needs.", "Copy the client ID and client secret into the boxes below."];
                };
            };
        };
    };
    readonly fullstory: {
        readonly name: "Fullstory";
        readonly mcp: {
            readonly url: "https://{region.mcp}/mcp/fullstory";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Fullstory API key";
                readonly permissions: "Start with a Standard key. Broader roles can retrieve more user data or change privacy rules. MCP is available on every plan when StoryAI and Fullstory MCP are enabled for the organization. Some tools require additional plan features.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In the intended Fullstory organization, open Settings, Integrations, then API Keys. Create a Standard key and save its value.";
                }];
            };
        };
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
    };
    readonly getresponse: {
        readonly name: "GetResponse";
        readonly mcp: {
            readonly url: "https://mcp.getresponse.com/";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to GetResponse MCP";
                readonly discover: "https://mcp.getresponse.com/";
                readonly registration: "dynamic";
                readonly permissions: "MCP actions run with the permissions of the GetResponse account you authorize. The server includes tools that can create or update account data.";
            };
        };
    };
    readonly github: {
        readonly name: "GitHub";
        readonly mcp: {
            readonly url: "https://api.githubcopilot.com/mcp/";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "app";
            }];
        };
        readonly credentials: {
            readonly token: {
                readonly type: "secret";
                readonly label: "Personal access token";
                readonly permissions: "Chosen when the token is created. A fine-grained token lists the repositories it can reach and read or write access for each area.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly placeholder: "github_pat_...";
                    readonly help: "Create a fine-grained token at github.com/settings/personal-access-tokens.";
                }];
            };
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your GitHub App";
                readonly permissions: "Set on the GitHub App itself, not requested at sign-in. The person signing in can only grant what both they and the app are allowed to do.";
                readonly authorization_url: "https://github.com/login/oauth/authorize";
                readonly token_url: "https://github.com/login/oauth/access_token";
                readonly scopes: readonly [];
                readonly client: {
                    readonly setup: readonly ["Register a GitHub App at github.com/settings/apps/new.", "Set its callback URL to: {redirect_url}", "Choose the repository and account permissions the agent should have.", "Generate a client secret, then copy the client ID and secret into the boxes below."];
                };
                readonly refresh: {
                    readonly rotates: true;
                };
            };
        };
    };
    readonly gitlab: {
        readonly name: "GitLab";
        readonly mcp: {
            readonly url: "https://{host}/api/v4/mcp";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "fine_grained_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with GitLab";
                readonly permissions: "Read and write access to the GitLab MCP server's tools as the person who signs in (GitLab's mcp scope). Each tool still checks that person's own project and group permissions when it is called. This sign-in is used on the MCP server only.";
                readonly discover: "https://{host}/api/v4/mcp";
            };
            readonly fine_grained_token: {
                readonly type: "secret";
                readonly label: "Fine-grained personal access token";
                readonly permissions: "Only the resources and permissions chosen when the token was created, and only where its owner is allowed to act. The MCP server takes it only if it has the MCP tool resource with the Execute permission.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Fine-grained personal access token";
                    readonly secret: true;
                    readonly help: "In GitLab, select your avatar, then Edit profile, then Access > Personal access tokens, and from Generate token choose Fine-grained token. For the MCP server add the MCP tool resource with Execute. For the API add the User resource with Read, which the connection check (GET /user) needs. Then add each resource the agent should reach; MCP tools need those permissions too. Save the token: GitLab does not show it again after you leave the page.";
                }];
            };
        };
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
        readonly mcp: {
            readonly url: "https://gmailmcp.googleapis.com/mcp/v1";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with your Google Cloud OAuth client";
                readonly permissions: "Whatever the Google account that signs in has allowed, among the Gmail scopes the server lists: read, compose, modify (read, write and send mail, but not permanent deletion) and, for create_filter only, basic settings. Gmail classes readonly, compose and modify as restricted scopes. This sign-in works on the MCP server only.";
                readonly discover: "https://gmailmcp.googleapis.com/mcp/v1";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["Open the Google Cloud console and select or create a project.", "Enable the Gmail API (gmail.googleapis.com) and the Gmail MCP API (gmailmcp.googleapis.com).", "Under Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). Name the app \"Gmail MCP Server\". If the audience is External, add yourself as a test user.", "Under Data Access, add the scopes gmail.readonly, gmail.compose and gmail.modify, and gmail.settings.basic if the agent should create filters.", "Under Clients choose Create Client, select the Web application type, and select \"Use this client for an AI-powered agent\".", "Add this authorized redirect URI: {redirect_url}", "Copy the client ID and secret into the boxes below."];
                };
            };
        };
    };
    readonly gong: {
        readonly name: "Gong";
        readonly mcp: {
            readonly url: "https://mcp.gong.io/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Gong";
                readonly permissions: "Lets the agent use the Gong MCP server as the person who signs in: find calls, read call transcripts and get AI-generated insights about accounts, deals and contacts. Gong says the server is read-only. With personal access it sees only what that person may view in Gong; with shared access it sees all the company's Gong data, through fewer tools.";
                readonly discover: "https://mcp.gong.io/mcp";
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Gong API host";
            readonly placeholder: "company-17.api.gong.io";
            readonly help: "The host of your company's API base address, shown in Gong at https://app.gong.io/company/api-authentication?currentTab=MY_API_TAB (a technical administrator can open it). If the base URL is https://company-17.api.gong.io, enter company-17.api.gong.io.";
            readonly host: {
                readonly suffixes: readonly ["api.gong.io"];
            };
        }];
    };
    readonly "google-calendar": {
        readonly name: "Google Calendar";
        readonly mcp: {
            readonly url: "https://calendarmcp.googleapis.com/mcp/v1";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Google, using your own OAuth client";
                readonly permissions: "Through the Calendar MCP server, as the person who signs in: list their calendars, read their events and availability, and create, change, answer and (on the main endpoint) delete events. Google's configuration page asks for four scopes: calendar.calendarlist.readonly, calendar.events.freebusy, calendar.events.readonly and calendar.events. This sign-in works on the MCP server only.";
                readonly discover: "https://calendarmcp.googleapis.com/mcp/v1";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["In Google Cloud, create or choose a project, and enable the Google Calendar API and the Calendar MCP API.", "In Google Auth Platform, configure the OAuth consent screen, set the audience to Internal, or to External with test users added, and under Data Access add the scopes calendar.calendarlist.readonly, calendar.events.freebusy, calendar.events.readonly and calendar.events (each under https://www.googleapis.com/auth/).", "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}", "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."];
                };
            };
        };
    };
    readonly "google-chat": {
        readonly name: "Google Chat";
        readonly mcp: {
            readonly url: "https://chatmcp.googleapis.com/mcp/v1";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with your Google Cloud OAuth client";
                readonly permissions: "Through the Chat MCP server, as the person who signs in: list and search their conversations, read messages and members, send messages, mark conversations read or unread and change their notification settings, within the scopes granted (chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly, chat.messages.create, chat.users.readstate, chat.users.spacesettings). This sign-in works on the MCP server only.";
                readonly discover: "https://chatmcp.googleapis.com/mcp/v1";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["Open the Google Cloud console and select or create a project.", "Enable the Google Chat API (chat.googleapis.com) and the Chat MCP API (chatmcp.googleapis.com).", "To send messages, also configure a Chat app: on the Google Chat API Configuration page enter an app name, avatar URL and description, turn Enable interactive features off, and save.", "Under Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). If the audience is External, add yourself as a test user.", "Under Data Access, add the scopes chat.spaces.readonly, chat.memberships.readonly, chat.messages.readonly, chat.messages.create, chat.users.readstate and chat.users.spacesettings (each under https://www.googleapis.com/auth/).", "Under Clients choose Create Client, select the Web application type, and select \"Use this client for an AI-powered agent\".", "Add this authorized redirect URI: {redirect_url}", "Copy the client ID and secret into the boxes below."];
                };
            };
        };
    };
    readonly "google-cloud-pubsub": {
        readonly name: "Google Cloud Pub/Sub";
        readonly mcp: {
            readonly url: "https://pubsub.googleapis.com/mcp";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with your own Google OAuth client";
                readonly permissions: "Allows tool calls with mcp.tools.call. Pub/Sub IAM permissions determine which calls can read or change topics, subscriptions and snapshots, or publish messages.";
                readonly discover: "https://pubsub.googleapis.com/mcp";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["Enable the Pub/Sub API in the project. Ask its administrator for MCP Tool User and only the Pub/Sub IAM permissions needed for the intended operations.", "Create a Web application OAuth client in Google Auth Platform and configure consent for the Google account and Pub/Sub scope.", "Register this authorized redirect URI: {redirect_url}", "Copy the client ID and client secret into the boxes below."];
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "project";
            readonly label: "Google Cloud project identifier";
            readonly pattern: "^(?:[a-z][a-z0-9-]{4,28}[a-z0-9]|[0-9]{6,30})$";
            readonly placeholder: "example-project";
        }, {
            readonly id: "topic";
            readonly label: "Topic ID";
            readonly pattern: "^(?!goog)[A-Za-z][A-Za-z0-9._~+-]{2,254}$";
            readonly placeholder: "example-topic";
            readonly help: "Enter one topic ID without the project or path prefix. This setup uses IDs without literal percent signs.";
        }];
    };
    readonly "google-cloud-storage": {
        readonly name: "Google Cloud Storage";
        readonly mcp: {
            readonly url: "https://storage.googleapis.com/storage/mcp";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Cloud Storage MCP";
                readonly discover: "https://storage.googleapis.com/storage/mcp";
                readonly registration: "preregistered";
                readonly permissions: "Requires the Cloud Storage API, roles/mcp.toolUser in the Google Cloud project, and the permissions for the chosen operation. Review the consent scope and use an identity with only the intended operation permissions.";
                readonly client: {
                    readonly setup: readonly ["Create a Google OAuth client for the MCP host.", "Register the MCP host callback in that client: {redirect_url}"];
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "bucket";
            readonly label: "Cloud Storage bucket name";
            readonly pattern: "^(?=[a-z0-9])(?=.{3,222}$)(?:[a-z0-9_-]{1,63}\\.)*[a-z0-9_-]{0,62}[a-z0-9]$";
            readonly help: "Enter the bucket name shown in the Cloud Storage console, without gs:// or an object path.";
        }];
    };
    readonly "google-contacts": {
        readonly name: "Google Contacts";
        readonly mcp: {
            readonly url: "https://people.googleapis.com/mcp/v1";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with your Google Cloud OAuth client";
                readonly discover: "https://people.googleapis.com/mcp/v1";
                readonly registration: "pre_registered";
                readonly permissions: "Request https://www.googleapis.com/auth/contacts.readonly to search the signed-in person's contacts.";
                readonly client: {
                    readonly setup: readonly ["Enable People API and the People MCP server for the project.", "Create a web OAuth client and select Use this client for an AI-powered agent.", "Register this authorized redirect URI: {redirect_url}", "Select the scope https://www.googleapis.com/auth/contacts.readonly."];
                };
            };
        };
    };
    readonly "google-docs": {
        readonly name: "Google Docs";
        readonly mcp: {
            readonly url: "https://docsmcp.googleapis.com/mcp/v1";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Google, using your own OAuth client";
                readonly permissions: "Through the Docs MCP server, as the person who signs in: read a document and update it (the server has two tools, read_doc and update_doc). Google's configuration page asks for four scopes: drive.readonly, drive.file, documents.readonly and documents. This sign-in works on the MCP server only.";
                readonly discover: "https://docsmcp.googleapis.com/mcp/v1";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["In Google Cloud, create or choose a project, and enable the Google Docs API (docs.googleapis.com) and the Docs MCP API (docsmcp.googleapis.com).", "In Google Auth Platform, create the OAuth consent screen (Google's example app name is Docs MCP Server), set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly, drive.file, documents.readonly and documents (each under https://www.googleapis.com/auth/).", "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}", "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."];
                };
            };
        };
    };
    readonly "google-drive": {
        readonly name: "Google Drive";
        readonly mcp: {
            readonly url: "https://drivemcp.googleapis.com/mcp/v1";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Google, using your own OAuth client";
                readonly permissions: "Through the Drive MCP server, as the person who signs in: search, read, download, create, copy, update and trash files, read their permissions and revisions, and list shared drives. Google's configuration page asks for two scopes: drive.readonly and drive.file (files the app creates or opens). The server's own metadata also lists the full drive scope. This sign-in works on the MCP server only.";
                readonly discover: "https://drivemcp.googleapis.com/mcp/v1";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["In Google Cloud, create or choose a project, and enable the Google Drive API (drive.googleapis.com) and the Drive MCP API (drivemcp.googleapis.com).", "In Google Auth Platform, configure the OAuth consent screen (Branding, Audience, Data Access). Name the app \"Drive MCP Server\", set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly and drive.file (each under https://www.googleapis.com/auth/).", "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}", "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."];
                };
            };
        };
    };
    readonly "google-sheets": {
        readonly name: "Google Sheets";
        readonly mcp: {
            readonly url: "https://sheetsmcp.googleapis.com/mcp/v1";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Google, using your own OAuth client";
                readonly permissions: "Through the Sheets MCP server, as the person who signs in: read spreadsheet values and structure, write values and formulas, append rows, insert rows or columns, clear ranges, copy a sheet to another spreadsheet and apply batch changes. Google's configuration page asks for four scopes: drive.readonly, drive.file, spreadsheets.readonly and spreadsheets. This sign-in works on the MCP server only.";
                readonly discover: "https://sheetsmcp.googleapis.com/mcp/v1";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["In Google Cloud, create or choose a project, and enable the Google Sheets API (sheets.googleapis.com) and the Sheets MCP API (sheetsmcp.googleapis.com).", "In Google Auth Platform, create the OAuth consent screen (Google's example app name is Sheets MCP Server), set the audience to Internal, or to External with test users added, and under Data Access add the scopes drive.readonly, drive.file, spreadsheets.readonly and spreadsheets (each under https://www.googleapis.com/auth/).", "In Google Auth Platform, Clients, choose Create client, set the application type to Web application, and add this redirect URI: {redirect_url}", "Select \"Use this client for an AI-powered agent\", create the client, then copy its client ID and client secret into the boxes below."];
                };
            };
        };
    };
    readonly "google-slides": {
        readonly name: "Google Slides";
        readonly mcp: {
            readonly url: "https://slidesmcp.googleapis.com/mcp/v1self";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Slides MCP with your own OAuth client";
                readonly discover: "https://slidesmcp.googleapis.com/mcp/v1self";
                readonly registration: "pre_registered";
                readonly permissions: "Select the presentations.readonly scope for read-only access.";
                readonly client: {
                    readonly setup: readonly ["Enable the Google Slides MCP server and configure the OAuth consent screen.", "Create a Web application client with this authorized redirect URI: {redirect_url}", "Select Use this client for an AI-powered agent and copy the client ID and secret."];
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "presentation_id";
            readonly label: "Google Slides presentation ID";
        }];
    };
    readonly "google-tasks": {
        readonly name: "Google Tasks";
        readonly mcp: {
            readonly url: "https://tasksmcp.googleapis.com/mcp/v1";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with your Google Cloud OAuth client";
                readonly permissions: "Whatever the Google account that signs in has allowed, among the two Tasks scopes the server lists: view tasks (tasks.readonly) and create, edit, organize and delete all tasks (tasks). This sign-in works on the MCP server only.";
                readonly discover: "https://tasksmcp.googleapis.com/mcp/v1";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["In the Google Cloud console, go to Google Auth Platform, then Clients, then Create Client.", "Select Web application as the application type and enter a name.", "Under Authorized redirect URIs choose Add URI and add this address: {redirect_url}", "Check that \"Use this client for an AI-powered agent\" is selected.", "Choose Create and copy the client ID and client secret into the boxes below."];
                };
            };
        };
    };
    readonly grafana: {
        readonly name: "Grafana";
        readonly mcp: {
            readonly url: "https://mcp.grafana.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "cloud_mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly cloud_mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Grafana Cloud MCP";
                readonly permissions: "The connection acts as the Grafana Cloud user with the stack, tool areas, and access level approved during consent. Leave Read access selected and clear both Query any data source and Write access to omit raw SQL and write tools. A stack without tool-area controls grants all tool areas allowed by the selected access level.";
                readonly discover: "https://mcp.grafana.com/mcp";
                readonly registration: "client_id_document";
                readonly client: {
                    readonly setup: readonly ["Enable Grafana Cloud MCP for the stack and complete the browser consent flow with a user who has the required Grafana Assistant permissions."];
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "stack_host";
            readonly label: "Grafana Cloud stack hostname";
            readonly help: "Enter the hostname of the Grafana Cloud stack where the service account was created.";
            readonly placeholder: "example.grafana.net";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.grafana\\.net$";
            readonly host: {
                readonly suffixes: readonly ["grafana.net"];
            };
        }, {
            readonly id: "namespace";
            readonly label: "Grafana Cloud dashboard namespace";
            readonly help: "Enter stacks- followed by the instance ID for the stack.";
            readonly placeholder: "stacks-12345";
            readonly pattern: "^stacks-[0-9]+$";
        }];
    };
    readonly "gravity-forms": {
        readonly name: "Gravity Forms";
        readonly mcp: {
            readonly url: "https://{host}/wp-json/mcp/gravityforms";
            readonly accepts: readonly [{
                readonly credential: "app_password";
                readonly send: {
                    readonly basic: {
                        readonly username: "{username}";
                        readonly password: "{password}";
                    };
                };
            }];
        };
        readonly credentials: {
            readonly app_password: {
                readonly type: "secret";
                readonly label: "WordPress Application Password";
                readonly fields: readonly [{
                    readonly id: "username";
                    readonly label: "WordPress username";
                    readonly secret: false;
                }, {
                    readonly id: "password";
                    readonly label: "Application Password";
                    readonly secret: true;
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "WordPress host";
            readonly placeholder: "forms.example.org";
            readonly host: {
                readonly owner_named: true;
            };
        }, {
            readonly id: "form_id";
            readonly label: "Existing form ID";
            readonly placeholder: "1";
            readonly pattern: "^[0-9]+$";
        }];
    };
    readonly heap: {
        readonly name: "Heap";
        readonly mcp: {
            readonly url: "https://mcp.heapanalytics.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Heap MCP";
                readonly discover: "https://mcp.heapanalytics.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Heap MCP is in Early Access. A Heap Admin must sign its Beta Agreement, and the user needs MCP Read Access and access to the chosen project. The connection can search event, property, and segment definitions and run analyses within the user's existing Heap permissions.";
            };
        };
    };
    readonly helpscout: {
        readonly name: "Help Scout";
        readonly mcp: {
            readonly url: "https://mcp.helpscout.net/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_oauth";
            }];
        };
        readonly credentials: {
            readonly mcp_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Help Scout (MCP server)";
                readonly permissions: "What the signed-in Help Scout user can view: the connector acts as that user, and Help Scout says it is read-only.";
                readonly discover: "https://mcp.helpscout.net/mcp";
                readonly registration: "dynamic";
            };
        };
    };
    readonly highlevel: {
        readonly name: "HighLevel";
        readonly mcp: {
            readonly url: "https://services.leadconnectorhq.com/mcp/openai/v2";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to HighLevel MCP";
                readonly discover: "https://services.leadconnectorhq.com/mcp/openai/v2";
                readonly registration: "dynamic";
            };
        };
        readonly settings: readonly [{
            readonly id: "location_id";
            readonly label: "Sub-account location ID";
            readonly help: "Find the Location ID in the sub-account's Business Profile settings.";
        }];
    };
    readonly honeycomb: {
        readonly name: "Honeycomb";
        readonly mcp: {
            readonly url: "https://{region.mcp}/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Honeycomb MCP";
                readonly discover: "https://{region.mcp}/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "OAuth advertises mcp:read and mcp:write. The approved team, scope, and plan govern which telemetry and tools the client can access.";
                readonly client: {
                    readonly setup: readonly ["Choose the same region as your Honeycomb team and complete browser consent."];
                };
            };
        };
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
    };
    readonly hubspot: {
        readonly name: "HubSpot";
        readonly mcp: {
            readonly url: "https://mcp.hubspot.com";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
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
        };
    };
    readonly "hugging-face": {
        readonly name: "Hugging Face";
        readonly mcp: {
            readonly url: "https://huggingface.co/mcp";
            readonly accepts: readonly [{
                readonly credential: "hub_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly hub_token: {
                readonly type: "secret";
                readonly label: "Hugging Face Hub read token";
                readonly permissions: "Use a read or fine-grained token limited to the repositories you need.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "User access token";
                    readonly secret: true;
                }];
            };
        };
    };
    readonly hunter: {
        readonly name: "Hunter";
        readonly mcp: {
            readonly url: "https://mcp.hunter.io/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }, {
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-API-Key";
                    readonly value: "{token}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Hunter MCP";
                readonly discover: "https://mcp.hunter.io/mcp";
                readonly registration: "dynamic";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Hunter personal API key";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy the key from Account, then API.";
                }];
            };
        };
    };
    readonly incidentio: {
        readonly name: "incident.io";
        readonly mcp: {
            readonly url: "https://mcp.incident.io/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with incident.io";
                readonly permissions: "What the signed-in person can see and do in incident.io. Actions are attributed to that person's own user. The connection lasts 28 days, then must be approved again.";
                readonly discover: "https://mcp.incident.io/mcp";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "API key";
                readonly permissions: "What the key was given when it was created in incident.io: permissions are chosen at creation and cannot be changed later. The key acts as a service actor and works until it is deleted.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Create one under Settings, then API keys, in incident.io. The token is shown only once.";
                }];
            };
        };
    };
    readonly insightly: {
        readonly name: "Insightly CRM";
        readonly mcp: {
            readonly url: "https://mcp.insightly.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Insightly CRM MCP";
                readonly discover: "https://mcp.insightly.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Access follows the signed-in user's permissions in the selected CRM instance. The server can read, create, and update records within those permissions.";
            };
        };
        readonly settings: readonly [{
            readonly id: "pod";
            readonly label: "Insightly API pod";
            readonly placeholder: "na1";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Open User Settings and find the API URL beneath the API key. For api.na1.insightly.com, enter na1.";
        }];
    };
    readonly intercom: {
        readonly name: "Intercom";
        readonly mcp: {
            readonly url: "https://{region.mcp}/mcp";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Intercom";
                readonly permissions: "What Intercom's consent page lists: view conversations and add internal notes to them, view contacts and companies, view, create and update articles, view Fin audiences, and use Fin Operator. You act as the teammate who signs in. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://{region.mcp}/mcp";
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Access token";
                readonly permissions: "The permissions selected for the Intercom app the token belongs to, in the workspace where that app is installed. The token is issued to the teammate who installed the app or last regenerated the token, and it reaches only the conversations that teammate can access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Access token";
                    readonly secret: true;
                    readonly help: "In the Developer Hub (app.intercom.com/a/apps/_/developer-hub), open your app, then Configure, then Authentication, and copy the Access Token. Intercom says to treat it like a password and not to give it to a third party.";
                }];
            };
        };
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
        readonly mcp: {
            readonly url: "https://mcp.jina.ai/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Jina AI API key";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
        };
    };
    readonly jira: {
        readonly name: "Jira";
        readonly mcp: {
            readonly url: "https://mcp.atlassian.com/v2/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }, {
                readonly credential: "mcp_api_token";
                readonly send: {
                    readonly basic: {
                        readonly username: "{email}";
                        readonly password: "{token}";
                    };
                };
            }, {
                readonly credential: "service_account_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Atlassian";
                readonly permissions: "What the signed-in person can see and do in Jira and the other Atlassian products the Rovo MCP server reaches; Atlassian says actions respect the person's existing permissions. This sign-in works on the MCP server only, not on the REST API.";
                readonly discover: "https://mcp.atlassian.com/v2/mcp";
            };
            readonly mcp_api_token: {
                readonly type: "secret";
                readonly label: "Personal API token (MCP server)";
                readonly permissions: "What the token's owner can do, limited to the scopes chosen when the token was created. An organization admin must have API token authentication turned on for the Atlassian Rovo MCP server. Sent to the MCP server only.";
                readonly fields: readonly [{
                    readonly id: "email";
                    readonly label: "Atlassian account email";
                    readonly placeholder: "you@example.com";
                    readonly help: "The email address of the Atlassian account that owns the token.";
                }, {
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Create one at id.atlassian.com/manage/api-tokens, with the scopes the agent needs.";
                }];
            };
            readonly service_account_key: {
                readonly type: "secret";
                readonly label: "Service account API key (MCP server)";
                readonly permissions: "What the service account can do, limited to the scopes chosen when the key was created. Atlassian says the key should include read:me and read:account, or the server cannot identify the account or find its sites.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Service account API key";
                    readonly secret: true;
                    readonly help: "An Atlassian admin creates a service account and generates an API key with the required scopes.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "site";
            readonly label: "Jira site";
            readonly placeholder: "your-domain";
            readonly help: "The first part of your Jira address. If the address is https://your-domain.atlassian.net, enter your-domain.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
    };
    readonly jotform: {
        readonly name: "Jotform";
        readonly mcp: {
            readonly url: "https://mcp.jotform.com";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Jotform";
                readonly permissions: "What you approve on Jotform's consent screen: access to your forms and submissions for the assistant you connect, governed by scopes. Protected health information is reachable only on a HIPAA-enabled plan, and only when the scopes granted include it. You can review or end each connection in your account under Connected Apps, Jotform MCP, Clients.";
                readonly discover: "https://mcp.jotform.com";
            };
        };
    };
    readonly kit: {
        readonly name: "Kit";
        readonly mcp: {
            readonly url: "https://app.kit.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Kit";
                readonly permissions: "Reads and changes account data within the signed-in Kit user's permissions. Kit documents tool execution on Creator and Pro plans.";
                readonly discover: "https://app.kit.com/mcp";
                readonly registration: "dynamic";
            };
        };
    };
    readonly klaviyo: {
        readonly name: "Klaviyo";
        readonly mcp: {
            readonly url: "https://mcp.klaviyo.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Klaviyo";
                readonly permissions: "What the signed-in person can see and do in Klaviyo. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.klaviyo.com/mcp";
                readonly registration: "dynamic";
            };
        };
    };
    readonly launchdarkly: {
        readonly name: "LaunchDarkly";
        readonly mcp: {
            readonly url: "https://mcp.launchdarkly.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with LaunchDarkly";
                readonly permissions: "Acts in your LaunchDarkly account as you, through the hosted MCP server, with whatever your member role allows. LaunchDarkly says the toolsets and writes options only narrow which tools your AI client sees and do not limit what the connection can do; use a limited member role for that. The pass lasts two hours and is renewed for you; you re-authorize every 90 days. It works on the MCP server only.";
                readonly discover: "https://mcp.launchdarkly.com/mcp";
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "LaunchDarkly instance";
            readonly placeholder: "app.launchdarkly.com";
            readonly help: "The host of your LaunchDarkly instance, which is the base URI of its REST API; app.launchdarkly.com for the commercial instance, app.eu.launchdarkly.com for the EU instance or app.launchdarkly.us for the federal instance. The hosted MCP server is not available on the EU and federal instances.";
            readonly host: {
                readonly suffixes: readonly ["app.launchdarkly.com", "app.eu.launchdarkly.com", "app.launchdarkly.us"];
            };
        }];
    };
    readonly lemlist: {
        readonly name: "Lemlist";
        readonly mcp: {
            readonly url: "https://app.lemlist.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }, {
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-API-Key";
                    readonly value: "{api_key}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Lemlist MCP";
                readonly discover: "https://app.lemlist.com/mcp";
                readonly registration: "dynamic";
                readonly client: {
                    readonly setup: readonly ["Use a client name other than the reserved Lemlist name."];
                };
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Lemlist API key";
                readonly fields: readonly [{
                    readonly id: "api_key";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
        };
    };
    readonly linear: {
        readonly name: "Linear";
        readonly mcp: {
            readonly url: "https://mcp.linear.app/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Linear";
                readonly permissions: "What the signed-in person can see and do in Linear. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.linear.app/mcp";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Personal API key";
                readonly permissions: "Everything the key's owner can do in Linear, unless the key was created with narrower access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal API key";
                    readonly secret: true;
                    readonly placeholder: "lin_api_...";
                    readonly help: "Create one in Linear's settings.";
                }];
            };
        };
    };
    readonly linkup: {
        readonly name: "Linkup";
        readonly mcp: {
            readonly url: "https://mcp.linkup.so/mcp";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Linkup API key";
                readonly permissions: "Uses the Linkup account belonging to the key. The named API request reads the current credit balance. The hosted MCP tools can consume credits for search, fetch, and long-running research.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Linkup API key";
                    readonly secret: true;
                    readonly help: "Create a key in your Linkup account dashboard and send it in the HTTP Authorization header.";
                }];
            };
        };
    };
    readonly mailerlite: {
        readonly name: "MailerLite";
        readonly mcp: {
            readonly url: "https://mcp.mailerlite.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to MailerLite";
                readonly permissions: "Authorizes the MCP client to read and manage MailerLite account data, including subscribers, campaigns, and groups. Available operations depend on account access.";
                readonly discover: "https://mcp.mailerlite.com/mcp";
                readonly registration: "dynamic";
            };
        };
    };
    readonly mailjet: {
        readonly name: "Mailjet";
        readonly mcp: {
            readonly url: "https://dev.mailjet.com/mcp";
        };
        readonly credentials: {};
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Mailjet API environment";
            readonly help: "Choose US architecture if Mailjet provisioned your account there.";
            readonly default: "standard";
            readonly choices: readonly [{
                readonly value: "standard";
                readonly label: "Standard";
                readonly hosts: {
                    readonly api: "api.mailjet.com";
                };
            }, {
                readonly value: "us";
                readonly label: "US architecture";
                readonly hosts: {
                    readonly api: "api.us.mailjet.com";
                };
            }];
        }];
    };
    readonly mattermost: {
        readonly name: "Mattermost";
        readonly mcp: {
            readonly url: "https://{host}/plugins/mattermost-ai/mcp-server/mcp";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "personal_access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Mattermost";
                readonly permissions: "What the person who signs in can do in Mattermost, through the MCP server's tools. Channel, team and role permissions apply to every call. This sign-in is used on the MCP server only.";
                readonly discover: "https://{host}/plugins/mattermost-ai/mcp-server/mcp";
            };
            readonly personal_access_token: {
                readonly type: "secret";
                readonly label: "Personal access token";
                readonly permissions: "Everything the Mattermost account it belongs to can do through the REST API and the MCP server, until it is revoked. A token made for a System Admin account has System Admin privileges.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly help: "A System Admin first enables personal access tokens in System Console > Integrations > Integration Management; by default only System Admins may create them. Sign in as the account the agent should act as, go to Profile > Security > Personal Access Tokens, select Create Token, enter a description and select Save. Copy the token now: Mattermost does not show it again. A bot account's access token, copied when the bot is created under Integrations > Bot Accounts, works the same way.";
                }];
            };
        };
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
    readonly mindee: {
        readonly name: "Mindee";
        readonly mcp: {
            readonly url: "https://docs.mindee.com/~gitbook/mcp";
        };
        readonly credentials: {};
    };
    readonly miro: {
        readonly name: "Miro";
        readonly mcp: {
            readonly url: "https://mcp.miro.com/";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Miro";
                readonly permissions: "The boards the signed-in person can open in the team they choose during sign-in. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.miro.com/";
                readonly registration: "dynamic";
            };
        };
    };
    readonly mixpanel: {
        readonly name: "Mixpanel";
        readonly mcp: {
            readonly url: "https://{region.mcp}/mcp";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Mixpanel";
                readonly permissions: "What the signed-in person can see and do in Mixpanel through the MCP server. Users sign in through a browser with their Mixpanel credentials.";
                readonly discover: "https://{region.mcp}/mcp";
            };
        };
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
        readonly mcp: {
            readonly url: "https://mcp.monday.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with monday.com";
                readonly permissions: "What the signed-in person can see and do in monday.com, narrowed to the permissions they approve on the consent screen. This sign-in is documented for the MCP server only.";
                readonly discover: "https://mcp.monday.com/mcp";
            };
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Personal API token";
                readonly permissions: "Everything the token's owner can do in monday.com.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal API token";
                    readonly secret: true;
                    readonly help: "In monday.com, click your profile picture, choose Developers, then API token and Show. Account admins can also use Administration, Connections, Personal API token.";
                }];
            };
        };
    };
    readonly netlify: {
        readonly name: "Netlify";
        readonly mcp: {
            readonly url: "https://mcp.netlify.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Netlify";
                readonly permissions: "What the signed-in person can see and do in Netlify through the MCP server. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.netlify.com/mcp";
            };
        };
    };
    readonly nocodb: {
        readonly name: "NocoDB";
        readonly mcp: {
            readonly url: "https://app.nocodb.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to NocoDB MCP";
                readonly discover: "https://app.nocodb.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "On the authorization screen, restrict access to the intended projects and select only the needed read tools.";
            };
        };
        readonly settings: readonly [{
            readonly id: "base_id";
            readonly label: "NocoDB base ID";
            readonly placeholder: "pfixture";
            readonly pattern: "^p_?[A-Za-z0-9]{1,63}$";
            readonly help: "Copy the base ID starting with p from the table URL.";
        }, {
            readonly id: "table_id";
            readonly label: "NocoDB table ID";
            readonly placeholder: "mfixture";
            readonly pattern: "^m[A-Za-z0-9]{1,63}$";
            readonly help: "Copy the table ID starting with m from the table URL.";
        }];
    };
    readonly notion: {
        readonly name: "Notion";
        readonly mcp: {
            readonly url: "https://mcp.notion.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Notion";
                readonly permissions: "The pages and databases the signed-in person chooses to share. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.notion.com/mcp";
            };
        };
    };
    readonly outreach: {
        readonly name: "Outreach";
        readonly mcp: {
            readonly url: "https://api.outreach.io/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Outreach";
                readonly permissions: "Tools act with the signed-in user's permissions. The organization must enable the MCP server and have Amplify with active credits. The user needs a licensed seat.";
                readonly discover: "https://api.outreach.io/mcp";
                readonly registration: "dynamic";
            };
        };
    };
    readonly paddle: {
        readonly name: "Paddle";
        readonly mcp: {
            readonly url: "https://mcp.paddle.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Paddle API key";
                readonly permissions: "Only the permissions chosen when the key was created; a request without the permission it needs is refused with 403. Paddle recommends the minimum the integration needs. A key belongs to either a live or a sandbox account and works only there. Creating a webhook destination needs notification_setting.write.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly placeholder: "pdl_live_apikey_...";
                    readonly help: "In Paddle, open My account > Settings > Authentication, choose the API keys tab and New API key. The key is shown once. A sandbox account has its own keys and its own addresses; this entry covers live.";
                }];
            };
        };
    };
    readonly pagerduty: {
        readonly name: "PagerDuty";
        readonly mcp: {
            readonly url: "https://mcp.{host}/mcp";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with PagerDuty";
                readonly permissions: "Whatever the PagerDuty user who signs in can do: PagerDuty says agents act with the permissions of that user. Scopes are those of the OAuth app registered in PagerDuty. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.{host}/mcp";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["Register an OAuth app in PagerDuty, following PagerDuty's OAuth Functionality page.", "Add this redirect URL to the app: {redirect_url}", "Choose the scopes the agent needs. To use the ai-agents tool group, include pd_advance.write (Scoped OAuth), or enable write access (Classic User OAuth).", "Copy the app's client ID and client secret into the boxes below."];
                };
            };
        };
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
    };
    readonly pandadoc: {
        readonly name: "PandaDoc";
        readonly mcp: {
            readonly url: "https://{region.mcp}/v1/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_oauth";
            }];
        };
        readonly credentials: {
            readonly mcp_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to PandaDoc MCP";
                readonly discover: "https://{region.mcp}/v1/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Each connection authorizes one PandaDoc workspace under the signed-in user's role. The server advertises read, write, documents:read, documents:edit, and documents:send scopes. Authorized tools can read, create, edit and send documents. Creating production documents uses usage credits.";
                readonly client: {
                    readonly setup: readonly ["Choose the PandaDoc account's region and consent to the intended workspace in the browser."];
                };
            };
        };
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
    };
    readonly persona: {
        readonly name: "Persona";
        readonly mcp: {
            readonly url: "https://docs.withpersona.com/_mcp/server";
            readonly registration: "client_id_document";
            readonly accepts: readonly [];
        };
        readonly credentials: {};
    };
    readonly phantombuster: {
        readonly name: "PhantomBuster";
        readonly mcp: {
            readonly url: "https://mcp.phantombuster.com";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_oauth";
            }];
        };
        readonly credentials: {
            readonly mcp_oauth: {
                readonly type: "oauth_discovered";
                readonly label: "PhantomBuster MCP OAuth";
                readonly discover: "https://mcp.phantombuster.com";
                readonly registration: "client_id_document";
                readonly permissions: "The sign-in grants MCP access to the selected workspace, including documented write tools. Choose the intended workspace when authorizing.";
            };
        };
    };
    readonly pipedrive: {
        readonly name: "Pipedrive";
        readonly mcp: {
            readonly url: "https://mcp.pipedrive.ai/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Pipedrive";
                readonly discover: "https://mcp.pipedrive.ai/mcp";
                readonly permissions: "Whatever the Pipedrive user who signs in is allowed to do: the support page says access follows the user's existing permissions in Pipedrive.";
            };
        };
        readonly settings: readonly [{
            readonly id: "company";
            readonly label: "Pipedrive company domain";
            readonly placeholder: "mycompany";
            readonly help: "The first part of your Pipedrive address. If the address is https://mycompany.pipedrive.com, enter mycompany.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
    };
    readonly planetscale: {
        readonly name: "PlanetScale";
        readonly mcp: {
            readonly url: "https://mcp.pscale.dev/mcp/planetscale-insights-only";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "insights_sign_in";
            }];
        };
        readonly credentials: {
            readonly insights_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to PlanetScale Insights";
                readonly discover: "https://mcp.pscale.dev/mcp/planetscale-insights-only";
                readonly registration: "dynamic";
                readonly permissions: "Sign in to PlanetScale and grant access only to the organizations, databases, and branches needed for Insights or schema recommendations. A member can grant only what their role allows. Insights can reveal database metadata and query patterns.";
            };
        };
    };
    readonly polar: {
        readonly name: "Polar";
        readonly mcp: {
            readonly url: "https://mcp.polar.sh/mcp/polar-mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Polar";
                readonly permissions: "What the signed-in person authorizes for one Polar organization, within the scopes the server asks for. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.polar.sh/mcp/polar-mcp";
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Organization access token";
                readonly permissions: "Only the scopes chosen when the token was created, on one organization. Creating or deleting a webhook endpoint needs the webhooks:write scope; the connection check needs organizations:read. A token belongs to either production or the sandbox and works only there.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Organization access token";
                    readonly secret: true;
                    readonly placeholder: "polar_oat_...";
                    readonly help: "Create one in your organization's settings in Polar. A sandbox token is separate from a production token; this entry covers production.";
                }];
            };
        };
    };
    readonly posthog: {
        readonly name: "PostHog";
        readonly mcp: {
            readonly url: "https://mcp.posthog.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Personal API key";
                readonly permissions: "Whatever the scopes chosen when the key was created allow, for its owner's account (the MCP Server preset limits it to the tools of the MCP server and one project).";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal API key";
                    readonly secret: true;
                    readonly help: "Create one under Personal API keys in your PostHog account settings, choosing only the scopes you need (the MCP Server preset for the MCP server). The value is shown once. Needs the user:read scope for the connection check.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "PostHog Cloud region";
            readonly placeholder: "us";
            readonly help: "Enter us for US Cloud (us.posthog.com) or eu for EU Cloud (eu.posthog.com). Self-hosted installations are not covered.";
            readonly pattern: "^(us|eu)$";
        }];
    };
    readonly prismic: {
        readonly name: "Prismic";
        readonly mcp: {
            readonly url: "https://mcp.prismic.io/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "machine_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Prismic";
                readonly permissions: "Access follows the signed-in user's repository memberships and roles.";
                readonly discover: "https://mcp.prismic.io/mcp";
                readonly registration: "dynamic";
            };
            readonly machine_token: {
                readonly type: "secret";
                readonly label: "Prismic machine user token";
                readonly permissions: "Access follows the machine user's role in the repository for which support has been enabled.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Machine user token";
                    readonly secret: true;
                    readonly help: "Have a repository administrator enable non-interactive access and create a machine user token.";
                }];
            };
        };
    };
    readonly readwise: {
        readonly name: "Readwise";
        readonly mcp: {
            readonly url: "https://mcp2.readwise.io/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Readwise";
                readonly permissions: "Choose the access granted to your Readwise library and Reader documents during consent.";
                readonly discover: "https://mcp2.readwise.io/mcp";
                readonly registration: "dynamic";
            };
        };
    };
    readonly render: {
        readonly name: "Render";
        readonly mcp: {
            readonly url: "https://mcp.render.com/mcp";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Render API key";
                readonly permissions: "Lets the holder call the Render API and its MCP server within the one workspace the key was created for, with the permissions chosen when it was created (a classic key carries the creator's full member-role permissions in every workspace they belong to).";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "In the Render Dashboard open Account Settings and choose Create API key; the full key is shown only once.";
                }];
            };
        };
    };
    readonly resend: {
        readonly name: "Resend";
        readonly mcp: {
            readonly url: "https://mcp.resend.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Resend";
                readonly permissions: "Whatever the Resend account you sign in to allows through the hosted MCP server. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.resend.com/mcp";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Resend API key";
                readonly permissions: "A key with full access can manage everything on the account (emails, domains, contacts, webhooks and more); a key limited to sending can only send email. Resend's MCP page says the hosted server also accepts a key as a bearer token.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly placeholder: "re_...";
                    readonly help: "Create a key under API Keys in the Resend dashboard. Listing domains, which the connection check does, needs a key that is not limited to sending.";
                }];
            };
        };
    };
    readonly "respond-io": {
        readonly name: "Respond.io";
        readonly mcp: {
            readonly url: "https://mcp.respond.io/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Respond.io";
                readonly permissions: "Authorize one workspace. The hosted server uses the signed-in user's workspace role.";
                readonly discover: "https://mcp.respond.io/mcp";
                readonly registration: "dynamic";
            };
        };
    };
    readonly ringcentral: {
        readonly name: "RingCentral RingEX";
        readonly mcp: {
            readonly url: "https://mcp.labs.ringcentral.com/ringex/phone";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "phone_mcp";
            }];
        };
        readonly credentials: {
            readonly phone_mcp: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to RingEX Phone MCP";
                readonly discover: "https://mcp.labs.ringcentral.com/ringex/phone";
                readonly registration: "dynamic";
                readonly permissions: "The preview server advertises read permissions and SMS. Review the granted permissions before using the connection.";
            };
        };
    };
    readonly rudderstack: {
        readonly name: "RudderStack";
        readonly mcp: {
            readonly url: "https://mcp.rudderstack.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to RudderStack";
                readonly permissions: "Access follows the signed-in user's role and workspace permissions. Some available tools write configuration or execute warehouse work.";
                readonly discover: "https://mcp.rudderstack.com/mcp";
                readonly registration: "dynamic";
            };
        };
    };
    readonly salesforce: {
        readonly name: "Salesforce";
        readonly mcp: {
            readonly url: "https://api.salesforce.com/platform/mcp/v1/d/{my_domain}/platform/sobject-all";
            readonly accepts: readonly [{
                readonly credential: "app";
            }];
        };
        readonly credentials: {
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your external client app";
                readonly permissions: "What the signed-in Salesforce user can already see and change, limited by the app's OAuth scopes (Access MCP servers, and Perform requests at any time for renewal). Salesforce applies the user's field-level security, object permissions and sharing rules to every tool call.";
                readonly authorization_url: "https://{my_domain}.my.salesforce.com/services/oauth2/authorize";
                readonly token_url: "https://{my_domain}.my.salesforce.com/services/oauth2/token";
                readonly scopes: readonly ["mcp_api", "refresh_token"];
                readonly client: {
                    readonly setup: readonly ["In Salesforce, open Setup, search for External Client App Manager, and choose New External Client App. Connected apps cannot be used for the MCP servers.", "Fill in the basic information, expand API (Enable OAuth Settings), and check Enable OAuth.", "Enter this address as the Callback URL: {redirect_url}", "Add the OAuth scopes Access MCP servers (mcp_api) and Perform requests at any time (refresh_token).", "In the Security section, select Issue JSON Web Token (JWT)-based access tokens for named users, and deselect the other options that do not need Salesforce support to change.", "Choose Create. The app can take up to 30 minutes to start working.", "Under Settings, then OAuth Settings, choose Consumer Key and Secret. Copy the consumer key into the Client ID box below. If you turned on Require Secret for Web Server Flow, copy the consumer secret too.", "In Setup, search for MCP Servers and enable the SObject server you want. Standard servers are disabled until an administrator enables them."];
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "my_domain";
            readonly label: "My Domain name";
            readonly placeholder: "mycompany";
            readonly help: "The first part of your org's My Domain address. If your org is at mycompany.my.salesforce.com, enter mycompany. In Setup, search for My Domain to see it.";
            readonly pattern: "^[a-zA-Z0-9][a-zA-Z0-9-]*$";
        }];
    };
    readonly salesloft: {
        readonly name: "Salesloft";
        readonly mcp: {
            readonly url: "https://mcp.salesloft.com/sse";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Salesloft MCP";
                readonly permissions: "Uses the permissions of the signed-in Salesloft user and the scopes approved for the MCP client. The issuer advertises read scopes and ai_feedback:write.";
                readonly discover: "https://mcp.salesloft.com/sse";
                readonly registration: "dynamic";
                readonly client: {
                    readonly setup: readonly ["Use a Salesloft team with an Agent package and have a team admin enable the MCP server.", "Sign in with your Salesloft user and review the requested permissions."];
                };
            };
        };
    };
    readonly sanity: {
        readonly name: "Sanity";
        readonly mcp: {
            readonly url: "https://mcp.sanity.io";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Sanity";
                readonly permissions: "What the signed-in person can already do in Sanity. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.sanity.io";
            };
            readonly token: {
                readonly type: "secret";
                readonly label: "Sanity API token";
                readonly permissions: "What the roles given to the token allow. A robot token acts for one project or, if organization-wide, for several; a personal token has the full access of the person who made it. On the MCP server, tool calls are limited to the token's role and permissions. Creating a webhook needs the token's webhooks create permission, and deleting one the delete permission.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API token";
                    readonly secret: true;
                    readonly help: "Create a robot token in the project's API settings at sanity.io/manage, with a role that can manage webhooks if you want triggers set up for you.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Sanity project ID";
            readonly placeholder: "abc123xy";
            readonly help: "The ID of the Sanity project, shown in the project's settings at sanity.io/manage. Webhooks are created per project, at an address that starts with this ID.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
    };
    readonly sentry: {
        readonly name: "Sentry";
        readonly mcp: {
            readonly url: "https://mcp.sentry.dev/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Sentry";
                readonly permissions: "What you approve on the consent screen: your Sentry account, reached through the MCP server, limited to the skills (groups of tools: inspect, seer, triage, project-management) you choose there. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.sentry.dev/mcp";
            };
        };
    };
    readonly serpapi: {
        readonly name: "SerpApi";
        readonly mcp: {
            readonly url: "https://mcp.serpapi.com/mcp";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "SerpApi API key";
                readonly permissions: "Hosted MCP uses the key to search and extract pages on the SerpApi account. Live searches and extraction can consume the account's search quota or credits.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy the private key from Manage API Key in the SerpApi dashboard.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "location_query";
            readonly label: "Location name";
            readonly placeholder: "Austin";
            readonly pattern: "^[^\\s\\x00-\\x1f\\x7f](?:[^\\x00-\\x1f\\x7f]{0,198}[^\\s\\x00-\\x1f\\x7f])?$";
            readonly help: "Enter a city or location name to look up in SerpApi's location catalog.";
        }];
    };
    readonly seven: {
        readonly name: "seven";
        readonly mcp: {
            readonly url: "https://mcp.seven.io/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to seven MCP";
                readonly permissions: "The hosted MCP can use the seven account scopes approved during sign-in.";
                readonly discover: "https://mcp.seven.io/mcp";
                readonly registration: "dynamic";
            };
        };
    };
    readonly shippo: {
        readonly name: "Shippo";
        readonly mcp: {
            readonly url: "https://mcp.shippo.com";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Shippo MCP";
                readonly permissions: "Uses the signed-in Shippo account. Available tools include reads and operations that can purchase shipping labels. Review the requested access before consenting.";
                readonly discover: "https://mcp.shippo.com";
                readonly registration: "dynamic";
            };
        };
    };
    readonly signnow: {
        readonly name: "SignNow";
        readonly mcp: {
            readonly url: "https://mcp-server.signnow.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to SignNow MCP";
                readonly permissions: "The hosted tools act within the authorized SignNow account and include reading documents and sending invites. Review the consent before connecting.";
                readonly discover: "https://mcp-server.signnow.com/mcp";
                readonly registration: "client_id_document";
            };
        };
    };
    readonly sinch: {
        readonly name: "Sinch";
        readonly mcp: {
            readonly url: "https://developers.sinch.com/mcp";
        };
        readonly credentials: {};
    };
    readonly slack: {
        readonly name: "Slack";
        readonly mcp: {
            readonly url: "https://mcp.slack.com/mcp";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "app";
            }];
        };
        readonly credentials: {
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Slack app";
                readonly permissions: "Acts as the person who signs in: it sees the channels, conversations, users and files that person can see, and what it writes appears as written by them. It is limited to the scopes listed in the setup steps: searching messages, files, users and channels; reading channel, group and direct message history; sending messages; listing and creating conversations and listing their members; adding and reading reactions; reading and writing canvases and lists; reading and uploading files; reading user profiles and email addresses; listing custom emoji. The same pass works on the MCP server and on the Web API, where it can call only the methods those scopes cover. A workspace admin can approve and manage the app's use of MCP.";
                readonly authorization_url: "https://slack.com/oauth/v2_user/authorize";
                readonly token_url: "https://slack.com/api/oauth.v2.user.access";
                readonly scopes: readonly ["canvases:read", "canvases:write", "channels:history", "channels:read", "channels:write", "chat:write", "emoji:read", "files:read", "files:write", "groups:history", "groups:read", "groups:write", "im:history", "im:read", "im:write", "lists:read", "lists:write", "mpim:history", "mpim:read", "mpim:write", "reactions:read", "reactions:write", "search:read.files", "search:read.im", "search:read.mpim", "search:read.private", "search:read.public", "search:read.users", "users:read", "users:read.email"];
                readonly scope_separator: ",";
                readonly client: {
                    readonly setup: readonly ["Create a Slack app at api.slack.com/apps, or open one you already have. Slack lets only internal apps and apps published in the Slack Marketplace use its MCP server.", "In the app's settings, open Agents in the sidebar and switch on Slack Model Context Protocol (MCP) Server.", "Open OAuth & Permissions and, under Redirect URLs, add this address and save: {redirect_url}", "On the same page, under Scopes, add these as user scopes: canvases:read, canvases:write, channels:history, channels:read, channels:write, chat:write, emoji:read, files:read, files:write, groups:history, groups:read, groups:write, im:history, im:read, im:write, lists:read, lists:write, mpim:history, mpim:read, mpim:write, reactions:read, reactions:write, search:read.files, search:read.im, search:read.mpim, search:read.private, search:read.public, search:read.users, users:read, users:read.email.", "Open Basic Information and, under App Credentials, copy the Client ID and Client Secret into the boxes below."];
                };
                readonly refresh: {
                    readonly rotates: true;
                };
            };
        };
    };
    readonly smartlead: {
        readonly name: "Smartlead";
        readonly mcp: {
            readonly url: "https://mcp.smartlead.ai/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }, {
                readonly credential: "admin_api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Smartlead MCP";
                readonly discover: "https://mcp.smartlead.ai/mcp";
                readonly registration: "dynamic";
                readonly token_url: "https://server.smartlead.ai/api/mcp-oauth/token";
                readonly permissions: "Authorizing creates a dedicated MCP API key in the approving account. Available tools can read outreach and inbox data, change campaigns, send mail, and spend credits. Delete that key in Smartlead to revoke the connection.";
                readonly client: {
                    readonly setup: readonly ["Use a paid Smartlead account and sign in to Smartlead to approve the connection.", "Register a public OAuth client dynamically and use S256 PKCE with this connection's callback URL."];
                };
            };
            readonly admin_api_key: {
                readonly type: "secret";
                readonly label: "Smartlead admin API key";
                readonly permissions: "Has full account API access, including actions that change campaigns or send mail. The account key check accepts main account keys. Client API keys have separate access and return 404 from that check.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Smartlead admin API key";
                    readonly secret: true;
                    readonly help: "An account owner or admin on an eligible plan can create a named key under Settings, API Key Management, Admin API Keys. Use a separate key for this connection.";
                }];
            };
        };
    };
    readonly smartsheet: {
        readonly name: "Smartsheet";
        readonly mcp: {
            readonly url: "https://mcp.smartsheet.com";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly api_token: {
                readonly type: "secret";
                readonly label: "Smartsheet API access token";
                readonly permissions: "Act as the Smartsheet user who owns the token, with everything that user can do. Sent as a bearer token to the Smartsheet API and to its MCP server.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API access token";
                    readonly secret: true;
                    readonly help: "Generate it in Smartsheet as described at https://help.smartsheet.com/articles/2482389-generate-API-key";
                }];
            };
        };
    };
    readonly smartsuite: {
        readonly name: "SmartSuite";
        readonly mcp: {
            readonly url: "https://app.smartsuite.com/v1/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to SmartSuite MCP";
                readonly permissions: "Workspace administrators control whether MCP can read or write. The server uses the signed-in member's permissions.";
                readonly discover: "https://app.smartsuite.com/v1/mcp";
                readonly registration: "dynamic";
            };
        };
        readonly settings: readonly [{
            readonly id: "workspace_id";
            readonly label: "Workspace ID";
            readonly placeholder: "sv25cxf2";
            readonly pattern: "^[A-Za-z0-9]{8}$";
            readonly help: "Copy the eight characters after app.smartsuite.com in the workspace URL.";
        }, {
            readonly id: "solution_id";
            readonly label: "Solution ID";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Copy the solution ID from the workspace URL.";
        }];
    };
    readonly sparkpost: {
        readonly name: "SparkPost";
        readonly mcp: {
            readonly url: "https://{region.mcp}/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to SparkPost MCP";
                readonly discover: "https://{region.mcp}/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Select the permissions to grant during SparkPost consent. The vendor limits those permissions to the capabilities of the signed-in user.";
            };
        };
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
    };
    readonly square: {
        readonly name: "Square";
        readonly mcp: {
            readonly url: "https://mcp.squareup.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Square";
                readonly permissions: "The Square permissions you approve on Square's sign-in page, for the seller account you sign in to. This sign-in works on the MCP server only, not on the API. Square's hosted server reaches production data only, never the sandbox.";
                readonly discover: "https://mcp.squareup.com/mcp";
                readonly registration: "dynamic";
            };
        };
    };
    readonly squarespace: {
        readonly name: "Squarespace";
        readonly mcp: {
            readonly url: "https://mcp.squarespace.com/mcp";
        };
        readonly credentials: {};
        readonly settings: readonly [{
            readonly id: "user_agent";
            readonly label: "Application user agent";
            readonly placeholder: "ExampleApp/1.0";
            readonly pattern: "^[!-~][ -~]{0,127}$";
            readonly help: "Send the application name and release version in the required User-Agent header.";
        }];
    };
    readonly strapi: {
        readonly name: "Strapi";
        readonly mcp: {
            readonly url: "https://strapi-docs.mcp.kapa.ai/";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "docs_sign_in";
            }];
        };
        readonly credentials: {
            readonly docs_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Strapi Docs MCP";
                readonly permissions: "Grants access to the hosted documentation search and carries no permission to your Strapi instance.";
                readonly discover: "https://strapi-docs.mcp.kapa.ai/";
                readonly registration: "dynamic";
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Strapi instance host";
            readonly placeholder: "cms.example.com";
            readonly help: "Enter the public hostname of your Strapi installation.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
    };
    readonly stripe: {
        readonly name: "Stripe";
        readonly mcp: {
            readonly url: "https://mcp.stripe.com";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "agent_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Stripe";
                readonly permissions: "What you grant on Stripe's consent page: one or more live mode accounts or sandboxes, with permissions set for each. This sign-in works on the MCP server only, not on the API. Stripe ends the session 14 days after you sign in; after that you sign in again.";
                readonly discover: "https://mcp.stripe.com";
            };
            readonly agent_key: {
                readonly type: "secret";
                readonly label: "Agent API key";
                readonly permissions: "Only what was chosen for the key when it was created: no access, read or write for each kind of data. Because the key is tagged as an agent's, Stripe also applies the account's approval rules, which hold sensitive actions such as payouts and refunds for a reviewer.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "Agent API key";
                    readonly secret: true;
                    readonly placeholder: "rk_live_...";
                    readonly help: "Create a restricted key at dashboard.stripe.com/apikeys and, when Stripe asks what the key is for, choose \"Authorizing agent access to your account\". A key made in a sandbox reaches test data only.";
                }];
            };
        };
    };
    readonly supabase: {
        readonly name: "Supabase";
        readonly mcp: {
            readonly url: "https://mcp.supabase.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Supabase";
                readonly permissions: "What the signed-in person can see and do in the Supabase organization they choose when they authorize, through the MCP tools. This sign-in works on the MCP server only.";
                readonly discover: "https://mcp.supabase.com/mcp";
                readonly registration: "dynamic";
            };
            readonly access_token: {
                readonly type: "secret";
                readonly label: "Personal access token";
                readonly permissions: "Everything the token's owner can do through the Supabase Management API and the MCP server, unless the token was created with narrower access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                    readonly placeholder: "sbp_...";
                    readonly help: "Create one on the access tokens page of the Supabase dashboard.";
                }];
            };
        };
    };
    readonly synthesia: {
        readonly name: "Synthesia";
        readonly mcp: {
            readonly url: "https://mcp.synthesia.io/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Synthesia MCP";
                readonly permissions: "The hosted tools can act on videos in your authorized workspace. Review the consent before connecting.";
                readonly discover: "https://mcp.synthesia.io/mcp";
                readonly registration: "dynamic";
            };
        };
    };
    readonly tally: {
        readonly name: "Tally";
        readonly mcp: {
            readonly url: "https://api.tally.so/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Tally";
                readonly permissions: "What the signed-in person can see and do in Tally through the MCP server. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://api.tally.so/mcp";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "API key";
                readonly permissions: "Everything the key's owner can do in Tally. A key is created in the context of the owner's own user.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly placeholder: "tly-...";
                    readonly help: "Create one in Tally under Settings, then API keys (tally.so/settings/api-keys). It is shown once.";
                }];
            };
        };
    };
    readonly tavily: {
        readonly name: "Tavily";
        readonly mcp: {
            readonly url: "https://mcp.tavily.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }, {
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Tavily";
                readonly permissions: "Calls Tavily tools using the selected personal or organization account's mcp_auth_default key. Members can use the organization key outside its workspace and under restrictive key visibility policies. Tavily can create it in the Default workspace when needed. Organizations can disable the personal account option.";
                readonly discover: "https://mcp.tavily.com/mcp";
                readonly registration: "client_id_document";
            };
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Tavily API key";
                readonly permissions: "Uses the account and workspace assigned to the key, under its credit limits. The usage endpoint returns both key counters and account plan and pay-as-you-go counters.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Tavily API key";
                    readonly secret: true;
                    readonly help: "Create a key in the intended workspace in the Tavily dashboard. Key management and visibility depend on your workspace role and the organization's key policies.";
                }];
            };
        };
    };
    readonly teamwork: {
        readonly name: "Teamwork";
        readonly mcp: {
            readonly url: "https://mcp.ai.teamwork.com/project-manager";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Teamwork Project Manager";
                readonly permissions: "Acts as the signed-in user on Projects. Review the requested permissions before connecting.";
                readonly discover: "https://mcp.ai.teamwork.com/project-manager";
                readonly registration: "dynamic";
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Teamwork site hostname";
            readonly placeholder: "example.teamwork.com";
            readonly host: {
                readonly suffixes: readonly ["teamwork.com"];
            };
            readonly help: "Use the Teamwork hostname of the site that authorized the REST token.";
        }];
    };
    readonly telnyx: {
        readonly name: "Telnyx";
        readonly mcp: {
            readonly url: "https://api.telnyx.com/v2/mcp";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Telnyx API v2 key";
                readonly permissions: "Access depends on the key's organization and grants. The check reads one messaging profile. MCP tools can perform writes within the key's permissions.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Use a Telnyx API v2 key issued for the intended organization.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "profile_id";
            readonly label: "Messaging profile ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Enter the ID of the messaging profile you manage.";
        }];
    };
    readonly todoist: {
        readonly name: "Todoist";
        readonly mcp: {
            readonly url: "https://ai.todoist.net/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Todoist";
                readonly permissions: "What the signed-in person can see and do in Todoist, through any tool the MCP server offers. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://ai.todoist.net/mcp";
            };
        };
    };
    readonly "trigger-dev": {
        readonly name: "Trigger.dev";
        readonly mcp: {
            readonly url: "https://mcp.trigger.dev/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "personal_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Trigger.dev";
                readonly permissions: "Reads or manages project resources with the signed-in user's access and organization policy.";
                readonly discover: "https://mcp.trigger.dev/mcp";
                readonly registration: "dynamic";
            };
            readonly personal_token: {
                readonly type: "secret";
                readonly label: "Trigger.dev personal access token";
                readonly permissions: "The hosted MCP server uses the account's organization and project grants. Review tool permissions before connecting.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Personal access token";
                    readonly secret: true;
                }];
            };
        };
    };
    readonly typeform: {
        readonly name: "Typeform";
        readonly mcp: {
            readonly url: "https://api.typeform.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Typeform";
                readonly permissions: "What the signed-in person can see and do in their Typeform accounts through the MCP tools: forms, pages, themes, response insights, automations and contacts. Typeform says the person cannot choose scopes and must grant all of them. This sign-in works on the MCP server only.";
                readonly discover: "https://api.typeform.com/mcp";
                readonly registration: "metadata_document";
            };
        };
    };
    readonly upstash: {
        readonly name: "Upstash";
        readonly mcp: {
            readonly url: "https://mcp.upstash.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Upstash";
                readonly permissions: "Choose a read-only grant and the intended account or team during consent.";
                readonly discover: "https://mcp.upstash.com/mcp";
                readonly registration: "dynamic";
            };
        };
        readonly settings: readonly [{
            readonly id: "endpoint";
            readonly label: "Upstash Redis REST hostname";
            readonly host: {
                readonly suffixes: readonly ["upstash.io"];
            };
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.upstash\\.io$";
            readonly placeholder: "fixture.upstash.io";
            readonly help: "Copy the hostname alone from your database's HTTPS REST endpoint.";
        }];
    };
    readonly uptimerobot: {
        readonly name: "UptimeRobot";
        readonly mcp: {
            readonly url: "https://mcp.uptimerobot.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }, {
                readonly credential: "read_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to UptimeRobot MCP";
                readonly discover: "https://mcp.uptimerobot.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "Select mcp:read for monitoring queries.";
                readonly client: {
                    readonly setup: readonly ["Select mcp:read to limit the connection to read access."];
                };
            };
            readonly read_key: {
                readonly type: "secret";
                readonly label: "UptimeRobot read-only API key";
                readonly permissions: "Read the account's monitoring status.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Read-only API key";
                    readonly secret: true;
                }];
            };
        };
    };
    readonly vercel: {
        readonly name: "Vercel";
        readonly mcp: {
            readonly url: "https://mcp.vercel.com";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with Vercel";
                readonly permissions: "Vercel says a connection to its MCP server has the same access as your Vercel user account, in the teams you grant it during sign-in. Your existing Vercel permissions still apply. This sign-in works on the MCP server only, not on the API.";
                readonly discover: "https://mcp.vercel.com";
            };
        };
    };
    readonly vero: {
        readonly name: "Vero";
        readonly mcp: {
            readonly url: "https://mcp.getvero.com/mcp";
            readonly registration: "client_id_document";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Vero MCP";
                readonly discover: "https://mcp.getvero.com/mcp";
                readonly registration: "client_id_document";
                readonly permissions: "Request MCP access for the account and sign in through Vero. Use the MCP page under account settings to limit which projects the connection can access or remove the connection. The vendor connection can expose write tools in addition to reads.";
            };
        };
    };
    readonly webex: {
        readonly name: "Webex";
        readonly mcp: {
            readonly url: "https://mcp.webexapis.com/mcp/webex-messaging";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "mcp_login";
            }];
        };
        readonly credentials: {
            readonly mcp_login: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Webex Messaging MCP";
                readonly permissions: "An organization administrator must enable the server in Control Hub. OAuth clients register spark:mcp and the required tool scopes up front. Messaging advertises read and write scopes for messages, rooms, memberships, and webhooks.";
                readonly discover: "https://mcp.webexapis.com/mcp/webex-messaging";
                readonly registration: "preregistered";
                readonly client: {
                    readonly setup: readonly ["Register a Webex integration with your callback, spark:mcp, and the scopes needed for the selected tools. Enable the Messaging MCP server before connecting."];
                };
            };
        };
    };
    readonly webflow: {
        readonly name: "Webflow";
        readonly mcp: {
            readonly url: "https://mcp.webflow.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "app";
            }];
        };
        readonly credentials: {
            readonly app: {
                readonly type: "oauth";
                readonly label: "Sign in with your Webflow app";
                readonly permissions: "Limited to the scopes the app is configured with and the person signing in grants, on the sites or workspaces they authorize.";
                readonly authorization_url: "https://webflow.com/oauth/authorize";
                readonly token_url: "https://api.webflow.com/oauth/access_token";
                readonly scopes: readonly ["sites:read"];
                readonly client: {
                    readonly setup: readonly ["Register a Data Client App in your Webflow workspace.", "Set its redirect URI to: {redirect_url}", "Choose the scopes the agent should have.", "Copy the client ID and client secret into the boxes below."];
                };
            };
        };
    };
    readonly wordpress: {
        readonly name: "WordPress.com";
        readonly mcp: {
            readonly url: "https://public-api.wordpress.com/wpcom/v2/mcp/v1";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with WordPress.com";
                readonly permissions: "What the signed-in person allows when they approve: full access enables all read and write tools, read only disables the write tools. This sign-in works on the MCP server only.";
                readonly registration: "dynamic";
                readonly discover: "https://public-api.wordpress.com/wpcom/v2/mcp/v1";
            };
        };
    };
    readonly workable: {
        readonly name: "Workable";
        readonly mcp: {
            readonly url: "https://mcp.workable.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to Workable";
                readonly discover: "https://mcp.workable.com/mcp";
                readonly registration: "dynamic";
                readonly permissions: "The hosted server offers recruitment and HR reads and writes within the signed-in user's Workable permissions. Review the consent scopes. A callback URI outside the approved list fails until Workable Support adds it.";
            };
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Workable account subdomain";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Enter the account label before .workable.com without the scheme, domain, or path.";
        }];
    };
    readonly wrike: {
        readonly name: "Wrike";
        readonly mcp: {
            readonly url: "https://mcp.wrike.com/v2";
            readonly accepts: readonly [{
                readonly credential: "permanent_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly permanent_token: {
                readonly type: "secret";
                readonly label: "Wrike Permanent Access Token";
                readonly permissions: "The token inherits the permissions of the user who creates it. The REST credential check and account action use read endpoints.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Permanent Access Token";
                    readonly secret: true;
                    readonly help: "Create the token in the API tab under Apps & Integrations in your Wrike profile.";
                }];
            };
        };
        readonly settings: readonly [{
            readonly id: "api_host";
            readonly label: "Wrike account hostname";
            readonly help: "Copy the hostname from your Wrike account URL. Use the hostname where the token's account is hosted.";
            readonly placeholder: "www.wrike.com";
            readonly pattern: "^(?:www|app-(?:eu|us2|ap))\\.wrike\\.com$";
            readonly host: {
                readonly suffixes: readonly ["wrike.com"];
            };
        }];
    };
    readonly x: {
        readonly name: "X";
        readonly mcp: {
            readonly url: "https://api.x.com/mcp";
            readonly registration: "preregistered";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }, {
                readonly credential: "app_bearer";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in with your X app (MCP server)";
                readonly permissions: "What the signed-in X account can do through the tools the MCP server offers, limited to the scopes the sign-in is granted. X keeps one live grant per app and user, so signing in from a second client with the same app revokes the first client's tokens. This sign-in works on the MCP server only.";
                readonly discover: "https://api.x.com/mcp";
                readonly registration: "pre_registered";
                readonly client: {
                    readonly setup: readonly ["In the X Developer Console, create an app (or open an existing one).", "In the app's authentication settings, turn on OAuth 2.0.", "Add this callback URL: {redirect_url}", "Copy the app's OAuth 2.0 Client ID (and, for a confidential app, its Client Secret) into the boxes below."];
                };
            };
            readonly app_bearer: {
                readonly type: "secret";
                readonly label: "App-only Bearer token";
                readonly permissions: "Read access to publicly available information on X as the app, with no user context. It cannot act as any account. On the MCP server it gives read-only access.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bearer token";
                    readonly secret: true;
                    readonly help: "Generated for your app in the X Developer Console.";
                }];
            };
        };
    };
    readonly zendesk: {
        readonly name: "Zendesk";
        readonly mcp: {
            readonly url: "https://{subdomain}.zendesk.com/mcp";
            readonly accepts: readonly [{
                readonly credential: "mcp_sign_in";
            }];
        };
        readonly credentials: {
            readonly mcp_sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to the Zendesk MCP server (early access)";
                readonly permissions: "The tools an admin assigned to this connection under External AI in Admin Center, used as the Zendesk user who signs in, and only if that user is among the people the admin gave access to the connection. Zendesk says the tools can search, read and analyze Zendesk data and can create or update objects such as tickets and triggers. The sign-in asks for the read and write scopes the server names. This sign-in is used on the MCP server only.";
                readonly discover: "https://{subdomain}.zendesk.com/mcp";
                readonly client: {
                    readonly setup: readonly ["The Zendesk MCP server is reached through Zendesk Bridge, which is in an early access program. Join the External AI EAP first.", "In Zendesk Admin Center, click Apps and integrations in the sidebar, then select APIs > OAuth clients, and click Add OAuth client. Enter a Name and leave Scopes empty. Zendesk's article names no Client kind; it has a custom agent use the client's secret, which a Confidential client has.", "Under Redirect URLs enter: {redirect_url}", "Click Save. A Secret field appears; copy its value now, because Zendesk shows it in full only once. Then click Save again.", "In Admin Center, click AI in the sidebar, then select External AI, and click Add connection. Choose Bring your own provider and click Next.", "On the Connection details page, select the OAuth client you created under Authentication, enter a Provider, a Connection name and a Description, and choose who has access. Click Next.", "On the Tools and Zendesk AI agents page, click Add tools and select the tools the agent may use. Click Next, review, and click Save.", "Open the connection's Setup tab and check that the MCP server URL under Tools is https://(your subdomain).zendesk.com/mcp, the address this connection uses.", "Copy the OAuth client's Identifier (the client ID) and Secret into the boxes below."];
                };
            };
        };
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
        readonly mcp: {
            readonly url: "https://{region.mcp}/mcp/zoom/streamable";
            readonly accepts: readonly [{
                readonly credential: "oauth_app";
            }];
        };
        readonly credentials: {
            readonly oauth_app: {
                readonly type: "oauth";
                readonly label: "Sign in with your own Zoom app";
                readonly permissions: "Access to Zoom as the person who signs in, limited to the scopes added to the app in the Zoom App Marketplace. Zoom's authorization address carries no scope list, so what the app may do is what its Scopes page grants. This sign-in works on both the MCP server and the API.";
                readonly authorization_url: "https://zoom.us/oauth/authorize";
                readonly token_url: "https://zoom.us/oauth/token";
                readonly scopes: readonly [];
                readonly client_auth: "client_secret_basic";
                readonly refresh: {
                    readonly rotates: true;
                };
                readonly client: {
                    readonly setup: readonly ["In the Zoom App Marketplace, choose Develop, then Build app, choose General app and create it.", "Under Basic Information, open OAuth Information and add {redirect_url} as the OAuth redirect URL.", "Under Scopes, add the scopes for the Zoom tools and API operations the agent will use.", "Copy the app's client ID and client secret into the boxes below."];
                };
            };
        };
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
    readonly zoominfo: {
        readonly name: "ZoomInfo";
        readonly mcp: {
            readonly url: "https://mcp.zoominfo.com/mcp";
            readonly registration: "dynamic";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
        };
        readonly credentials: {
            readonly sign_in: {
                readonly type: "oauth_discovered";
                readonly label: "Sign in to ZoomInfo";
                readonly permissions: "Access depends on the signed-in account and its ZoomInfo GTM.AI entitlements.";
                readonly discover: "https://mcp.zoominfo.com/mcp";
                readonly registration: "dynamic";
            };
        };
    };
};
