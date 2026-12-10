export declare const api: {
    readonly ably: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://control.ably.net/v1";
            readonly url: "https://ably.com/docs/platform/account/control-api";
            readonly accepts: readonly [{
                readonly credential: "control_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /me";
                readonly account: "{account.id}";
                readonly response_fields: readonly ["account.id", "token.id"];
            };
        };
        readonly credentialLabels: {
            readonly control_token: "Ably Control API access token";
        };
    };
    readonly "action-network": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://actionnetwork.org";
            readonly url: "https://actionnetwork.org/docs/v2/metadata";
            readonly headers: {
                readonly Accept: "application/hal+json";
            };
            readonly accepts: readonly [{
                readonly credential: "group_api_key";
                readonly send: {
                    readonly header: "OSDI-API-Token";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v2/metadata/";
                readonly expect: {
                    readonly name: "Action Network";
                };
                readonly response_fields: readonly ["_links.self.href"];
            };
            readonly actions: readonly [{
                readonly name: "get_group_metadata_links";
                readonly request: "GET /api/v2/metadata/";
                readonly summary: "Read the metadata resource for this group key, including the service name, documentation links, and the link to the group's custom-field definitions.";
            }];
        };
        readonly credentialLabels: {
            readonly group_api_key: "Action Network group API key";
        };
    };
    readonly activecampaign: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://developers.activecampaign.com/openapi/v3.json";
            readonly document_operations: readonly ["retrieve_all_tags"];
            readonly base_url: "https://{api_host}/api/3";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Api-Token";
                    readonly value: "{key}";
                };
            }];
            readonly check: {
                readonly request: "GET /users/me";
                readonly account: "{user.id}";
            };
            readonly actions: readonly [{
                readonly name: "list_one_contact_tag";
                readonly request: "GET /tags?limit=1";
                readonly summary: "Read at most one contact tag definition and its subscriber count.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "api_host";
            readonly label: "ActiveCampaign API host";
            readonly placeholder: "youraccount.api-us1.com";
            readonly help: "Copy the API URL from Settings → Developer and enter its hostname without https:// or a path. Use the host shown for your account.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentialLabels: {
            readonly api_key: "ActiveCampaign API key";
        };
    };
    readonly "acuity-scheduling": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://acuityscheduling.com/api/v1";
            readonly accepts: readonly [{
                readonly credential: "basic";
                readonly send: {
                    readonly basic: {
                        readonly username: "{user_id}";
                        readonly password: "{api_key}";
                    };
                };
            }, {
                readonly credential: "oauth_app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /me";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "list_available_dates";
                readonly request: "GET /availability/dates";
                readonly summary: "List the dates with availability in one month for one appointment type and one calendar.";
                readonly input: {
                    readonly month: {
                        readonly type: "string";
                        readonly in: "query";
                        readonly required: true;
                        readonly description: "Month to check in YYYY-MM format.";
                    };
                    readonly appointmentTypeID: {
                        readonly type: "integer";
                        readonly in: "query";
                        readonly required: true;
                        readonly description: "Numeric ID of the Acuity appointment type.";
                    };
                    readonly calendarID: {
                        readonly type: "integer";
                        readonly in: "query";
                        readonly required: true;
                        readonly description: "Numeric ID of the Acuity calendar to check.";
                    };
                };
            }];
        };
        readonly credentialLabels: {};
    };
    readonly "adobe-acrobat-sign": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://secure.adobesign.com/public/docs/restapi/v6";
            readonly base_url: "https://api.adobesign.com/api/rest/v6";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /baseUris";
                readonly response_fields: readonly ["apiAccessPoint", "webAccessPoint"];
            };
            readonly actions: readonly [{
                readonly name: "read_access_points";
                readonly request: "GET /baseUris";
                readonly summary: "Read the production API and web access point URLs for the OAuth token's Acrobat Sign shard.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Adobe Acrobat Sign OAuth access token";
        };
    };
    readonly "adp-workforce-now": {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://developers.adp.com/guides/api-guides";
        };
        readonly credentialLabels: {};
    };
    readonly adyen: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://management-test.adyen.com/v3";
            readonly url: "https://docs.adyen.com/api-explorer/Management/3/get/merchants/(merchantId)";
            readonly accepts: readonly [{
                readonly credential: "test_account_reader";
                readonly send: {
                    readonly header: "X-API-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /merchants/{merchant_id}";
                readonly account: "{id}";
                readonly response_fields: readonly ["id", "status"];
            };
            readonly actions: readonly [{
                readonly name: "get_test_merchant";
                readonly request: "GET /merchants/{merchant_id}";
                readonly summary: "Read the selected test merchant's status and configuration, including its associated legal entity name, merchant city, and settlement currency when available.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly settings: readonly [{
            readonly id: "merchant_id";
            readonly label: "Adyen test merchant ID";
            readonly placeholder: "TestMerchant";
            readonly pattern: "^[A-Za-z0-9_-]{1,80}$";
            readonly help: "Enter the account code from the Adyen test Customer Area. This setting accepts ASCII letters, digits, hyphens, and underscores.";
        }];
        readonly credentialLabels: {
            readonly test_account_reader: "Adyen test Management API key";
        };
    };
    readonly affinity: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.affinity.co/api-reference/2026-09-17/lists/get-metadata-on-a-single-list.md";
            readonly base_url: "https://api.affinity.co/v2";
            readonly headers: {
                readonly "X-Affinity-Api-Version": "2026-09-17";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /auth/whoami";
                readonly account: "{tenant.id}";
                readonly response_fields: readonly ["user.id"];
                readonly expect: {
                    readonly "grant.type": "api-key";
                };
            };
            readonly actions: readonly [{
                readonly name: "get_list_metadata";
                readonly request: "GET /lists/{list_id}";
                readonly summary: "Read configuration and metadata for one list by numeric ID.";
                readonly input: {
                    readonly list_id: {
                        readonly type: "integer";
                        readonly description: "Numeric ID of a list shared with the API key owner.";
                        readonly required: true;
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Affinity API key";
        };
    };
    readonly aftership: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.aftership.com/tracking/2026-07";
            readonly url: "https://www.aftership.com/docs/tracking/ukw8ouy82dp1k-get-couriers";
            readonly headers: {
                readonly "Content-Type": "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "tracking_key";
                readonly send: {
                    readonly header: "as-api-key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /couriers?active=true&slug={courier}";
                readonly expect: {
                    readonly "meta.code": 200;
                };
                readonly response_fields: readonly ["data.total", "data.couriers"];
            };
            readonly actions: readonly [{
                readonly name: "get_active_courier";
                readonly request: "GET /couriers?active=true&slug={courier}";
                readonly summary: "Look up one activated courier. The result contains carrier metadata, including supported languages and configuration field names when available. A successful lookup may return no matching courier.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "courier";
            readonly label: "One AfterShip courier code";
            readonly placeholder: "ups-api";
            readonly pattern: "^[a-z0-9-]{1,64}$";
            readonly help: "Choose one carrier identifier. Comma-separated lists are excluded.";
        }];
        readonly credentialLabels: {
            readonly tracking_key: "AfterShip Tracking API key";
        };
    };
    readonly agentmail: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region.api}/v0";
            readonly url: "https://docs.agentmail.to/api-reference/organizations/get";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /organizations";
                readonly account: "{organization_id}";
                readonly response_fields: readonly ["inbox_count", "domain_count"];
            };
            readonly actions: readonly [{
                readonly name: "get_inbox";
                readonly request: "GET /inboxes/{inbox_id}";
                readonly summary: "Read one AgentMail inbox record by ID without fetching its messages.";
                readonly input: {
                    readonly inbox_id: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "AgentMail inbox ID, such as the address shown in the console.";
                    };
                };
            }];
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
        readonly credentialLabels: {
            readonly api_key: "AgentMail API key";
        };
    };
    readonly ahrefs: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.ahrefs.com/en/api/reference/subscription-info/get-limits-and-usage";
            readonly base_url: "https://api.ahrefs.com/v3";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "workspace_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /subscription-info/limits-and-usage?output=json";
                readonly response_fields: readonly ["limits_and_usage.subscription"];
            };
            readonly actions: readonly [{
                readonly name: "get_limits_and_usage";
                readonly request: "GET /subscription-info/limits-and-usage";
                readonly response_media_type: "application/json";
                readonly summary: "Read the workspace subscription tier, API unit allowances and usage, and the current key's expiration and usage limits. This endpoint consumes no API units.";
            }];
        };
        readonly credentialLabels: {
            readonly workspace_key: "Ahrefs workspace API v3 key";
        };
    };
    readonly airbyte: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://reference.airbyte.com/reference/getworkspace";
            readonly base_url: "https://api.airbyte.com/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "cloud_application";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {access_token}";
                };
            }];
            readonly check: {
                readonly request: "GET /workspaces/{workspace_id}";
                readonly account: "{workspaceId}";
                readonly response_fields: readonly ["workspaceId", "name", "dataResidency"];
            };
        };
        readonly settings: readonly [{
            readonly id: "workspace_id";
            readonly label: "Airbyte Cloud workspace UUID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$";
            readonly help: "Use the UUID of the existing workspace you want to check.";
        }];
        readonly credentialLabels: {};
    };
    readonly aircall: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.aircall.io/api-references";
            readonly base_url: "https://api.aircall.io/v1";
            readonly accepts: readonly [{
                readonly credential: "internal_basic";
                readonly send: {
                    readonly basic: {
                        readonly username: "{api_id}";
                        readonly password: "{api_token}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /ping";
                readonly expect: {
                    readonly ping: "pong";
                };
            };
            readonly actions: readonly [{
                readonly name: "ping";
                readonly request: "GET /ping";
                readonly response_media_type: "application/json";
                readonly summary: "Test the Aircall Public API connection. The ping receipt contains no company identifier, calls, contacts, messages, or user records.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly airtable: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.airtable.com";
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
                readonly request: "GET /v0/meta/whoami";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "get_user_info";
                readonly request: "GET /v0/meta/whoami";
                readonly summary: "Get the id of the token's owner, and its scopes when signed in with OAuth.";
            }, {
                readonly name: "list_bases";
                readonly request: "GET /v0/meta/bases";
                readonly summary: "List the bases the token can reach, with their names and permission levels.";
            }, {
                readonly name: "list_webhook_payloads";
                readonly request: "GET /v0/bases/{baseId}/webhooks/{webhookId}/payloads";
                readonly summary: "List the changes recorded by a webhook, from a cursor. Also extends the webhook by 7 days.";
            }];
        };
        readonly credentialLabels: {
            readonly token: "Personal access token";
        };
    };
    readonly algolia: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{application_id}.algolia.net";
            readonly headers: {
                readonly "X-Algolia-Application-ID": "{application_id}";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Algolia-API-Key";
                    readonly value: "{api_key}";
                };
            }];
            readonly check: {
                readonly request: "GET /1/indexes?page=0&hitsPerPage=1";
                readonly response_fields: readonly ["items", "nbPages"];
            };
            readonly actions: readonly [{
                readonly name: "list_one_index";
                readonly request: "GET /1/indexes?page=0&hitsPerPage=1";
                readonly summary: "Read the first page of index metadata, with at most one index and its name, size, record count, timestamps, replica and A/B test details when present.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "application_id";
            readonly label: "Algolia application ID";
            readonly pattern: "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$";
            readonly help: "Copy the Application ID from the Algolia dashboard for the application that issued the API key. Enter the ID by itself.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Algolia API key with List indices access";
        };
    };
    readonly "amazon-bedrock": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region.api}";
            readonly url: "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_GetFoundationModel.html";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /foundation-models/amazon.nova-lite-v1:0";
                readonly expect: {
                    readonly "modelDetails.modelId": "amazon.nova-lite-v1:0";
                };
            };
            readonly actions: readonly [{
                readonly name: "get_foundation_model";
                readonly request: "GET /foundation-models/{model_id}";
                readonly summary: "Read metadata for one Amazon Nova foundation model in the selected Region, including supported modalities, streaming and lifecycle status when provided.";
                readonly input: {
                    readonly model_id: {
                        readonly type: "string";
                        readonly required: true;
                        readonly enum: readonly ["amazon.nova-lite-v1:0", "amazon.nova-micro-v1:0"];
                        readonly description: "Canonical Amazon Nova Lite or Nova Micro foundation model ID.";
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "AWS Region";
            readonly help: "Select a Region where the listed Nova models are available. For a short-term Bedrock API key, choose the Region that issued the key.";
            readonly default: "us-east-1";
            readonly choices: readonly [{
                readonly value: "us-east-1";
                readonly label: "US East (N. Virginia)";
                readonly hosts: {
                    readonly api: "bedrock.us-east-1.amazonaws.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu-west-2";
                readonly label: "Europe (London)";
                readonly hosts: {
                    readonly api: "bedrock.eu-west-2.amazonaws.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "ap-southeast-2";
                readonly label: "Asia Pacific (Sydney)";
                readonly hosts: {
                    readonly api: "bedrock.ap-southeast-2.amazonaws.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentialLabels: {
            readonly api_key: "Amazon Bedrock API key";
        };
    };
    readonly "amazon-cloudwatch": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_GetDashboard.html";
        };
        readonly credentialLabels: {};
    };
    readonly "amazon-dynamodb": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/Welcome.html";
        };
        readonly credentialLabels: {};
    };
    readonly "amazon-ec2": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstanceTypes.html";
        };
        readonly credentialLabels: {};
    };
    readonly "amazon-redshift": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.aws.amazon.com/redshift/latest/APIReference/API_DescribeLoggingStatus.html";
        };
        readonly credentialLabels: {};
    };
    readonly "amazon-s3": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.aws.amazon.com/AmazonS3/latest/API/";
        };
        readonly credentialLabels: {};
    };
    readonly "amazon-selling-partner": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer-docs.amazon.com/sp-api/reference/getmarketplaceparticipations";
        };
        readonly credentialLabels: {};
    };
    readonly "amazon-ses": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.aws.amazon.com/ses/latest/APIReference-V2/Welcome.html";
        };
        readonly credentialLabels: {};
    };
    readonly "amazon-sns": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.aws.amazon.com/sns/latest/api/";
        };
        readonly credentialLabels: {};
    };
    readonly "amazon-sqs": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/Welcome.html";
        };
        readonly credentialLabels: {};
    };
    readonly "amazon-textract": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.aws.amazon.com/textract/latest/APIReference/welcome.html";
        };
        readonly credentialLabels: {};
    };
    readonly amplitude: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region.api}";
            readonly url: "https://amplitude.com/docs/apis/developer/projects/get-authenticated-context";
            readonly accepts: readonly [{
                readonly credential: "developer_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer PAT={token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/context";
                readonly account: "{data.org.id}";
                readonly expect: {
                    readonly "data.principal.auth_type": "pat";
                };
                readonly response_fields: readonly ["data.org.id", "data.principal.auth_type", "data.principal.scopes"];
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
        readonly credentialLabels: {
            readonly developer_token: "Amplitude Developer API token";
        };
    };
    readonly apify: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.apify.com/v2";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /users/me";
                readonly account: "{data.id}";
                readonly response_fields: readonly ["data.username"];
            };
            readonly actions: readonly [{
                readonly name: "list_one_owned_actor";
                readonly request: "GET /actors?my=1&limit=1";
                readonly summary: "Read metadata for at most one Actor owned by the token's account.";
            }];
        };
        readonly credentialLabels: {
            readonly api_token: "Apify personal API token";
        };
    };
    readonly "apitemplate-io": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://apitemplate.io/docs/integrations/rest-api/";
            readonly base_url: "https://{region.api}";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-API-KEY";
                    readonly value: "{key}";
                };
            }];
            readonly check: {
                readonly request: "GET /v2/account-information";
                readonly expect: {
                    readonly status: "success";
                };
                readonly response_fields: readonly ["api_quota"];
            };
            readonly actions: readonly [{
                readonly name: "list_templates";
                readonly request: "GET /v2/list-templates?limit=5";
                readonly summary: "List up to five templates in the connected workspace.";
            }];
            readonly writes: readonly ["delete-object"];
            readonly refused: readonly [{
                readonly method: "GET";
                readonly path: "/v2/delete-object";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "APITemplate.io API region";
            readonly default: "sg";
            readonly help: "Choose the API region where your requests and generated files should be processed and stored.";
            readonly choices: readonly [{
                readonly value: "sg";
                readonly label: "Singapore";
                readonly hosts: {
                    readonly api: "rest.apitemplate.io";
                };
            }, {
                readonly value: "eu";
                readonly label: "Europe (Frankfurt)";
                readonly hosts: {
                    readonly api: "rest-de.apitemplate.io";
                };
            }, {
                readonly value: "us";
                readonly label: "US East (N. Virginia)";
                readonly hosts: {
                    readonly api: "rest-us.apitemplate.io";
                };
            }, {
                readonly value: "au";
                readonly label: "Australia (Sydney)";
                readonly hosts: {
                    readonly api: "rest-au.apitemplate.io";
                };
            }];
        }];
        readonly credentialLabels: {
            readonly api_key: "APITemplate.io API key";
        };
    };
    readonly apollo: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.apollo.io/api/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Api-Key";
                    readonly value: "{api_key}";
                };
            }];
            readonly check: {
                readonly request: "GET /users/api_profile";
                readonly account: "{team_id}";
                readonly response_fields: readonly ["id", "team_id"];
            };
            readonly actions: readonly [{
                readonly name: "get_current_user_profile";
                readonly request: "GET /users/api_profile";
                readonly summary: "Read the acting user's ID, workspace ID, name, title, and email. The request uses the default that omits credit balances.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Apollo scoped API key";
        };
    };
    readonly asana: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/Asana/openapi/master/defs/asana_oas.yaml";
            readonly document_operations: readonly ["getTags"];
            readonly base_url: "https://app.asana.com";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "api_app";
            }];
            readonly check: {
                readonly request: "GET /api/1.0/users/me";
                readonly account: "{data.name}";
            };
        };
        readonly credentialLabels: {
            readonly token: "Personal access token";
        };
    };
    readonly ashby: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.ashbyhq.com";
            readonly headers: {
                readonly "Ashby-Version": "2026-01-01";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{key}";
                        readonly password: "";
                    };
                };
            }];
            readonly check: {
                readonly request: "POST /apiKey.info";
                readonly account: "{results.title}";
            };
            readonly actions: readonly [{
                readonly name: "api_key_info";
                readonly request: "POST /apiKey.info";
                readonly summary: "Return details about the API key that made the request (title, creation time, scopes).";
                readonly input: {};
            }, {
                readonly name: "create_webhook";
                readonly request: "POST /webhook.create";
                readonly summary: "Create a webhook setting from webhookType, requestUrl and secretToken (all required). Needs the apiKeysWrite permission.";
                readonly input: {
                    readonly webhookType: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The type of webhook to create";
                        readonly enum: readonly ["applicationSubmit", "applicationUpdate", "candidateHire", "candidateStageChange", "candidateDelete", "candidateMerge", "candidateRecentEmailMessagesUpdated", "interviewPlanTransition", "interviewScheduleCreate", "interviewScheduleUpdate", "jobCreate", "jobUpdate", "jobPostingUpdate", "jobPostingDelete", "jobPostingPublish", "jobPostingUnpublish", "openingCreate", "openingDelete", "openingUpdate", "offerCreate", "offerUpdate", "offerDelete", "pushToHRIS", "surveySubmit", "takeHomeAssignmentAssigned", "takeHomeAssignmentCancelled", "takeHomeAssignmentCompleted", "takeHomeAssignmentSubmitted", "signatureRequestUpdate"];
                    };
                    readonly requestUrl: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The URL the webhook will send requests to";
                    };
                    readonly secretToken: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The secret token used to sign the webhook request.";
                    };
                };
            }, {
                readonly name: "delete_webhook";
                readonly request: "POST /webhook.delete";
                readonly summary: "Delete a webhook setting by its webhookId. Needs the apiKeysWrite permission.";
                readonly input: {
                    readonly webhookId: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The id of the webhook setting to delete";
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Ashby API key";
        };
    };
    readonly attentive: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.attentivemobile.com/v1";
            readonly url: "https://docs.attentive.com/reference/getme";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "app_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /me";
                readonly account: "{companyId}";
                readonly response_fields: readonly ["companyId", "applicationName"];
            };
        };
        readonly credentialLabels: {
            readonly app_key: "Attentive private app API key";
        };
    };
    readonly attio: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://api.attio.com/openapi/api";
            readonly document_operations: readonly ["get_v2_self"];
            readonly base_url: "https://api.attio.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {access_token}";
                };
            }];
            readonly refused: readonly [{
                readonly status: 200;
                readonly where: {
                    readonly active: false;
                };
            }];
            readonly check: {
                readonly request: "GET /v2/self";
                readonly expect: {
                    readonly active: true;
                };
                readonly account: "{workspace_name}";
            };
        };
        readonly credentialLabels: {
            readonly api_key: "Attio API key";
        };
    };
    readonly auth0: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://auth0.com/docs/oas/management/v2/management-api-oas.json";
            readonly document_base_url: "https://{tenant_domain}/api/v2";
            readonly document_operations: readonly ["tenant_settings_route"];
            readonly base_url: "https://{tenant_domain}";
            readonly accepts: readonly [{
                readonly credential: "management_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v2/tenants/settings";
                readonly name: "{friendly_name}";
            };
        };
        readonly settings: readonly [{
            readonly id: "tenant_domain";
            readonly label: "Auth0 tenant domain";
            readonly placeholder: "example-tenant.auth0.com";
            readonly help: "The domain of your tenant, such as example-tenant.auth0.com or, with a region, example-tenant.au.auth0.com, or a custom domain of your tenant such as login.example.com.";
            readonly host: {
                readonly suffixes: readonly ["auth0.com"];
                readonly owner_named: true;
            };
        }];
        readonly credentialLabels: {
            readonly management_token: "Management API access token";
        };
    };
    readonly autotask: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.autotask.net/help/Developerhelp/Content/APIs/REST/API_Calls/REST_EntityInformationCall.htm";
            readonly base_url: "https://{zone_host}/ATServicesRest/V1.0";
            readonly accepts: readonly [{
                readonly credential: "api_user";
                readonly send: {
                    readonly header: "UserName";
                    readonly value: "{username}";
                    readonly headers: {
                        readonly Secret: "{secret}";
                        readonly ApiIntegrationCode: "{integration_code}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /Currencies/entityInformation";
                readonly response_fields: readonly ["info.name", "info.canQuery", "info.userAccessForQuery"];
            };
        };
        readonly settings: readonly [{
            readonly id: "zone_host";
            readonly label: "Autotask REST zone host";
            readonly placeholder: "webservices3.autotask.net";
            readonly pattern: "^webservices[1-9][0-9]?\\.autotask\\.net$";
            readonly host: {
                readonly suffixes: readonly ["autotask.net"];
            };
            readonly help: "Copy the numbered webservices host for your account from Autotask's zone table. Enter only the host.";
        }];
        readonly credentialLabels: {};
    };
    readonly "aws-cognito": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.aws.amazon.com/cognito/latest/developerguide/userinfo-endpoint.html";
            readonly base_url: "https://{user_pool_host}";
            readonly accepts: readonly [{
                readonly credential: "user_access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /oauth2/userInfo";
                readonly response_fields: readonly ["sub"];
            };
        };
        readonly settings: readonly [{
            readonly id: "user_pool_host";
            readonly label: "Cognito managed user pool host";
            readonly placeholder: "my-pool.auth.us-east-1.amazoncognito.com";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.auth\\.[a-z]{2}-(?:[a-z]+-)+[0-9]+\\.amazoncognito\\.com$";
            readonly host: {
                readonly suffixes: readonly ["amazoncognito.com"];
            };
            readonly help: "Copy the AWS-managed domain for the intended pool. Enter only the host.";
        }];
        readonly credentialLabels: {
            readonly user_access_token: "Cognito user access token";
        };
    };
    readonly "aws-iam": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetAccountSummary.html";
        };
        readonly credentialLabels: {};
    };
    readonly "aws-lambda": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.aws.amazon.com/lambda/latest/api/Welcome.html";
        };
        readonly credentialLabels: {};
    };
    readonly "aws-secrets-manager": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.aws.amazon.com/secretsmanager/latest/apireference/API_DescribeSecret.html";
        };
        readonly credentialLabels: {};
    };
    readonly "azure-ai-foundry": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://learn.microsoft.com/en-us/rest/api/microsoftfoundry/accountmanagement/projects/get?view=rest-microsoftfoundry-accountmanagement-2025-06-01";
            readonly base_url: "https://management.azure.com";
            readonly accepts: readonly [{
                readonly credential: "arm_access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /subscriptions/{subscription_id}/resourceGroups/{resource_group}/providers/Microsoft.CognitiveServices/accounts/{account_name}/projects/{project_name}?api-version=2025-06-01";
                readonly account: "{id}";
                readonly response_fields: readonly ["id", "name", "type"];
            };
        };
        readonly settings: readonly [{
            readonly id: "subscription_id";
            readonly label: "Azure subscription ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Copy the subscription ID for the intended project.";
        }, {
            readonly id: "resource_group";
            readonly label: "Azure resource group";
            readonly pattern: "^(?!.*\\.$)[A-Za-z0-9_.()-]{1,90}$";
            readonly help: "Enter the name of the resource group that contains the Foundry account.";
        }, {
            readonly id: "account_name";
            readonly label: "Foundry account name";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$";
            readonly help: "Use the resource name from Azure, rather than the resource's endpoint.";
        }, {
            readonly id: "project_name";
            readonly label: "Foundry project name";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$";
            readonly help: "Use the child project's resource name from the same Foundry account.";
        }];
        readonly credentialLabels: {
            readonly arm_access_token: "Azure Resource Manager access token";
        };
    };
    readonly "azure-blob-storage": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://management.azure.com";
            readonly url: "https://learn.microsoft.com/en-us/rest/api/storagerp/storage-accounts/get-properties?view=rest-storagerp-2025-06-01";
            readonly accepts: readonly [{
                readonly credential: "arm_access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /subscriptions/{subscription_id}/resourceGroups/{resource_group}/providers/Microsoft.Storage/storageAccounts/{account_name}?api-version=2025-06-01";
                readonly response_fields: readonly ["id", "name"];
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "get_storage_account_properties";
                readonly request: "GET /subscriptions/{subscription_id}/resourceGroups/{resource_group}/providers/Microsoft.Storage/storageAccounts/{account_name}?api-version=2025-06-01";
                readonly summary: "Read one configured storage account's Azure Resource Manager properties, including its Blob endpoint, when provisioned.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "subscription_id";
            readonly label: "Azure subscription ID";
            readonly placeholder: "00000000-0000-0000-0000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Copy the subscription ID for the storage account from its Azure portal overview.";
        }, {
            readonly id: "resource_group";
            readonly label: "Azure resource group";
            readonly pattern: "^(?!.*\\.$)[A-Za-z0-9_.()-]{1,90}$";
            readonly help: "Enter the resource group's name. This setup accepts letters, digits, dots, underscores, hyphens, and parentheses.";
        }, {
            readonly id: "account_name";
            readonly label: "Storage account name";
            readonly pattern: "^[a-z0-9]{3,24}$";
            readonly help: "Enter the name of a storage account with a Blob service in the Azure public cloud.";
        }];
        readonly credentialLabels: {
            readonly arm_access_token: "Azure Resource Manager access token";
        };
    };
    readonly "azure-devops": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://dev.azure.com/{organization}";
            readonly url: "https://learn.microsoft.com/en-us/rest/api/azure/devops/core/projects/list?view=azure-devops-rest-7.1";
            readonly accepts: readonly [{
                readonly credential: "personal_access_token";
                readonly send: {
                    readonly basic: {
                        readonly username: "";
                        readonly password: "{token}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /_apis/projects?$top=1&api-version=7.1";
                readonly response_fields: readonly ["count", "value"];
            };
            readonly actions: readonly [{
                readonly name: "list_one_project";
                readonly request: "GET /_apis/projects?$top=1&api-version=7.1";
                readonly summary: "Read the first accessible project's metadata in the configured Azure DevOps organization.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "organization";
            readonly label: "Azure DevOps organization";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9-]{0,47}[A-Za-z0-9]$|^[A-Za-z0-9]$";
            readonly help: "Enter the Azure DevOps Services organization name after dev.azure.com in its URL.";
        }];
        readonly credentialLabels: {
            readonly personal_access_token: "Organization-scoped Azure DevOps personal access token";
        };
    };
    readonly "azure-openai": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}/openai/v1";
            readonly url: "https://learn.microsoft.com/en-us/rest/api/microsoft-foundry/azureopenai/models";
            readonly accepts: readonly [{
                readonly credential: "resource_api_key";
                readonly send: {
                    readonly header: "api-key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /models/{model_id}";
                readonly expect: {
                    readonly object: "model";
                };
                readonly response_fields: readonly ["id", "owned_by", "created"];
            };
            readonly actions: readonly [{
                readonly name: "get_model_metadata";
                readonly request: "GET /models/{model_id}";
                readonly summary: "Read the identifier, timestamp, and owner of the configured model offering on the selected Azure OpenAI resource.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Azure OpenAI resource hostname";
            readonly placeholder: "example-resource.openai.azure.com";
            readonly pattern: "^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]\\.openai\\.azure\\.com$";
            readonly host: {
                readonly suffixes: readonly ["openai.azure.com"];
            };
            readonly help: "Copy the Azure OpenAI resource hostname from Keys and Endpoint, without the scheme or path.";
        }, {
            readonly id: "model_id";
            readonly label: "Model identifier";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$";
            readonly help: "Enter one model identifier returned by the selected resource's Models API using letters, numbers, periods, underscores, or hyphens.";
        }];
        readonly credentialLabels: {
            readonly resource_api_key: "Azure OpenAI resource API key";
        };
    };
    readonly bamboohr: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{subdomain}.bamboohr.com";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{key}";
                        readonly password: "x";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /api/v1/employees/directory";
            };
            readonly actions: readonly [{
                readonly name: "get_employees_directory";
                readonly request: "GET /api/v1/employees/directory";
                readonly summary: "Get the company directory: a fields list (id, type, name) and the employees, each keyed by field id. Optional query onlyCurrent (default true); false includes future-dated hires.";
            }, {
                readonly name: "create_webhook";
                readonly request: "POST /api/v1/webhooks";
                readonly summary: "Create a webhook. Body: name, url (https) and format (json or form-encoded) are required; monitorFields (field names, required unless events is given without employee.updated), postFields, includeCompanyDomain and events (employee.created, employee.updated, employee.deleted, employee_with_fields.created, employee_with_fields.updated, employee_with_fields.deleted, company.updated, company.deleted, company-integrations.updated; the employee_with_fields and employee kinds cannot be mixed). The answer holds the privateKey, shown only once.";
                readonly input: {
                    readonly name: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "A name for the webhook.";
                    };
                    readonly url: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The https address the webhook delivers to.";
                    };
                    readonly format: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The format of the deliveries.";
                        readonly enum: readonly ["json", "form-encoded"];
                    };
                    readonly monitorFields: {
                        readonly type: "array";
                        readonly description: "The field names to watch; required unless events is given without employee.updated.";
                    };
                    readonly events: {
                        readonly type: "array";
                        readonly description: "The events to deliver; the employee_with_fields and employee kinds cannot be mixed.";
                    };
                };
            }, {
                readonly name: "delete_webhook";
                readonly request: "DELETE /api/v1/webhooks/{id}";
                readonly summary: "Delete a webhook by its id. Only the credentials that created it can delete it.";
                readonly input: {};
            }];
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "BambooHR company domain";
            readonly placeholder: "mycompany";
            readonly help: "The text before .bamboohr.com in your company's BambooHR address. If the address is https://mycompany.bamboohr.com, enter mycompany.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly credentialLabels: {
            readonly api_key: "BambooHR API key";
        };
    };
    readonly bannerbear: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.bannerbear.com/v5";
            readonly url: "https://developers.bannerbear.com/v5/";
            readonly accepts: readonly [{
                readonly credential: "v5_api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /account";
                readonly account: "{uid}";
                readonly response_fields: readonly ["quota"];
            };
            readonly actions: readonly [{
                readonly name: "get_account";
                readonly request: "GET /account";
                readonly summary: "Read the connected Bannerbear account's quota and the active V5 key's scope metadata.";
            }];
        };
        readonly credentialLabels: {
            readonly v5_api_key: "Bannerbear V5 API key";
        };
    };
    readonly basecamp: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/basecamp/basecamp-sdk/main/openapi.json";
            readonly document_operations: readonly ["GetHome"];
            readonly base_url: "https://3.basecampapi.com";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
            readonly check: {
                readonly request: "GET /authorization.json";
                readonly account: "{accounts.0.name}";
            };
        };
        readonly credentialLabels: {};
    };
    readonly baserow: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://api.baserow.io/api/schema.json";
            readonly document_operations: readonly ["list_database_table_rows"];
            readonly base_url: "https://api.baserow.io";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Token {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/database/rows/table/{table_id}/?size=1";
                readonly response_fields: readonly ["results"];
            };
            readonly actions: readonly [{
                readonly name: "list_one_row";
                readonly request: "GET /api/database/rows/table/{table_id}/?size=1&user_field_names=true";
                readonly summary: "Read up to one row from the selected table using the table's field names.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "table_id";
            readonly label: "Baserow table ID";
            readonly placeholder: "12345";
            readonly pattern: "^[1-9][0-9]{0,18}$";
            readonly help: "Enter the table ID shown in the table URL or API documentation.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Baserow database token";
        };
    };
    readonly beehiiv: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.beehiiv.com/api-reference/publications/show";
            readonly base_url: "https://api.beehiiv.com/v2";
            readonly accepts: readonly [{
                readonly credential: "publication_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /publications/{publication_id}";
                readonly account: "{data.id}";
                readonly response_fields: readonly ["data.id", "data.name"];
            };
            readonly actions: readonly [{
                readonly name: "get_publication";
                readonly request: "GET /publications/{publication_id}";
                readonly summary: "Read the selected publication's ID, name, organization name, referral-program flag, and creation time. The request omits the optional subscriber and engagement statistics expansion.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "publication_id";
            readonly label: "Beehiiv publication ID";
            readonly placeholder: "pub_00000000-0000-4000-8000-000000000000";
            readonly pattern: "^pub_[0-9A-Fa-f-]+$";
            readonly help: "Use the prefixed publication ID for the publication that the key is scoped to.";
        }];
        readonly credentialLabels: {
            readonly publication_key: "Beehiiv publication-scoped API key";
        };
    };
    readonly "better-stack": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://betterstack.com/docs/uptime/api/get-a-monitors-availability-summary/";
            readonly base_url: "https://incidents.betterstack.com/api/v4";
            readonly accepts: readonly [{
                readonly credential: "incidents_team_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /monitors/{monitor_id}/sla?from=now-7d&to=now";
                readonly expect: {
                    readonly "data.type": "monitor_sla";
                };
                readonly response_fields: readonly ["data.attributes.availability"];
            };
            readonly actions: readonly [{
                readonly name: "get_monitor_availability";
                readonly request: "GET /monitors/{monitor_id}/sla?from=now-7d&to=now";
                readonly summary: "Read the selected monitor's availability, downtime, and incident-duration aggregates from the start of the UTC day seven days ago through the current UTC day.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "monitor_id";
            readonly label: "Better Stack monitor ID";
            readonly placeholder: "12345";
            readonly pattern: "^[0-9]+$";
            readonly help: "Use the numeric monitor ID from the selected Incidents team.";
        }];
        readonly credentialLabels: {
            readonly incidents_team_key: "Better Stack Incidents team API token";
        };
    };
    readonly bigcommerce: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.bigcommerce.com/developer/api-reference/rest/admin/management/settings/store-locale/get-settings-locale";
            readonly base_url: "https://api.bigcommerce.com/stores/{store_hash}/v3";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "store_token";
                readonly send: {
                    readonly header: "X-Auth-Token";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /settings/store/locale";
                readonly response_fields: readonly ["data.default_shopper_language", "data.store_country"];
            };
            readonly actions: readonly [{
                readonly name: "get_store_locale";
                readonly request: "GET /settings/store/locale";
                readonly response_media_type: "application/json";
                readonly summary: "Read the store's global shopper language, store country, and language selection method where the store still returns it.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "store_hash";
            readonly label: "BigCommerce store hash";
            readonly pattern: "^[A-Za-z0-9]+$";
            readonly help: "Copy the permanent store ID from the API Path in the store-level API account. Enter only the segment after /stores/.";
        }];
        readonly credentialLabels: {
            readonly store_token: "BigCommerce store-level API access token";
        };
    };
    readonly bill: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://developer.bill.com/reference/api-reference-overview";
        };
        readonly credentialLabels: {};
    };
    readonly bird: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.bird.com";
            readonly accepts: readonly [{
                readonly credential: "workspace_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "AccessKey {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /workspaces/{workspace_id}/channels?limit=1";
                readonly response_fields: readonly ["results"];
            };
            readonly actions: readonly [{
                readonly name: "list_one_channel";
                readonly request: "GET /workspaces/{workspace_id}/channels?limit=1";
                readonly summary: "Read at most one configured channel from the selected Engagement workspace.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "workspace_id";
            readonly label: "Bird Engagement workspace ID";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Enter the workspace ID from the Engagement Platform at app.bird.com.";
        }];
        readonly credentialLabels: {
            readonly workspace_key: "Bird Engagement workspace access key";
        };
    };
    readonly bitbucket: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://api.bitbucket.org/swagger.json";
            readonly document_base_url: "https://api.bitbucket.org/2.0";
            readonly document_operations: readonly ["get_user"];
            readonly base_url: "https://api.bitbucket.org";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "consumer";
            }];
            readonly check: {
                readonly request: "GET /2.0/user";
                readonly account: "{display_name}";
            };
        };
        readonly credentialLabels: {};
    };
    readonly bitly: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api-ssl.bitly.com/v4";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /user";
                readonly account: "{login}";
            };
            readonly actions: readonly [{
                readonly name: "get_group";
                readonly request: "GET /groups/{group_guid}";
                readonly summary: "Read one Bitly group by its GUID.";
                readonly input: {
                    readonly group_guid: {
                        readonly type: "string";
                        readonly description: "The Bitly GUID of the group to read.";
                        readonly required: true;
                        readonly in: "path";
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Bitly access token";
        };
    };
    readonly bitwarden: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://bitwarden.com/help/api/";
        };
        readonly credentialLabels: {};
    };
    readonly bluesky: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://endpoints.bsky.app/";
            readonly base_url: "https://bsky.social/xrpc";
            readonly accepts: readonly [{
                readonly credential: "session_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /com.atproto.server.getSession";
                readonly account: "{did}";
                readonly response_fields: readonly ["handle", "did"];
            };
            readonly actions: readonly [{
                readonly name: "describe_account_repository";
                readonly request: "GET /com.atproto.repo.describeRepo?repo={repo}";
                readonly summary: "Read the handle, DID document and record collection identifiers of one accessible repository.";
                readonly input: {
                    readonly repo: {
                        readonly type: "string";
                        readonly description: "A public Bluesky handle or AT Protocol DID.";
                        readonly required: true;
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly session_token: "Bluesky hosted session access token";
        };
    };
    readonly box: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/box/box-openapi/main/openapi.json";
            readonly document_base_url: "https://api.box.com/2.0";
            readonly document_operations: readonly ["get_users_me"];
            readonly base_url: "https://api.box.com";
            readonly accepts: readonly [{
                readonly credential: "dev_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "oauth_app";
            }];
            readonly check: {
                readonly request: "GET /2.0/users/me";
                readonly account: "{login}";
            };
        };
        readonly credentialLabels: {
            readonly dev_token: "Developer token";
        };
    };
    readonly braintree: {
        readonly api: {
            readonly type: "graphql";
            readonly url: "https://developer.paypal.com/braintree/graphql/guides/making_api_calls/";
            readonly base_url: "https://{environment.api}";
            readonly headers: {
                readonly "Braintree-Version": "2019-01-01";
            };
            readonly accepts: readonly [{
                readonly credential: "server_keys";
                readonly send: {
                    readonly basic: {
                        readonly username: "{public_key}";
                        readonly password: "{private_key}";
                    };
                };
            }];
            readonly check: {
                readonly request: "POST /graphql";
                readonly body: {
                    readonly query: "query { ping }";
                };
                readonly expect: {
                    readonly "data.ping": "pong";
                };
            };
            readonly actions: readonly [{
                readonly name: "ping";
                readonly request: "POST /graphql";
                readonly summary: "Run the fixed Braintree ping query. The documented result is data.ping equal to pong and carries no merchant identity.";
                readonly input: {
                    readonly query: {
                        readonly type: "string";
                        readonly required: true;
                        readonly enum: readonly ["query { ping }"];
                    };
                };
            }, {
                readonly name: "get_merchant_metadata";
                readonly request: "POST /graphql";
                readonly summary: "Read the authenticated merchant's GraphQL ID, country name, and time zone. The query reads no payments, customers, or user profile fields.";
                readonly input: {
                    readonly query: {
                        readonly type: "string";
                        readonly required: true;
                        readonly enum: readonly ["query { viewer { merchant { id countryName timezone } } }"];
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "environment";
            readonly label: "Braintree environment";
            readonly help: "Choose the environment that issued the server API keys. Sandbox and production use separate keys.";
            readonly choices: readonly [{
                readonly value: "sandbox";
                readonly label: "Sandbox";
                readonly hosts: {
                    readonly api: "payments.sandbox.braintree-api.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "production";
                readonly label: "Production";
                readonly hosts: {
                    readonly api: "payments.braintree-api.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentialLabels: {};
    };
    readonly brandfetch: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.brandfetch.com/reference/brand-api-domain.md";
            readonly base_url: "https://api.brandfetch.io/v2";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /viewer";
                readonly expect: {
                    readonly type: "api-key";
                };
                readonly account: "{organization.id}";
                readonly response_fields: readonly ["id"];
            };
            readonly actions: readonly [{
                readonly name: "get_indexed_brand";
                readonly request: "GET /brands/domain/{brand_domain}?cachedOnly=true";
                readonly summary: "Read the indexed profile for one configured domain. An unindexed domain returns 204.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "brand_domain";
            readonly label: "Brand domain";
            readonly placeholder: "brandfetch.com";
            readonly pattern: "^(?=.{1,253}$)(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\\.)+[A-Za-z](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$";
            readonly help: "Enter one fully qualified domain, such as brandfetch.com. Use the ASCII form for an internationalized domain.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Brandfetch API key";
        };
    };
    readonly "brave-search": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://api-dashboard.search.brave.com/api-reference/web/search/get";
            readonly base_url: "https://api.search.brave.com/res";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Subscription-Token";
                    readonly value: "{key}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/web/search?q=example&count=1&result_filter=web";
                readonly expect: {
                    readonly type: "search";
                };
                readonly response_fields: readonly ["type"];
            };
            readonly actions: readonly [{
                readonly name: "search_web_pages";
                readonly request: "GET /v1/web/search?q={query}&count=5&result_filter=web";
                readonly summary: "Find up to five web pages for a query. The query is sent to Brave Search.";
                readonly input: {
                    readonly query: {
                        readonly type: "string";
                        readonly description: "Search terms, up to 600 characters and 75 words.";
                        readonly required: true;
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Brave Search API subscription key";
        };
    };
    readonly braze: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.braze.com/docs/api/endpoints/export/segments/get_segment";
            readonly base_url: "https://{rest_host}";
            readonly accepts: readonly [{
                readonly credential: "rest_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /segments/list?page=0";
                readonly expect: {
                    readonly message: "success";
                };
                readonly response_fields: readonly ["segments"];
            };
            readonly actions: readonly [{
                readonly name: "list_segment_metadata";
                readonly request: "GET /segments/list?page=0";
                readonly summary: "Read names, API identifiers and analytics tracking flags for up to 100 non-archived segments from the first page.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "rest_host";
            readonly label: "Braze workspace REST host";
            readonly placeholder: "rest.iad-01.braze.com";
            readonly pattern: "^rest\\.(?:(?:iad-0[1-8]|us-10|au-01|id-01|jp-01|kr-01)\\.braze\\.com|fra-0[12]\\.braze\\.eu)$";
            readonly help: "Copy the REST endpoint from Settings, APIs and Identifiers, API Keys. Enter only its hostname.";
        }];
        readonly credentialLabels: {
            readonly rest_key: "Braze segment-list REST API key";
        };
    };
    readonly brevo: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://developers.brevo.com/openapi/accounts-and-settings.json";
            readonly more_descriptions: readonly ["https://developers.brevo.com/openapi/email-api.json", "https://developers.brevo.com/openapi/transactional-sms.json", "https://developers.brevo.com/openapi/transactional-whatsapp.json", "https://developers.brevo.com/openapi/marketing-campaigns.json", "https://developers.brevo.com/openapi/contact-management.json", "https://developers.brevo.com/openapi/events.json", "https://developers.brevo.com/openapi/object-management.json", "https://developers.brevo.com/openapi/sales-crm.json", "https://developers.brevo.com/openapi/conversations.json", "https://developers.brevo.com/openapi/ecommerce.json", "https://developers.brevo.com/openapi/loyalty.json", "https://developers.brevo.com/openapi/wallet.json"];
            readonly base_url: "https://api.brevo.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "api-key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v3/account";
                readonly name: "{companyName}";
            };
        };
        readonly credentialLabels: {
            readonly api_key: "Brevo API key";
        };
    };
    readonly "bright-data": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.brightdata.com/api-reference/account-management-api/Get_active_Zones.md";
            readonly base_url: "https://api.brightdata.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /zone/get_active_zones";
            };
            readonly actions: readonly [{
                readonly name: "list_active_zones";
                readonly request: "GET /zone/get_active_zones";
                readonly summary: "Read the documented names and types of active Bright Data zones accessible to this key.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Bright Data API key";
        };
    };
    readonly browserless: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.browserless.io/open-api/overview";
        };
        readonly credentialLabels: {};
    };
    readonly bubble: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}/api/1.1/obj";
            readonly accepts: readonly [{
                readonly credential: "user_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /{typename}?limit=1";
                readonly expect: {
                    readonly "response.count": 1;
                };
                readonly response_fields: readonly ["response.results.0._id"];
            };
            readonly actions: readonly [{
                readonly name: "list_things";
                readonly request: "GET /{typename}?limit=5";
                readonly summary: "List up to five records of the configured Bubble data type.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Live Bubble app hostname";
            readonly placeholder: "myapp.bubbleapps.io";
            readonly help: "Enter the hostname of your deployed Bubble app or its registered custom domain. Enable the Data API in Settings and deploy the configuration to Live.";
            readonly host: {
                readonly owner_named: true;
            };
        }, {
            readonly id: "typename";
            readonly label: "Private Data API type";
            readonly placeholder: "rentalunit";
            readonly help: "Enter the enabled type as it appears in the API URL, in lowercase with spaces removed. The check needs a non-sensitive record readable with this token and hidden from unauthenticated clients.";
        }];
        readonly credentialLabels: {
            readonly user_token: "Bubble app user token";
            readonly api_token: "Bubble administrator API token";
        };
    };
    readonly buffer: {
        readonly api: {
            readonly type: "graphql";
            readonly url: "https://api.buffer.com";
            readonly headers: {
                readonly "Content-Type": "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "api_app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Buffer personal API key";
        };
    };
    readonly bugsnag: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.smartbear.com/bugsnag/docs/data-access";
            readonly base_url: "https://{api_host}";
            readonly accepts: readonly [{
                readonly credential: "personal_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "token {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /organizations/{organization_id}";
                readonly account: "{id}";
                readonly response_fields: readonly ["id"];
            };
            readonly actions: readonly [{
                readonly name: "list_project_event_field_metadata";
                readonly request: "GET /projects/{project_id}/event_fields?per_page=10";
                readonly summary: "Read the first page of up to ten event field definitions for a project.";
                readonly input: {
                    readonly project_id: {
                        readonly type: "string";
                        readonly description: "ID of the BugSnag project accessible to the token owner.";
                        readonly required: true;
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "api_host";
            readonly label: "BugSnag Cloud API host";
            readonly placeholder: "api.bugsnag.com";
            readonly default: "api.bugsnag.com";
            readonly pattern: "^api\\.bugsnag\\.(?:com|smartbear\\.com)$";
            readonly help: "Use api.bugsnag.com for the BugSnag dashboard or api.bugsnag.smartbear.com for the SmartBear dashboard.";
        }, {
            readonly id: "organization_id";
            readonly label: "BugSnag organization ID";
            readonly placeholder: "000000000000000000000000";
            readonly pattern: "^[A-Za-z0-9_-]{1,64}$";
            readonly help: "Use the organization ID from the Data Access API.";
        }];
        readonly credentialLabels: {
            readonly personal_token: "BugSnag personal auth token";
        };
    };
    readonly buildkite: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://buildkite.com/docs/apis/rest-api/pipelines#get-a-pipeline";
            readonly base_url: "https://api.buildkite.com/v2";
            readonly accepts: readonly [{
                readonly credential: "rest_read_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /user";
                readonly account: "{id}";
                readonly response_fields: readonly ["id"];
            };
            readonly actions: readonly [{
                readonly name: "get_pipeline";
                readonly request: "GET /organizations/{organization}/pipelines/{pipeline}";
                readonly summary: "Read the definition and metadata for one pipeline by organization and pipeline slugs.";
                readonly input: {
                    readonly organization: {
                        readonly type: "string";
                        readonly description: "Organization slug in the Buildkite URL.";
                        readonly required: true;
                    };
                    readonly pipeline: {
                        readonly type: "string";
                        readonly description: "Pipeline slug in the Buildkite URL.";
                        readonly required: true;
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly rest_read_token: "Buildkite scoped API access token";
        };
    };
    readonly buttondown: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.buttondown.com/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Token {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /newsletters/{newsletter_id}/hosting-domain";
                readonly response_fields: readonly ["domain", "status"];
            };
            readonly actions: readonly [{
                readonly name: "get_hosting_domain";
                readonly request: "GET /newsletters/{newsletter_id}/hosting-domain";
                readonly response_media_type: "application/json";
                readonly summary: "Read the selected newsletter's configured hosting domain and DNS status.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "newsletter_id";
            readonly label: "Newsletter ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Enter the ID of a newsletter with a configured hosting domain.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Buttondown API credentials";
        };
    };
    readonly calcom: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://cal.com/docs/api-reference/v2/openapi.json";
            readonly document_operations: readonly ["MeController_getMe"];
            readonly base_url: "https://api.cal.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v2/me";
                readonly account: "{data.email}";
            };
        };
        readonly credentialLabels: {
            readonly api_key: "API key";
        };
    };
    readonly calendly: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://developer.calendly.com/openapi/calendly-api.yaml";
            readonly document_operations: readonly ["users_get_current_user"];
            readonly base_url: "https://api.calendly.com";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "oauth_app";
            }];
            readonly check: {
                readonly request: "GET /users/me";
                readonly account: "{resource.name}";
            };
        };
        readonly credentialLabels: {
            readonly token: "Personal access token";
        };
    };
    readonly "campaign-monitor": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.createsend.com/api/v3.3";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{api_key}";
                        readonly password: "";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /lists/{list_id}.json";
                readonly account: "{ListID}";
            };
            readonly actions: readonly [{
                readonly name: "get_list_stats";
                readonly request: "GET /lists/{list_id}/stats.json";
                readonly summary: "Read aggregate subscriber, unsubscribe, deletion, and bounce counts for the configured list.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "list_id";
            readonly label: "Subscriber list ID";
            readonly help: "The ID of the subscriber list to check and read statistics for.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Campaign Monitor account API key";
        };
    };
    readonly canva: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.canva.dev/docs/apps/rest-apis/reference/users/users-profile/";
            readonly base_url: "https://api.canva.com/rest";
            readonly accepts: readonly [{
                readonly credential: "connect_app";
            }];
            readonly check: {
                readonly request: "GET /v1/users/me";
                readonly account: "{team_user.user_id}";
                readonly response_fields: readonly ["team_user.user_id", "team_user.team_id"];
            };
            readonly actions: readonly [{
                readonly name: "read_current_profile";
                readonly request: "GET /v1/users/me/profile";
                readonly summary: "Read the display name of the authorized Canva user.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly chargebee: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{settings.site_host}/api/v2";
            readonly body: "form";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{key}";
                        readonly password: "";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /configurations";
                readonly expect: {
                    readonly "configurations.0.object": "configuration";
                };
                readonly account: "{configurations.0.domain}";
                readonly response_fields: readonly ["configurations.0.domain"];
            };
            readonly actions: readonly [{
                readonly name: "list_product_catalog_items";
                readonly request: "GET /items?limit=2";
                readonly summary: "List up to two of the most recently created items on a Chargebee Product Catalog 2.0 site.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "site_host";
            readonly label: "Chargebee site hostname";
            readonly placeholder: "your-site-test.chargebee.com";
            readonly help: "Enter your Chargebee Billing site's hostname, including its test suffix if applicable. Use the API key from that same site.";
            readonly host: {
                readonly suffixes: readonly ["chargebee.com"];
            };
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.chargebee\\.com$";
        }];
        readonly credentialLabels: {
            readonly api_key: "Chargebee Billing read-only API key";
        };
    };
    readonly chatwoot: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://github.com/chatwoot/chatwoot/blob/develop/swagger/paths/application/labels/show.yml";
            readonly base_url: "https://app.chatwoot.com/api/v1";
            readonly accepts: readonly [{
                readonly credential: "user_token";
                readonly send: {
                    readonly header: "api_access_token";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /accounts/{account_id}/labels";
                readonly response_fields: readonly ["payload"];
            };
            readonly actions: readonly [{
                readonly name: "get_label";
                readonly request: "GET /accounts/{account_id}/labels/{label_id}";
                readonly summary: "Read one label's metadata from the configured Chatwoot Cloud account.";
                readonly input: {
                    readonly label_id: {
                        readonly type: "integer";
                        readonly description: "Numeric ID of the label in the selected account.";
                        readonly required: true;
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "account_id";
            readonly label: "Chatwoot account ID";
            readonly placeholder: "123";
            readonly pattern: "^[1-9][0-9]{0,15}$";
            readonly help: "Copy the numeric account ID from the Chatwoot Cloud workspace URL.";
        }];
        readonly credentialLabels: {
            readonly user_token: "Chatwoot account user's personal access token";
        };
    };
    readonly checkly: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.checklyhq.com/docs/api-reference/overview/";
            readonly base_url: "https://api.checklyhq.com/v1";
            readonly headers: {
                readonly "X-Checkly-Account": "{account_id}";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /accounts/me";
                readonly account: "{id}";
                readonly response_fields: readonly ["id"];
            };
            readonly actions: readonly [{
                readonly name: "read_account_entitlements";
                readonly request: "GET /accounts/me/entitlements";
                readonly summary: "Read the plan, locations and entitlements for the configured Checkly account.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "account_id";
            readonly label: "Checkly account ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Copy the account ID from your Checkly API key settings.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Checkly API key";
        };
    };
    readonly "checkout-com": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly url: "https://api-reference.checkout.com/tag/workflows";
            readonly accepts: readonly [{
                readonly credential: "secret_api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /workflows/event-types";
                readonly response_fields: readonly ["0.id", "0.display_name", "0.events"];
            };
            readonly actions: readonly [{
                readonly name: "list_workflow_event_types";
                readonly request: "GET /workflows/event-types";
                readonly summary: "Read the catalog of workflow event sources and event types, including their identifiers, names, and descriptions.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Checkout.com merchant API hostname";
            readonly placeholder: "abcdefgh.api.sandbox.checkout.com";
            readonly pattern: "^[a-z0-9]{8}\\.api(?:\\.sandbox)?\\.checkout\\.com$";
            readonly host: {
                readonly suffixes: readonly ["api.checkout.com", "api.sandbox.checkout.com"];
            };
            readonly help: "Copy the unique API hostname from Developer overview for the same merchant and environment as the secret key. Enter the hostname without a scheme, port, or path.";
        }];
        readonly credentialLabels: {
            readonly secret_api_key: "Checkout.com secret API key";
        };
    };
    readonly chroma: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.trychroma.com/reference/chroma-api/authentication/get-user-identity.md";
            readonly base_url: "https://api.trychroma.com/api/v2";
            readonly accepts: readonly [{
                readonly credential: "database_key";
                readonly send: {
                    readonly header: "X-Chroma-Token";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /auth/identity";
                readonly account: "{tenant}";
                readonly response_fields: readonly ["user_id", "tenant", "databases"];
            };
            readonly actions: readonly [{
                readonly name: "list_databases";
                readonly request: "GET /tenants/{tenant}/databases?limit=10&offset=0";
                readonly summary: "Read metadata for up to ten databases in the configured tenant. This does not read the database's records.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "tenant";
            readonly label: "Chroma Cloud tenant UUID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Copy the tenant UUID from Chroma Cloud.";
        }];
        readonly credentialLabels: {
            readonly database_key: "Chroma Cloud database API key";
        };
    };
    readonly circle: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://api.circle.so/apis/admin-api/quick-start";
            readonly base_url: "https://app.circle.so/api/admin/v2";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "admin_v2_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /community";
                readonly account: "{id}";
                readonly response_fields: readonly ["id", "name", "slug"];
            };
        };
        readonly credentialLabels: {
            readonly admin_v2_token: "Circle Admin API v2 token";
        };
    };
    readonly circleci: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://circleci.com/docs/api/v2/openapi.json";
            readonly document_operations: readonly ["getCurrentUser"];
            readonly base_url: "https://circleci.com";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Circle-Token";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v2/me";
            };
        };
        readonly credentialLabels: {
            readonly api_token: "Personal API token";
        };
    };
    readonly clay: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.clay.com/public/v0";
            readonly url: "https://developers.clay.com/api-reference/credits/get-workspace-credit-balances";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "clay-api-key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /credits/balance";
                readonly response_fields: readonly ["balance"];
            };
            readonly actions: readonly [{
                readonly name: "get_workspace_credit_balances";
                readonly request: "GET /credits/balance";
                readonly summary: "Read remaining spendable data credits for the key's workspace. Clay can also return remaining actions, a balance message, and the key owner's identity and personal monthly credit balance and limit. The read consumes zero credits.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Clay Public API key";
        };
    };
    readonly clearbit: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://clearbit.com/changelog";
        };
        readonly credentialLabels: {};
    };
    readonly clerk: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/clerk/openapi-specs/main/bapi/2025-11-10.yml";
            readonly document_base_url: "https://api.clerk.com/v1";
            readonly document_operations: readonly ["GetInstance"];
            readonly base_url: "https://api.clerk.com";
            readonly accepts: readonly [{
                readonly credential: "secret_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/instance";
                readonly account: "{id}";
            };
        };
        readonly credentialLabels: {
            readonly secret_key: "Secret key";
        };
    };
    readonly clickfunnels: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.myclickfunnels.com/reference/getworkspaces";
            readonly base_url: "https://{subdomain}.myclickfunnels.com";
            readonly headers: {
                readonly "User-Agent": "integrations-client";
            };
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v2/workspaces/{workspace_id}";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "get_workspace";
                readonly request: "GET /api/v2/workspaces/{workspace_id}";
                readonly summary: "Read the configured workspace's metadata.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "ClickFunnels team or workspace subdomain";
            readonly help: "Enter the subdomain of the team or workspace you use to access the API.";
            readonly placeholder: "myteam";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
        }, {
            readonly id: "workspace_id";
            readonly label: "Workspace ID";
            readonly help: "Enter the numeric ID for the workspace the token can read.";
            readonly placeholder: "12345";
            readonly pattern: "^[1-9][0-9]{0,15}$";
        }];
        readonly credentialLabels: {
            readonly token: "ClickFunnels API access token";
        };
    };
    readonly clickhouse: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://clickhouse.com/docs/cloud/manage/api/swagger";
            readonly base_url: "https://api.clickhouse.cloud/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{key}";
                        readonly password: "{secret}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /organizations";
                readonly response_fields: readonly ["result"];
            };
            readonly actions: readonly [{
                readonly name: "list_organizations";
                readonly request: "GET /organizations";
                readonly summary: "List the organizations accessible to this Cloud API key.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly clickup: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://developer.clickup.com/openapi/clickup-api-v2-reference.json";
            readonly document_operations: readonly ["GetAuthorizedUser"];
            readonly base_url: "https://api.clickup.com";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "{token}";
                };
            }, {
                readonly credential: "api_app";
            }];
            readonly check: {
                readonly request: "GET /api/v2/user";
                readonly account: "{user.username}";
            };
        };
        readonly credentialLabels: {
            readonly token: "Personal API token";
        };
    };
    readonly clockify: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region.api}/api/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Api-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /user?include-memberships=false";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "list_active_projects";
                readonly request: "GET /workspaces/{workspace_id}/projects?archived=false&page=1&page-size=5";
                readonly summary: "Read up to five active projects visible to the API key in the workspace.";
                readonly input: {
                    readonly workspace_id: {
                        readonly type: "string";
                        readonly description: "The Clockify workspace ID.";
                        readonly required: true;
                        readonly in: "path";
                    };
                };
            }];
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
        readonly credentialLabels: {
            readonly api_key: "Clockify API key";
        };
    };
    readonly close: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.close.com/api/resources/users/get-me";
            readonly base_url: "https://api.close.com/api/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{key}";
                        readonly password: "";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /me/";
                readonly account: "{id}";
                readonly response_fields: readonly ["id"];
            };
            readonly actions: readonly [{
                readonly name: "get_current_user";
                readonly request: "GET /me/";
                readonly summary: "Read the signed-in Close user and their organization memberships.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "API key";
        };
    };
    readonly cloudconvert: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://cloudconvert.com/docs/api-reference/users";
            readonly base_url: "https://api.cloudconvert.com/v2";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /users/me";
                readonly account: "{data.username}";
                readonly response_fields: readonly ["data.username"];
            };
            readonly actions: readonly [{
                readonly name: "get_current_user";
                readonly request: "GET /users/me";
                readonly summary: "Read the current user's account and remaining credits.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "CloudConvert API key";
        };
    };
    readonly cloudflare: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.cloudflare.com";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /client/v4/user/tokens/verify";
            };
            readonly actions: readonly [{
                readonly name: "verify_token";
                readonly request: "GET /client/v4/user/tokens/verify";
                readonly summary: "Fetch the current status of the token sent in the Authorization header; a valid token answers with a result holding its id and status active.";
            }];
        };
        readonly credentialLabels: {
            readonly api_token: "API token";
        };
    };
    readonly cloudinary: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://cloudinary.com/documentation/admin_api";
            readonly base_url: "https://{region.api}/v1_1/{cloud_name}";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{key}";
                        readonly password: "{secret}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /resources/image/upload?max_results=1";
                readonly response_fields: readonly ["resources"];
            };
            readonly actions: readonly [{
                readonly name: "list_image_assets";
                readonly request: "GET /resources/image/upload?max_results=10";
                readonly response_media_type: "application/json";
                readonly summary: "Read up to ten uploaded image asset records in the selected product environment, including asset identifiers, delivery URLs, dimensions and the next-page cursor when present.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "cloud_name";
            readonly label: "Cloud name";
            readonly placeholder: "fixture-cloud";
            readonly pattern: "^[A-Za-z][A-Za-z0-9-]{1,127}$";
            readonly help: "Enter the cloud name shown for your Cloudinary product environment.";
        }, {
            readonly id: "region";
            readonly label: "Cloudinary data center";
            readonly help: "Most product environments use US. Select EU or Asia Pacific if your Enterprise environment was provisioned there.";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "api.cloudinary.com";
                };
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "api-eu.cloudinary.com";
                };
            }, {
                readonly value: "ap";
                readonly label: "Asia Pacific";
                readonly hosts: {
                    readonly api: "api-ap.cloudinary.com";
                };
            }];
        }];
        readonly credentialLabels: {};
    };
    readonly cohere: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.cohere.com/v1";
            readonly url: "https://docs.cohere.com/v2/reference/get-model";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "POST /check-api-key";
                readonly expect: {
                    readonly valid: true;
                };
            };
            readonly actions: readonly [{
                readonly name: "get_model_metadata";
                readonly request: "GET /models/{model_id}";
                readonly summary: "Read one listed model's metadata, including its name, API compatibility, context length, tokenizer URL, model status flags, features, and sampling defaults when returned.";
                readonly input: {
                    readonly model_id: {
                        readonly type: "string";
                        readonly required: true;
                        readonly enum: readonly ["command-a-03-2025", "rerank-v5.0-fast"];
                        readonly description: "Select the published identifier for Command A or Rerank 5 Fast.";
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Cohere Platform API key";
        };
    };
    readonly coinbase: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://docs.cdp.coinbase.com/coinbase-app/advanced-trade-apis/overview";
        };
        readonly credentialLabels: {};
    };
    readonly coingecko: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://pro-api.coingecko.com/api/v3";
            readonly url: "https://docs.coingecko.com/reference/api-usage";
            readonly accepts: readonly [{
                readonly credential: "pro_api_key";
                readonly send: {
                    readonly header: "x-cg-pro-api-key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /key";
                readonly response_fields: readonly ["plan"];
            };
        };
        readonly credentialLabels: {
            readonly pro_api_key: "CoinGecko Pro API key";
        };
    };
    readonly confluence: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://dac-static.atlassian.com/cloud/confluence/openapi-v2.v3.json";
            readonly base_url: "https://{site}.atlassian.net";
            readonly document_base_url: "https://{site}.atlassian.net/wiki/api/v2";
            readonly document_operations: readonly ["getSpaces"];
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly basic: {
                        readonly username: "{email}";
                        readonly password: "{token}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /wiki/rest/api/user/current";
                readonly expect: {
                    readonly type: "known";
                };
                readonly account: "{accountId}";
            };
        };
        readonly settings: readonly [{
            readonly id: "site";
            readonly label: "Confluence site";
            readonly placeholder: "your-domain";
            readonly help: "The first part of your Confluence address. If the address is https://your-domain.atlassian.net, enter your-domain.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly credentialLabels: {};
    };
    readonly "constant-contact": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://v3.developer.constantcontact.com/api_guide/account-services/account-get-details";
            readonly base_url: "https://api.cc.email/v3";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /account/summary";
                readonly account: "{encoded_account_id}";
            };
            readonly actions: readonly [{
                readonly name: "get_account_summary";
                readonly request: "GET /account/summary";
                readonly response_media_type: "application/json";
                readonly summary: "Read the organization, account identifier and location settings, and account contact details including the contact name, email, phone and website. The request omits extra fields.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "V3 OAuth access token";
        };
    };
    readonly contentful: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.contentful.com";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /users/me";
                readonly account: "{email}";
            };
        };
        readonly credentialLabels: {
            readonly token: "Contentful personal access token";
        };
    };
    readonly copper: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.copper.com/developer_api/v1";
            readonly headers: {
                readonly "Content-Type": "application/json";
                readonly "X-PW-Application": "developer_api";
                readonly "X-PW-UserEmail": "{user_email}";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-PW-AccessToken";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /account";
                readonly account: "{id}";
                readonly response_fields: readonly ["name", "primary_timezone"];
            };
            readonly actions: readonly [{
                readonly name: "get_current_api_user";
                readonly request: "GET /users/me";
                readonly summary: "Read the Copper user who owns the selected API key.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "user_email";
            readonly label: "Copper API key owner's email";
            readonly placeholder: "owner@example.com";
            readonly pattern: "^[^@\\s]+@[^@\\s]+$";
            readonly help: "Use the email address of the Copper administrator who generated the API key.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Copper Developer API key";
        };
    };
    readonly crisp: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.crisp.chat/references/rest-api/v1/#get-a-website";
            readonly base_url: "https://api.crisp.chat/v1";
            readonly headers: {
                readonly "X-Crisp-Tier": "plugin";
            };
            readonly accepts: readonly [{
                readonly credential: "plugin_token";
                readonly send: {
                    readonly basic: {
                        readonly username: "{identifier}";
                        readonly password: "{key}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /website/{website_id}";
                readonly expect: {
                    readonly error: false;
                };
                readonly account: "{data.website_id}";
            };
            readonly actions: readonly [{
                readonly name: "get_website";
                readonly request: "GET /website/{website_id}";
                readonly summary: "Read the configured website's ID, name, domain, custom logo URL, and verification and institutional flags.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "website_id";
            readonly label: "Website ID";
            readonly pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$";
            readonly placeholder: "c388506d-84c9-4c84-a150-e6cb474e1315";
            readonly help: "Enter the website identifier for an installation of your Crisp plugin.";
        }];
        readonly credentialLabels: {};
    };
    readonly crowdstrike: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "client";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {access_token}";
                };
            }];
            readonly check: {
                readonly request: "GET /devices/queries/devices/v1?limit=1";
                readonly response_fields: readonly ["resources"];
            };
            readonly actions: readonly [{
                readonly name: "list_host_ids";
                readonly request: "GET /devices/queries/devices/v1?limit=20";
                readonly summary: "Read one bounded page of device identifiers permitted by the Falcon client.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Falcon API cloud host";
            readonly placeholder: "api.crowdstrike.com";
            readonly pattern: "^api\\.(?:(?:us-2|eu-1)\\.)?crowdstrike\\.com$";
            readonly host: {
                readonly suffixes: readonly ["crowdstrike.com"];
            };
            readonly help: "Enter api.crowdstrike.com, api.us-2.crowdstrike.com, or api.eu-1.crowdstrike.com for the tenant's commercial cloud.";
        }];
        readonly credentialLabels: {};
    };
    readonly crunchbase: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://data.crunchbase.com/reference/getorganization";
            readonly base_url: "https://api.crunchbase.com/v4/data";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-cb-user-key";
                    readonly value: "{key}";
                };
            }];
            readonly check: {
                readonly request: "GET /entities/organizations/crunchbase?field_ids=identifier";
                readonly expect: {
                    readonly "properties.identifier.permalink": "crunchbase";
                };
            };
            readonly actions: readonly [{
                readonly name: "get_organization_summary";
                readonly request: "GET /entities/organizations/{entity_id}?field_ids=identifier,short_description,website_url";
                readonly summary: "Read the identifier, description, and website of a single licensed organization record.";
                readonly input: {
                    readonly entity_id: {
                        readonly type: "string";
                        readonly description: "Organization UUID or permalink.";
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Crunchbase REST API key";
        };
    };
    readonly "culture-amp": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.cultureamp.com/v1";
            readonly accepts: readonly [{
                readonly credential: "client";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {access_token}";
                };
            }, {
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /employees/{employee_id}";
                readonly response_fields: readonly ["data.id"];
            };
            readonly actions: readonly [{
                readonly name: "get_employee";
                readonly request: "GET /employees/{employee_id}";
                readonly summary: "Read the selected employee's profile. It can include their organization employee identifier, email, name, birth date, employment dates, and related resource links.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "employee_id";
            readonly label: "Culture Amp employee UUID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$";
            readonly help: "Choose the exact employee record whose basic profile this credential is intended to access.";
        }];
        readonly credentialLabels: {
            readonly access_token: "Short-lived Culture Amp access token";
        };
    };
    readonly cursor: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.cursor.com/v1";
            readonly url: "https://docs.grok.com/build/agents-window/cloud-agent/api/endpoints#api-key-info";
            readonly accepts: readonly [{
                readonly credential: "cloud_agents_api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /me";
                readonly response_fields: readonly ["apiKeyName", "createdAt"];
            };
            readonly actions: readonly [{
                readonly name: "get_api_key_info";
                readonly request: "GET /me";
                readonly summary: "Read the current Cloud Agents key's display name and creation time, with user ID, email, and names when returned for a user-scoped key.";
            }];
        };
        readonly credentialLabels: {
            readonly cloud_agents_api_key: "Cursor Cloud Agents API key";
        };
    };
    readonly "customer-io": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.customer.io/integrations/api/app/tag/automations/getcampaigns/";
            readonly base_url: "https://{region.api}";
            readonly accepts: readonly [{
                readonly credential: "app_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/campaigns/{campaign_id}";
                readonly response_fields: readonly ["campaign.id"];
            };
            readonly actions: readonly [{
                readonly name: "get_automation";
                readonly request: "GET /v1/campaigns/{campaign_id}";
                readonly summary: "Read details for the configured automation.";
            }];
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
        readonly credentialLabels: {
            readonly app_key: "Customer.io private workspace key";
        };
    };
    readonly databricks: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{workspace}";
            readonly accepts: readonly [{
                readonly credential: "workspace_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/2.0/preview/scim/v2/Me?attributes=userName";
                readonly account: "{userName}";
            };
            readonly actions: readonly [{
                readonly name: "get_workspace_object_status";
                readonly request: "GET /api/2.0/workspace/get-status?path={path}";
                readonly summary: "Read the type and metadata of the workspace object at an absolute path.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "workspace";
            readonly label: "Workspace host";
            readonly placeholder: "workspace.cloud.databricks.com";
            readonly pattern: "^(?:(?!accounts\\.)[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.cloud\\.databricks\\.com|[0-9]+\\.[0-9]+\\.gcp\\.databricks\\.com|adb-[0-9]+\\.[0-9]+\\.azuredatabricks\\.net)$";
            readonly host: {
                readonly suffixes: readonly ["cloud.databricks.com", "gcp.databricks.com", "azuredatabricks.net"];
            };
        }];
        readonly credentialLabels: {
            readonly workspace_token: "Databricks workspace user access token";
        };
    };
    readonly datocms: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.datocms.com/docs/content-management-api/resources/site/self?language=http";
            readonly base_url: "https://site-api.datocms.com";
            readonly headers: {
                readonly Accept: "application/json";
                readonly "X-Api-Version": "3";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /site?fields%5Bsite%5D=name";
                readonly response_fields: readonly ["data.id", "data.attributes.name"];
            };
        };
        readonly credentialLabels: {
            readonly api_key: "DatoCMS Content Management API token";
        };
    };
    readonly "dbt-cloud": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.getdbt.com/docs/dbt-apis/admin-api";
            readonly base_url: "https://{access_host}";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Token {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v3/accounts/{account_id}/projects/?limit=1";
                readonly expect: {
                    readonly "status.is_success": true;
                };
                readonly response_fields: readonly ["data"];
            };
            readonly actions: readonly [{
                readonly name: "list_projects";
                readonly request: "GET /api/v3/accounts/{account_id}/projects/?limit=20";
                readonly summary: "List up to twenty projects the token can read in the configured dbt account.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "access_host";
            readonly label: "dbt account Access URL hostname";
            readonly help: "Enter the hostname from Account settings. This covers documented multi-tenant hosts and the default legacy US hostname.";
            readonly placeholder: "example.us1.dbt.com";
            readonly pattern: "^(?:cloud\\.getdbt\\.com|[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.(?:us[1235]|eu[1234]|au[12]|jp1)\\.dbt\\.com)$";
            readonly host: {
                readonly suffixes: readonly ["dbt.com", "getdbt.com"];
            };
        }, {
            readonly id: "account_id";
            readonly label: "dbt account ID";
            readonly help: "Enter the numeric account ID from the same account's settings.";
            readonly placeholder: "12345";
            readonly pattern: "^[1-9][0-9]{0,15}$";
        }];
        readonly credentialLabels: {
            readonly token: "dbt API token";
        };
    };
    readonly deel: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.deel.com/api/stable/reference/endpoints/organization-structure/get-organization-structures";
            readonly base_url: "https://api.letsdeel.com/rest";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /hris/organization_structures?limit=1";
                readonly response_fields: readonly ["data"];
            };
            readonly actions: readonly [{
                readonly name: "list_organization_structures";
                readonly request: "GET /hris/organization_structures";
                readonly summary: "List organization structure records such as departments and teams.";
                readonly input: {
                    readonly limit: {
                        readonly type: "integer";
                        readonly description: "Requested page size.";
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Deel organization API token";
        };
    };
    readonly deepgram: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.deepgram.com/reference/manage/projects/list";
            readonly base_url: "https://api.deepgram.com/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Token {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /projects";
                readonly response_fields: readonly ["projects"];
            };
            readonly actions: readonly [{
                readonly name: "list_projects";
                readonly request: "GET /projects";
                readonly summary: "List the projects visible to the Deepgram API key.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Deepgram API key";
        };
    };
    readonly deepl: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.deepl.com/api-reference/usage-and-quota/check-usage-and-limits";
            readonly base_url: "https://{endpoint.api}";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "DeepL-Auth-Key {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v2/usage";
                readonly response_fields: readonly ["character_count", "character_limit"];
            };
            readonly actions: readonly [{
                readonly name: "get_usage";
                readonly request: "GET /v2/usage";
                readonly summary: "Read character usage and subscription limits.";
            }];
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
        readonly credentialLabels: {
            readonly api_key: "DeepL API key";
        };
    };
    readonly dialpad: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.dialpad.com/reference/companyget";
            readonly base_url: "https://dialpad.com/api/v2";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /company";
                readonly response_fields: readonly ["id"];
            };
            readonly actions: readonly [{
                readonly name: "get_company";
                readonly request: "GET /company";
                readonly summary: "Read the company record associated with the Dialpad API key.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Dialpad company API key";
        };
    };
    readonly digitalocean: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://api-engineering.nyc3.digitaloceanspaces.com/spec-ci/DigitalOcean-public.v2.yaml";
            readonly document_operations: readonly ["account_get"];
            readonly base_url: "https://api.digitalocean.com";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {access_token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v2/account";
                readonly account: "{account.email}";
            };
        };
        readonly credentialLabels: {
            readonly token: "Personal access token";
        };
    };
    readonly discord: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/discord/discord-api-spec/main/specs/openapi.json";
            readonly document_base_url: "https://discord.com/api/v10";
            readonly document_operations: readonly ["get_my_user"];
            readonly base_url: "https://discord.com";
            readonly headers: {
                readonly "User-Agent": "DiscordBot ({host_url}, {host_version})";
            };
            readonly accepts: readonly [{
                readonly credential: "bot_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bot {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v10/users/@me";
                readonly account: "{username}";
            };
        };
        readonly credentialLabels: {
            readonly bot_token: "Bot token";
        };
    };
    readonly discourse: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.discourse.org/";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Api-Key";
                    readonly value: "{token}";
                    readonly headers: {
                        readonly "Api-Username": "{username}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /session/current.json";
                readonly account: "{current_user.id}";
            };
            readonly actions: readonly [{
                readonly name: "get_post";
                readonly request: "GET /posts/{id}.json";
                readonly summary: "Read one post visible to the configured API user.";
                readonly input: {
                    readonly id: {
                        readonly type: "integer";
                        readonly in: "path";
                        readonly required: true;
                        readonly description: "The numeric post ID.";
                    };
                };
            }];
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
        readonly credentialLabels: {};
    };
    readonly "docker-hub": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://hub.docker.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v2/namespaces/{namespace}/repositories/{repository}";
                readonly require_anonymous_denial: "include_not_found";
                readonly response_type: "object";
                readonly expect: {
                    readonly is_private: true;
                    readonly "permissions.read": true;
                };
                readonly account: "{namespace}/{name}";
            };
            readonly actions: readonly [{
                readonly name: "get_repository";
                readonly request: "GET /v2/namespaces/{namespace}/repositories/{repository}";
                readonly summary: "Read the selected repository's metadata. Private repositories require explicit access.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "namespace";
            readonly label: "Docker Hub namespace";
            readonly pattern: "^[a-z0-9][a-z0-9_-]{0,127}$";
            readonly placeholder: "library";
            readonly help: "Use the exact account or organization namespace that owns the selected repository.";
        }, {
            readonly id: "repository";
            readonly label: "Docker Hub repository";
            readonly pattern: "^[a-z0-9_-]{2,255}$";
            readonly placeholder: "alpine";
            readonly help: "Use the exact repository name inside the namespace. The credential check requires a private repository.";
        }];
        readonly credentialLabels: {
            readonly access_token: "Short-lived Docker Hub bearer token";
        };
    };
    readonly docusign: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/docusign/OpenAPI-Specifications/master/esignature.rest.swagger-v2.1.json";
            readonly document_base_url: "https://{environment.api}/restapi";
            readonly document_operations: readonly ["PasswordRules_GetPasswordRules"];
            readonly base_url: "https://{environment.api}";
            readonly accepts: readonly [{
                readonly credential: "oauth_app";
            }];
            readonly check: {
                readonly request: "GET /restapi/v2.1/current_user/password_rules";
                readonly account: "{userId}";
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
        readonly credentialLabels: {};
    };
    readonly drata: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.drata.com/openapi/reference/v2/tag/Workspaces/";
            readonly base_url: "https://{region.api}/public/v2";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /workspaces?size=1";
                readonly response_fields: readonly ["data"];
            };
            readonly actions: readonly [{
                readonly name: "list_workspaces";
                readonly request: "GET /workspaces?size=20";
                readonly summary: "Read up to twenty accessible Drata workspaces and their metadata.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Drata region";
            readonly help: "Use the region that hosts the Drata account.";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "North America";
                readonly hosts: {
                    readonly api: "public-api.drata.com";
                };
            }, {
                readonly value: "eu";
                readonly label: "Europe";
                readonly hosts: {
                    readonly api: "public-api.eu.drata.com";
                };
            }, {
                readonly value: "apac";
                readonly label: "Asia-Pacific";
                readonly hosts: {
                    readonly api: "public-api.apac.drata.com";
                };
            }];
        }];
        readonly credentialLabels: {
            readonly api_key: "Drata API key";
        };
    };
    readonly drift: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://driftapi.com";
            readonly url: "https://devdocs.drift.com/docs/get-token-information";
            readonly accepts: readonly [{
                readonly credential: "access_token";
            }];
            readonly check: {
                readonly body_credential: {
                    readonly credential: "access_token";
                    readonly field: "access_token";
                };
                readonly request: "POST /app/token_info";
                readonly expect: {
                    readonly token_type: "bearer";
                };
                readonly account: "{authenticated_userid}";
            };
        };
        readonly credentialLabels: {
            readonly access_token: "Installed Drift app access token";
        };
    };
    readonly drip: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.drip.com/";
            readonly base_url: "https://api.getdrip.com/v2";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{key}";
                        readonly password: "";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /accounts";
                readonly response_fields: readonly ["accounts"];
            };
            readonly actions: readonly [{
                readonly name: "list_accounts";
                readonly request: "GET /accounts";
                readonly summary: "List the Drip accounts visible to the token.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Drip API token";
        };
    };
    readonly dropbox: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.dropboxapi.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "POST /2/users/get_current_account";
                readonly account: "{name.display_name}";
            };
        };
        readonly credentialLabels: {
            readonly access_token: "Dropbox access token";
        };
    };
    readonly dropcontact: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.dropcontact.com/en/reference/";
            readonly base_url: "https://api.dropcontact.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Access-Token";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/account/credits";
                readonly response_fields: readonly ["credits"];
            };
            readonly actions: readonly [{
                readonly name: "get_credits";
                readonly request: "GET /v1/account/credits";
                readonly summary: "Read the remaining Dropcontact credits without consuming any.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Dropcontact API key";
        };
    };
    readonly drupal: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module";
        };
        readonly credentialLabels: {};
    };
    readonly dub: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.dub.co";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /domains?page=1&pageSize=1";
                readonly expect: {
                    readonly length: 1;
                };
                readonly response_fields: readonly ["0.id", "0.slug"];
            };
            readonly actions: readonly [{
                readonly name: "list_one_workspace_domain";
                readonly request: "GET /domains?page=1&pageSize=1";
                readonly summary: "Read the first page of non-archived workspace domain metadata, with at most one domain, including its name, verification status, fallback URLs, app association settings and registration metadata when present.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Dub workspace API key with Domains read access";
        };
    };
    readonly dynatrace: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.dynatrace.com/docs/dynatrace-api/environment-api/metric-v2/get-all-metrics";
            readonly base_url: "https://{endpoint}/api/v2";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Api-Token {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /metrics?pageSize=1";
                readonly response_fields: readonly ["metrics"];
            };
            readonly actions: readonly [{
                readonly name: "list_metric_descriptors";
                readonly request: "GET /metrics?pageSize=20&fields=unit,aggregationTypes";
                readonly summary: "Read up to twenty metric descriptors with units and supported aggregations.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "endpoint";
            readonly label: "Dynatrace SaaS Classic hostname";
            readonly host: {
                readonly suffixes: readonly ["live.dynatrace.com"];
            };
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.live\\.dynatrace\\.com$";
            readonly placeholder: "fixture.live.dynatrace.com";
            readonly help: "Enter your environment hostname under live.dynatrace.com.";
        }];
        readonly credentialLabels: {
            readonly access_token: "Dynatrace Classic access token";
        };
    };
    readonly easypost: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.easypost.com/docs/shipments";
            readonly base_url: "https://api.easypost.com/v2";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{key}";
                        readonly password: "";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /shipments?page_size=1";
                readonly response_fields: readonly ["shipments"];
            };
            readonly actions: readonly [{
                readonly name: "list_recent_shipments";
                readonly request: "GET /shipments";
                readonly summary: "List shipments from the default recent shipment window.";
                readonly input: {
                    readonly page_size: {
                        readonly type: "integer";
                        readonly description: "Number of shipments to return, up to 100.";
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "EasyPost API key";
        };
    };
    readonly ebay: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.developer.ebay.com/develop/api/buy/identity_api";
            readonly base_url: "https://apiz.ebay.com/commerce/identity/v1";
            readonly accepts: readonly [{
                readonly credential: "user_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /user/";
                readonly response_fields: readonly ["userId"];
                readonly account: "{userId}";
            };
        };
        readonly credentialLabels: {
            readonly user_token: "eBay Identity API user access token";
        };
    };
    readonly elasticsearch: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{deployment_host}";
            readonly accepts: readonly [{
                readonly credential: "elasticsearch_api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "ApiKey {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /_security/_authenticate?filter_path=api_key.id";
                readonly account: "{api_key.id}";
            };
            readonly actions: readonly [{
                readonly name: "read_index_field_limit";
                readonly request: "GET /{index_name}/_settings/index.mapping.total_fields.limit?allow_no_indices=false&expand_wildcards=none&include_defaults=true&filter_path=*.settings.index.mapping.total_fields.limit,*.defaults.index.mapping.total_fields.limit";
                readonly summary: "Read the configured or default total-field limit for the selected index.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "deployment_host";
            readonly label: "Elasticsearch endpoint hostname";
            readonly placeholder: "search.example.com";
            readonly help: "Use the hostname of your Elasticsearch HTTPS endpoint on port 443. In Elastic Cloud, copy the Elasticsearch endpoint from Connection details.";
            readonly host: {
                readonly owner_named: true;
            };
        }, {
            readonly id: "index_name";
            readonly label: "Elasticsearch index name";
            readonly placeholder: "sample-index";
            readonly pattern: "^[a-z0-9][a-z0-9._-]{0,254}$";
            readonly help: "Enter one concrete index name starting with a lowercase ASCII letter or digit for the metadata read. A name that resolves to an alias or data stream can match several indices.";
        }];
        readonly credentialLabels: {
            readonly elasticsearch_api_key: "Elasticsearch API key";
        };
    };
    readonly elevenlabs: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.elevenlabs.io";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "xi-api-key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v2/voices?voice_type=personal&page_size=1&include_total_count=false";
                readonly expect: {
                    readonly has_more: readonly [true, false];
                };
                readonly response_fields: readonly ["voices"];
            };
            readonly actions: readonly [{
                readonly name: "get_voice_settings";
                readonly request: "GET /v1/voices/{voice_id}/settings";
                readonly summary: "Read one existing voice's stability, similarity boost, speaker boost, style, speed and clone-strength settings when present. Returns settings metadata only.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "voice_id";
            readonly label: "Existing ElevenLabs voice ID";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "In My Voices, open the menu for the voice whose settings you want to read and select Copy voice ID.";
        }];
        readonly credentialLabels: {
            readonly api_key: "ElevenLabs API key with Voices read access";
        };
    };
    readonly etsy: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.etsy.com/documentation/reference/#operation/ping";
            readonly base_url: "https://openapi.etsy.com";
            readonly accepts: readonly [{
                readonly credential: "application_key";
                readonly send: {
                    readonly header: "X-Api-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v3/application/openapi-ping";
                readonly response_fields: readonly ["application_id"];
            };
        };
        readonly credentialLabels: {
            readonly application_key: "Etsy application key (keystring:shared_secret)";
        };
    };
    readonly eventbrite: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://www.eventbriteapi.com/v3";
            readonly accepts: readonly [{
                readonly credential: "private_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /users/me/";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "get_event";
                readonly request: "GET /events/{event_id}/";
                readonly summary: "Retrieve a single Eventbrite event by ID.";
                readonly input: {
                    readonly event_id: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The Eventbrite event ID.";
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly private_token: "Eventbrite private token";
        };
    };
    readonly evernote: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://dev.evernote.com/legacy";
        };
        readonly credentialLabels: {};
    };
    readonly exa: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.exa.ai";
            readonly url: "https://exa.ai/docs/websets/api/teams/get-team-info.md";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Api-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /websets/v0/teams/me";
                readonly expect: {
                    readonly object: "team";
                };
                readonly account: "{id}";
                readonly response_fields: readonly ["id", "name"];
            };
            readonly actions: readonly [{
                readonly name: "get_websets_team";
                readonly request: "GET /websets/v0/teams/me";
                readonly summary: "Read the authenticated team's identity, current Websets concurrency usage, and limits.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Exa API key";
        };
    };
    readonly expensify: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://integrations.expensify.com/Integration-Server/doc/index.html";
        };
        readonly credentialLabels: {};
    };
    readonly "facebook-lead-ads": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/lead-ads/retrieving";
        };
        readonly credentialLabels: {};
    };
    readonly "facebook-messenger": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://graph.facebook.com";
            readonly accepts: readonly [{
                readonly credential: "page_access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly actions: readonly [{
                readonly name: "send_message";
                readonly request: "POST /v27.0/me/messages";
                readonly summary: "Sends a message from the Page to a person, by the Page-scoped ID they wrote from.";
                readonly input: {
                    readonly recipient: {
                        readonly type: "object";
                        readonly required: true;
                        readonly description: "Who the message is for: {\"id\": \"<PSID>\"}, the Page-scoped ID of the person.";
                    };
                    readonly messaging_type: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "RESPONSE for a response to a received message; the page also names updates and tagged messages.";
                    };
                    readonly message: {
                        readonly type: "object";
                        readonly required: true;
                        readonly description: "The message, such as {\"text\": \"Hello, world!\"}.";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /v27.0/me?fields=id,name";
                readonly account: "{name}";
            };
        };
        readonly credentialLabels: {
            readonly page_access_token: "Page access token";
        };
    };
    readonly "facebook-pages": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://graph.facebook.com/v27.0";
            readonly accepts: readonly [{
                readonly credential: "page_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /{page_id}/feed?fields=id&limit=1";
                readonly response_fields: readonly ["data"];
            };
            readonly actions: readonly [{
                readonly name: "list_one_feed_post";
                readonly request: "GET /{page_id}/feed?fields=id,created_time&limit=1";
                readonly summary: "Read the ID and creation time of at most one post visible to the Page token.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "page_id";
            readonly label: "Facebook Page ID";
            readonly placeholder: "123456789";
            readonly pattern: "^[1-9][0-9]{0,28}$";
            readonly help: "In Graph API Explorer, obtain a Page access token and use the Page ID returned for that Page.";
        }];
        readonly credentialLabels: {
            readonly page_token: "Facebook Page access token";
        };
    };
    readonly "fathom-analytics": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.usefathom.com/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /account";
                readonly response_fields: readonly ["id"];
                readonly expect: {
                    readonly object: "account";
                };
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "get_account";
                readonly request: "GET /account";
                readonly response_media_type: "application/json";
                readonly summary: "Read the account behind the token.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Fathom Analytics API credentials";
        };
    };
    readonly fathom: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.fathom.ai/api-reference/recordings/get-summary.md";
            readonly base_url: "https://api.fathom.ai/external/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Api-Key";
                    readonly value: "{key}";
                };
            }];
            readonly check: {
                readonly request: "GET /meeting_types";
                readonly response_fields: readonly ["items", "limit"];
            };
            readonly actions: readonly [{
                readonly name: "get_recording_summary";
                readonly request: "GET /recordings/{recording_id}/summary";
                readonly summary: "Read the summary for one recording by numeric ID in the response.";
                readonly response_media_type: "application/json";
                readonly input: {
                    readonly recording_id: {
                        readonly type: "integer";
                        readonly required: true;
                        readonly description: "Numeric ID of a recording the Fathom user can view.";
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Fathom API key";
        };
    };
    readonly figma: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/figma/rest-api-spec/refs/heads/main/openapi/openapi.yaml";
            readonly document_operations: readonly ["getMe"];
            readonly base_url: "https://{version.api}";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "X-Figma-Token";
                    readonly value: "{token}";
                };
            }, {
                readonly credential: "oauth_app";
            }];
            readonly check: {
                readonly request: "GET /v1/me";
                readonly account: "{handle}";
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
        readonly credentialLabels: {
            readonly token: "Personal access token";
        };
    };
    readonly fillout: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region.api}/v1/api";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /forms/{form_id}";
                readonly response_fields: readonly ["id", "questions"];
            };
            readonly actions: readonly [{
                readonly name: "get_form_metadata";
                readonly request: "GET /forms/{form_id}";
                readonly summary: "Read the selected form’s questions and configuration, including calculations, URL parameters, scheduling, payments, and quiz settings when present.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Fillout data region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "api.fillout.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "eu-api.fillout.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }, {
            readonly id: "form_id";
            readonly label: "Form ID";
            readonly placeholder: "fixture-form";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Use the public identifier of an existing form in this organization.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Fillout organization API key";
        };
    };
    readonly firebase: {
        readonly api: {
            readonly type: "discovery";
            readonly description: "https://firebase.googleapis.com/$discovery/rest?version=v1beta1";
            readonly base_url: "https://firebase.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "management_oauth";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1beta1/projects/{project_id}?fields=projectId";
                readonly account: "{projectId}";
            };
            readonly actions: readonly [{
                readonly name: "list_one_web_app";
                readonly request: "GET /v1beta1/projects/{project_id}/webApps?pageSize=1&fields=apps(appId,displayName)";
                readonly summary: "Read the ID and display name of up to one active web app registered in the selected Firebase project.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Firebase project ID";
            readonly placeholder: "my-firebase-project";
            readonly help: "Enter the project ID shown in Project settings in the Firebase console.";
        }];
        readonly credentialLabels: {};
    };
    readonly firecrawl: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.firecrawl.dev/v2";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "api_app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /team/credit-usage";
                readonly expect: {
                    readonly success: true;
                };
                readonly response_fields: readonly ["data.remainingCredits", "data.planCredits"];
            };
            readonly actions: readonly [{
                readonly name: "get_credit_usage";
                readonly request: "GET /team/credit-usage";
                readonly summary: "Read the authenticated team's remaining credits, plan credits, and billing period dates.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Firecrawl team API key";
        };
    };
    readonly fireflies: {
        readonly api: {
            readonly type: "graphql";
            readonly url: "https://api.fireflies.ai/graphql";
            readonly headers: {
                readonly "Content-Type": "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Fireflies.ai API key";
        };
    };
    readonly fivetran: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://fivetran.com/docs/developer-resources/rest-api/api-reference/users/list-all-users";
            readonly base_url: "https://api.fivetran.com/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{key}";
                        readonly password: "{secret}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /users?limit=1";
                readonly expect: {
                    readonly code: "Success";
                };
                readonly response_fields: readonly ["data.items"];
            };
            readonly actions: readonly [{
                readonly name: "list_users";
                readonly request: "GET /users";
                readonly summary: "List the users the scoped key can read in the Fivetran account.";
                readonly input: {
                    readonly limit: {
                        readonly type: "integer";
                        readonly description: "Maximum number of users in one page.";
                    };
                };
            }];
        };
        readonly credentialLabels: {};
    };
    readonly "fly-io": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.fly.io/machines/api/apps-resource/";
            readonly base_url: "https://api.machines.dev/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /apps?org_slug={organization}";
                readonly response_fields: readonly ["apps", "total_apps"];
            };
            readonly actions: readonly [{
                readonly name: "get_app";
                readonly request: "GET /apps/{app_name}";
                readonly summary: "Read the status and organization of a Fly App.";
                readonly input: {
                    readonly app_name: {
                        readonly type: "string";
                        readonly description: "The name of the Fly App.";
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "organization";
            readonly label: "Fly organization slug";
            readonly placeholder: "personal";
            readonly pattern: "^[a-z0-9][a-z0-9-]{0,62}$";
            readonly help: "Use the slug shown for the Fly.io organization whose Apps this token can read.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Machines API token";
        };
    };
    readonly "form-io": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly url: "https://help.form.io/dev/authentication-and-authorization";
            readonly accepts: readonly [{
                readonly credential: "user_session";
                readonly send: {
                    readonly header: "x-jwt-token";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /current";
                readonly account: "{_id}";
            };
            readonly actions: readonly [{
                readonly name: "get_form";
                readonly request: "GET /form/{id}";
                readonly summary: "Read one form definition by ID from the selected project.";
                readonly input: {
                    readonly id: {
                        readonly type: "string";
                        readonly in: "path";
                        readonly required: true;
                        readonly description: "Form.io ID of the form definition.";
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Form.io project hostname";
            readonly placeholder: "tenant.form.io";
            readonly help: "Enter the hostname of the project when it has its own HTTPS hostname. Use the project URL from the Form.io dashboard.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentialLabels: {
            readonly user_session: "Form.io user session JWT";
        };
    };
    readonly formstack: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.formstack.com/reference/api-overview";
            readonly base_url: "https://www.formstack.com/api/v2025";
            readonly accepts: readonly [{
                readonly credential: "personal_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /forms?pageNumber=1&pageSize=10";
                readonly expect: {
                    readonly "pagination.pageNumber": 1;
                };
                readonly response_fields: readonly ["pagination.totalElements"];
            };
            readonly actions: readonly [{
                readonly name: "get_form";
                readonly request: "GET /forms/{id}";
                readonly summary: "Read details for one visible form by numeric ID. Fields are omitted by default.";
                readonly input: {
                    readonly id: {
                        readonly type: "integer";
                        readonly in: "path";
                        readonly required: true;
                        readonly description: "Numeric Formstack form ID.";
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly personal_token: "Formstack Forms V2025 personal access token";
        };
    };
    readonly freshbooks: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.freshbooks.com/api/identity_model";
            readonly base_url: "https://api.freshbooks.com";
            readonly headers: {
                readonly "Api-Version": "alpha";
                readonly Accept: "application/json";
                readonly "Content-Type": "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /auth/api/v1/users/me";
                readonly account: "{response.id}";
            };
            readonly actions: readonly [{
                readonly name: "get_profile";
                readonly request: "GET /auth/api/v1/users/me";
                readonly summary: "Read the signed-in user's identity, profile, and business memberships.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "FreshBooks OAuth access token";
        };
    };
    readonly freshdesk: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{subdomain}.freshdesk.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{token}";
                        readonly password: "X";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /api/v2/agents/me";
            };
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Freshdesk subdomain";
            readonly placeholder: "acme";
            readonly help: "The first part of your Freshdesk address. If the address is https://acme.freshdesk.com, enter acme. Freshdesk says custom domains are not supported for the MCP endpoint, so use the freshdesk.com address.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly credentialLabels: {
            readonly api_key: "Freshdesk API key";
        };
    };
    readonly freshsales: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{settings.crm_host}/crm/sales/api";
            readonly accepts: readonly [{
                readonly credential: "user_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Token token={token}";
                };
            }];
            readonly check: {
                readonly request: "GET /deals/filters";
                readonly expect: {
                    readonly "filters.0.model_class_name": "Deal";
                };
                readonly response_fields: readonly ["filters.0.id"];
            };
            readonly actions: readonly [{
                readonly name: "get_deal";
                readonly request: "GET /deals/{deal_id}";
                readonly summary: "Retrieve one Freshsales deal by its numeric ID.";
                readonly input: {
                    readonly deal_id: {
                        readonly type: "integer";
                        readonly in: "path";
                        readonly required: true;
                        readonly description: "The numeric ID of the deal to retrieve.";
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "crm_host";
            readonly label: "Freshsales CRM hostname";
            readonly placeholder: "your-company.myfreshworks.com";
            readonly help: "Enter the hostname from the Bundle alias shown under Profile Settings, then API Settings. This setup covers the documented /crm/sales bundle and accepts myfreshworks.com and freshworks.com tenant hostnames.";
            readonly host: {
                readonly suffixes: readonly ["myfreshworks.com", "freshworks.com"];
            };
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.(?:myfreshworks|freshworks)\\.com$";
        }];
        readonly credentialLabels: {
            readonly user_key: "Freshsales user API key";
        };
    };
    readonly freshservice: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://api.freshservice.com/v2/";
            readonly base_url: "https://{subdomain}.freshservice.com/api/v2";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{key}";
                        readonly password: "X";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /tickets?per_page=1&page=1";
                readonly response_fields: readonly ["tickets"];
            };
            readonly actions: readonly [{
                readonly name: "get_ticket";
                readonly request: "GET /tickets/{ticket_id}";
                readonly summary: "Read one ticket by its numeric ID without requesting expanded resources.";
                readonly input: {
                    readonly ticket_id: {
                        readonly type: "integer";
                        readonly required: true;
                        readonly description: "Numeric ID of the ticket.";
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Freshservice subdomain";
            readonly placeholder: "acme";
            readonly pattern: "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$";
            readonly help: "Enter the first label of your original Freshservice hostname. For acme.freshservice.com, enter acme.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Freshservice API key";
        };
    };
    readonly front: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/frontapp/front-api-specs/main/core-api/core-api.json";
            readonly document_operations: readonly ["api_token_details"];
            readonly base_url: "https://api2.frontapp.com";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "api_oauth";
            }];
            readonly check: {
                readonly request: "GET /me";
                readonly name: "name";
            };
        };
        readonly credentialLabels: {
            readonly api_token: "Front API token";
        };
    };
    readonly fullstory: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.fullstory.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /me";
                readonly response_fields: readonly ["role"];
            };
            readonly actions: readonly [{
                readonly name: "get_key_role";
                readonly request: "GET /me";
                readonly summary: "Read the active API key’s identifying information and role. The role describes the key’s access level.";
            }];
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
        readonly credentialLabels: {
            readonly api_key: "Fullstory API key";
        };
    };
    readonly gainsight: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://support.gainsight.com/docs/data-management-apis-1#get-lite-api-call-omd";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "access_key";
                readonly send: {
                    readonly header: "accesskey";
                    readonly value: "{key}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/meta/services/objects/list?po=company&em=false";
                readonly expect: {
                    readonly result: true;
                };
                readonly response_fields: readonly ["requestId", "data.0.objectName"];
            };
            readonly actions: readonly [{
                readonly name: "list_company_object_metadata";
                readonly request: "GET /v1/meta/services/objects/list?po=company&em=false";
                readonly summary: "Read the metadata list for the Company parent marker, including related objects. It can expose standard, system, and custom object names, labels, types, key prefixes, and schema capability flags.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Gainsight CS tenant hostname";
            readonly placeholder: "your-org.gainsightcloud.com";
            readonly host: {
                readonly suffixes: readonly ["gainsightcloud.com"];
            };
            readonly pattern: "^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\\.gainsightcloud\\.com$";
            readonly help: "Enter the Gainsight CS tenant hostname under gainsightcloud.com, without a scheme, port, or path.";
        }];
        readonly credentialLabels: {
            readonly access_key: "Gainsight CS REST Access Key";
        };
    };
    readonly gamma: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://public-api.gamma.app";
            readonly url: "https://developers.gamma.app/workspace/get-me.md";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-API-KEY";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1.0/me";
                readonly account: "{userId} in {workspaceId}";
                readonly response_fields: readonly ["userId", "workspaceId"];
            };
            readonly actions: readonly [{
                readonly name: "list_one_standard_theme";
                readonly request: "GET /v1.0/themes?type=standard&limit=1";
                readonly summary: "Read the first page of built-in Gamma themes with at most one theme. Returns a theme ID, name, type, color and tone keywords when present, and pagination metadata.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Gamma API key";
        };
    };
    readonly getresponse: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.getresponse.com/v3";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Auth-Token";
                    readonly value: "api-key {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /accounts?fields=accountId";
                readonly account: "{accountId}";
            };
            readonly actions: readonly [{
                readonly name: "list_one_contact_list";
                readonly request: "GET /campaigns?perPage=1&fields=campaignId,name";
                readonly summary: "Read the ID and name of at most one GetResponse contact list.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "GetResponse API key";
        };
    };
    readonly ghost: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.ghost.org/content-api";
        };
        readonly credentialLabels: {};
    };
    readonly gitea: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://gitea.com/api/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "token {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /user";
                readonly response_fields: readonly ["id", "login"];
                readonly account: "{login}";
            };
            readonly actions: readonly [{
                readonly name: "get_authenticated_user";
                readonly request: "GET /user";
                readonly response_media_type: "application/json";
                readonly summary: "Read the token owner's user profile.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Gitea API credentials";
        };
    };
    readonly github: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/github/rest-api-description/main/descriptions/api.github.com/api.github.com.json";
            readonly document_operations: readonly ["issues_list_for_repo"];
            readonly base_url: "https://api.github.com";
            readonly headers: {
                readonly Accept: "application/vnd.github+json";
            };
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
                readonly request: "GET /user";
                readonly account: "{login}";
            };
            readonly actions: readonly [{
                readonly name: "create_issue";
                readonly request: "POST /repos/{owner}/{repo}/issues";
                readonly summary: "Create an issue in a repository.";
                readonly request_media_type: "application/json";
                readonly response_media_type: "application/vnd.github+json";
                readonly success_status: 201;
                readonly input: {
                    readonly owner: {
                        readonly type: "string";
                        readonly description: "Repository owner.";
                    };
                    readonly repo: {
                        readonly type: "string";
                        readonly description: "Repository name.";
                    };
                    readonly title: {
                        readonly type: "string";
                        readonly description: "Issue title.";
                        readonly required: true;
                    };
                    readonly body: {
                        readonly type: "string";
                        readonly description: "Issue body in Markdown.";
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly token: "Personal access token";
        };
    };
    readonly gitlab: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/openapi/openapi_v3.yaml";
            readonly document_operations: readonly ["getApiV4User"];
            readonly base_url: "https://{host}";
            readonly writes: readonly ["getApiV4ProjectsIdMergeRequestsMergeRequestIidMergeRef"];
            readonly accepts: readonly [{
                readonly credential: "fine_grained_token";
                readonly send: {
                    readonly header: "PRIVATE-TOKEN";
                    readonly value: "{token}";
                };
            }, {
                readonly credential: "legacy_token";
                readonly send: {
                    readonly header: "PRIVATE-TOKEN";
                    readonly value: "{token}";
                };
            }, {
                readonly credential: "app";
            }];
            readonly check: {
                readonly request: "GET /api/v4/user";
                readonly account: "{username}";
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
        readonly credentialLabels: {
            readonly fine_grained_token: "Fine-grained personal access token";
            readonly legacy_token: "Legacy personal, project or group access token";
        };
    };
    readonly gmail: {
        readonly api: {
            readonly type: "discovery";
            readonly description: "https://gmail.googleapis.com/$discovery/rest?version=v1";
            readonly base_url: "https://gmail.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "api_sign_in";
            }];
            readonly check: {
                readonly request: "GET /gmail/v1/users/me/profile";
                readonly account: "{emailAddress}";
            };
        };
        readonly credentialLabels: {};
    };
    readonly gocardless: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{environment.api}";
            readonly headers: {
                readonly "GoCardless-Version": "2015-07-06";
            };
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /events/{event_id}";
                readonly response_fields: readonly ["events.id"];
            };
            readonly actions: readonly [{
                readonly name: "get_event";
                readonly request: "GET /events/{event_id}";
                readonly summary: "Read one event with its cause, resource links, and metadata. Event content depends on the underlying payment, mandate, refund, or customer activity.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "environment";
            readonly label: "GoCardless environment";
            readonly default: "live";
            readonly choices: readonly [{
                readonly value: "live";
                readonly label: "Live";
                readonly hosts: {
                    readonly api: "api.gocardless.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "sandbox";
                readonly label: "Sandbox";
                readonly hosts: {
                    readonly api: "api-sandbox.gocardless.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }, {
            readonly id: "event_id";
            readonly label: "GoCardless event ID";
            readonly placeholder: "EV123";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Select one existing event in this environment to check read access.";
        }];
        readonly credentialLabels: {
            readonly token: "GoCardless API access token";
        };
    };
    readonly gong: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{access_key}";
                        readonly password: "{access_key_secret}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /v2/users";
            };
            readonly actions: readonly [{
                readonly name: "list_users";
                readonly request: "GET /v2/users";
                readonly summary: "List the company's Gong users, including inactive users, up to 100 per response.";
                readonly input: {
                    readonly cursor: {
                        readonly type: "string";
                        readonly description: "The `records.cursor` value from the previous response. Provide it to get the next page of results.";
                    };
                    readonly includeAvatars: {
                        readonly type: "boolean";
                        readonly description: "Set to true to return avatars.";
                    };
                };
            }];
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
        readonly credentialLabels: {};
    };
    readonly "google-ads": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://googleads.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "google_oauth";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v26/customers:listAccessibleCustomers";
                readonly response_fields: readonly ["resourceNames"];
            };
            readonly actions: readonly [{
                readonly name: "list_accessible_customers";
                readonly request: "GET /v26/customers:listAccessibleCustomers";
                readonly summary: "List customer resource names directly accessible to the signed-in person.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly "google-agent-search": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://discoveryengine.googleapis.com";
            readonly url: "https://docs.cloud.google.com/generative-ai-app-builder/docs/reference/rest/v1/projects.locations.collections.engines/get";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/projects/{project_id}/locations/global/collections/default_collection/engines/{engine_id}?fields=name,displayName,solutionType,dataStoreIds";
                readonly response_fields: readonly ["name", "displayName"];
            };
            readonly actions: readonly [{
                readonly name: "get_search_app";
                readonly request: "GET /v1/projects/{project_id}/locations/global/collections/default_collection/engines/{engine_id}?fields=name,displayName,solutionType,dataStoreIds";
                readonly summary: "Read configuration metadata for the selected global Agent Search app.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Google Cloud project ID";
            readonly placeholder: "catalog-project";
            readonly pattern: "^[a-z][a-z0-9-]{4,28}[a-z0-9]$";
            readonly help: "Copy the project ID from the Google Cloud project selector.";
        }, {
            readonly id: "engine_id";
            readonly label: "Agent Search app ID";
            readonly placeholder: "catalog-search";
            readonly pattern: "^[a-z0-9][a-z0-9_-]{0,62}$";
            readonly help: "Use the app ID shown in Google Cloud AI Applications for the app in the global location and default collection.";
        }];
        readonly credentialLabels: {
            readonly access_token: "Google Cloud access token";
        };
    };
    readonly "google-analytics": {
        readonly api: {
            readonly type: "discovery";
            readonly description: "https://analyticsadmin.googleapis.com/$discovery/rest?version=v1beta";
            readonly more_descriptions: readonly ["https://analyticsadmin.googleapis.com/$discovery/rest?version=v1alpha"];
            readonly base_url: "https://analyticsadmin.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "api_sign_in";
            }];
            readonly check: {
                readonly request: "GET /v1beta/accountSummaries";
                readonly account: "{accountSummaries.0.displayName}";
            };
        };
        readonly credentialLabels: {};
    };
    readonly "google-bigquery": {
        readonly api: {
            readonly type: "discovery";
            readonly description: "https://bigquery.googleapis.com/$discovery/rest?version=v2";
            readonly base_url: "https://bigquery.googleapis.com/bigquery/v2";
            readonly accepts: readonly [{
                readonly credential: "google_oauth";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /projects/{project_id}/datasets/{dataset_id}?datasetView=METADATA&fields=kind,datasetReference";
                readonly expect: {
                    readonly kind: "bigquery#dataset";
                };
                readonly response_fields: readonly ["datasetReference.projectId", "datasetReference.datasetId"];
            };
            readonly actions: readonly [{
                readonly name: "list_datasets";
                readonly request: "GET /projects/{project_id}/datasets?maxResults=25";
                readonly summary: "List up to twenty-five datasets visible to the signed-in caller in the selected project.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Google Cloud project ID";
        }, {
            readonly id: "dataset_id";
            readonly label: "BigQuery dataset ID";
        }];
        readonly credentialLabels: {};
    };
    readonly "google-books": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://www.googleapis.com/books/v1";
            readonly url: "https://developers.google.com/books/docs/v1/using";
            readonly accepts: readonly [{
                readonly credential: "google_oauth";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /mylibrary/bookshelves/0";
                readonly expect: {
                    readonly kind: "books#bookshelf";
                    readonly id: 0;
                };
            };
            readonly actions: readonly [{
                readonly name: "get_volume";
                readonly request: "GET /volumes/{volume_id}?fields=kind,id,volumeInfo(title,subtitle,authors,publisher,publishedDate,infoLink)";
                readonly summary: "Read one Google Books volume's public bibliographic metadata without personalization fields.";
                readonly input: {
                    readonly volume_id: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "Google Books volume identifier.";
                    };
                };
            }];
        };
        readonly credentialLabels: {};
    };
    readonly "google-business-profile": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.google.com/my-business/reference/accountmanagement/rest/v1/accounts/list";
            readonly base_url: "https://mybusinessaccountmanagement.googleapis.com/v1";
            readonly accepts: readonly [{
                readonly credential: "google_oauth";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /accounts?pageSize=1&fields=accounts(name,type)";
                readonly expect: {
                    readonly "accounts.0.type": "PERSONAL";
                };
                readonly account: "{accounts.0.name}";
            };
            readonly actions: readonly [{
                readonly name: "get_personal_account";
                readonly request: "GET /accounts?pageSize=1&fields=accounts(name,type)";
                readonly summary: "Read the resource name and type of the current user's personal Business Profile account.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly "google-calendar": {
        readonly api: {
            readonly type: "discovery";
            readonly description: "https://calendar-json.googleapis.com/$discovery/rest?version=v3";
            readonly base_url: "https://www.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "api_sign_in";
            }];
            readonly check: {
                readonly request: "GET /calendar/v3/calendars/primary";
                readonly account: "{id}";
            };
        };
        readonly credentialLabels: {};
    };
    readonly "google-chat": {
        readonly api: {
            readonly type: "discovery";
            readonly description: "https://chat.googleapis.com/$discovery/rest?version=v1";
            readonly base_url: "https://chat.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "api_sign_in";
            }];
            readonly check: {
                readonly request: "GET /v1/spaces";
            };
        };
        readonly credentialLabels: {};
    };
    readonly "google-cloud-pubsub": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://pubsub.googleapis.com";
            readonly headers: {
                readonly "X-Goog-User-Project": "{project}";
            };
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/projects/{project}/topics/{topic}";
                readonly response_fields: readonly ["name"];
            };
            readonly actions: readonly [{
                readonly name: "get_topic";
                readonly request: "GET /v1/projects/{project}/topics/{topic}";
                readonly summary: "Read the configured topic, including its labels, retention, key and schema references, and ingestion and transform settings.";
            }];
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
        readonly credentialLabels: {
            readonly api_token: "Google Cloud OAuth access token";
        };
    };
    readonly "google-cloud-storage": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://storage.googleapis.com/storage/v1";
            readonly accepts: readonly [{
                readonly credential: "google_oauth";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /b/{bucket}?projection=noAcl&fields=kind,name,location,storageClass";
                readonly require_anonymous_denial: true;
                readonly response_type: "object";
                readonly expect: {
                    readonly kind: "storage#bucket";
                };
                readonly response_fields: readonly ["location", "storageClass"];
                readonly account: "{name}";
            };
            readonly actions: readonly [{
                readonly name: "get_bucket_metadata";
                readonly request: "GET /b/{bucket}?projection=noAcl&fields=kind,name,location,storageClass";
                readonly summary: "Read the configured bucket's name, location, and default storage class.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "bucket";
            readonly label: "Cloud Storage bucket name";
            readonly pattern: "^(?=[a-z0-9])(?=.{3,222}$)(?:[a-z0-9_-]{1,63}\\.)*[a-z0-9_-]{0,62}[a-z0-9]$";
            readonly help: "Enter the bucket name shown in the Cloud Storage console, without gs:// or an object path.";
        }];
        readonly credentialLabels: {};
    };
    readonly "google-contacts": {
        readonly api: {
            readonly type: "discovery";
            readonly description: "https://people.googleapis.com/$discovery/rest?version=v1";
            readonly base_url: "https://people.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "contacts_oauth";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/people/me/connections?pageSize=1&personFields=metadata&sources=READ_SOURCE_TYPE_CONTACT&fields=totalItems";
            };
            readonly actions: readonly [{
                readonly name: "list_contacts";
                readonly request: "GET /v1/people/me/connections?pageSize=10&personFields=names&sources=READ_SOURCE_TYPE_CONTACT";
                readonly summary: "List names for up to ten contacts of the signed-in person.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly "google-drive": {
        readonly api: {
            readonly type: "discovery";
            readonly description: "https://www.googleapis.com/discovery/v1/apis/drive/v3/rest";
            readonly base_url: "https://www.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "api_sign_in";
            }];
            readonly check: {
                readonly request: "GET /drive/v3/about?fields=user";
                readonly account: "{user.emailAddress}";
            };
        };
        readonly credentialLabels: {};
    };
    readonly "google-groups": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://admin.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /admin/directory/v1/groups/{group_id}";
                readonly response_fields: readonly ["id"];
            };
            readonly actions: readonly [{
                readonly name: "get_group";
                readonly request: "GET /admin/directory/v1/groups/{group_id}";
                readonly summary: "Read the configured group's properties, including its name, email, description, aliases and direct member count.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "group_id";
            readonly label: "Google Workspace group ID";
            readonly pattern: "^[A-Za-z0-9]{1,128}$";
            readonly placeholder: "01a2b3c4d5";
            readonly help: "Use the group's unique Directory API ID.";
        }];
        readonly credentialLabels: {
            readonly api_token: "Google Workspace OAuth access token";
        };
    };
    readonly "google-maps": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://places.googleapis.com";
            readonly headers: {
                readonly "X-Goog-FieldMask": "id";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Goog-Api-Key";
                    readonly value: "{key}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/places/{place_id}";
                readonly response_fields: readonly ["id"];
            };
            readonly actions: readonly [{
                readonly name: "get_place_id";
                readonly request: "GET /v1/places/{place_id}";
                readonly summary: "Read only the ID of the configured place from Places API (New).";
            }];
        };
        readonly settings: readonly [{
            readonly id: "place_id";
            readonly label: "Place ID";
            readonly pattern: "^[A-Za-z0-9_-]{1,256}$";
            readonly placeholder: "ChIJj61dQgK6j4AR4GeTYWZsKWw";
            readonly help: "Enter one place ID of up to 256 characters for this setup.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Google Maps Platform API key";
        };
    };
    readonly "google-meet": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://meet.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v2/spaces/{space_id}";
                readonly response_fields: readonly ["name"];
            };
            readonly actions: readonly [{
                readonly name: "get_meeting_space";
                readonly request: "GET /v2/spaces/{space_id}";
                readonly summary: "Read the configured meeting space, including its join URL, phone and SIP access when available, settings and any active conference reference.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "space_id";
            readonly label: "Meeting space ID";
            readonly pattern: "^[A-Za-z0-9]{1,128}$";
            readonly placeholder: "jQCFfuBOdN5z";
            readonly help: "Enter the case-sensitive resource ID without the spaces prefix.";
        }];
        readonly credentialLabels: {
            readonly api_token: "Google Meet OAuth access token";
        };
    };
    readonly "google-search-console": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://www.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /webmasters/v3/sites";
            };
            readonly actions: readonly [{
                readonly name: "list_accessible_sites";
                readonly request: "GET /webmasters/v3/sites";
                readonly summary: "Enumerate the caller's Search Console sites and permission levels.";
            }];
        };
        readonly credentialLabels: {
            readonly api_token: "Google Search Console OAuth access token";
        };
    };
    readonly "google-slides": {
        readonly api: {
            readonly type: "discovery";
            readonly description: "https://slides.googleapis.com/$discovery/rest?version=v1";
            readonly base_url: "https://slides.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "google_oauth";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/presentations/{presentation_id}?fields=presentationId";
                readonly response_fields: readonly ["presentationId"];
            };
            readonly actions: readonly [{
                readonly name: "get_presentation_title";
                readonly request: "GET /v1/presentations/{presentation_id}?fields=presentationId,title";
                readonly summary: "Read the title and ID of the configured presentation.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "presentation_id";
            readonly label: "Google Slides presentation ID";
        }];
        readonly credentialLabels: {};
    };
    readonly "google-tasks": {
        readonly api: {
            readonly type: "discovery";
            readonly description: "https://tasks.googleapis.com/$discovery/rest?version=v1";
            readonly base_url: "https://tasks.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "api_sign_in";
            }];
            readonly check: {
                readonly request: "GET /tasks/v1/users/@me/lists";
            };
        };
        readonly credentialLabels: {};
    };
    readonly "google-translate": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://translate.googleapis.com";
            readonly headers: {
                readonly "x-goog-user-project": "{project_id}";
            };
            readonly accepts: readonly [{
                readonly credential: "google_oauth";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v3/projects/{project_id}/locations/global/supportedLanguages";
                readonly response_fields: readonly ["languages"];
            };
            readonly actions: readonly [{
                readonly name: "list_supported_languages";
                readonly request: "GET /v3/projects/{project_id}/locations/global/supportedLanguages";
                readonly summary: "List the languages supported by the default Cloud Translation model.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Google Cloud project ID";
        }];
        readonly credentialLabels: {};
    };
    readonly "google-vertex-ai": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{location}-aiplatform.googleapis.com/v1";
            readonly accepts: readonly [{
                readonly credential: "google_oauth";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /projects/{project_id}/locations/{location}/endpoints?pageSize=1&readMask=name";
                readonly response_fields: readonly ["endpoints.0.name"];
            };
            readonly actions: readonly [{
                readonly name: "list_one_endpoint";
                readonly request: "GET /projects/{project_id}/locations/{location}/endpoints?pageSize=1&readMask=name,displayName,createTime,updateTime";
                readonly summary: "Read the resource name, display name, and timestamps of at most one visible endpoint in the configured project and region.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Google Cloud project ID";
            readonly pattern: "^[a-z][a-z0-9-]{4,28}[a-z0-9]$";
            readonly help: "Enter the project ID that contains your deployed endpoints.";
        }, {
            readonly id: "location";
            readonly placeholder: "us-central1";
            readonly label: "Google Cloud endpoint region";
            readonly pattern: "^[a-z]+(?:-[a-z]+){1,3}[0-9]+$";
            readonly help: "Enter the region of those endpoints, such as us-central1.";
        }];
        readonly credentialLabels: {};
    };
    readonly "google-workspace-admin": {
        readonly api: {
            readonly type: "discovery";
            readonly description: "https://admin.googleapis.com/$discovery/rest?version=directory_v1";
            readonly base_url: "https://admin.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "google_oauth";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /admin/directory/v1/users?customer=my_customer&viewType=admin_view&maxResults=1&fields=kind";
                readonly expect: {
                    readonly kind: readonly ["admin#directory#users", "directory#users"];
                };
            };
            readonly actions: readonly [{
                readonly name: "list_directory_users";
                readonly request: "GET /admin/directory/v1/users?customer=my_customer&viewType=admin_view&maxResults=5&fields=users(id,primaryEmail)";
                readonly summary: "Read the IDs and primary email addresses of up to five users visible to the connected Workspace admin.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly gorgias: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/account";
                readonly account: "{domain}";
            };
            readonly actions: readonly [{
                readonly name: "get_helpdesk_account";
                readonly request: "GET /api/account";
                readonly summary: "Read the helpdesk's account status and settings, including business hours.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Gorgias helpdesk hostname";
            readonly host: {
                readonly suffixes: readonly ["gorgias.com"];
            };
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.gorgias\\.com$";
            readonly placeholder: "helpdesk.gorgias.com";
        }];
        readonly credentialLabels: {
            readonly access_token: "Gorgias OAuth access token";
        };
    };
    readonly gotify: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://gotify.net/api-docs";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "client";
                readonly send: {
                    readonly header: "X-Gotify-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /message?limit=1";
                readonly response_fields: readonly ["messages", "paging"];
            };
            readonly actions: readonly [{
                readonly name: "read_latest_message";
                readonly request: "GET /message?limit=1";
                readonly summary: "Read at most one recent message visible to the authenticated Gotify client.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Gotify hostname";
            readonly help: "Use the public HTTPS hostname of your Gotify instance on port 443.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentialLabels: {
            readonly client: "Gotify client token";
        };
    };
    readonly "goto-webinar": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.getgo.com";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /G2W/rest/v2/organizers/{organizer}/webinars/{webinar}";
                readonly response_fields: readonly ["webinarKey"];
            };
            readonly actions: readonly [{
                readonly name: "get_webinar";
                readonly request: "GET /G2W/rest/v2/organizers/{organizer}/webinars/{webinar}";
                readonly summary: "Read a configured webinar's subject, schedule, organizer contact details and registration URL.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "organizer";
            readonly label: "Organizer key";
            readonly pattern: "^[1-9][0-9]{0,18}$";
            readonly placeholder: "123456789";
        }, {
            readonly id: "webinar";
            readonly label: "Webinar key";
            readonly pattern: "^[1-9][0-9]{0,18}$";
            readonly placeholder: "987654321";
            readonly help: "Use the webinar key from the API.";
        }];
        readonly credentialLabels: {
            readonly api_token: "GoTo OAuth access token";
        };
    };
    readonly grafana: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://grafana.com/docs/grafana/latest/developer-resources/api-reference/http-api/dashboard/";
            readonly base_url: "https://{stack_host}";
            readonly accepts: readonly [{
                readonly credential: "service_account_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /apis/dashboard.grafana.app/v1/namespaces/{namespace}/dashboards?limit=1";
                readonly expect: {
                    readonly kind: "DashboardList";
                };
                readonly response_fields: readonly ["items"];
            };
            readonly actions: readonly [{
                readonly name: "list_one_dashboard";
                readonly request: "GET /apis/dashboard.grafana.app/v1/namespaces/{namespace}/dashboards?limit=1";
                readonly summary: "List up to one dashboard visible to the service account in the configured namespace.";
            }];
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
        readonly credentialLabels: {
            readonly service_account_token: "Grafana instance service account token";
        };
    };
    readonly granola: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://public-api.granola.ai/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /folders?page_size=1";
                readonly expect: {
                    readonly "folders.0.object": "folder";
                    readonly hasMore: readonly [true, false];
                };
                readonly response_fields: readonly ["folders.0.id"];
            };
            readonly actions: readonly [{
                readonly name: "list_one_folder";
                readonly request: "GET /folders?page_size=1";
                readonly summary: "Read the first visible folder's ID, name, and hierarchy metadata without retrieving any notes or transcripts.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Granola API key";
        };
    };
    readonly "gravity-forms": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}/wp-json/gf/v2";
            readonly accepts: readonly [{
                readonly credential: "read_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{consumer_key}";
                        readonly password: "{consumer_secret}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /forms/{form_id}?_fields=id&_envelope=1";
                readonly expect: {
                    readonly status: 200;
                };
                readonly response_fields: readonly ["body.id"];
            };
            readonly actions: readonly [{
                readonly name: "get_form";
                readonly request: "GET /forms/{form_id}";
                readonly summary: "Read the configured form and its field definitions.";
            }];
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
        readonly credentialLabels: {};
    };
    readonly greenhouse: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://harvest.greenhouse.io";
            readonly accepts: readonly [{
                readonly credential: "harvest";
            }];
            readonly check: {
                readonly request: "GET /v3/users";
            };
            readonly actions: readonly [{
                readonly name: "list_users";
                readonly request: "GET /v3/users";
                readonly summary: "List users. Optional query: per_page (1 to 500, default 100), ids, created_at, updated_at, deactivated, primary_email, office_ids, department_ids, fields, show_service_accounts. Next page: pass the cursor from the previous response's header as cursor, with no other parameters.";
            }, {
                readonly name: "list_jobs";
                readonly request: "GET /v3/jobs";
                readonly summary: "List jobs. Optional query: per_page (1 to 500, default 100), ids, status (open, draft, closed), created_at, updated_at, opened_at, closed_at, requisition_id, department_id, office_id, confidential, fields. Next page: pass the cursor from the previous response's header as cursor, with no other parameters.";
            }, {
                readonly name: "list_candidates";
                readonly request: "GET /v3/candidates";
                readonly summary: "List candidates. Optional query: per_page (1 to 500, default 100), ids, email, tag, created_at, updated_at, last_activity_at, private, custom_field_option_id, fields. Next page: pass the cursor from the previous response's header as cursor, with no other parameters.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly grist: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}/api";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly refused: readonly [{
                readonly status: 200;
                readonly where: {
                    readonly anonymous: true;
                };
            }];
            readonly check: {
                readonly request: "GET /profile/user";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "read_one_record";
                readonly request: "GET /docs/{document_id}/tables/{table_id}/records?limit=1";
                readonly summary: "Read at most one accessible record from the configured table.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Hosted Grist site hostname";
            readonly default: "docs.getgrist.com";
            readonly help: "Use docs.getgrist.com for your personal site or the hosted hostname shown for your Grist team site.";
            readonly host: {
                readonly suffixes: readonly ["getgrist.com", "getgrist.eu"];
            };
        }, {
            readonly id: "document_id";
            readonly label: "Grist document ID";
            readonly help: "Enter the ID of the document on the configured site.";
        }, {
            readonly id: "table_id";
            readonly label: "Grist table ID";
            readonly help: "Enter the table ID shown in Raw Data.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Grist API key";
        };
    };
    readonly gumroad: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://gumroad.com/api#user";
            readonly base_url: "https://api.gumroad.com/v2";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "profile_access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /user";
                readonly expect: {
                    readonly success: true;
                };
                readonly account: "{user.id}";
                readonly name: "{user.name}";
            };
            readonly actions: readonly [{
                readonly name: "get_profile";
                readonly request: "GET /user";
                readonly summary: "Read the authenticated Gumroad profile, including identifiers, email, profile and store images and URLs, currency, bio, social handle, product links, and storefront search metadata when present.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly credentialLabels: {
            readonly profile_access_token: "Gumroad profile OAuth access token";
        };
    };
    readonly gusto: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{deployment.api}";
            readonly headers: {
                readonly "X-Gusto-API-Version": "2026-06-15";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/token_info";
                readonly response_fields: readonly ["scope"];
            };
            readonly actions: readonly [{
                readonly name: "inspect_access_token";
                readonly request: "GET /v1/token_info";
                readonly summary: "Inspect the token's scopes, associated resource and any resource owner.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "deployment";
            readonly label: "Gusto API deployment";
            readonly default: "production";
            readonly choices: readonly [{
                readonly value: "production";
                readonly label: "Production";
                readonly hosts: {
                    readonly api: "api.gusto.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "demo";
                readonly label: "Demo";
                readonly hosts: {
                    readonly api: "api.gusto-demo.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentialLabels: {
            readonly access_token: "Gusto Embedded OAuth access token";
        };
    };
    readonly "hacker-news": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://github.com/HackerNews/API";
            readonly base_url: "https://hacker-news.firebaseio.com/v0";
            readonly actions: readonly [{
                readonly name: "get_item";
                readonly request: "GET /item/{item_id}.json";
                readonly summary: "Read one public Hacker News item by its numeric ID.";
                readonly input: {
                    readonly item_id: {
                        readonly type: "integer";
                        readonly in: "path";
                        readonly required: true;
                        readonly description: "The Hacker News item ID. Use the number from the item URL.";
                    };
                };
            }];
        };
        readonly credentialLabels: {};
    };
    readonly harvest: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.harvestapp.com/v2";
            readonly accepts: readonly [{
                readonly credential: "harvest_oauth";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly headers: {
                readonly Accept: "application/json";
                readonly "Harvest-Account-Id": "{account_id}";
                readonly "User-Agent": "{user_agent}";
            };
            readonly check: {
                readonly request: "GET /users/me";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "list_active_project_assignments";
                readonly request: "GET /users/me/project_assignments?per_page=20";
                readonly summary: "List up to twenty active project assignments for the signed-in user.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "account_id";
            readonly label: "Harvest account ID";
            readonly pattern: "^[0-9]+$";
            readonly placeholder: "12345";
        }, {
            readonly id: "user_agent";
            readonly label: "Application contact";
            readonly help: "Enter an application name and a support email or website for the required User-Agent header.";
        }];
        readonly credentialLabels: {};
    };
    readonly "hashicorp-vault": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}/v1";
            readonly accepts: readonly [{
                readonly credential: "service_token";
                readonly send: {
                    readonly header: "X-Vault-Token";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /auth/token/lookup-self";
                readonly response_fields: readonly ["data.policies"];
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Vault hostname";
            readonly placeholder: "vault.example.com";
            readonly host: {
                readonly owner_named: true;
            };
            readonly help: "Enter the dedicated HTTPS hostname of the intended Vault deployment, without a path or port.";
        }];
        readonly credentialLabels: {
            readonly service_token: "Vault service token";
        };
    };
    readonly "hcp-terraform": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://app.terraform.io";
            readonly headers: {
                readonly "Content-Type": "application/vnd.api+json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v2/account/details";
                readonly expect: {
                    readonly "data.type": "users";
                };
                readonly account: "{data.relationships.authenticated-resource.data.id}";
            };
            readonly actions: readonly [{
                readonly name: "get_account_details";
                readonly request: "GET /api/v2/account/details";
                readonly summary: "Read the authenticated account record, including its email, permissions and token relationship links.";
            }];
        };
        readonly credentialLabels: {
            readonly api_token: "HCP Terraform API token";
        };
    };
    readonly heap: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://developers.heap.io/reference/server-side-apis-overview";
        };
        readonly credentialLabels: {};
    };
    readonly helpscout: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.helpscout.net";
            readonly accepts: readonly [{
                readonly credential: "oauth_app";
            }, {
                readonly credential: "app_credentials";
            }];
            readonly check: {
                readonly request: "GET /v2/users/me";
                readonly name: "email";
            };
            readonly actions: readonly [{
                readonly name: "get_current_user";
                readonly request: "GET /v2/users/me";
                readonly summary: "Retrieve information about the authenticated user.";
            }, {
                readonly name: "create_webhook";
                readonly request: "POST /v2/webhooks";
                readonly summary: "Create a webhook. Body: url, events and secret (at most 40 characters) are required; notification, label, payloadVersion (V2 or V3) and mailboxIds are optional.";
                readonly input: {
                    readonly url: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The address the webhook delivers to.";
                    };
                    readonly events: {
                        readonly type: "array";
                        readonly required: true;
                        readonly description: "The events to deliver.";
                    };
                    readonly secret: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The secret the deliveries are signed with, at most 40 characters.";
                    };
                    readonly notification: {
                        readonly type: "boolean";
                        readonly description: "Whether this is a notification webhook.";
                    };
                    readonly label: {
                        readonly type: "string";
                        readonly description: "A label for the webhook.";
                    };
                    readonly payloadVersion: {
                        readonly type: "string";
                        readonly description: "The payload version.";
                        readonly enum: readonly ["V2", "V3"];
                    };
                    readonly mailboxIds: {
                        readonly type: "array";
                        readonly description: "The mailboxes the webhook is for.";
                    };
                };
            }, {
                readonly name: "delete_webhook";
                readonly request: "DELETE /v2/webhooks/{webhookId}";
                readonly summary: "Delete a webhook.";
                readonly input: {};
            }];
        };
        readonly credentialLabels: {};
    };
    readonly heroku: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://devcenter.heroku.com/articles/platform-api-reference#account-info";
            readonly base_url: "https://api.heroku.com";
            readonly headers: {
                readonly Accept: "application/vnd.heroku+json; version=3";
            };
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /account";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "get_account";
                readonly request: "GET /account";
                readonly summary: "Read the authenticated account's profile, including contact details and account settings.";
            }];
        };
        readonly credentialLabels: {
            readonly api_token: "Heroku API bearer token";
        };
    };
    readonly heygen: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.heygen.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Api-Key";
                    readonly value: "{key}";
                };
            }];
            readonly check: {
                readonly request: "GET /v3/api_keys/self";
                readonly response_fields: readonly ["data.scope_mode"];
                readonly expect: {
                    readonly "data.status": "active";
                };
            };
            readonly actions: readonly [{
                readonly name: "get_key_permissions";
                readonly request: "GET /v3/api_keys/self";
                readonly summary: "Read the current API key’s status, name, scope mode, permissions and expiry metadata.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "HeyGen API key";
        };
    };
    readonly hibob: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.hibob.com/v1";
            readonly accepts: readonly [{
                readonly credential: "service_user";
                readonly send: {
                    readonly basic: {
                        readonly username: "{user_id}";
                        readonly password: "{token}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /company/named-lists/{list_name}?includeArchived=false";
            };
            readonly actions: readonly [{
                readonly name: "get_company_list";
                readonly request: "GET /company/named-lists/{list_name}?includeArchived=false";
                readonly summary: "Read active values and their IDs from the selected company list.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "list_name";
            readonly label: "Company list internal name";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$";
            readonly placeholder: "department";
            readonly help: "Use the internal list name from the employee field metadata.";
        }];
        readonly credentialLabels: {};
    };
    readonly highlevel: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/GoHighLevel/highlevel-api-docs/main/apps/locations.json";
            readonly document_operations: readonly ["get_location"];
            readonly base_url: "https://services.leadconnectorhq.com";
            readonly accepts: readonly [{
                readonly credential: "private_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly headers: {
                readonly Accept: "application/json";
                readonly Version: "2021-07-28";
            };
            readonly check: {
                readonly request: "GET /locations/{location_id}";
                readonly account: "{location.id}";
            };
            readonly actions: readonly [{
                readonly name: "get_location";
                readonly request: "GET /locations/{location_id}";
                readonly summary: "Read the selected sub-account location.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "location_id";
            readonly label: "Sub-account location ID";
            readonly help: "Find the Location ID in the sub-account's Business Profile settings.";
        }];
        readonly credentialLabels: {
            readonly private_token: "Private Integration token";
        };
    };
    readonly hightouch: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.hightouch.com/api/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /syncs/{sync_id}";
                readonly response_fields: readonly ["id", "workspaceId"];
            };
            readonly actions: readonly [{
                readonly name: "get_sync";
                readonly request: "GET /syncs/{sync_id}";
                readonly summary: "Read the selected sync’s schedule, mapping configuration, creator and last editor metadata, and status.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "sync_id";
            readonly label: "Sync ID";
            readonly pattern: "^[1-9][0-9]{0,14}$";
            readonly placeholder: "12345";
            readonly help: "Enter the numeric ID of a sync in the API key’s workspace.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Hightouch workspace API key";
        };
    };
    readonly honeycomb: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.honeycomb.io/api/openapi-public.yaml";
            readonly base_url: "https://{region.api}";
            readonly accepts: readonly [{
                readonly credential: "configuration_key";
                readonly send: {
                    readonly header: "X-Honeycomb-Team";
                    readonly value: "{key}";
                };
            }];
            readonly check: {
                readonly request: "GET /1/auth";
                readonly expect: {
                    readonly type: "configuration";
                };
                readonly account: "{team.slug}";
            };
            readonly actions: readonly [{
                readonly name: "get_key_permissions";
                readonly request: "GET /1/auth";
                readonly summary: "Read the presented configuration key's grants, team, and environment metadata.";
            }];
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
        readonly credentialLabels: {
            readonly configuration_key: "Honeycomb configuration API key";
        };
    };
    readonly hootsuite: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://platform.hootsuite.com/v1";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /me";
                readonly response_fields: readonly ["data.fullName"];
            };
            readonly actions: readonly [{
                readonly name: "get_current_member";
                readonly request: "GET /me";
                readonly summary: "Read the current Hootsuite member's name, email, and account status.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Hootsuite access token";
        };
    };
    readonly hotjar: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.hotjar.io/v1";
            readonly accepts: readonly [{
                readonly credential: "client";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {access_token}";
                };
            }, {
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /sites/{site_id}/surveys?limit=1&with_questions=false";
                readonly response_fields: readonly ["results"];
            };
            readonly actions: readonly [{
                readonly name: "list_site_surveys";
                readonly request: "GET /sites/{site_id}/surveys?limit=20&with_questions=false";
                readonly summary: "Read one page of survey metadata, including names, status, type, dates, API links, and the next cursor. Questions are omitted and survey responses are outside the operation.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "site_id";
            readonly label: "Hotjar site ID";
            readonly placeholder: "12345";
            readonly pattern: "^[1-9][0-9]{0,19}$";
            readonly help: "Copy the numeric ID from the Surveys page of the intended Hotjar site.";
        }];
        readonly credentialLabels: {
            readonly access_token: "Short-lived Hotjar Responses API token";
        };
    };
    readonly hubspot: {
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
        readonly credentialLabels: {
            readonly token: "Service key or app access token";
        };
    };
    readonly "hugging-face": {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://huggingface.co/.well-known/openapi.json";
            readonly document_operations: readonly ["get_api_models_namespace_repo_refs"];
            readonly base_url: "https://huggingface.co";
            readonly accepts: readonly [{
                readonly credential: "hub_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/whoami-v2";
                readonly expect: {
                    readonly type: "user";
                };
                readonly account: "{name}";
            };
            readonly actions: readonly [{
                readonly name: "list_model_refs";
                readonly request: "GET /api/models/{namespace}/{repo}/refs";
                readonly summary: "Read branch and tag references for one model repository.";
            }];
        };
        readonly credentialLabels: {
            readonly hub_token: "Hugging Face Hub read token";
        };
    };
    readonly hunter: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://hunter.io/openapi.json";
            readonly document_operations: readonly ["listTags"];
            readonly base_url: "https://api.hunter.io/v2";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-API-KEY";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /account-stats";
                readonly account: "{data.id}";
            };
            readonly actions: readonly [{
                readonly name: "count_domain_emails";
                readonly request: "GET /email-count?domain={domain}";
                readonly summary: "Count the addresses Hunter knows for a domain without returning individual addresses.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Hunter personal API key";
        };
    };
    readonly incidentio: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://api.incident.io/v1/openapiV3.json";
            readonly document_operations: readonly ["Users_V2_List"];
            readonly base_url: "https://api.incident.io";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/identity";
                readonly name: "{identity.name}";
            };
        };
        readonly credentialLabels: {
            readonly api_key: "API key";
        };
    };
    readonly insightly: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.{pod}.insightly.com/v3.1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{key}";
                        readonly password: "";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /Users/Me";
                readonly response_fields: readonly ["USER_ID"];
            };
            readonly actions: readonly [{
                readonly name: "list_one_contact";
                readonly request: "GET /Contacts?top=1&brief=true";
                readonly summary: "Read the top-level properties of at most one visible contact.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "pod";
            readonly label: "Insightly API pod";
            readonly placeholder: "na1";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Open User Settings and find the API URL beneath the API key. For api.na1.insightly.com, enter na1.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Insightly API key";
        };
    };
    readonly instantly: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.instantly.ai";
            readonly url: "https://developer.instantly.ai/api-reference/workspace/get-workspace.md";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v2/workspaces/current";
                readonly account: "{id}";
                readonly response_fields: readonly ["id", "name"];
            };
            readonly actions: readonly [{
                readonly name: "get_current_workspace";
                readonly request: "GET /api/v2/workspaces/current";
                readonly summary: "Read the current workspace's ID, name, owner ID, timestamps, plan IDs, branding, and workspace settings when present.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Instantly API v2 key with Workspace read access";
        };
    };
    readonly intercom: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/intercom/Intercom-OpenAPI/main/descriptions/2.18/api.intercom.io.yaml";
            readonly document_operations: readonly ["identifyAdmin"];
            readonly base_url: "https://{region.api}";
            readonly headers: {
                readonly "Intercom-Version": "2.18";
            };
            readonly reads: readonly ["PreviewMergeContact"];
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "app";
            }];
            readonly check: {
                readonly request: "GET /me";
                readonly account: "{app.name}";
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
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly "invoice-ninja": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://invoiceninja.github.io/docs/api-reference/invoice-ninja-api-reference";
            readonly base_url: "https://{host}/api/v1";
            readonly headers: {
                readonly Accept: "application/json";
                readonly "X-Requested-With": "XMLHttpRequest";
            };
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "X-API-TOKEN";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /ping";
                readonly response_fields: readonly ["company_name"];
            };
            readonly actions: readonly [{
                readonly name: "list_one_invoice";
                readonly request: "GET /invoices?page=1&per_page=1";
                readonly summary: "Read at most one invoice visible to the token's user in the selected company.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Invoice Ninja v5 API hostname";
            readonly default: "invoicing.co";
            readonly help: "Use invoicing.co for Invoice Ninja Cloud or the reachable HTTPS hostname of your self-hosted v5 installation. Enter the hostname without the scheme, port, or path.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentialLabels: {
            readonly api_token: "Invoice Ninja company API token";
        };
    };
    readonly iterable: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region.api}";
            readonly accepts: readonly [{
                readonly credential: "read_key";
                readonly send: {
                    readonly header: "Api-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/channels";
                readonly response_fields: readonly ["channels"];
            };
            readonly actions: readonly [{
                readonly name: "list_channels";
                readonly request: "GET /api/channels";
                readonly summary: "List the project channel IDs, names, types and delivery media.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Iterable project region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US data center";
                readonly hosts: {
                    readonly api: "api.iterable.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "European data center";
                readonly hosts: {
                    readonly api: "api.eu.iterable.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentialLabels: {
            readonly read_key: "Iterable read-only project key";
        };
    };
    readonly jamf: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{tenant}.jamfcloud.com/api/v1";
            readonly accepts: readonly [{
                readonly credential: "client";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {access_token}";
                };
            }, {
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /buildings/{building_id}";
                readonly response_fields: readonly ["name"];
            };
            readonly actions: readonly [{
                readonly name: "get_building";
                readonly request: "GET /buildings/{building_id}";
                readonly summary: "Read the name and address fields of the selected Jamf Pro building.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "tenant";
            readonly label: "Jamf Pro Cloud tenant";
            readonly placeholder: "my-company";
            readonly pattern: "^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$";
            readonly help: "Use the tenant name from your Jamf Pro Cloud hostname, without the .jamfcloud.com suffix.";
        }, {
            readonly id: "building_id";
            readonly label: "Jamf Pro building ID";
            readonly placeholder: "42";
            readonly pattern: "^[1-9][0-9]*$";
            readonly help: "Use the ID of one existing Building record on this tenant.";
        }];
        readonly credentialLabels: {
            readonly access_token: "Short-lived Jamf Pro API access token";
        };
    };
    readonly jenkins: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly basic: {
                        readonly username: "{user}";
                        readonly password: "{token}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /whoAmI/api/json?tree=name,authenticated,anonymous";
                readonly account: "{name}";
                readonly expect: {
                    readonly authenticated: true;
                    readonly anonymous: false;
                };
            };
            readonly actions: readonly [{
                readonly name: "get_current_user";
                readonly request: "GET /whoAmI/api/json?tree=name,authenticated,anonymous";
                readonly summary: "Read the current Jenkins username and authentication state from this controller.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Jenkins server hostname";
            readonly placeholder: "ci.example.com";
            readonly host: {
                readonly owner_named: true;
            };
            readonly help: "Enter the hostname of a Jenkins installation served at the root of its own HTTPS address.";
        }];
        readonly credentialLabels: {};
    };
    readonly "jina-ai": {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://api.jina.ai/openapi.json";
            readonly base_url: "https://api.jina.ai";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/batches?limit=1";
                readonly response_fields: readonly ["length"];
            };
            readonly actions: readonly [{
                readonly name: "list_models";
                readonly request: "GET /v1/models";
                readonly summary: "Read the available models, supported inputs, and pricing without running inference.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Jina AI API key";
        };
    };
    readonly "jira-service-management": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.atlassian.com";
            readonly url: "https://developer.atlassian.com/cloud/jira/service-desk/rest/api-group-servicedesk/#api-rest-servicedeskapi-servicedesk-servicedeskid-get";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "cloud_sign_in";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /ex/jira/{cloud_id}/rest/servicedeskapi/servicedesk/{service_desk_id}";
                readonly response_fields: readonly ["id", "projectId", "projectKey"];
            };
            readonly actions: readonly [{
                readonly name: "get_service_desk";
                readonly request: "GET /ex/jira/{cloud_id}/rest/servicedeskapi/servicedesk/{service_desk_id}";
                readonly summary: "Read one configured service desk's ID, linked project identifiers, names, project type and API link.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly settings: readonly [{
            readonly id: "cloud_id";
            readonly label: "Atlassian Cloud ID";
            readonly placeholder: "00000000-0000-0000-0000-000000000001";
            readonly pattern: "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(?:-[a-z0-9][a-z0-9-]{0,62})?$";
            readonly help: "Use the complete site ID returned by Atlassian's OAuth accessible-resources endpoint for the selected Jira Service Management Cloud site.";
        }, {
            readonly id: "service_desk_id";
            readonly label: "Jira service desk ID";
            readonly placeholder: "1";
            readonly pattern: "^[1-9][0-9]{0,18}$";
            readonly help: "Enter the numeric ID of the one service desk. Atlassian's project key and prefixed identifier aliases are outside this read.";
        }];
        readonly credentialLabels: {};
    };
    readonly jira: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://developer.atlassian.com/cloud/jira/platform/swagger-v3.v3.json";
            readonly document_operations: readonly ["getAllProjectRoles"];
            readonly base_url: "https://{site}.atlassian.net";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly basic: {
                        readonly username: "{email}";
                        readonly password: "{token}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /rest/api/3/myself";
                readonly account: "{displayName}";
            };
        };
        readonly settings: readonly [{
            readonly id: "site";
            readonly label: "Jira site";
            readonly placeholder: "your-domain";
            readonly help: "The first part of your Jira address. If the address is https://your-domain.atlassian.net, enter your-domain.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly credentialLabels: {};
    };
    readonly jumpcloud: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region.api}/api/v2";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Api-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /usergroups/{group_id}";
                readonly response_fields: readonly ["id"];
            };
            readonly actions: readonly [{
                readonly name: "get_user_group";
                readonly request: "GET /usergroups/{group_id}";
                readonly summary: "Read one user group's name, attributes, membership settings, and owning organization.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "JumpCloud data region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "console.jumpcloud.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "console.eu.jumpcloud.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "in";
                readonly label: "India";
                readonly hosts: {
                    readonly api: "console.in.jumpcloud.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }, {
            readonly id: "group_id";
            readonly label: "JumpCloud user group ID";
            readonly placeholder: "507f1f77bcf86cd799439011";
            readonly pattern: "^[A-Fa-f0-9]{24}$";
            readonly help: "Use the ObjectId shown for one existing JumpCloud user group in this organization.";
        }];
        readonly credentialLabels: {
            readonly api_key: "JumpCloud API key";
        };
    };
    readonly kajabi: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.kajabi.com/v1";
            readonly headers: {
                readonly Accept: "application/vnd.api+json";
            };
            readonly accepts: readonly [{
                readonly credential: "client";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /sites/{site_id}?fields%5Bsites%5D=title";
                readonly expect: {
                    readonly "data.type": "sites";
                };
                readonly response_fields: readonly ["data.id", "data.attributes.title"];
            };
            readonly actions: readonly [{
                readonly name: "get_site";
                readonly request: "GET /sites/{site_id}";
                readonly summary: "Read the selected site's title, subdomain, and timestamps.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "site_id";
            readonly label: "Kajabi site ID";
            readonly placeholder: "123";
            readonly help: "Use the site ID returned for a site your Kajabi API user can access.";
        }];
        readonly credentialLabels: {
            readonly client: "Kajabi access token";
        };
    };
    readonly keap: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.keap.com/crm/rest/v2";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /businessProfile";
                readonly response_fields: readonly ["name"];
            };
            readonly actions: readonly [{
                readonly name: "get_business_profile";
                readonly request: "GET /businessProfile";
                readonly summary: "Read the authenticated Keap account's business profile.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Keap bearer token";
        };
    };
    readonly kit: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.kit.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Kit-Api-Key";
                    readonly value: "{key}";
                };
            }];
            readonly check: {
                readonly request: "GET /v4/account";
                readonly account: "{account.id}";
            };
            readonly actions: readonly [{
                readonly name: "list_tags";
                readonly request: "GET /v4/tags?per_page=5";
                readonly summary: "List up to five tags in the connected Kit account.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Kit V4 API key";
        };
    };
    readonly klarna: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region.api}/ordermanagement/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Basic {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /orders/{order_id}";
                readonly response_fields: readonly ["order_id", "status"];
            };
            readonly actions: readonly [{
                readonly name: "get_order";
                readonly request: "GET /orders/{order_id}";
                readonly summary: "Read the selected order's status and amounts. The order can include the customer's address.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Klarna region and environment";
            readonly default: "europe";
            readonly choices: readonly [{
                readonly value: "europe";
                readonly label: "Europe";
                readonly hosts: {
                    readonly api: "api.klarna.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "north_america";
                readonly label: "North America";
                readonly hosts: {
                    readonly api: "api-na.klarna.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "oceania";
                readonly label: "Oceania";
                readonly hosts: {
                    readonly api: "api-oc.klarna.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "europe_playground";
                readonly label: "Europe playground";
                readonly hosts: {
                    readonly api: "api.playground.klarna.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "north_america_playground";
                readonly label: "North America playground";
                readonly hosts: {
                    readonly api: "api-na.playground.klarna.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "oceania_playground";
                readonly label: "Oceania playground";
                readonly hosts: {
                    readonly api: "api-oc.playground.klarna.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }, {
            readonly id: "order_id";
            readonly label: "Klarna order ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Use the Klarna order UUID returned for an order in the selected merchant environment.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Klarna merchant API key";
        };
    };
    readonly klaviyo: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/klaviyo/openapi/main/openapi/stable.json";
            readonly document_operations: readonly ["get_tags"];
            readonly base_url: "https://a.klaviyo.com";
            readonly headers: {
                readonly revision: "2026-10-15";
                readonly Accept: "application/vnd.api+json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Klaviyo-API-Key {token}";
                };
            }, {
                readonly credential: "app";
            }];
            readonly check: {
                readonly request: "GET /api/accounts";
                readonly account: "{data[0].attributes.contact_information.organization_name}";
            };
        };
        readonly credentialLabels: {
            readonly api_key: "Private API key";
        };
    };
    readonly knock: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.knock.app/mapi-reference/workflows/list";
            readonly base_url: "https://{region.api}/v1";
            readonly accepts: readonly [{
                readonly credential: "service_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /workflows?limit=1";
                readonly response_fields: readonly ["entries"];
            };
            readonly actions: readonly [{
                readonly name: "list_workflows";
                readonly request: "GET /workflows?limit=20";
                readonly summary: "Read up to twenty workflow definitions in the account's default environment, including steps, templates, triggers and conditions when present.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Knock region";
            readonly default: "us";
            readonly help: "Choose the region where the Knock account resides.";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "control.knock.app";
                };
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "control.eu.knock.app";
                };
            }];
        }];
        readonly credentialLabels: {
            readonly service_token: "Knock management service token";
        };
    };
    readonly kustomer: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{org}.api.kustomerapp.com/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /users/current";
                readonly expect: {
                    readonly "data.type": "user";
                };
                readonly response_fields: readonly ["data.id"];
                readonly account: "{data.id}";
            };
            readonly actions: readonly [{
                readonly name: "get_current_user";
                readonly request: "GET /users/current";
                readonly summary: "Read the user attached to the credential, including profile and contact fields, roles, account status, and password-policy flags.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "org";
            readonly label: "Kustomer organization subdomain";
            readonly placeholder: "fixture-org";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Enter the first label of the Kustomer organization address. The organization API host routes to its own region.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Kustomer API key";
        };
    };
    readonly langsmith: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region.api}/api/v2";
            readonly headers: {
                readonly "X-Tenant-Id": "{workspace_id}";
            };
            readonly accepts: readonly [{
                readonly credential: "workspace_key";
                readonly send: {
                    readonly header: "X-API-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /sessions/{project_id}?include_stats=false";
                readonly response_fields: readonly ["id", "tenant_id", "type"];
            };
            readonly actions: readonly [{
                readonly name: "get_tracing_project";
                readonly request: "GET /sessions/{project_id}?include_stats=false";
                readonly summary: "Read the selected project or experiment's workspace identifiers, description, and metadata. The request sets include_stats=false.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "LangSmith data region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "api.smith.langchain.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "eu.api.smith.langchain.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }, {
            readonly id: "project_id";
            readonly label: "LangSmith project or experiment ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Use a tracing project or experiment UUID in the region and workspace that issued the API key.";
        }, {
            readonly id: "workspace_id";
            readonly label: "LangSmith workspace UUID";
            readonly placeholder: "00000000-0000-4000-8000-000000000001";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Copy the ID of the workspace that owns the selected project or experiment.";
        }];
        readonly credentialLabels: {
            readonly workspace_key: "LangSmith workspace API key";
        };
    };
    readonly lattice: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.latticehq.com/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /department/{department_id}";
                readonly response_fields: readonly ["id", "name"];
            };
            readonly actions: readonly [{
                readonly name: "get_department";
                readonly request: "GET /department/{department_id}";
                readonly summary: "Read one department's ID, name, description, URL, and recorded creation time.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "department_id";
            readonly label: "Lattice department ID";
            readonly placeholder: "fixture-department";
            readonly help: "Use the API ID of one department in the organization whose administrator created the credential.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Lattice API key";
        };
    };
    readonly launchdarkly: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://app.launchdarkly.com/api/v2/openapi.json";
            readonly document_operations: readonly ["getCallerIdentity"];
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v2/caller-identity";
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
        readonly credentialLabels: {
            readonly api_token: "API access token";
        };
    };
    readonly lemlist: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://developer.lemlist.com/api-reference/openapi/v2.json";
            readonly document_operations: readonly ["listViews"];
            readonly base_url: "https://api.lemlist.com/api";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "";
                        readonly password: "{api_key}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /team/credits";
            };
            readonly actions: readonly [{
                readonly name: "list_campaigns";
                readonly request: "GET /campaigns?version=v2&limit=10";
                readonly summary: "List up to ten campaigns.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Lemlist API key";
        };
    };
    readonly lemonsqueezy: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.lemonsqueezy.com";
            readonly headers: {
                readonly Accept: "application/vnd.api+json";
                readonly "Content-Type": "application/vnd.api+json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/users/me";
                readonly account: "{data.attributes.name}";
            };
            readonly actions: readonly [{
                readonly name: "get_user";
                readonly request: "GET /v1/users/me";
                readonly summary: "Get the user the API key belongs to.";
            }, {
                readonly name: "list_stores";
                readonly request: "GET /v1/stores";
                readonly summary: "List the stores of the account.";
            }, {
                readonly name: "list_orders";
                readonly request: "GET /v1/orders";
                readonly summary: "List orders; optional filter[store_id], filter[user_email] and filter[order_number].";
            }, {
                readonly name: "list_subscriptions";
                readonly request: "GET /v1/subscriptions";
                readonly summary: "List subscriptions; optional filters store_id, order_id, order_item_id, product_id, variant_id, user_email and status, written filter[product_id] and so on.";
            }, {
                readonly name: "list_webhooks";
                readonly request: "GET /v1/webhooks";
                readonly summary: "List webhooks; optional filter[store_id].";
            }, {
                readonly name: "create_webhook";
                readonly request: "POST /v1/webhooks";
                readonly summary: "Create a webhook from a JSON:API body of type webhooks with attributes url, events and secret (all required) and optional test_mode, and a store relationship.";
                readonly input: {
                    readonly data: {
                        readonly type: "object";
                        readonly required: true;
                        readonly description: "The JSON:API resource object: type (webhooks), attributes (url, events and secret required; optional test_mode, true to create the webhook in test mode) and relationships (store, as data with type stores and the store id).";
                    };
                };
            }, {
                readonly name: "delete_webhook";
                readonly request: "DELETE /v1/webhooks/{id}";
                readonly summary: "Delete a webhook; answers 204 No Content.";
                readonly input: {};
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Lemon Squeezy API key";
        };
    };
    readonly lever: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.lever.co/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{token}";
                        readonly password: "";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /users/{user_id}";
                readonly response_fields: readonly ["data.id"];
            };
            readonly actions: readonly [{
                readonly name: "get_user";
                readonly request: "GET /users/{user_id}";
                readonly summary: "Read the selected recruiting user's profile, email, access role, account dates, and any linked IDs.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "user_id";
            readonly label: "Lever user ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Enter the ID of a recruiting team user the credential may read.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Lever API key";
        };
    };
    readonly line: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.line.me";
            readonly accepts: readonly [{
                readonly credential: "channel_access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly actions: readonly [{
                readonly name: "push_message";
                readonly request: "POST /v2/bot/message/push";
                readonly summary: "Sends messages to a user, group chat or multi-person chat, by its ID, at any time.";
                readonly input: {
                    readonly to: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The ID of the user, group chat or multi-person chat to send to.";
                    };
                    readonly messages: {
                        readonly type: "array";
                        readonly required: true;
                        readonly description: "Message objects, such as {\"type\": \"text\", \"text\": \"Hello\"}; up to five in one request.";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /v2/bot/info";
            };
        };
        readonly credentialLabels: {
            readonly channel_access_token: "Channel access token";
        };
    };
    readonly linear: {
        readonly api: {
            readonly type: "graphql";
            readonly url: "https://api.linear.app/graphql";
            readonly base_url: "https://api.linear.app";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "POST /graphql";
                readonly body: {
                    readonly query: "{ viewer { id } }";
                };
                readonly account: "{data.viewer.id}";
            };
        };
        readonly credentialLabels: {
            readonly api_key: "Personal API key";
        };
    };
    readonly linkedin: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.linkedin.com";
            readonly accepts: readonly [{
                readonly credential: "member_oidc";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v2/userinfo";
                readonly account: "{sub}";
            };
            readonly actions: readonly [{
                readonly name: "get_userinfo";
                readonly request: "GET /v2/userinfo";
                readonly summary: "Read the signed-in member's basic profile.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly linkup: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.linkup.so";
            readonly url: "https://docs.linkup.so/pages/documentation/endpoints/account/balance.md";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/credits/balance";
                readonly response_fields: readonly ["balance"];
            };
            readonly actions: readonly [{
                readonly name: "get_credit_balance";
                readonly request: "GET /v1/credits/balance";
                readonly summary: "Read the Linkup account's current credit balance.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Linkup API key";
        };
    };
    readonly linq: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.linqapp.com/channel/imessage/api/resources/chats/methods/list_chats/";
            readonly base_url: "https://api.linqapp.com/api/partner/v3";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /chats?limit=1";
                readonly response_fields: readonly ["chats"];
            };
            readonly actions: readonly [{
                readonly name: "list_recent_chats";
                readonly request: "GET /chats?limit=20";
                readonly summary: "Read one page of the authenticated partner's chats.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Linq Partner API token";
        };
    };
    readonly livechat: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.livechatinc.com/v3.5/configuration/action";
            readonly accepts: readonly [{
                readonly credential: "agent_pat";
                readonly send: {
                    readonly basic: {
                        readonly username: "{account_id}";
                        readonly password: "{token}";
                    };
                };
            }, {
                readonly credential: "encoded_agent_pat";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Basic {token}";
                };
            }];
            readonly check: {
                readonly request: "POST /get_agent";
                readonly body_settings: {
                    readonly id: "agent_id";
                };
                readonly response_type: "object";
                readonly response_fields: readonly ["account_id"];
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "get_agent";
                readonly request: "POST /get_agent";
                readonly summary: "Read one agent's ID, account ID, name, avatar, role, and configured status after login.";
                readonly input: {
                    readonly id: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "Enter the agent ID for the token holder.";
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "agent_id";
            readonly label: "Agent ID";
            readonly placeholder: "agent@example.com";
            readonly pattern: "^[^\\s\\x00-\\x1f\\x7f]{1,320}$";
            readonly help: "Enter the agent ID for the token holder.";
        }];
        readonly credentialLabels: {
            readonly encoded_agent_pat: "Base64-encoded LiveChat personal access token";
        };
    };
    readonly logrocket: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.logrocket.com/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "token {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /orgs/{organization_id}/apps/{project_id}/audit/logs/?limit=10&cursor=1530651654308";
                readonly expect: {
                    readonly has_next: readonly [true, false];
                };
                readonly response_fields: readonly ["logs.0.action", "logs.0.created_date"];
            };
            readonly actions: readonly [{
                readonly name: "read_audit_log_page";
                readonly request: "GET /orgs/{organization_id}/apps/{project_id}/audit/logs/?limit=10&cursor=1530651654308";
                readonly summary: "Read the first audit page using the documented limit of ten and initial cursor for the selected app route. Audit entries can include organization events and return actor information, descriptions, timestamps, and session IDs.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "organization_id";
            readonly label: "LogRocket organization ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$";
            readonly help: "Use the first segment of the App ID in Settings, then Project Settings.";
        }, {
            readonly id: "project_id";
            readonly label: "LogRocket project ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$";
            readonly help: "Use the second segment of the App ID in Settings, then Project Settings.";
        }];
        readonly credentialLabels: {
            readonly api_key: "LogRocket project API key";
        };
    };
    readonly lokalise: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.lokalise.com/api2";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "X-Api-Token";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /projects/{project_id}";
                readonly response_fields: readonly ["project_id"];
            };
            readonly actions: readonly [{
                readonly name: "get_project";
                readonly request: "GET /projects/{project_id}";
                readonly summary: "Read the selected project's name, settings, base language, statistics, team identifiers, and creator ID and email.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Lokalise project ID";
            readonly placeholder: "1234567890.12345678";
            readonly pattern: "^[A-Fa-f0-9]{1,64}\\.[0-9]{1,32}$";
            readonly help: "Enter the identifier of one existing Lokalise project that this account can administer.";
        }];
        readonly credentialLabels: {
            readonly api_token: "Lokalise personal API token";
        };
    };
    readonly looker: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{endpoint}/api/4.0";
            readonly url: "https://docs.cloud.google.com/looker/docs/reference/looker-api/latest/methods/User/me";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "token {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /user?fields=id";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "get_current_user_id";
                readonly request: "GET /user?fields=id";
                readonly response_media_type: "application/json";
                readonly summary: "Get the current Looker API user's ID.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "endpoint";
            readonly label: "Hosted Looker API hostname";
            readonly host: {
                readonly suffixes: readonly ["looker.com", "looker.app"];
            };
            readonly pattern: "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+looker\\.(?:com|app)$";
            readonly placeholder: "fixture.looker.app";
            readonly help: "In the Looker instance, find the API host URL and copy only its hostname. This setup uses HTTPS on the default port.";
        }];
        readonly credentialLabels: {
            readonly access_token: "Short-lived Looker API access token";
        };
    };
    readonly loom: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://support.atlassian.com/loom/docs/does-loom-have-an-open-api/";
        };
        readonly credentialLabels: {};
    };
    readonly loops: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://app.loops.so/api/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api-key";
                readonly expect: {
                    readonly success: true;
                };
                readonly response_fields: readonly ["teamName"];
            };
            readonly actions: readonly [{
                readonly name: "list_workflow_summaries";
                readonly request: "GET /workflows?perPage=10";
                readonly summary: "Read the first page of up to ten workflow summaries, including IDs, dashboard URLs, names, group IDs, timestamps, and pagination metadata.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Loops API key";
        };
    };
    readonly lucid: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.lucid.co/v1";
            readonly headers: {
                readonly "Lucid-Api-Version": "1";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /accounts/me";
                readonly response_fields: readonly ["id"];
            };
            readonly actions: readonly [{
                readonly name: "get_current_account";
                readonly request: "GET /accounts/me";
                readonly summary: "Read the authenticated Lucid account's ID, name, and enabled account features.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Lucid API key";
        };
    };
    readonly lusha: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.lusha.com/account/usage";
            readonly base_url: "https://api.lusha.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "api_key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v3/account/usage";
                readonly response_fields: readonly ["credits.remaining", "rateLimits", "plan.category", "pricing"];
            };
            readonly actions: readonly [{
                readonly name: "get_account_usage";
                readonly request: "GET /v3/account/usage";
                readonly summary: "Read the authorized account's credits, rate limits, plan and API credit costs.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Lusha API key";
        };
    };
    readonly magento: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}/rest/{store_code}";
            readonly accepts: readonly [{
                readonly credential: "customer_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /V1/customers/me?fields=id";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "read_customer_profile";
                readonly request: "GET /V1/customers/me?fields=id,firstname,lastname";
                readonly summary: "Read the current customer's ID and name.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Magento storefront host";
            readonly host: {
                readonly owner_named: true;
            };
        }, {
            readonly id: "store_code";
            readonly label: "Store view code";
            readonly default: "default";
            readonly pattern: "^[A-Za-z][A-Za-z0-9_]*$";
        }];
        readonly credentialLabels: {
            readonly customer_token: "Magento customer access token";
        };
    };
    readonly "mailchimp-transactional": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://mailchimp.com/developer/transactional/api/users/ping-2/";
            readonly base_url: "https://mandrillapp.com/api/1.4";
            readonly accepts: readonly [{
                readonly credential: "api_key";
            }];
            readonly check: {
                readonly body_credential: {
                    readonly credential: "api_key";
                    readonly field: "key";
                };
                readonly request: "POST /users/ping2";
                readonly expect: {
                    readonly PING: "PONG!";
                };
            };
        };
        readonly credentialLabels: {
            readonly api_key: "Mailchimp Transactional API key";
        };
    };
    readonly mailchimp: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://api.mailchimp.com/schema/openapi/Paths/Ping/Namespace.json";
            readonly more_descriptions: readonly ["https://api.mailchimp.com/schema/openapi/OpenAPI.json"];
            readonly document_operations: readonly ["getPing"];
            readonly document_path_item: {
                readonly path: "/3.0/ping";
                readonly openapi: "3.1.1";
            };
            readonly document_response_schemas: false;
            readonly base_url: "https://api.mailchimp.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }, {
                readonly credential: "app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {access_token}";
                };
            }];
            readonly check: {
                readonly request: "GET /3.0/";
                readonly name: "{account_name}";
            };
            readonly refused: readonly [{
                readonly status: 403;
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Mailchimp API key";
        };
    };
    readonly mailerlite: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://connect.mailerlite.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly check: {
                readonly request: "GET /api/groups?limit=1&page=1";
                readonly expect: {
                    readonly "meta.current_page": 1;
                };
                readonly response_fields: readonly ["data", "meta.per_page"];
            };
            readonly actions: readonly [{
                readonly name: "list_groups";
                readonly request: "GET /api/groups?limit=5&page=1";
                readonly summary: "List up to five subscriber groups in the MailerLite account.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "MailerLite API token";
        };
    };
    readonly mailgun: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://documentation.mailgun.com/_bundle/docs/mailgun/api-reference/send/mailgun.yaml";
            readonly document_operations: readonly ["GET_v3_domains_name_tracking"];
            readonly base_url: "https://{region.api}";
            readonly body: "form";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "api";
                        readonly password: "{key}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /v4/domains";
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Mailgun region";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "api.mailgun.net";
                };
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "api.eu.mailgun.net";
                };
            }, {
                readonly value: "au";
                readonly label: "AU (Contract only)";
                readonly hosts: {
                    readonly api: "api.au.mailgun.net";
                };
            }];
        }];
        readonly credentialLabels: {
            readonly api_key: "Mailgun API key";
        };
    };
    readonly mailjet: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://dev.mailjet.com/docs/api-reference";
            readonly base_url: "https://{region.api}";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{public_key}";
                        readonly password: "{private_key}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /v3/REST/contactslist?Limit=1";
                readonly expect: {
                    readonly Count: readonly [0, 1];
                };
            };
            readonly actions: readonly [{
                readonly name: "get_contact_list";
                readonly request: "GET /v3/REST/contactslist/{list_id}";
                readonly summary: "Read metadata for a single Mailjet contact list.";
                readonly input: {
                    readonly list_id: {
                        readonly type: "integer";
                        readonly description: "The numeric contact list ID.";
                        readonly required: true;
                        readonly in: "path";
                    };
                };
            }];
        };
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
        readonly credentialLabels: {};
    };
    readonly manychat: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://api.manychat.com/swagger";
            readonly base_url: "https://api.manychat.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /fb/page/getInfo";
                readonly expect: {
                    readonly status: "success";
                };
                readonly response_fields: readonly ["data.id", "data.name"];
            };
            readonly actions: readonly [{
                readonly name: "get_facebook_page";
                readonly request: "GET /fb/page/getInfo";
                readonly summary: "Read the Facebook page attached to the authenticated Manychat account.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Manychat account API key";
        };
    };
    readonly marketo: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{instance_id}.mktorest.com";
            readonly url: "https://experienceleague.adobe.com/en/docs/marketo-developer/marketo/rest/lead-database/activities";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /rest/v1/activities/types.json";
                readonly expect: {
                    readonly success: true;
                };
                readonly response_fields: readonly ["result"];
            };
            readonly actions: readonly [{
                readonly name: "list_activity_types";
                readonly request: "GET /rest/v1/activities/types.json";
                readonly response_media_type: "application/json";
                readonly summary: "Read activity type names, IDs and attribute definitions for the Marketo instance.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "instance_id";
            readonly label: "Marketo Munchkin ID";
            readonly pattern: "^[0-9]{3}-[A-Za-z]{3}-[0-9]{3}$";
            readonly placeholder: "123-ABC-456";
            readonly help: "Enter the Munchkin ID from the REST Endpoint in Admin, Web Services. Use the ID by itself.";
        }];
        readonly credentialLabels: {
            readonly access_token: "Short-lived Marketo REST access token";
        };
    };
    readonly mastodon: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.joinmastodon.org/methods/accounts/";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "user_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v1/accounts/verify_credentials";
                readonly account: "{id}";
                readonly response_fields: readonly ["id", "username", "source"];
            };
            readonly actions: readonly [{
                readonly name: "get_current_account";
                readonly request: "GET /api/v1/accounts/verify_credentials";
                readonly summary: "Read the token owner’s profile and account preferences on the selected Mastodon instance.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Mastodon instance hostname";
            readonly help: "Enter the public HTTPS hostname where your Mastodon user token was issued.";
            readonly host: {
                readonly owner_named: true;
            };
            readonly pattern: "^(?:[A-Za-z0-9-]+\\.)+[A-Za-z][A-Za-z0-9-]*$";
        }];
        readonly credentialLabels: {
            readonly user_token: "Mastodon user access token";
        };
    };
    readonly matomo: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://developer.matomo.org/guides/reporting-api";
        };
        readonly credentialLabels: {};
    };
    readonly matrix: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://spec.matrix.org/v1.18/client-server-api/api.json";
            readonly document_operations: readonly ["getTokenOwner"];
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /_matrix/client/v3/account/whoami";
                readonly account: "{user_id}";
            };
            readonly actions: readonly [{
                readonly name: "get_homeserver_capabilities";
                readonly request: "GET /_matrix/client/v3/capabilities";
                readonly summary: "Read the feature flags and capabilities reported by this homeserver for the current account.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Matrix homeserver hostname";
            readonly placeholder: "matrix.example.com";
            readonly help: "Enter the hostname from your client's homeserver URL or the hostname in m.homeserver.base_url from Matrix client discovery. Use a public HTTPS homeserver that serves /_matrix at the root on port 443.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentialLabels: {
            readonly access_token: "Matrix access token";
        };
    };
    readonly mattermost: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "personal_access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "app";
            }];
            readonly actions: readonly [{
                readonly name: "GetUser";
                readonly request: "GET /api/v4/users/me";
                readonly summary: "Get the signed-in user. Sensitive information is sanitized out.";
            }, {
                readonly name: "GetTeamsForUser";
                readonly request: "GET /api/v4/users/{user_id}/teams";
                readonly summary: "Get a list of teams that a user is on.";
            }, {
                readonly name: "GetChannelsForTeamForUser";
                readonly request: "GET /api/v4/users/{user_id}/teams/{team_id}/channels";
                readonly summary: "Get all the channels on a team for a user.";
                readonly input: {
                    readonly include_deleted: {
                        readonly type: "boolean";
                        readonly description: "Defines if deleted channels should be returned or not.";
                    };
                    readonly last_delete_at: {
                        readonly type: "integer";
                        readonly description: "Filters the deleted channels by this time in epoch format. Does not have any effect if include_deleted is set to false.";
                    };
                };
            }, {
                readonly name: "GetPostsForChannel";
                readonly request: "GET /api/v4/channels/{channel_id}/posts";
                readonly summary: "Get a page of posts in a channel. since must not be used with before, after, page or per_page.";
                readonly input: {
                    readonly page: {
                        readonly type: "integer";
                        readonly description: "The page to select.";
                    };
                    readonly per_page: {
                        readonly type: "integer";
                        readonly description: "The number of posts per page.";
                    };
                    readonly since: {
                        readonly type: "integer";
                        readonly description: "Provide a non-zero value in Unix time milliseconds to select posts modified after that time.";
                    };
                    readonly before: {
                        readonly type: "string";
                        readonly description: "A post id to select the posts that came before this one.";
                    };
                    readonly after: {
                        readonly type: "string";
                        readonly description: "A post id to select the posts that came after this one.";
                    };
                };
            }, {
                readonly name: "GetPostThread";
                readonly request: "GET /api/v4/posts/{post_id}/thread";
                readonly summary: "Get a post and the rest of the posts in the same thread.";
            }, {
                readonly name: "CreatePost";
                readonly request: "POST /api/v4/posts";
                readonly summary: "Create a new post in a channel. To create the post as a comment on another post, provide root_id.";
                readonly input: {
                    readonly channel_id: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The channel ID to post in.";
                    };
                    readonly message: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The message contents, can be formatted with Markdown.";
                    };
                    readonly root_id: {
                        readonly type: "string";
                        readonly description: "The post ID to comment on.";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /api/v4/users/me";
                readonly account: "{username}";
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
        readonly credentialLabels: {
            readonly personal_access_token: "Personal access token";
        };
    };
    readonly mautic: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/users/self";
                readonly account: "{id}";
                readonly response_fields: readonly ["username"];
            };
            readonly actions: readonly [{
                readonly name: "get_segment";
                readonly request: "GET /api/segments/{segment_id}";
                readonly summary: "Read the details of one contact segment by ID.";
                readonly input: {
                    readonly segment_id: {
                        readonly type: "integer";
                        readonly description: "The Mautic segment ID.";
                        readonly required: true;
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Mautic hostname";
            readonly placeholder: "mautic.example.com";
            readonly help: "Enter the hostname of your HTTPS Mautic site with the REST API enabled at /api.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentialLabels: {
            readonly access_token: "Mautic OAuth access token";
        };
    };
    readonly medium: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://help.medium.com/hc/en-us/articles/213480228-API-Importing";
        };
        readonly credentialLabels: {};
    };
    readonly meilisearch: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /indexes/{index_uid}/stats";
                readonly require_anonymous_denial: true;
                readonly response_type: "object";
                readonly response_fields: readonly ["numberOfDocuments", "isIndexing", "fieldDistribution"];
            };
            readonly actions: readonly [{
                readonly name: "get_index_stats";
                readonly request: "GET /indexes/{index_uid}/stats";
                readonly summary: "Read the selected index's document count, indexing status, and field distribution.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Meilisearch hostname";
            readonly placeholder: "search.example.com";
            readonly host: {
                readonly owner_named: true;
            };
            readonly pattern: "^(?:[A-Za-z0-9-]+\\.)+[A-Za-z][A-Za-z0-9-]*$";
            readonly help: "Enter the HTTPS hostname of the intended deployment, without a path or port. Require API key authentication on the deployment.";
        }, {
            readonly id: "index_uid";
            readonly label: "Meilisearch index UID";
            readonly placeholder: "fixture_index";
            readonly pattern: "^[A-Za-z0-9_-]+$";
            readonly help: "Enter the UID of the one index this credential can read.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Meilisearch index stats key";
        };
    };
    readonly "meta-ads": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.facebook.com/docs/graph-api/reference/ad-account/";
            readonly base_url: "https://graph.facebook.com/v27.0";
            readonly accepts: readonly [{
                readonly credential: "ads_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /act_{ad_account_id}?fields=id,account_id";
                readonly account: "{account_id}";
                readonly response_fields: readonly ["id", "account_id"];
            };
            readonly actions: readonly [{
                readonly name: "get_ad_account_identity";
                readonly request: "GET /act_{ad_account_id}?fields=id,account_id";
                readonly summary: "Read the selected ad account's Graph object ID and its decimal ad account ID.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "ad_account_id";
            readonly label: "Meta ad account ID";
            readonly placeholder: "123456789";
            readonly pattern: "^[1-9][0-9]{0,28}$";
            readonly help: "Enter the digits of the selected account's ID from Ads Manager. The request adds the act_ prefix.";
        }];
        readonly credentialLabels: {
            readonly ads_token: "Meta Marketing API access token";
        };
    };
    readonly metabase: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.metabase.com/docs/latest/api";
            readonly base_url: "https://{host}/api";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-API-Key";
                    readonly value: "{key}";
                };
            }];
            readonly check: {
                readonly request: "GET /user/current";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "get_saved_card";
                readonly request: "GET /card/{card_id}";
                readonly summary: "Read the definition and metadata of one saved question, model, or metric without running its query.";
                readonly input: {
                    readonly card_id: {
                        readonly type: "integer";
                        readonly required: true;
                        readonly description: "Numeric ID of the saved question, model, or metric.";
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Metabase hostname";
            readonly placeholder: "company.metabaseapp.com";
            readonly help: "Enter the hostname from your Metabase Site URL, without the scheme, port, or path. Use your Metabase Cloud hostname, custom domain, or reachable self-hosted HTTPS hostname.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentialLabels: {
            readonly api_key: "Metabase API key";
        };
    };
    readonly "microsoft-advertising": {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://learn.microsoft.com/en-us/advertising/customer-management-service/getuser?view=bingads-13";
        };
        readonly credentialLabels: {};
    };
    readonly "microsoft-dataverse": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{api_host}/api/data/v9.2";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly headers: {
                readonly Accept: "application/json";
                readonly "OData-Version": "4.0";
                readonly "OData-MaxVersion": "4.0";
            };
            readonly check: {
                readonly request: "GET /WhoAmI";
                readonly account: "{OrganizationId}/{UserId}";
            };
            readonly actions: readonly [{
                readonly name: "list_accounts";
                readonly request: "GET /accounts?$select=accountid,name&$top=10";
                readonly summary: "List up to ten accounts visible to the signed-in user.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "api_host";
            readonly label: "Dataverse Web API hostname";
            readonly placeholder: "example.api.crm.dynamics.com";
            readonly help: "Copy the Web API hostname from Developer resources in the Power Apps environment settings.";
            readonly pattern: "^[a-zA-Z0-9-]+\\.api\\.";
            readonly host: {
                readonly suffixes: readonly ["api.crm.dynamics.com", "api.crm2.dynamics.com", "api.crm3.dynamics.com", "api.crm4.dynamics.com", "api.crm5.dynamics.com", "api.crm6.dynamics.com", "api.crm7.dynamics.com", "api.crm8.dynamics.com", "api.crm11.dynamics.com", "api.crm12.dynamics.com", "api.crm14.dynamics.com", "api.crm15.dynamics.com", "api.crm16.dynamics.com", "api.crm17.dynamics.com", "api.crm19.dynamics.com", "api.crm20.dynamics.com", "api.crm21.dynamics.com", "api.crm22.dynamics.com"];
            };
        }];
        readonly credentialLabels: {
            readonly access_token: "Dataverse access token";
        };
    };
    readonly "microsoft-entra-id": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://graph.microsoft.com";
            readonly accepts: readonly [{
                readonly credential: "graph_sign_in";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1.0/me?$select=id,displayName";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "read_signed_in_profile";
                readonly request: "GET /v1.0/me?$select=id,displayName";
                readonly summary: "Read the name and directory ID of the signed-in user.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly "microsoft-excel": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://graph.microsoft.com/v1.0";
            readonly accepts: readonly [{
                readonly credential: "entra_app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly check: {
                readonly request: "GET /me/drive/items/{workbook_item_id}/workbook/worksheets?$select=id&$top=1";
            };
            readonly actions: readonly [{
                readonly name: "list_worksheets";
                readonly request: "GET /me/drive/items/{workbook_item_id}/workbook/worksheets?$select=id,name";
                readonly summary: "List worksheet IDs and names in the selected workbook.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "workbook_item_id";
            readonly label: "Workbook drive item ID";
            readonly help: "Use an .xlsx workbook in your OneDrive for Business.";
        }];
        readonly credentialLabels: {};
    };
    readonly "microsoft-onenote": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://learn.microsoft.com/en-us/graph/api/onenote-list-notebooks?view=graph-rest-1.0";
            readonly base_url: "https://graph.microsoft.com/v1.0";
            readonly accepts: readonly [{
                readonly credential: "user_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /me/onenote/notebooks?$top=1&$select=id,displayName";
                readonly response_fields: readonly ["value"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_notebook";
                readonly request: "GET /me/onenote/notebooks?$top=1&$select=id,displayName";
                readonly summary: "Read the ID and display name of the first notebook returned for the signed-in user.";
            }];
        };
        readonly credentialLabels: {
            readonly user_token: "Microsoft Graph delegated OneNote token";
        };
    };
    readonly "microsoft-planner": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://graph.microsoft.com/v1.0";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "entra_app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /planner/plans/{plan_id}";
                readonly response_fields: readonly ["id", "title"];
            };
            readonly actions: readonly [{
                readonly name: "get_planner_plan";
                readonly request: "GET /planner/plans/{plan_id}";
                readonly summary: "Read one configured plan's ID, title, creation time, creator and container metadata. Individual tasks and plan details use separate routes.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly settings: readonly [{
            readonly id: "plan_id";
            readonly label: "Planner plan ID";
            readonly placeholder: "AbCdEfGhIjKlMnOpQrStUvWx0123";
            readonly pattern: "^[A-Za-z0-9._~-]{28}$";
            readonly help: "Copy the 28-character, case-sensitive ID returned by Microsoft Graph for the plan. Enter the ID alone.";
        }];
        readonly credentialLabels: {};
    };
    readonly "microsoft-power-bi": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.powerbi.com/v1.0/myorg";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "entra_app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /groups/{workspace_id}";
                readonly response_fields: readonly ["id", "name"];
            };
            readonly actions: readonly [{
                readonly name: "get_workspace_metadata";
                readonly request: "GET /groups/{workspace_id}";
                readonly summary: "Read one configured workspace's ID, name, read-only and capacity status, plus storage and Azure Log Analytics references when present.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly settings: readonly [{
            readonly id: "workspace_id";
            readonly label: "Power BI workspace ID";
            readonly placeholder: "00000000-0000-0000-0000-000000000001";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Enter the UUID of the existing Power BI workspace. The REST API calls this the group ID.";
        }];
        readonly credentialLabels: {};
    };
    readonly "microsoft-sharepoint": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://graph.microsoft.com";
            readonly accepts: readonly [{
                readonly credential: "graph_sign_in";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1.0/sites/{site_id}";
                readonly response_fields: readonly ["id"];
            };
            readonly actions: readonly [{
                readonly name: "get_site";
                readonly request: "GET /v1.0/sites/{site_id}";
                readonly summary: "Read metadata for the configured SharePoint site.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "site_id";
            readonly label: "SharePoint site ID";
            readonly help: "Copy the site ID from Microsoft Graph, including the hostname and both GUIDs.";
        }];
        readonly credentialLabels: {};
    };
    readonly "microsoft-teams": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://smba.trafficmanager.net";
            readonly accepts: readonly [{
                readonly credential: "bot";
            }];
            readonly actions: readonly [{
                readonly name: "send_to_conversation";
                readonly request: "POST /teams/v3/conversations/{conversationId}/activities";
                readonly summary: "Sends an activity (message) to the specified conversation; it is appended to the end of the conversation. The body is an Activity, such as {\"type\": \"message\", \"text\": \"...\"}.";
                readonly input: {
                    readonly type: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The activity's type; message for a message.";
                    };
                    readonly text: {
                        readonly type: "string";
                        readonly description: "The text of the message.";
                    };
                };
            }];
            readonly refused: readonly [{
                readonly status: 401;
            }];
        };
        readonly settings: readonly [{
            readonly id: "tenant";
            readonly label: "App tenant ID";
            readonly pattern: "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$";
            readonly placeholder: "00000000-0000-0000-0000-000000000000";
            readonly help: "The bot's App Tenant ID, which you can copy from the Azure Bot's Configuration blade.";
        }];
        readonly credentialLabels: {};
    };
    readonly "microsoft-to-do": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://graph.microsoft.com/v1.0";
            readonly accepts: readonly [{
                readonly credential: "entra_app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly check: {
                readonly request: "GET /me/todo/lists";
            };
            readonly actions: readonly [{
                readonly name: "list_task_lists";
                readonly request: "GET /me/todo/lists";
                readonly summary: "List the task lists available to the signed-in user.";
            }, {
                readonly name: "list_tasks";
                readonly request: "GET /me/todo/lists/{task_list_id}/tasks";
                readonly summary: "List tasks in a selected list.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly "microsoft-word": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://graph.microsoft.com/v1.0";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /me/drive/items/{document_id}?$select=id,name,file";
                readonly response_fields: readonly ["id", "file.mimeType"];
                readonly expect: {
                    readonly "file.mimeType": "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
                };
            };
            readonly actions: readonly [{
                readonly name: "get_word_document_metadata";
                readonly request: "GET /me/drive/items/{document_id}?$select=id,name,file";
                readonly summary: "Read file metadata for the selected Word document in the signed-in user's drive.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "document_id";
            readonly label: "Word document item ID";
            readonly placeholder: "fixture-document";
            readonly pattern: "^[A-Za-z0-9!_-]{1,180}$";
            readonly help: "Use the Microsoft Graph driveItem ID of a DOCX document in the signed-in user's drive.";
        }];
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly millionverifier: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.millionverifier.com/#operation/api-credits";
        };
        readonly credentialLabels: {};
    };
    readonly mindbody: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://mb-api.mindbodyonline.com/push/api/v1";
            readonly headers: {
                readonly "User-Agent": "{application_name}";
            };
            readonly accepts: readonly [{
                readonly credential: "developer_key";
                readonly send: {
                    readonly header: "API-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /subscriptions/{subscription_id}";
                readonly response_fields: readonly ["subscriptionId", "status"];
            };
            readonly actions: readonly [{
                readonly name: "get_subscription";
                readonly request: "GET /subscriptions/{subscription_id}";
                readonly summary: "Read the status and configuration for the selected webhook subscription.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "subscription_id";
            readonly label: "Webhook subscription ID";
            readonly placeholder: "0b2f2a18-5003-4d4e-a793-d16c95f72496";
            readonly pattern: "^[A-Fa-f0-9]{8}-(?:[A-Fa-f0-9]{4}-){3}[A-Fa-f0-9]{12}$";
            readonly help: "Enter the identifier of a subscription already created by this developer account.";
        }, {
            readonly id: "application_name";
            readonly label: "Application name";
            readonly placeholder: "Example App";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9 ._/-]{0,79}$";
            readonly help: "Enter the application name registered in the Mindbody developer portal.";
        }];
        readonly credentialLabels: {
            readonly developer_key: "Mindbody developer API key";
        };
    };
    readonly mindee: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api-v2.mindee.net";
            readonly url: "https://docs.mindee.com/integrations/api-reference";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "{key}";
                };
            }];
            readonly check: {
                readonly request: "GET /v2/search/models?page=1&per_page=1";
                readonly expect: {
                    readonly "pagination.page": 1;
                    readonly "pagination.per_page": 1;
                };
                readonly response_fields: readonly ["models"];
            };
            readonly actions: readonly [{
                readonly name: "get_job_status";
                readonly request: "GET /v2/jobs/{job_id}?redirect=false";
                readonly summary: "Read the status of one existing inference job without following its redirect to the processed result.";
                readonly input: {
                    readonly job_id: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "UUID v4 of an existing Mindee V2 job.";
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Mindee V2 API key";
        };
    };
    readonly miro: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/miroapp/api-clients/main/packages/generator/spec.json";
            readonly document_operations: readonly ["listUsers"];
            readonly base_url: "https://api.miro.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/oauth-token";
                readonly account: "{user.name}";
            };
        };
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly missive: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://missiveapp.com/docs/developers/rest-api/endpoints#list-organizations";
            readonly base_url: "https://public.missiveapp.com";
            readonly accepts: readonly [{
                readonly credential: "user_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/organizations?limit=1";
                readonly response_fields: readonly ["organizations"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_organization";
                readonly request: "GET /v1/organizations?limit=1";
                readonly summary: "Read the ID and name of the first organization returned for the authenticated member.";
            }];
        };
        readonly credentialLabels: {
            readonly user_token: "Missive personal API token";
        };
    };
    readonly mollie: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.mollie.com/v2";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
            readonly check: {
                readonly request: "GET /profiles/{profile_id}";
                readonly expect: {
                    readonly resource: "profile";
                };
                readonly response_fields: readonly ["id", "name"];
            };
            readonly actions: readonly [{
                readonly name: "get_profile";
                readonly request: "GET /profiles/{profile_id}";
                readonly summary: "Read the selected website profile, including its ID, name, and business contact details.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "profile_id";
            readonly label: "Mollie website profile ID";
            readonly placeholder: "pfl_fixture";
            readonly pattern: "^pfl_[A-Za-z0-9]{1,28}$";
            readonly help: "Enter a live profile ID beginning with pfl_ followed by letters and digits. The profile must belong to the connected merchant account.";
        }];
        readonly credentialLabels: {};
    };
    readonly monday: {
        readonly api: {
            readonly type: "graphql";
            readonly url: "https://api.monday.com/v2";
            readonly headers: {
                readonly "API-Version": "2026-10";
            };
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "{token}";
                };
            }];
        };
        readonly credentialLabels: {
            readonly api_token: "Personal API token";
        };
    };
    readonly mural: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.mural.co/public/reference/getcurrentmember";
            readonly base_url: "https://app.mural.co/api/public/v1";
            readonly accepts: readonly [{
                readonly credential: "user_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /users/me";
                readonly expect: {
                    readonly "value.type": "member";
                };
                readonly response_fields: readonly ["value.id"];
                readonly account: "{value.id}";
            };
        };
        readonly credentialLabels: {
            readonly user_token: "Mural OAuth user access token";
        };
    };
    readonly mux: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.mux.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly basic: {
                        readonly username: "{token_id}";
                        readonly password: "{token_secret}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /system/v1/whoami";
                readonly account: "{data.organization_name}";
            };
            readonly actions: readonly [{
                readonly name: "whoami";
                readonly request: "GET /system/v1/whoami";
                readonly summary: "Retrieve information about the current access token, including its organization and environment.";
            }, {
                readonly name: "list_webhooks";
                readonly request: "GET /system/v1/webhooks";
                readonly summary: "List the webhooks of the environment.";
            }, {
                readonly name: "create_webhook";
                readonly request: "POST /system/v1/webhooks";
                readonly summary: "Create a webhook with an address. Needs System write permission; the signing_secret is returned only in this answer.";
                readonly input: {
                    readonly address: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The URL where Mux should send webhook notifications. Must be unique among the environment's webhooks.";
                    };
                };
            }, {
                readonly name: "get_webhook";
                readonly request: "GET /system/v1/webhooks/{WEBHOOK_ID}";
                readonly summary: "Retrieve a webhook.";
            }, {
                readonly name: "update_webhook";
                readonly request: "PATCH /system/v1/webhooks/{WEBHOOK_ID}";
                readonly summary: "Update a webhook.";
                readonly input: {
                    readonly address: {
                        readonly type: "string";
                        readonly description: "The URL where Mux should send webhook notifications. Must be unique among the environment's webhooks.";
                    };
                    readonly enabled: {
                        readonly type: "boolean";
                        readonly description: "Whether Mux attempts to deliver notifications to this webhook.";
                    };
                };
            }, {
                readonly name: "delete_webhook";
                readonly request: "DELETE /system/v1/webhooks/{WEBHOOK_ID}";
                readonly summary: "Delete a webhook.";
                readonly input: {};
            }];
        };
        readonly credentialLabels: {};
    };
    readonly netlify: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://open-api.netlify.com/swagger.json";
            readonly document_base_url: "https://api.netlify.com/api/v1";
            readonly document_operations: readonly ["getCurrentUser"];
            readonly base_url: "https://api.netlify.com";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v1/sites";
            };
        };
        readonly credentialLabels: {
            readonly token: "Personal access token";
        };
    };
    readonly netsuite: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{account}.suitetalk.api.netsuite.com/services/rest/record/v1";
            readonly headers: {
                readonly Accept: "application/schema+json";
            };
            readonly accepts: readonly [{
                readonly credential: "rest_app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /metadata-catalog/customer";
                readonly expect: {
                    readonly type: "object";
                };
                readonly response_fields: readonly ["properties"];
            };
            readonly actions: readonly [{
                readonly name: "get_customer_record_schema";
                readonly request: "GET /metadata-catalog/customer";
                readonly summary: "Read the JSON Schema for the customer record type, including field names, types, and links. This reads schema metadata without retrieving customer records or expanding links.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "account";
            readonly label: "SuiteTalk host prefix";
            readonly placeholder: "123456-sb1";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Copy the part before .suitetalk.api.netsuite.com from the SuiteTalk URL in Company Information, then Company URLs. Use the discovery value for the intended production or sandbox account.";
        }];
        readonly credentialLabels: {};
    };
    readonly neverbounce: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.neverbounce.com/reference/account-info";
        };
        readonly credentialLabels: {};
    };
    readonly "new-relic": {
        readonly api: {
            readonly type: "graphql";
            readonly base_url: "https://{region.api}";
            readonly url: "https://api.newrelic.com/graphql";
            readonly accepts: readonly [{
                readonly credential: "user_key";
                readonly send: {
                    readonly header: "Api-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "POST /graphql";
                readonly body: {
                    readonly query: "{ actor { user { id } } }";
                };
                readonly account: "{data.actor.user.id}";
                readonly response_fields: readonly ["data.actor.user.id"];
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "New Relic account region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US data center";
                readonly hosts: {
                    readonly api: "api.newrelic.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "European data center";
                readonly hosts: {
                    readonly api: "api.eu.newrelic.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "jp";
                readonly label: "Japan data center";
                readonly hosts: {
                    readonly api: "api.jp.newrelic.com";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentialLabels: {
            readonly user_key: "New Relic user API key";
        };
    };
    readonly nocodb: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://nocodb.com/apis/v3/swagger-v3.json";
            readonly document_operations: readonly ["db_data_table_row_list"];
            readonly base_url: "https://app.nocodb.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "xc-token";
                    readonly value: "{key}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v3/data/{base_id}/{table_id}/records?pageSize=1";
                readonly response_fields: readonly ["records"];
            };
            readonly actions: readonly [{
                readonly name: "list_one_record";
                readonly request: "GET /api/v3/data/{base_id}/{table_id}/records?pageSize=1";
                readonly summary: "Read up to one record from the selected NocoDB table.";
            }];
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
        readonly credentialLabels: {
            readonly api_key: "NocoDB API token";
        };
    };
    readonly notion: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/makenotion/notion-mcp-server/9a8a94cdfaaaac98fa5a7023ad76257bbd26ed3e/scripts/notion-openapi.json";
            readonly base_url: "https://api.notion.com";
            readonly headers: {
                readonly "Notion-Version": "2025-09-03";
            };
            readonly reads: readonly ["post-search", "query-data-source"];
            readonly accepts: readonly [{
                readonly credential: "integration_secret";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/users/me";
                readonly account: "{name}";
            };
        };
        readonly credentialLabels: {
            readonly integration_secret: "Internal integration secret";
        };
    };
    readonly npm: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://registry.npmjs.org";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /-/whoami";
                readonly account: "{username}";
                readonly response_fields: readonly ["username"];
            };
            readonly actions: readonly [{
                readonly name: "get_token_owner";
                readonly request: "GET /-/whoami";
                readonly summary: "Read the npm username associated with the supplied token.";
            }];
        };
        readonly credentialLabels: {
            readonly token: "npm granular access token";
        };
    };
    readonly odoo: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly headers: {
                readonly "Content-Type": "application/json";
                readonly "X-Odoo-Database": "{database}";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "POST /json/2/res.users/context_get";
                readonly account: "{uid}";
            };
            readonly actions: readonly [{
                readonly name: "find_one_contact_by_name";
                readonly request: "POST /json/2/res.partner/name_search";
                readonly summary: "Find up to one matching contact by display name and return its database-local ID and display name.";
                readonly input: {
                    readonly name: {
                        readonly type: "string";
                        readonly in: "body";
                        readonly description: "Contact display name to search for.";
                        readonly required: true;
                    };
                    readonly limit: {
                        readonly type: "integer";
                        readonly in: "body";
                        readonly description: "Maximum number of contacts to return.";
                        readonly required: true;
                        readonly enum: readonly [1];
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Odoo deployment hostname";
            readonly placeholder: "company.odoo.com";
            readonly help: "Enter the hostname of your Odoo HTTPS deployment without the scheme, port, or path.";
            readonly host: {
                readonly owner_named: true;
            };
        }, {
            readonly id: "database";
            readonly label: "Odoo database name";
            readonly placeholder: "company-db";
            readonly help: "Enter the exact database name on the configured deployment. Requests use it for X-Odoo-Database routing.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Odoo External JSON-2 API key";
        };
    };
    readonly okta: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/okta/okta-management-openapi-spec/master/dist/current/management-minimal.yaml";
            readonly document_operations: readonly ["getOrgSettings"];
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "SSWS {token}";
                };
            }, {
                readonly credential: "oauth_app";
            }];
            readonly check: {
                readonly request: "GET /api/v1/org";
                readonly name: "{companyName}";
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Okta org domain";
            readonly placeholder: "acme.okta.com";
            readonly help: "Your org's whole Okta address, without https://. For https://acme.okta.com enter acme.okta.com. An org on okta.com, oktapreview.com or okta-emea.com can be entered. An org that reaches Okta only through a custom domain, or on another Okta domain, cannot be entered yet: Okta's pages do not say its OAuth sign-in addresses answer on a custom domain.";
            readonly host: {
                readonly suffixes: readonly ["okta.com", "oktapreview.com", "okta-emea.com"];
            };
        }];
        readonly credentialLabels: {
            readonly api_token: "Okta API token";
        };
    };
    readonly ollama: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.ollama.com/api/balance";
            readonly base_url: "https://ollama.com/api";
            readonly accepts: readonly [{
                readonly credential: "cloud_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /balance";
                readonly response_fields: readonly ["included", "purchased.balance_usd"];
            };
            readonly actions: readonly [{
                readonly name: "get_cloud_balance";
                readonly request: "GET /balance";
                readonly summary: "Read the current cloud credit balances for the authorized account or team.";
            }];
        };
        readonly credentialLabels: {
            readonly cloud_key: "Ollama Cloud API key";
        };
    };
    readonly omnisend: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.omnisend.com/api";
            readonly headers: {
                readonly "Omnisend-Version": "2026-03-15";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Omnisend-API-Key {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /segments?limit=1";
                readonly response_fields: readonly ["segments", "paging"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_segment";
                readonly request: "GET /segments?limit=1";
                readonly summary: "Read the first segment in the selected brand and its pagination metadata.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Omnisend segments API key";
        };
    };
    readonly onedrive: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://graph.microsoft.com";
            readonly accepts: readonly [{
                readonly credential: "entra_app";
            }];
            readonly check: {
                readonly request: "GET /v1.0/me";
                readonly account: "{userPrincipalName}";
            };
            readonly actions: readonly [{
                readonly name: "list_root_children";
                readonly request: "GET /v1.0/me/drive/root/children";
                readonly summary: "List the files and folders in the root of the signed-in person's OneDrive (200 per page; follow @odata.nextLink).";
            }, {
                readonly name: "list_children";
                readonly request: "GET /v1.0/me/drive/items/{item-id}/children";
                readonly summary: "List the children of a folder, given its item id. Only items with a folder or package facet have children.";
            }, {
                readonly name: "get_item";
                readonly request: "GET /v1.0/me/drive/items/{item-id}";
                readonly summary: "Get the metadata of a file or folder by item id.";
            }, {
                readonly name: "search";
                readonly request: "GET /v1.0/me/drive/root/search(q='{search-text}')";
                readonly summary: "Search the signed-in person's drive by file name, metadata or content.";
            }, {
                readonly name: "create_folder_in_root";
                readonly request: "POST /v1.0/me/drive/root/children";
                readonly summary: "Create a folder in the root of the drive. The body is a driveItem such as name, an empty folder object and @microsoft.graph.conflictBehavior.";
                readonly input: {
                    readonly name: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The name of the new folder.";
                    };
                    readonly folder: {
                        readonly type: "object";
                        readonly required: true;
                        readonly description: "An empty folder object, which makes the item a folder.";
                    };
                    readonly "@microsoft.graph.conflictBehavior": {
                        readonly type: "string";
                        readonly description: "What to do when an item with the same name exists.";
                    };
                };
            }, {
                readonly name: "create_folder";
                readonly request: "POST /v1.0/me/drive/items/{parent-item-id}/children";
                readonly summary: "Create a folder under a parent item. The body is a driveItem such as name, an empty folder object and @microsoft.graph.conflictBehavior.";
                readonly input: {
                    readonly name: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The name of the new folder.";
                    };
                    readonly folder: {
                        readonly type: "object";
                        readonly required: true;
                        readonly description: "An empty folder object, which makes the item a folder.";
                    };
                    readonly "@microsoft.graph.conflictBehavior": {
                        readonly type: "string";
                        readonly description: "What to do when an item with the same name exists.";
                    };
                };
            }, {
                readonly name: "delete_item";
                readonly request: "DELETE /v1.0/me/drive/items/{item-id}";
                readonly summary: "Delete an item. It goes to the recycle bin; the answer is 204 with no body.";
                readonly input: {};
            }, {
                readonly name: "create_sharing_link";
                readonly request: "POST /v1.0/me/drive/items/{item-id}/createLink";
                readonly summary: "Create a sharing link. The body holds type (view, edit or embed) and optionally scope (anonymous, organization or users).";
                readonly input: {
                    readonly type: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The kind of link.";
                        readonly enum: readonly ["view", "edit", "embed"];
                    };
                    readonly scope: {
                        readonly type: "string";
                        readonly description: "Who the link works for.";
                        readonly enum: readonly ["anonymous", "organization", "users"];
                    };
                };
            }];
        };
        readonly credentialLabels: {};
    };
    readonly onelogin: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.onelogin.com/api-docs/2/roles/get-role/";
            readonly base_url: "https://{tenant}.onelogin.com/api/2";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /roles/{role_id}";
                readonly response_fields: readonly ["id", "name"];
            };
            readonly actions: readonly [{
                readonly name: "get_role";
                readonly request: "GET /roles/{role_id}";
                readonly response_media_type: "application/json";
                readonly summary: "Read the selected OneLogin role's base object.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "tenant";
            readonly label: "OneLogin subdomain";
            readonly placeholder: "my-company";
            readonly pattern: "^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$";
            readonly help: "Use the subdomain from your tenant's onelogin.com sign-in address.";
        }, {
            readonly id: "role_id";
            readonly label: "OneLogin role ID";
            readonly placeholder: "123";
            readonly pattern: "^[1-9][0-9]*$";
            readonly help: "Use the ID of one existing role in this tenant.";
        }];
        readonly credentialLabels: {
            readonly access_token: "OneLogin API bearer token";
        };
    };
    readonly onepassword: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.1password.dev/connect/api-reference";
        };
        readonly credentialLabels: {};
    };
    readonly onesignal: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://documentation.onesignal.com/reference/view-templates";
            readonly base_url: "https://api.onesignal.com";
            readonly headers: {
                readonly "Content-Type": "application/json; charset=utf-8";
            };
            readonly accepts: readonly [{
                readonly credential: "app_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Key {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /templates?app_id={app_id}&limit=1";
                readonly response_fields: readonly ["templates", "limit", "offset", "total_count"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_template";
                readonly request: "GET /templates?app_id={app_id}&limit=1";
                readonly summary: "Read the first template's ID, name and timestamps for the selected app.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "app_id";
            readonly label: "OneSignal App ID";
            readonly help: "Copy the App ID from Settings, then Keys & IDs in the same app as the key.";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-4[A-Fa-f0-9]{3}-[89AaBb][A-Fa-f0-9]{3}-[A-Fa-f0-9]{12}$";
        }];
        readonly credentialLabels: {
            readonly app_key: "OneSignal App API key";
        };
    };
    readonly onfleet: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.onfleet.com/reference/introduction";
            readonly base_url: "https://onfleet.com/api/v2";
            readonly accepts: readonly [{
                readonly credential: "organization_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{token}";
                        readonly password: "";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /organization";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "get_organization";
                readonly request: "GET /organization";
                readonly summary: "Read the organization associated with the supplied API key.";
            }];
        };
        readonly credentialLabels: {
            readonly organization_key: "Onfleet organization API key";
        };
    };
    readonly opsgenie: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.opsgenie.com/v2";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "GenieKey {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /account";
                readonly response_fields: readonly ["data.name", "data.userCount"];
            };
            readonly actions: readonly [{
                readonly name: "read_account";
                readonly request: "GET /account";
                readonly summary: "Read account and plan information for the current Opsgenie API key.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "API key";
        };
    };
    readonly "oracle-fusion-cloud": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.oracle.com/en/cloud/saas/applications-common/26d/farca/Access_Metadata.html";
        };
        readonly credentialLabels: {};
    };
    readonly otter: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.otter.ai/v1";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /workspace";
                readonly account: "{data.id}";
                readonly response_fields: readonly ["data.id"];
            };
            readonly actions: readonly [{
                readonly name: "get_workspace";
                readonly request: "GET /workspace";
                readonly summary: "Read the workspace associated with the access token.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly outlook: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://graph.microsoft.com";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
            readonly check: {
                readonly request: "GET /v1.0/me";
                readonly account: "{userPrincipalName}";
            };
            readonly actions: readonly [{
                readonly name: "list_messages";
                readonly request: "GET /v1.0/me/messages";
                readonly summary: "List messages in the signed-in user's mailbox. Takes OData query parameters such as $top (1 to 1000, default 10), $select, $filter and $orderby; follow @odata.nextLink for the next page.";
            }, {
                readonly name: "get_message";
                readonly request: "GET /v1.0/me/messages/{id}";
                readonly summary: "Get one message by its id. $select limits the properties returned.";
            }, {
                readonly name: "send_mail";
                readonly request: "POST /v1.0/me/sendMail";
                readonly summary: "Send a message as the signed-in user. The body holds message (required) and optionally saveToSentItems; answers 202 with no body.";
                readonly input: {
                    readonly message: {
                        readonly type: "object";
                        readonly required: true;
                        readonly description: "The message to send.";
                    };
                    readonly saveToSentItems: {
                        readonly type: "boolean";
                        readonly description: "Whether to save the message in Sent Items.";
                    };
                };
            }, {
                readonly name: "reply_to_message";
                readonly request: "POST /v1.0/me/messages/{id}/reply";
                readonly summary: "Reply to the sender of a message. The body holds comment, or a message with the body, but not both; answers 202 with no body and saves the reply in Sent Items.";
                readonly input: {
                    readonly comment: {
                        readonly type: "string";
                        readonly description: "A comment to include. Give comment or message, not both.";
                    };
                    readonly message: {
                        readonly type: "object";
                        readonly description: "A message holding the body of the reply. Give comment or message, not both.";
                    };
                };
            }, {
                readonly name: "list_events";
                readonly request: "GET /v1.0/me/events";
                readonly summary: "List events in the signed-in user's default calendar, as single instances and series masters, not expanded occurrences. Takes OData query parameters.";
            }, {
                readonly name: "list_calendar_view";
                readonly request: "GET /v1.0/me/calendar/calendarView?startDateTime={startDateTime}&endDateTime={endDateTime}";
                readonly summary: "List the events, including occurrences of recurring ones, between two ISO 8601 times. A time with no offset is read as UTC.";
            }, {
                readonly name: "create_event";
                readonly request: "POST /v1.0/me/events";
                readonly summary: "Create an event in the default calendar. The body holds subject, body, start and end (each a dateTime and timeZone), location and attendees; answers 201 with the event.";
                readonly input: {
                    readonly subject: {
                        readonly type: "string";
                        readonly description: "The subject of the event.";
                    };
                    readonly body: {
                        readonly type: "object";
                        readonly description: "The body of the event.";
                    };
                    readonly start: {
                        readonly type: "object";
                        readonly description: "The start, as a dateTime and a timeZone.";
                    };
                    readonly end: {
                        readonly type: "object";
                        readonly description: "The end, as a dateTime and a timeZone.";
                    };
                    readonly location: {
                        readonly type: "object";
                        readonly description: "The location of the event.";
                    };
                    readonly attendees: {
                        readonly type: "array";
                        readonly description: "The attendees of the event.";
                    };
                };
            }, {
                readonly name: "update_event";
                readonly request: "PATCH /v1.0/me/events/{id}";
                readonly summary: "Change an event. The body holds only the properties to change, such as subject, start, end, attendees, location, body or showAs; answers 200 with the event.";
                readonly input: {
                    readonly subject: {
                        readonly type: "string";
                        readonly description: "The subject of the event.";
                    };
                    readonly body: {
                        readonly type: "object";
                        readonly description: "The body of the event.";
                    };
                    readonly start: {
                        readonly type: "object";
                        readonly description: "The start, as a dateTime and a timeZone.";
                    };
                    readonly end: {
                        readonly type: "object";
                        readonly description: "The end, as a dateTime and a timeZone.";
                    };
                    readonly location: {
                        readonly type: "object";
                        readonly description: "The location of the event.";
                    };
                    readonly attendees: {
                        readonly type: "array";
                        readonly description: "The attendees of the event.";
                    };
                    readonly showAs: {
                        readonly type: "string";
                        readonly description: "The status to show for the event.";
                    };
                };
            }];
        };
        readonly credentialLabels: {};
    };
    readonly paddle: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/PaddleHQ/paddle-openapi/main/v1/openapi.yaml";
            readonly document_operations: readonly ["get_api_root"];
            readonly base_url: "https://api.paddle.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /";
                readonly account: "{data.caller.account.name}";
            };
            readonly refused: readonly [{
                readonly status: 403;
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Paddle API key";
        };
    };
    readonly pagerduty: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/PagerDuty/api-schema/main/reference/REST/openapiv3.json";
            readonly document_operations: readonly ["listTags"];
            readonly base_url: "https://api.{host}";
            readonly headers: {
                readonly Accept: "application/vnd.pagerduty+json;version=2";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Token token={token}";
                };
            }, {
                readonly credential: "incident_read_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Token token={token}";
                };
            }];
            readonly check: {
                readonly request: "GET /abilities";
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
        readonly credentialLabels: {
            readonly api_key: "REST API key";
            readonly incident_read_key: "PagerDuty read-only account REST API key";
        };
    };
    readonly pandadoc: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region.api}/public/v1";
            readonly url: "https://developers.pandadoc.com/reference/details-current-member";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "API-Key {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /members/current";
                readonly account: "{user_id}";
                readonly response_fields: readonly ["user_id", "membership_id"];
            };
            readonly actions: readonly [{
                readonly name: "get_current_member";
                readonly request: "GET /members/current";
                readonly response_media_type: "application/json";
                readonly summary: "Read one profile for the API key owner, including member and user IDs, name, email, active workspace, role, license, account status, email verification, and timestamps.";
            }];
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
        readonly credentialLabels: {
            readonly api_key: "PandaDoc API key";
        };
    };
    readonly paperform: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://paperform.readme.io/reference/listforms";
            readonly base_url: "https://{region.api}/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /forms?limit=1&skip=0";
                readonly expect: {
                    readonly status: "ok";
                    readonly limit: 1;
                    readonly skip: 0;
                };
                readonly response_fields: readonly ["results.forms", "total", "has_more"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_form";
                readonly request: "GET /forms?limit=1&skip=0";
                readonly response_media_type: "application/json";
                readonly summary: "Read metadata for at most one form accessible to the key owner. The receipt can include ID, title, description, slugs, space ID, links, live status, tags, timestamps, account time zone, aggregate submission count, and pagination.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Paperform API region";
            readonly help: "Select your Paperform region. Australia and Europe are secondary Enterprise regions.";
            readonly choices: readonly [{
                readonly value: "global";
                readonly label: "Global";
                readonly hosts: {
                    readonly api: "api.paperform.co";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "au";
                readonly label: "Australia (Enterprise)";
                readonly hosts: {
                    readonly api: "api.au.paperform.co";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "Europe (Enterprise)";
                readonly hosts: {
                    readonly api: "api.eu.paperform.co";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentialLabels: {
            readonly api_key: "Paperform API access token";
        };
    };
    readonly parallel: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.parallel.ai/account/service/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "account_oauth";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /balance";
                readonly expect: {
                    readonly will_invoice: readonly [true, false];
                };
                readonly response_fields: readonly ["org_id", "credit_balance_cents", "pending_debit_balance_cents"];
                readonly account: "{org_id}";
            };
            readonly actions: readonly [{
                readonly name: "get_organization_balance";
                readonly request: "GET /balance";
                readonly summary: "Read the authenticated organization's ID, available and pending prepaid balances in cents, and whether it is invoiced.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly pardot: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://pi.pardot.com/api/v5";
            readonly headers: {
                readonly "Pardot-Business-Unit-Id": "{business_unit_id}";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /objects/campaigns/{campaign_id}?fields=id,name";
                readonly response_fields: readonly ["id", "name"];
            };
            readonly actions: readonly [{
                readonly name: "get_campaign";
                readonly request: "GET /objects/campaigns/{campaign_id}?fields=id,name";
                readonly summary: "Get the ID and name of the selected Account Engagement campaign.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "business_unit_id";
            readonly label: "Account Engagement business unit ID";
            readonly placeholder: "0Uv000000000001AAA";
            readonly pattern: "^[A-Za-z0-9]{18}$";
            readonly help: "Copy the business unit ID from Salesforce Setup in the intended production org.";
        }, {
            readonly id: "campaign_id";
            readonly label: "Account Engagement campaign ID";
            readonly placeholder: "123";
            readonly pattern: "^[0-9]{1,20}$";
            readonly help: "Enter the numeric campaign ID from the selected Account Engagement business unit.";
        }];
        readonly credentialLabels: {
            readonly access_token: "Salesforce OAuth access token";
        };
    };
    readonly patreon: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://www.patreon.com/api/oauth2/v2";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /identity";
                readonly account: "{data.id}";
                readonly response_fields: readonly ["data.id"];
            };
            readonly actions: readonly [{
                readonly name: "read_identity";
                readonly request: "GET /identity";
                readonly summary: "Read the identity of the current Patreon user.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly paypal: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/notifications_webhooks_v1.json";
            readonly more_descriptions: readonly ["https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/checkout_orders_v2.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/payments_payment_v2.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/shipping_shipment_tracking_v1.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/catalogs_products_v1.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/customer_disputes_v1.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/invoicing_v2.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/customer_partner_referrals_v2.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/payment-experience_web_experience_profiles_v1.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/vault_payment_tokens_v3.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/payments_payouts_batch_v1.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/billing_subscriptions_v1.json", "https://raw.githubusercontent.com/paypal/paypal-rest-api-specifications/main/openapi/reporting_transactions_v1.json"];
            readonly base_url: "https://api-m.paypal.com";
            readonly accepts: readonly [{
                readonly credential: "app";
            }];
            readonly check: {
                readonly request: "GET /v1/notifications/webhooks";
            };
        };
        readonly credentialLabels: {};
    };
    readonly pdfco: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.pdf.co/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "x-api-key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /account/credit/balance";
                readonly response_fields: readonly ["remainingCredits"];
            };
            readonly actions: readonly [{
                readonly name: "get_credit_balance";
                readonly request: "GET /account/credit/balance";
                readonly summary: "Read the remaining credits for the API key.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "API key";
        };
    };
    readonly pendo: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region.api}/api/v1";
            readonly accepts: readonly [{
                readonly credential: "integration_key";
                readonly send: {
                    readonly header: "x-pendo-integration-key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /segment/{segment_id}";
                readonly response_fields: readonly ["id", "name"];
            };
            readonly actions: readonly [{
                readonly name: "get_segment";
                readonly request: "GET /segment/{segment_id}";
                readonly summary: "Read the selected Pendo segment and its configuration.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Pendo environment";
            readonly help: "Choose the hostname you use to sign in to the Pendo subscription.";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "app.pendo.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "app.eu.pendo.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "us1";
                readonly label: "US1";
                readonly hosts: {
                    readonly api: "us1.app.pendo.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "jpn";
                readonly label: "Japan";
                readonly hosts: {
                    readonly api: "app.jpn.pendo.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "au";
                readonly label: "Australia";
                readonly hosts: {
                    readonly api: "app.au.pendo.io";
                };
                readonly surfaces: readonly ["api"];
            }];
        }, {
            readonly id: "segment_id";
            readonly label: "Segment ID";
            readonly placeholder: "fixture-segment";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Copy the ID of a shared segment from its Pendo URL.";
        }];
        readonly credentialLabels: {
            readonly integration_key: "Pendo read-only integration key";
        };
    };
    readonly "people-data-labs": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.peopledatalabs.com/v5";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "x-api-key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /company/clean?website=peopledatalabs.com";
                readonly response_fields: readonly ["id", "website"];
                readonly expect: {
                    readonly status: 200;
                    readonly website: "peopledatalabs.com";
                };
            };
        };
        readonly credentialLabels: {
            readonly api_key: "API key";
        };
    };
    readonly perplexity: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.perplexity.ai";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /orchestrator/v1/models";
                readonly response_type: "object";
                readonly response_fields: readonly ["data.0.id"];
                readonly expect: {
                    readonly object: "list";
                    readonly "data.0.object": "model";
                };
            };
            readonly actions: readonly [{
                readonly name: "search";
                readonly request: "POST /search";
                readonly summary: "Search the web. Successful requests incur Perplexity Search API charges.";
                readonly input: {
                    readonly query: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "Search query.";
                    };
                    readonly max_results: {
                        readonly type: "integer";
                        readonly enum: readonly [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
                        readonly description: "Maximum number of results. Defaults to ten.";
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Perplexity API key";
        };
    };
    readonly persona: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/persona-id/persona-openapi/main/2026-09-29/openapi-bundled.yaml";
            readonly document_base_url: "https://api.withpersona.com/api/v1";
            readonly document_operations: readonly ["retrieve_an_account_type"];
            readonly base_url: "https://api.withpersona.com";
            readonly headers: {
                readonly "Persona-Version": "2026-09-29";
                readonly "Key-Inflection": "kebab";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v1/api-keys";
            };
        };
        readonly credentialLabels: {
            readonly api_key: "Persona API key";
        };
    };
    readonly personio: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.personio.de/v2";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /persons?limit=1";
                readonly response_fields: readonly ["_data"];
            };
            readonly actions: readonly [{
                readonly name: "read_first_person";
                readonly request: "GET /persons?limit=1";
                readonly summary: "Read one person within the token's Personio permissions.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly phantombuster: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://hub.phantombuster.com/reference";
            readonly base_url: "https://api.phantombuster.com/api/v2";
            readonly accepts: readonly [{
                readonly credential: "workspace_key";
                readonly send: {
                    readonly header: "X-Phantombuster-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /orgs/fetch-resources";
                readonly response_fields: readonly ["agentCount", "dailyExecutionTime"];
            };
            readonly actions: readonly [{
                readonly name: "read_workspace_usage";
                readonly request: "GET /orgs/fetch-resources";
                readonly summary: "Read resource limits and usage for the connected workspace.";
            }];
        };
        readonly credentialLabels: {
            readonly workspace_key: "PhantomBuster workspace API key";
        };
    };
    readonly pinecone: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/pinecone-io/pinecone-api/refs/heads/main/2026-07/db_control_2026-07.oas.yaml";
            readonly document_operations: readonly ["list_indexes"];
            readonly base_url: "https://api.pinecone.io";
            readonly headers: {
                readonly "X-Pinecone-Api-Version": "2026-07";
            };
            readonly accepts: readonly [{
                readonly credential: "control_plane_key";
                readonly send: {
                    readonly header: "Api-Key";
                    readonly value: "{api_key}";
                };
            }];
            readonly check: {
                readonly request: "GET /indexes/{index_name}";
                readonly response_fields: readonly ["name", "host"];
            };
            readonly actions: readonly [{
                readonly name: "describe_index";
                readonly request: "GET /indexes/{index_name}";
                readonly summary: "Read the existing index's host and configuration.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "index_name";
            readonly label: "Existing index name";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,43}[a-z0-9])?$";
        }];
        readonly credentialLabels: {
            readonly control_plane_key: "Pinecone ControlPlaneViewer key";
        };
    };
    readonly pinterest: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.pinterest.com/v5";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /user_account";
                readonly account: "{username}";
                readonly response_fields: readonly ["username"];
            };
            readonly actions: readonly [{
                readonly name: "read_user_account";
                readonly request: "GET /user_account";
                readonly summary: "Read the profile associated with the current Pinterest access token.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly pipedrive: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://developers.pipedrive.com/docs/api/v1/openapi.yaml";
            readonly document_base_url: "https://{company}.pipedrive.com/api/v1";
            readonly document_operations: readonly ["getCurrentUser"];
            readonly base_url: "https://{company}.pipedrive.com";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "x-api-token";
                    readonly value: "{token}";
                };
            }, {
                readonly credential: "app";
            }];
            readonly check: {
                readonly request: "GET /api/v1/users/me";
            };
        };
        readonly settings: readonly [{
            readonly id: "company";
            readonly label: "Pipedrive company domain";
            readonly placeholder: "mycompany";
            readonly help: "The first part of your Pipedrive address. If the address is https://mycompany.pipedrive.com, enter mycompany.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly credentialLabels: {
            readonly api_token: "Pipedrive API token";
        };
    };
    readonly plaid: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://production.plaid.com";
            readonly accepts: readonly [{
                readonly credential: "client";
                readonly send: {
                    readonly header: "PLAID-SECRET";
                    readonly value: "{secret}";
                    readonly headers: {
                        readonly "PLAID-CLIENT-ID": "{client_id}";
                    };
                };
            }];
            readonly check: {
                readonly request: "POST /institutions/get";
                readonly body: {
                    readonly count: 1;
                    readonly offset: 0;
                    readonly country_codes: readonly ["US"];
                };
                readonly response_fields: readonly ["institutions", "request_id", "total"];
            };
        };
        readonly credentialLabels: {};
    };
    readonly plausible: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://plausible.io/docs/sites-api";
            readonly base_url: "https://plausible.io/api/v1";
            readonly accepts: readonly [{
                readonly credential: "sites_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /sites?limit=1";
                readonly response_fields: readonly ["sites", "meta.limit"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_site";
                readonly request: "GET /sites?limit=1";
                readonly summary: "Read the first accessible site domain and timezone with the page metadata.";
            }];
        };
        readonly credentialLabels: {
            readonly sites_key: "Plausible Sites API key";
        };
    };
    readonly plivo: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.plivo.com/v1";
            readonly accepts: readonly [{
                readonly credential: "account";
                readonly send: {
                    readonly basic: {
                        readonly username: "{auth_id}";
                        readonly password: "{token}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /Account/{auth_id}/";
                readonly account: "{auth_id}";
                readonly response_fields: readonly ["auth_id"];
            };
            readonly actions: readonly [{
                readonly name: "read_account";
                readonly request: "GET /Account/{auth_id}/";
                readonly summary: "Read details of the configured Plivo account.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "auth_id";
            readonly label: "Account Auth ID";
            readonly placeholder: "fixtureAccount";
            readonly pattern: "^[A-Za-z0-9]{1,64}$";
            readonly help: "Use the Auth ID used as the credential username.";
        }];
        readonly credentialLabels: {};
    };
    readonly podio: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.podio.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "OAuth2 {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /user/status";
                readonly account: "{user.user_id}";
            };
            readonly actions: readonly [{
                readonly name: "get_organization";
                readonly request: "GET /org/{org_id}";
                readonly summary: "Read metadata about the selected organization.";
                readonly input: {
                    readonly org_id: {
                        readonly type: "integer";
                        readonly required: true;
                        readonly description: "Podio organization ID.";
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Podio user access token";
        };
    };
    readonly polar: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://polar.sh/docs/openapi/2026-10.openapi.json";
            readonly document_operations: readonly ["organizations_list"];
            readonly base_url: "https://api.polar.sh";
            readonly headers: {
                readonly "Polar-Version": "2026-10";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/organizations/";
                readonly account: "{items.0.name}";
            };
        };
        readonly credentialLabels: {
            readonly access_token: "Organization access token";
        };
    };
    readonly posthog: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region}.posthog.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/users/@me/";
                readonly account: "{email}";
            };
            readonly actions: readonly [{
                readonly name: "get_current_user";
                readonly request: "GET /api/users/@me/";
                readonly summary: "Get the authenticated user (Retrieve users with @me as the uuid); needs the user:read scope.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "PostHog Cloud region";
            readonly placeholder: "us";
            readonly help: "Enter us for US Cloud (us.posthog.com) or eu for EU Cloud (eu.posthog.com). Self-hosted installations are not covered.";
            readonly pattern: "^(us|eu)$";
        }];
        readonly credentialLabels: {
            readonly api_key: "Personal API key";
        };
    };
    readonly postmark: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.postmarkapp.com";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "server_token";
                readonly send: {
                    readonly header: "X-Postmark-Server-Token";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /server";
                readonly account: "{Name}";
            };
            readonly actions: readonly [{
                readonly name: "get_server";
                readonly request: "GET /server";
                readonly summary: "Get the server the token belongs to, including its name.";
            }, {
                readonly name: "list_webhooks";
                readonly request: "GET /webhooks";
                readonly summary: "List the webhooks on the server.";
            }, {
                readonly name: "get_webhook";
                readonly request: "GET /webhooks/{Id}";
                readonly summary: "Get one webhook by its ID.";
            }, {
                readonly name: "create_webhook";
                readonly request: "POST /webhooks";
                readonly summary: "Create a webhook with a Url, optional MessageStream, HttpAuth, HttpHeaders and Triggers.";
                readonly input: {
                    readonly Url: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "Your webhook URL.";
                    };
                    readonly MessageStream: {
                        readonly type: "string";
                        readonly description: "The message stream the webhook is tied to; defaults to outbound if omitted.";
                    };
                    readonly HttpAuth: {
                        readonly type: "object";
                        readonly description: "Custom HTTP Auth username and password pair, as Username and Password.";
                    };
                    readonly HttpHeaders: {
                        readonly type: "array";
                        readonly description: "Custom HTTP header name and value pairs, each an object with Name and Value.";
                    };
                    readonly Triggers: {
                        readonly type: "object";
                        readonly description: "The events to enable. Open (Enabled, PostFirstOpenOnly), Click (Enabled), Delivery (Enabled), Bounce (Enabled, IncludeContent), SpamComplaint (Enabled, IncludeContent) and SubscriptionChange (Enabled).";
                    };
                    readonly Verify: {
                        readonly type: "boolean";
                        readonly description: "Defaults to true. If true, the endpoint is tested against each enabled event before saving; if false, the webhook is saved unverified and receives no events until verified.";
                    };
                };
            }, {
                readonly name: "edit_webhook";
                readonly request: "PUT /webhooks/{Id}";
                readonly summary: "Edit a webhook.";
                readonly input: {
                    readonly Url: {
                        readonly type: "string";
                        readonly description: "Your webhook URL.";
                    };
                    readonly HttpAuth: {
                        readonly type: "object";
                        readonly description: "Custom HTTP Auth username and password pair to add, as Username and Password.";
                    };
                    readonly HttpHeaders: {
                        readonly type: "array";
                        readonly description: "Custom HTTP header name and value pairs to add, each an object with Name and Value.";
                    };
                    readonly Triggers: {
                        readonly type: "object";
                        readonly description: "The events to change, using the same sub-objects as on create; triggers not given stay unchanged.";
                    };
                    readonly Verify: {
                        readonly type: "boolean";
                        readonly description: "Defaults to true. If true, the endpoint is tested against each enabled event before saving.";
                    };
                };
            }, {
                readonly name: "delete_webhook";
                readonly request: "DELETE /webhooks/{Id}";
                readonly summary: "Delete a webhook.";
                readonly input: {};
            }];
        };
        readonly credentialLabels: {
            readonly server_token: "Postmark server API token";
        };
    };
    readonly printful: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.printful.com/docs/";
            readonly base_url: "https://api.printful.com";
            readonly accepts: readonly [{
                readonly credential: "private_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /stores/{store_id}";
                readonly expect: {
                    readonly code: 200;
                };
                readonly response_fields: readonly ["result.id", "result.type", "result.name"];
            };
            readonly actions: readonly [{
                readonly name: "get_store";
                readonly request: "GET /stores/{store_id}";
                readonly summary: "Read the selected store's ID, type and name.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "store_id";
            readonly label: "Printful store ID";
            readonly help: "Enter the numeric ID of the Printful store authorized by the token.";
            readonly placeholder: "123";
            readonly pattern: "^[1-9][0-9]{0,19}$";
        }];
        readonly credentialLabels: {
            readonly private_token: "Printful private token";
        };
    };
    readonly productboard: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.productboard.com/reference/getnoteconfiguration";
            readonly base_url: "https://api.productboard.com/v2";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "workspace_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /notes/configurations/textNote";
                readonly expect: {
                    readonly "data.type": "textNote";
                };
                readonly response_fields: readonly ["data.fields"];
            };
            readonly actions: readonly [{
                readonly name: "get_text_note_configuration";
                readonly request: "GET /notes/configurations/textNote";
                readonly summary: "Read the selected workspace's field and validation metadata for text notes.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly credentialLabels: {
            readonly workspace_token: "Productboard workspace API token";
        };
    };
    readonly pushbullet: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.pushbullet.com/v2";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Access-Token";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /users/me";
                readonly account: "{iden}";
            };
            readonly actions: readonly [{
                readonly name: "list_channel_subscriptions";
                readonly request: "GET /subscriptions?active=true&limit=5";
                readonly summary: "Read up to five active channel subscriptions for the current user.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Pushbullet access token";
        };
    };
    readonly pushover: {
        readonly api: {
            readonly type: "actions";
            readonly body: "form";
            readonly url: "https://pushover.net/api";
        };
        readonly credentialLabels: {};
    };
    readonly qdrant: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/qdrant/qdrant/v1.20.3/docs/redoc/master/openapi.json";
            readonly document_operations: readonly ["collection_exists"];
            readonly base_url: "https://{cluster_host}";
            readonly accepts: readonly [{
                readonly credential: "database_key";
                readonly send: {
                    readonly header: "api-key";
                    readonly value: "{api_key}";
                };
            }];
            readonly check: {
                readonly request: "GET /collections/{collection_name}/exists";
                readonly expect: {
                    readonly status: "ok";
                    readonly "result.exists": true;
                };
            };
            readonly actions: readonly [{
                readonly name: "get_collection";
                readonly request: "GET /collections/{collection_name}";
                readonly summary: "Read configuration and health of the selected collection.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "cluster_host";
            readonly label: "Qdrant Managed Cloud cluster host";
            readonly placeholder: "example.us-east-1.aws.cloud.qdrant.io";
            readonly pattern: "^[a-z0-9-]+\\.[a-z0-9-]+\\.[a-z0-9-]+\\.cloud\\.qdrant\\.io$";
            readonly host: {
                readonly suffixes: readonly ["cloud.qdrant.io"];
            };
        }, {
            readonly id: "collection_name";
            readonly label: "Existing collection name";
        }];
        readonly credentialLabels: {
            readonly database_key: "Qdrant Cloud database read-only key";
        };
    };
    readonly quickbase: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region.api}/v1";
            readonly headers: {
                readonly "QB-Realm-Hostname": "{realm}.quickbase.{region}";
            };
            readonly accepts: readonly [{
                readonly credential: "user_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "QB-USER-TOKEN {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /tables/{table_id}?appId={app_id}";
                readonly response_fields: readonly ["id", "name"];
            };
            readonly actions: readonly [{
                readonly name: "get_table_metadata";
                readonly request: "GET /tables/{table_id}?appId={app_id}";
                readonly summary: "Read metadata for the configured table in the configured app.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Quickbase hosting instance";
            readonly choices: readonly [{
                readonly value: "com";
                readonly label: "United States (.com)";
                readonly hosts: {
                    readonly api: "api.quickbase.com";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu";
                readonly label: "European Union (.eu)";
                readonly hosts: {
                    readonly api: "api.quickbase.eu";
                };
                readonly surfaces: readonly ["api"];
            }];
        }, {
            readonly id: "realm";
            readonly label: "Quickbase realm name";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "For a realm such as example.quickbase.com, enter example and select the United States hosting instance.";
        }, {
            readonly id: "app_id";
            readonly label: "Quickbase app ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_]{0,127}$";
            readonly help: "Enter the app's DBID from the app URL.";
        }, {
            readonly id: "table_id";
            readonly label: "Quickbase table ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_]{0,127}$";
            readonly help: "Enter the table's DBID from the table URL.";
        }];
        readonly credentialLabels: {
            readonly user_token: "Quickbase user token";
        };
    };
    readonly quo: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.quo.com/docs/2026-03-30/organization/get-the-organization";
            readonly base_url: "https://api.quo.com";
            readonly headers: {
                readonly "Quo-Api-Version": "2026-03-30";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "{key}";
                };
            }];
            readonly check: {
                readonly request: "GET /organization";
                readonly account: "{data.id}";
                readonly response_fields: readonly ["data.id", "data.createdAt", "data.updatedAt"];
                readonly expect: {
                    readonly "data.subscriptionStatus": readonly ["active", "expired"];
                };
            };
            readonly actions: readonly [{
                readonly name: "get_organization";
                readonly request: "GET /organization";
                readonly summary: "Read the connected workspace ID, name, subscription status, and creation and update timestamps.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Quo workspace API key";
        };
    };
    readonly railway: {
        readonly api: {
            readonly type: "graphql";
            readonly base_url: "https://backboard.railway.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "POST /graphql/v2";
                readonly body: {
                    readonly query: "query { me { id } }";
                };
                readonly account: "{data.me.id}";
                readonly response_fields: readonly ["data.me.id"];
            };
        };
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly raindrop: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.raindrop.io";
            readonly accepts: readonly [{
                readonly credential: "test_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /rest/v1/user";
                readonly expect: {
                    readonly result: true;
                };
                readonly account: "{user._id}";
            };
            readonly actions: readonly [{
                readonly name: "list_recent_bookmarks";
                readonly request: "GET /rest/v1/raindrops/0?page=0&perpage=5&sort=-created";
                readonly summary: "List the five newest bookmarks across the connected library, excluding Trash.";
            }];
        };
        readonly credentialLabels: {
            readonly test_token: "Raindrop.io test token";
        };
    };
    readonly ramp: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.ramp.com/developer-api";
            readonly base_url: "https://{environment.api}/developer/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /business";
                readonly account: "{id}";
                readonly response_fields: readonly ["id"];
            };
        };
        readonly settings: readonly [{
            readonly id: "environment";
            readonly label: "Ramp API environment";
            readonly choices: readonly [{
                readonly value: "production";
                readonly label: "Production";
                readonly hosts: {
                    readonly api: "api.ramp.com";
                };
            }, {
                readonly value: "sandbox";
                readonly label: "Sandbox";
                readonly hosts: {
                    readonly api: "demo-api.ramp.com";
                };
            }];
            readonly help: "Select the API environment that issued your Ramp token.";
        }];
        readonly credentialLabels: {
            readonly access_token: "Ramp business bearer token";
        };
    };
    readonly razorpay: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.razorpay.com";
            readonly accepts: readonly [{
                readonly credential: "api_keys";
                readonly send: {
                    readonly basic: {
                        readonly username: "{key_id}";
                        readonly password: "{key_secret}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /v1/payments?count=1";
            };
            readonly actions: readonly [{
                readonly name: "list_payments";
                readonly request: "GET /v1/payments";
                readonly summary: "List payments, with optional from and to (Unix seconds), count (default 10, maximum 100) and skip.";
            }, {
                readonly name: "get_payment";
                readonly request: "GET /v1/payments/{id}";
                readonly summary: "Fetch one payment by its ID.";
            }, {
                readonly name: "list_orders";
                readonly request: "GET /v1/orders";
                readonly summary: "List orders, with optional authorized, receipt, from, to, count (default 10, maximum 100) and skip.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly "recall-ai": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.recall.ai/reference/billing_usage_retrieve";
            readonly base_url: "https://{region.api}/api/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "workspace_api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Token {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /billing/usage/?start={usage_date}T00:00:00Z&end={usage_date}T00:00:01Z";
                readonly response_fields: readonly ["bot_total"];
            };
            readonly actions: readonly [{
                readonly name: "get_daily_bot_usage";
                readonly request: "GET /billing/usage/?start={usage_date}T00:00:00Z&end={usage_date}T00:00:01Z";
                readonly summary: "Read total bot usage in seconds for the selected workspace and UTC date.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Recall.ai workspace region";
            readonly help: "Select the region that issued the API key. Recall.ai deployments have separate credentials and resources.";
            readonly choices: readonly [{
                readonly value: "us-east-1";
                readonly label: "US East";
                readonly hosts: {
                    readonly api: "us-east-1.recall.ai";
                };
            }, {
                readonly value: "us-west-2";
                readonly label: "US West";
                readonly hosts: {
                    readonly api: "us-west-2.recall.ai";
                };
            }, {
                readonly value: "eu-central-1";
                readonly label: "Europe (Frankfurt)";
                readonly hosts: {
                    readonly api: "eu-central-1.recall.ai";
                };
            }, {
                readonly value: "ap-northeast-1";
                readonly label: "Asia (Tokyo)";
                readonly hosts: {
                    readonly api: "ap-northeast-1.recall.ai";
                };
            }];
        }, {
            readonly id: "usage_date";
            readonly label: "Bot usage date";
            readonly pattern: "^[0-9]{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12][0-9]|3[01])$";
            readonly placeholder: "2026-12-01";
            readonly help: "Enter one calendar date in YYYY-MM-DD format. Recall.ai measures usage for this UTC day.";
        }];
        readonly credentialLabels: {
            readonly workspace_api_key: "Recall.ai workspace API key";
        };
    };
    readonly recurly: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://v3.recurly.com";
            readonly headers: {
                readonly Accept: "application/vnd.recurly.v2021-02-25+json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{token}";
                        readonly password: "";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /sites?limit=1";
                readonly expect: {
                    readonly object: "list";
                };
                readonly response_fields: readonly ["data"];
            };
        };
        readonly credentialLabels: {
            readonly api_key: "Recurly private API key";
        };
    };
    readonly reddit: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.reddit.com/dev/api/oauth";
        };
        readonly credentialLabels: {};
    };
    readonly render: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://api-docs.render.com/openapi/render-public-api-1.json";
            readonly document_base_url: "https://api.render.com/v1";
            readonly document_operations: readonly ["list_owners"];
            readonly base_url: "https://api.render.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/owners";
            };
        };
        readonly credentialLabels: {
            readonly api_key: "Render API key";
        };
    };
    readonly "reply-io": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.reply.io/v3";
            readonly url: "https://docs.reply.io/api-reference/user-account/get-current-user";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "personal_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /whoami";
                readonly response_fields: readonly ["userId", "username", "teamId"];
            };
            readonly actions: readonly [{
                readonly name: "get_current_user";
                readonly request: "GET /whoami";
                readonly response_media_type: "application/json";
                readonly summary: "Read the authenticated user's ID, username, team ID and name, and organization ID and name when available.";
            }];
        };
        readonly credentialLabels: {
            readonly personal_key: "Reply.io personal API key";
        };
    };
    readonly resend: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/resend/resend-openapi/main/resend.yaml";
            readonly document_operations: readonly ["domains_list"];
            readonly base_url: "https://api.resend.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly refused: readonly [{
                readonly status: 400;
            }];
            readonly check: {
                readonly request: "GET /domains";
            };
        };
        readonly credentialLabels: {
            readonly api_key: "Resend API key";
        };
    };
    readonly "retell-ai": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.retellai.com/api-references/get-voice";
            readonly base_url: "https://api.retellai.com";
            readonly accepts: readonly [{
                readonly credential: "private_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /get-voice/{voice_id}";
                readonly response_fields: readonly ["voice_id", "voice_name", "provider", "gender"];
            };
            readonly actions: readonly [{
                readonly name: "get_voice";
                readonly request: "GET /get-voice/{voice_id}";
                readonly summary: "Read metadata for one selected Retell voice, including its provider and any preview URL.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "voice_id";
            readonly label: "Retell voice ID";
            readonly help: "Enter the identifier of a voice available in your Retell account, such as retell-Cimo.";
            readonly placeholder: "retell-Cimo";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$";
        }];
        readonly credentialLabels: {
            readonly private_key: "Retell private API key";
        };
    };
    readonly retool: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{tenant}.retool.com/api/v2";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /users";
                readonly response_fields: readonly ["data"];
            };
            readonly actions: readonly [{
                readonly name: "list_users";
                readonly request: "GET /users";
                readonly summary: "List users visible to the Retool organization token.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "tenant";
            readonly label: "Retool organization";
            readonly placeholder: "fixture";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Use the organization subdomain from your retool.com address.";
        }];
        readonly credentialLabels: {
            readonly access_token: "Retool API token";
        };
    };
    readonly revenuecat: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.revenuecat.com/docs/api-v2/project";
            readonly base_url: "https://api.revenuecat.com/v2";
            readonly accepts: readonly [{
                readonly credential: "developer_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /projects?limit=1";
                readonly expect: {
                    readonly object: "list";
                };
                readonly response_fields: readonly ["items", "url"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_project";
                readonly request: "GET /projects?limit=1";
                readonly summary: "Read the first accessible project's ID, name, creation time and icon URLs.";
            }];
        };
        readonly credentialLabels: {
            readonly developer_key: "RevenueCat v2 developer API key";
        };
    };
    readonly ringcentral: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://platform.ringcentral.com";
            readonly accepts: readonly [{
                readonly credential: "ringex_oauth";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /restapi/v1.0/account/~/extension/~";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "list_one_extension_phone_number";
                readonly request: "GET /restapi/v1.0/account/~/extension/~/phone-number?page=1&perPage=1";
                readonly summary: "Read one available phone number for the current extension. The number may be shared by the company.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly rippling: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://rest.ripplingapis.com";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /companies/?limit=1";
                readonly response_fields: readonly ["results.0.id"];
                readonly account: "{results.0.id}";
            };
            readonly actions: readonly [{
                readonly name: "list_first_company";
                readonly request: "GET /companies/?limit=1";
                readonly summary: "Read at most one company record visible to this token without expanding legal entities.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly credentialLabels: {
            readonly api_token: "Rippling API token";
        };
    };
    readonly "rocket-chat": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "personal_access_token";
                readonly send: {
                    readonly header: "X-Auth-Token";
                    readonly value: "{token}";
                    readonly headers: {
                        readonly "X-User-Id": "{user_id}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /api/v1/me";
                readonly expect: {
                    readonly success: true;
                };
                readonly account: "{_id}";
            };
            readonly actions: readonly [{
                readonly name: "get_first_joined_channel";
                readonly request: "GET /api/v1/channels.list.joined?count=1";
                readonly summary: "Read one channel the signed-in user has joined.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Rocket.Chat workspace host";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentialLabels: {};
    };
    readonly rollbar: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.rollbar.com/reference/get-a-project";
            readonly base_url: "https://api.rollbar.com/api/1";
            readonly accepts: readonly [{
                readonly credential: "account_read";
                readonly send: {
                    readonly header: "X-Rollbar-Access-Token";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /project/{project_id}";
                readonly expect: {
                    readonly err: 0;
                };
                readonly response_fields: readonly ["result.id", "result.name"];
            };
        };
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Rollbar project ID";
            readonly help: "Enter the numeric ID of the project you want to check under the selected Rollbar account.";
            readonly placeholder: "123456";
            readonly pattern: "^[1-9][0-9]{0,9}$";
        }];
        readonly credentialLabels: {
            readonly account_read: "Rollbar Account Access Token";
        };
    };
    readonly rootly: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.rootly.com/api-reference/services/list-services";
            readonly base_url: "https://api.rootly.com/v1";
            readonly headers: {
                readonly Accept: "application/vnd.api+json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /services?page%5Bsize%5D=1";
                readonly response_fields: readonly ["data", "links", "meta"];
            };
        };
        readonly credentialLabels: {
            readonly api_key: "Rootly API key";
        };
    };
    readonly "sage-accounting": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.accounting.sage.com/v3.1";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /contact_allocations?items_per_page=1";
                readonly response_fields: readonly ["$items", "$total"];
            };
            readonly actions: readonly [{
                readonly name: "read_first_contact_allocation";
                readonly request: "GET /contact_allocations?items_per_page=1";
                readonly summary: "Read one allocation for the lead business of the Sage Accounting user.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly "sage-intacct": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.intacct.com/ia/api/v1";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /objects/company-config/sandbox/{sandbox_key}";
                readonly response_fields: readonly ["ia::result.key", "ia::meta.totalSuccess"];
                readonly expect: {
                    readonly "ia::meta.totalSuccess": 1;
                };
            };
            readonly actions: readonly [{
                readonly name: "get_sandbox";
                readonly request: "GET /objects/company-config/sandbox/{sandbox_key}";
                readonly summary: "Read the status and details of the configured Intacct sandbox.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "sandbox_key";
            readonly label: "Sandbox key";
            readonly placeholder: "10";
            readonly pattern: "^[0-9]{1,32}$";
            readonly help: "Use the system-assigned key of an existing Intacct sandbox.";
        }];
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly salesloft: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.salesloft.com/docs/api/me-index/";
            readonly base_url: "https://api.salesloft.com/v2";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /me";
                readonly response_fields: readonly ["data.id"];
            };
        };
        readonly credentialLabels: {
            readonly api_key: "Salesloft customer API key";
        };
    };
    readonly sanity: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{settings.project_id}.api.sanity.io";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v2025-02-19/hooks/projects/{project_id}";
            };
            readonly actions: readonly [{
                readonly name: "list_webhooks";
                readonly request: "GET /v2025-02-19/hooks/projects/{project_id}";
                readonly summary: "List all webhooks of the project.";
            }, {
                readonly name: "create_webhook";
                readonly request: "POST /v2025-02-19/hooks/projects/{project_id}";
                readonly summary: "Create a webhook. A document webhook takes type, name, url, dataset, apiVersion, rule.on (create, update, delete), and optionally description, rule.filter, rule.projection, httpMethod, includeDrafts, includeAllVersions, headers, secret.";
                readonly input: {
                    readonly type: {
                        readonly type: "string";
                        readonly description: "Must be 'document' for a document webhook; for a transaction webhook set it to 'transaction' or omit it.";
                    };
                    readonly name: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "Name of the webhook.";
                    };
                    readonly url: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The endpoint that receives the request. It must start with http:// or https:// and must not resolve to a private address.";
                    };
                    readonly dataset: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "A dataset name, or * for all datasets in the project.";
                    };
                    readonly description: {
                        readonly type: "string";
                        readonly description: "Helpful context for the webhook.";
                    };
                    readonly rule: {
                        readonly type: "object";
                        readonly description: "When the webhook fires: on (required array of create, update, delete), filter (a GROQ filter that determines which document changes trigger it), projection (a GROQ projection that defines the request payload; if empty, the whole changed document is sent).";
                    };
                    readonly apiVersion: {
                        readonly type: "string";
                        readonly description: "The API version for the GROQ filter and projection, in vYYYY-MM-DD or vX format; required for a document webhook.";
                    };
                    readonly httpMethod: {
                        readonly type: "string";
                        readonly description: "The HTTP method of the delivery; defaults to POST.";
                    };
                    readonly includeDrafts: {
                        readonly type: "boolean";
                        readonly description: "Triggers on draft document changes; defaults to false.";
                    };
                    readonly includeAllVersions: {
                        readonly type: "boolean";
                        readonly description: "Triggers on version document changes; defaults to false.";
                    };
                    readonly headers: {
                        readonly type: "object";
                        readonly description: "Extra HTTP headers to send, with a 2 kB total limit.";
                    };
                    readonly secret: {
                        readonly type: "string";
                        readonly description: "Hashed and included in request headers so receivers can verify the origin.";
                    };
                    readonly isDisabledByUser: {
                        readonly type: "boolean";
                        readonly description: "Disables the webhook so it won't trigger.";
                    };
                };
            }, {
                readonly name: "get_webhook";
                readonly request: "GET /v2025-02-19/hooks/projects/{project_id}/{id}";
                readonly summary: "Get one webhook by its ID.";
            }, {
                readonly name: "update_webhook";
                readonly request: "PATCH /v2025-02-19/hooks/projects/{project_id}/{id}";
                readonly summary: "Update a webhook.";
                readonly input: {
                    readonly name: {
                        readonly type: "string";
                        readonly description: "Name of the webhook.";
                    };
                    readonly url: {
                        readonly type: "string";
                        readonly description: "The endpoint that receives the request.";
                    };
                    readonly dataset: {
                        readonly type: "string";
                        readonly description: "A dataset name, or * for all datasets in the project.";
                    };
                    readonly description: {
                        readonly type: "string";
                        readonly description: "Helpful context for the webhook.";
                    };
                    readonly rule: {
                        readonly type: "object";
                        readonly description: "When the webhook fires: on (required within rule; array of create, update, delete), filter (a GROQ filter), projection (a GROQ projection).";
                    };
                    readonly apiVersion: {
                        readonly type: "string";
                        readonly description: "The API version for the GROQ filter and projection.";
                    };
                    readonly httpMethod: {
                        readonly type: "string";
                        readonly description: "The HTTP method of the delivery.";
                    };
                    readonly includeDrafts: {
                        readonly type: "boolean";
                        readonly description: "Triggers on draft document changes.";
                    };
                    readonly includeAllVersions: {
                        readonly type: "boolean";
                        readonly description: "Triggers on version document changes.";
                    };
                    readonly isDisabledByUser: {
                        readonly type: "boolean";
                        readonly description: "Disables the webhook so it won't trigger.";
                    };
                    readonly headers: {
                        readonly type: "object";
                        readonly description: "Extra HTTP headers to send.";
                    };
                    readonly secret: {
                        readonly type: "string";
                        readonly description: "The secret used to sign outgoing requests.";
                    };
                };
            }, {
                readonly name: "delete_webhook";
                readonly request: "DELETE /v2025-02-19/hooks/projects/{project_id}/{id}";
                readonly summary: "Delete a webhook by its ID.";
                readonly input: {};
            }, {
                readonly name: "list_webhook_attempts";
                readonly request: "GET /v2025-02-19/hooks/projects/{project_id}/{id}/attempts";
                readonly summary: "List the delivery attempts of a webhook.";
            }, {
                readonly name: "list_webhook_messages";
                readonly request: "GET /v2025-02-19/hooks/projects/{project_id}/{id}/messages";
                readonly summary: "List the messages queued or delivered by a webhook.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "Sanity project ID";
            readonly placeholder: "abc123xy";
            readonly help: "The ID of the Sanity project, shown in the project's settings at sanity.io/manage. Webhooks are created per project, at an address that starts with this ID.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly credentialLabels: {
            readonly token: "Sanity API token";
        };
    };
    readonly "sap-concur": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.concur.com/api-reference/common/locations/v5.localities.html";
        };
        readonly credentialLabels: {};
    };
    readonly "sap-s4hana": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://help.sap.com/docs/SAP_S4HANA_CLOUD/6b39bd1d0e5e4099a5b65d835c29c696/b52aac521dc0441aba00d65c859ad9c6.html";
        };
        readonly credentialLabels: {};
    };
    readonly "sap-successfactors": {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://help.sap.com/docs/successfactors-platform/sap-successfactors-api-reference-guide-odata-v2";
        };
        readonly credentialLabels: {};
    };
    readonly segment: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region.api}";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /";
                readonly account: "{data.workspace.name}";
            };
            readonly refused: readonly [{
                readonly status: 403;
            }];
            readonly actions: readonly [{
                readonly name: "get_workspace";
                readonly request: "GET /";
                readonly summary: "Get the workspace the token belongs to: data.workspace holds its id, name and slug. The token is scoped to one workspace, so no other is returned.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Region";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "US-based Workspaces";
                readonly hosts: {
                    readonly api: "api.segmentapis.com";
                };
                readonly surfaces: readonly ["api", "events"];
            }, {
                readonly value: "eu";
                readonly label: "EU-based Workspaces";
                readonly hosts: {
                    readonly api: "eu1.api.segmentapis.com";
                };
                readonly surfaces: readonly ["api", "events"];
            }];
        }];
        readonly credentialLabels: {
            readonly api_token: "Public API token";
        };
    };
    readonly semrush: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.semrush.com/api/v4/projects/position-tracking/api-reference/#get-management-campaign";
            readonly base_url: "https://api.semrush.com";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "v4_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Apikey {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /apis/v4/position-tracking/v1/seo/campaigns/{campaign_id}";
                readonly response_fields: readonly ["meta.campaign_id", "data.campaign.campaign_id", "data.campaign.tracking_url"];
                readonly expect: {
                    readonly "meta.success": true;
                    readonly "meta.status_code": 200;
                };
            };
            readonly actions: readonly [{
                readonly name: "get_position_tracking_campaign";
                readonly request: "GET /apis/v4/position-tracking/v1/seo/campaigns/{campaign_id}";
                readonly summary: "Read one existing campaign's target, business name, location, device, language, keyword count, notification setting, and dates. This read costs zero API units.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly settings: readonly [{
            readonly id: "campaign_id";
            readonly label: "Position Tracking campaign ID";
            readonly placeholder: "2132421_3214";
            readonly pattern: "^[0-9]{1,20}_[0-9]{1,20}$";
            readonly help: "Copy the numeric-underscore campaign ID of an existing Position Tracking campaign from Semrush List Project Campaigns.";
        }];
        readonly credentialLabels: {
            readonly v4_key: "Semrush v4 read-only API key";
        };
    };
    readonly sendgrid: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mail_v3.yaml";
            readonly more_descriptions: readonly ["https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_account_provisioning_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_alerts_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_api_keys_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_domain_authentication_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_email_activity_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_email_validation_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_enforced_tls_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_integrations_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_access_management_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_address_management_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_provisioning_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ip_warmup_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_ips_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_link_branding_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_logs_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mail_settings_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_contacts_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_custom_fields_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_designs_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_lists_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_segments_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_senders_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_singlesends_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_stats_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_mc_test_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_partner_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_recipients_data_erasure_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_reverse_dns_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_scheduled_sends_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_sso_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_stats_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_subusers_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_suppressions_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_teammates_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_templates_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_tracking_settings_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_user_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_verified_senders_v3.yaml", "https://raw.githubusercontent.com/twilio/sendgrid-oai/main/spec/yaml/tsg_webhooks_v3.yaml"];
            readonly base_url: "https://api.sendgrid.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v3/user/username";
                readonly name: "{username}";
            };
            readonly refused: readonly [{
                readonly status: 403;
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "SendGrid API key";
        };
    };
    readonly sendy: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://sendy.co/api";
        };
        readonly credentialLabels: {};
    };
    readonly sentry: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/getsentry/sentry-api-schema/main/openapi-derefed.json";
            readonly document_base_url: "https://sentry.io/api/0";
            readonly document_operations: readonly ["retrieveApiIndex"];
            readonly base_url: "https://sentry.io";
            readonly accepts: readonly [{
                readonly credential: "auth_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "app";
            }];
            readonly check: {
                readonly request: "GET /api/0/";
                readonly account: "{user.name}";
            };
        };
        readonly credentialLabels: {
            readonly auth_token: "Auth token";
        };
    };
    readonly serpapi: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://serpapi.com/locations-api";
            readonly base_url: "https://serpapi.com";
            readonly actions: readonly [{
                readonly name: "find_supported_location";
                readonly request: "GET /locations.json?q={location_query}&limit=1";
                readonly summary: "Read the highest-reach matching entry in SerpApi's public location catalog, including its canonical name when found.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "location_query";
            readonly label: "Location name";
            readonly placeholder: "Austin";
            readonly pattern: "^[^\\s\\x00-\\x1f\\x7f](?:[^\\x00-\\x1f\\x7f]{0,198}[^\\s\\x00-\\x1f\\x7f])?$";
            readonly help: "Enter a city or location name to look up in SerpApi's location catalog.";
        }];
        readonly credentialLabels: {};
    };
    readonly serper: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://serper.dev/playground";
        };
        readonly credentialLabels: {};
    };
    readonly servicenow: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "oauth_app";
            }, {
                readonly credential: "basic";
                readonly send: {
                    readonly basic: {
                        readonly username: "{username}";
                        readonly password: "{password}";
                    };
                };
            }];
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly check: {
                readonly request: "GET /api/now/table/sys_user?sysparm_limit=1";
                readonly account: "{result.0.sys_id}";
            };
            readonly actions: readonly [{
                readonly name: "list_users";
                readonly request: "GET /api/now/table/sys_user";
                readonly summary: "Retrieve multiple records from the sys_user table, the same table the connection check reads.";
                readonly input: {
                    readonly sysparm_query: {
                        readonly type: "string";
                        readonly description: "Encoded query used to filter the result set.";
                    };
                    readonly sysparm_fields: {
                        readonly type: "string";
                        readonly description: "Comma-separated list of fields to return in the response.";
                    };
                    readonly sysparm_limit: {
                        readonly type: "number";
                        readonly description: "Maximum number of records to return.";
                    };
                };
            }, {
                readonly name: "list_records";
                readonly request: "GET /api/now/table/{tableName}";
                readonly summary: "Retrieve multiple records from the named table.";
                readonly input: {
                    readonly sysparm_query: {
                        readonly type: "string";
                        readonly description: "Encoded query used to filter the result set.";
                    };
                    readonly sysparm_fields: {
                        readonly type: "string";
                        readonly description: "Comma-separated list of fields to return in the response.";
                    };
                    readonly sysparm_limit: {
                        readonly type: "number";
                        readonly description: "Maximum number of records to return.";
                    };
                    readonly sysparm_offset: {
                        readonly type: "number";
                        readonly description: "Starting record index for which to begin retrieving records. Use this value to paginate record retrieval.";
                    };
                    readonly sysparm_display_value: {
                        readonly type: "string";
                        readonly description: "Determines the type of data returned, either the actual values from the database or the display values of the fields.";
                        readonly enum: readonly ["true", "false", "all"];
                    };
                };
            }, {
                readonly name: "get_record";
                readonly request: "GET /api/now/table/{tableName}/{sys_id}";
                readonly summary: "Retrieve the record identified by the sys_id from the named table.";
                readonly input: {
                    readonly sysparm_fields: {
                        readonly type: "string";
                        readonly description: "Comma-separated list of fields to return in the response.";
                    };
                    readonly sysparm_display_value: {
                        readonly type: "string";
                        readonly description: "Determines the type of data returned, either the actual values from the database or the display values of the fields.";
                        readonly enum: readonly ["true", "false", "all"];
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Instance host";
            readonly placeholder: "myinstance.service-now.com";
            readonly help: "The host name of your ServiceNow instance, without https:// and without a path, such as myinstance.service-now.com or the custom domain you set up for it.";
            readonly host: {
                readonly owner_named: true;
                readonly suffixes: readonly ["service-now.com"];
            };
        }];
        readonly credentialLabels: {};
    };
    readonly seven: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/seven-io/api-schemes/master/json/openapi.json";
            readonly base_url: "https://gateway.seven.io/api";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Api-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /balance";
                readonly response_fields: readonly ["amount", "currency"];
            };
            readonly actions: readonly [{
                readonly name: "get_balance";
                readonly request: "GET /balance";
                readonly summary: "Read the amount and currency of the current account balance.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "seven balance API key";
        };
    };
    readonly shippo: {
        readonly api: {
            readonly type: "openapi";
            readonly url: "https://docs.goshippo.com/api-reference/overview";
            readonly description: "https://docs.goshippo.com/spec/shippoapi/public-api.yaml";
            readonly document_operations: readonly ["ListOrders"];
            readonly base_url: "https://api.goshippo.com";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "ShippoToken {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /carrier_accounts?results=1";
                readonly response_fields: readonly ["results"];
            };
            readonly actions: readonly [{
                readonly name: "list_carrier_accounts";
                readonly request: "GET /carrier_accounts?results=1";
                readonly summary: "List the first carrier account connected to the Shippo account.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly credentialLabels: {
            readonly api_token: "Shippo API token";
        };
    };
    readonly shipstation: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.shipstation.com/apis/openapi/carriers/list_carriers.md";
            readonly base_url: "https://api.shipstation.com/v2";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "API-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /carriers?page_size=1&include_extended_details=false";
                readonly response_fields: readonly ["carriers"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_carrier";
                readonly request: "GET /carriers?page_size=1&include_extended_details=false";
                readonly summary: "Read the first connected carrier without the extended package or option lists.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "ShipStation V2 API key";
        };
    };
    readonly shopify: {
        readonly api: {
            readonly type: "graphql";
            readonly url: "https://{shop}.myshopify.com/admin/api/2026-10/graphql.json";
            readonly base_url: "https://{shop}.myshopify.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "X-Shopify-Access-Token";
                    readonly value: "{token}";
                };
            }, {
                readonly credential: "app";
                readonly send: {
                    readonly header: "X-Shopify-Access-Token";
                    readonly value: "{access_token}";
                };
            }];
            readonly check: {
                readonly request: "POST /admin/api/2026-10/graphql.json";
                readonly body: {
                    readonly query: "{ shop { myshopifyDomain } }";
                };
                readonly account: "{data.shop.myshopifyDomain}";
            };
        };
        readonly settings: readonly [{
            readonly id: "shop";
            readonly label: "Store subdomain";
            readonly placeholder: "your-development-store";
            readonly help: "The first part of your store's myshopify.com address. If the address is your-development-store.myshopify.com, enter your-development-store.";
            readonly pattern: "^[a-zA-Z0-9][a-zA-Z0-9-]*$";
        }];
        readonly credentialLabels: {
            readonly access_token: "Admin API access token";
        };
    };
    readonly "short-io": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.short.io";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/domains?limit=1";
                readonly response_type: "array";
                readonly response_fields: readonly ["0.id", "0.hostname"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_domain";
                readonly request: "GET /api/domains?limit=1";
                readonly response_media_type: "application/json";
                readonly summary: "Read at most one domain visible to the account.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Short.io API credentials";
        };
    };
    readonly signnow: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.signnow.com/docs/user/operations/get-user-info.md";
            readonly base_url: "https://api.signnow.com";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "user_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /user";
                readonly response_fields: readonly ["id"];
                readonly account: "{id}";
            };
        };
        readonly credentialLabels: {
            readonly user_token: "SignNow OAuth access token";
        };
    };
    readonly slack: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/slackapi/slack-api-specs/master/web-api/slack_web_openapi_v2.json";
            readonly document_base_url: "https://slack.com/api";
            readonly document_operations: readonly ["conversations_list"];
            readonly document_omit_query_parameters: readonly ["token"];
            readonly base_url: "https://slack.com";
            readonly body: "form";
            readonly writes: readonly ["apps_permissions_request", "apps_permissions_users_request", "apps_uninstall", "auth_revoke", "dialog_open", "files_remote_share", "oauth_access", "oauth_token", "oauth_v2_access", "rtm_connect", "views_open", "views_publish", "views_push", "views_update", "workflows_stepCompleted", "workflows_stepFailed", "workflows_updateStep"];
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "bot_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "app";
            }];
            readonly refused: readonly [{
                readonly status: 200;
                readonly where: {
                    readonly ok: false;
                    readonly error: readonly ["invalid_auth", "token_expired", "token_revoked", "account_inactive", "not_authed"];
                };
            }];
            readonly check: {
                readonly request: "POST /api/auth.test";
                readonly expect: {
                    readonly ok: true;
                };
                readonly account: "{user} in {team}";
            };
            readonly actions: readonly [{
                readonly name: "send_message";
                readonly request: "POST /api/chat.postMessage";
                readonly summary: "Send a text message to a conversation.";
                readonly request_media_type: "application/json";
                readonly response_media_type: "application/json";
                readonly input: {
                    readonly channel: {
                        readonly type: "string";
                        readonly description: "Conversation ID.";
                        readonly required: true;
                    };
                    readonly text: {
                        readonly type: "string";
                        readonly description: "Message text.";
                        readonly required: true;
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly token: "Bot or user token";
            readonly bot_token: "Slack bot token";
        };
    };
    readonly smartlead: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://server.smartlead.ai/api/v1";
            readonly accepts: readonly [{
                readonly credential: "admin_api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /users/get-by-api-key";
                readonly expect: {
                    readonly success: true;
                };
                readonly account: "{data.id}";
                readonly response_fields: readonly ["data.id"];
            };
            readonly actions: readonly [{
                readonly name: "get_campaign";
                readonly request: "GET /campaigns/{campaign_id}";
                readonly summary: "Read one campaign's status, sending schedule, tracking settings, sending limits, stop conditions, and AI configuration by numeric campaign ID.";
                readonly response_media_type: "application/json";
                readonly input: {
                    readonly campaign_id: {
                        readonly type: "integer";
                        readonly required: true;
                        readonly description: "Numeric ID of one Smartlead campaign the key can read.";
                    };
                };
            }];
        };
        readonly credentialLabels: {
            readonly admin_api_key: "Smartlead admin API key";
        };
    };
    readonly smartsheet: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://developers.smartsheet.com/_bundle/api/smartsheet/openapi.yaml";
            readonly document_operations: readonly ["list_users"];
            readonly base_url: "https://api.smartsheet.com";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }, {
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /2.0/users/me";
            };
        };
        readonly credentialLabels: {
            readonly api_token: "Smartsheet API access token";
        };
    };
    readonly smartsuite: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.smartsuite.com/docs/solution-data/solutions/get-solution";
            readonly base_url: "https://app.smartsuite.com/api/v1";
            readonly headers: {
                readonly Accept: "application/json";
                readonly "ACCOUNT-ID": "{workspace_id}";
            };
            readonly accepts: readonly [{
                readonly credential: "workspace_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Token {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /solutions/{solution_id}/";
                readonly response_fields: readonly ["id", "name"];
            };
            readonly actions: readonly [{
                readonly name: "get_solution";
                readonly request: "GET /solutions/{solution_id}/";
                readonly summary: "Read details for the selected Solution in the specified workspace.";
            }];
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
        readonly credentialLabels: {
            readonly workspace_key: "SmartSuite API key";
        };
    };
    readonly "snapchat-ads": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.developers.snap.com/marketing-api/Ads-API/organizations";
            readonly base_url: "https://adsapi.snapchat.com/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "marketing_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /me/organizations";
                readonly response_fields: readonly ["organizations"];
                readonly expect: {
                    readonly request_status: "success";
                };
            };
            readonly actions: readonly [{
                readonly name: "list_organizations";
                readonly request: "GET /me/organizations";
                readonly summary: "List organizations the authorized Snapchat Marketing API user can access.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly credentialLabels: {
            readonly marketing_token: "Snapchat Marketing OAuth access token";
        };
    };
    readonly snowflake: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "pat";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly refused: readonly [{
                readonly status: 202;
            }];
            readonly check: {
                readonly request: "GET /api/v2/databases?showLimit=1";
                readonly response_type: "array";
            };
            readonly actions: readonly [{
                readonly name: "list_databases";
                readonly request: "GET /api/v2/databases?showLimit=1";
                readonly summary: "List at most one database visible to the active role.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Public Snowflake account hostname";
            readonly placeholder: "example-account.snowflakecomputing.com";
            readonly host: {
                readonly suffixes: readonly ["snowflakecomputing.com"];
            };
        }];
        readonly credentialLabels: {
            readonly pat: "Snowflake programmatic access token";
        };
    };
    readonly snyk: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.snyk.io/developer-tools/snyk-api/reference/users";
            readonly base_url: "https://{region.api}/rest";
            readonly headers: {
                readonly Accept: "application/vnd.api+json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "token {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /self?version=2024-06-10";
                readonly account: "{data.id}";
                readonly expect: {
                    readonly "data.type": "user";
                };
            };
            readonly actions: readonly [{
                readonly name: "get_current_user";
                readonly request: "GET /self?version=2024-06-10";
                readonly summary: "Read the currently authenticated user in the selected region.";
                readonly response_media_type: "application/vnd.api+json";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Snyk data region";
            readonly default: "us-01";
            readonly choices: readonly [{
                readonly value: "us-01";
                readonly label: "SNYK-US-01";
                readonly hosts: {
                    readonly api: "api.snyk.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "us-02";
                readonly label: "SNYK-US-02";
                readonly hosts: {
                    readonly api: "api.us.snyk.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "eu-01";
                readonly label: "SNYK-EU-01";
                readonly hosts: {
                    readonly api: "api.eu.snyk.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "au-01";
                readonly label: "SNYK-AU-01";
                readonly hosts: {
                    readonly api: "api.au.snyk.io";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentialLabels: {
            readonly api_token: "Snyk personal API token";
        };
    };
    readonly "sonarqube-cloud": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{region.api}";
            readonly url: "https://docs.sonarsource.com/sonarqube-cloud/appendices/web-api";
            readonly accepts: readonly [{
                readonly credential: "personal_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/user_tokens/search";
                readonly response_fields: readonly ["login", "userTokens"];
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "SonarQube Cloud region";
            readonly default: "eu";
            readonly choices: readonly [{
                readonly value: "eu";
                readonly label: "EU";
                readonly hosts: {
                    readonly api: "sonarcloud.io";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "us";
                readonly label: "US";
                readonly hosts: {
                    readonly api: "sonarqube.us";
                };
                readonly surfaces: readonly ["api"];
            }, {
                readonly value: "au";
                readonly label: "Australia";
                readonly hosts: {
                    readonly api: "sonarqube.au";
                };
                readonly surfaces: readonly ["api"];
            }];
        }];
        readonly credentialLabels: {
            readonly personal_token: "SonarQube Cloud personal access token";
        };
    };
    readonly sparkpost: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.sparkpost.com/api/account/";
            readonly base_url: "https://{region.api}/api/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "account_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /account";
                readonly account: "{results.customer_id}";
            };
            readonly actions: readonly [{
                readonly name: "get_account";
                readonly request: "GET /account";
                readonly summary: "Read the selected SparkPost account without requesting quota usage.";
                readonly response_media_type: "application/json";
            }];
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
        readonly credentialLabels: {
            readonly account_key: "SparkPost API key";
        };
    };
    readonly splunk: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://help.splunk.com/en/splunk-enterprise/leverage-rest-apis/rest-api-user-manual/10.4/rest-api-user-manual/basic-concepts-about-the-splunk-platform-rest-api";
            readonly base_url: "https://{management_host}:8089/services";
            readonly accepts: readonly [{
                readonly credential: "management_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /authentication/current-context?output_mode=json";
                readonly response_fields: readonly ["entry.0.content.username"];
                readonly account: "{entry.0.content.username}";
            };
            readonly actions: readonly [{
                readonly name: "list_one_saved_search";
                readonly request: "GET /saved/searches?count=1&offset=0&output_mode=json";
                readonly summary: "Read at most one saved-search configuration in the token user's default app context without dispatching a search.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "management_host";
            readonly label: "Splunk management hostname";
            readonly placeholder: "deployment.splunkcloud.com";
            readonly help: "Enter the hostname only. Use the Splunk Cloud Platform deployment hostname under splunkcloud.com or the owner-provided Splunk Enterprise management hostname. Both requests use HTTPS on port 8089.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentialLabels: {
            readonly management_token: "Splunk platform authentication token";
        };
    };
    readonly spotify: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.spotify.com/documentation/web-api/reference";
            readonly base_url: "https://api.spotify.com/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {access_token}";
                };
            }];
            readonly check: {
                readonly request: "GET /artists/{artist_id}";
                readonly expect: {
                    readonly type: "artist";
                };
            };
        };
        readonly settings: readonly [{
            readonly id: "artist_id";
            readonly label: "Spotify artist ID";
            readonly help: "The Spotify ID of a public artist to use for the credential check.";
        }];
        readonly credentialLabels: {};
    };
    readonly square: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/square/connect-api-specification/master/api.json";
            readonly document_operations: readonly ["ListLocations"];
            readonly base_url: "https://connect.squareup.com";
            readonly headers: {
                readonly "Square-Version": "2026-11-18";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "api_app";
            }];
            readonly check: {
                readonly request: "GET /v2/locations";
            };
        };
        readonly credentialLabels: {
            readonly access_token: "Personal access token";
        };
    };
    readonly squarespace: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.squarespace.com/commerce-apis/retrieve-basic-site-info";
            readonly base_url: "https://api.squarespace.com";
            readonly headers: {
                readonly Accept: "application/json";
                readonly "User-Agent": "{user_agent}";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "extension_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /1.0/authorization/website";
                readonly account: "{id}";
                readonly response_fields: readonly ["siteId"];
            };
            readonly actions: readonly [{
                readonly name: "get_authorized_website";
                readonly request: "GET /1.0/authorization/website";
                readonly summary: "Identify the one website that granted the credential.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "user_agent";
            readonly label: "Application user agent";
            readonly placeholder: "ExampleApp/1.0";
            readonly pattern: "^[!-~][ -~]{0,127}$";
            readonly help: "Send the application name and release version in the required User-Agent header.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Squarespace site API key";
            readonly extension_token: "Squarespace extension OAuth access token";
        };
    };
    readonly "stability-ai": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://prod-nlb.stability.ai/docs";
            readonly base_url: "https://api.stability.ai/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /user/account";
                readonly account: "{id}";
                readonly response_fields: readonly ["organizations"];
            };
            readonly actions: readonly [{
                readonly name: "get_current_account";
                readonly request: "GET /user/account";
                readonly summary: "Read the Stability account associated with the key without generating media.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Stability AI API key";
        };
    };
    readonly statuspage: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.statuspage.io/";
            readonly base_url: "https://api.statuspage.io/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "OAuth {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /pages/{page_id}";
                readonly account: "{id}";
                readonly response_fields: readonly ["name"];
            };
            readonly actions: readonly [{
                readonly name: "get_page";
                readonly request: "GET /pages/{page_id}";
                readonly summary: "Read the selected page's profile through the authorized management API.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly settings: readonly [{
            readonly id: "page_id";
            readonly label: "Statuspage page ID";
            readonly placeholder: "gytm4qzbx9t6";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly help: "Copy the page ID from API info in the Statuspage management interface.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Statuspage management API key";
        };
    };
    readonly storyblok: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.storyblok.com/docs/api/management/spaces/retrieve-a-single-space";
            readonly base_url: "https://{region.api}/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "personal_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /spaces/{space_id}";
                readonly account: "{space.id}";
            };
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Storyblok space region";
            readonly default: "eu";
            readonly choices: readonly [{
                readonly value: "eu";
                readonly label: "European Union";
                readonly hosts: {
                    readonly api: "mapi.storyblok.com";
                };
            }, {
                readonly value: "us";
                readonly label: "United States";
                readonly hosts: {
                    readonly api: "api-us.storyblok.com";
                };
            }, {
                readonly value: "ca";
                readonly label: "Canada";
                readonly hosts: {
                    readonly api: "api-ca.storyblok.com";
                };
            }, {
                readonly value: "ap";
                readonly label: "Australia";
                readonly hosts: {
                    readonly api: "api-ap.storyblok.com";
                };
            }, {
                readonly value: "cn";
                readonly label: "China";
                readonly hosts: {
                    readonly api: "app.storyblokchina.cn";
                };
            }];
        }, {
            readonly id: "space_id";
            readonly label: "Space ID";
            readonly placeholder: "288868932106293";
            readonly pattern: "^[1-9][0-9]{0,19}$";
            readonly help: "Copy the numeric ID of the Storyblok space in the selected region.";
        }];
        readonly credentialLabels: {
            readonly personal_token: "Storyblok personal access token";
        };
    };
    readonly strapi: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.strapi.io/cms/features/users-permissions/rest-api";
            readonly base_url: "https://{host}/api";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "user_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /users/me";
                readonly account: "{id}";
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
        readonly credentialLabels: {
            readonly user_token: "Strapi end-user JWT";
        };
    };
    readonly strava: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.strava.com/docs/reference/#api-Athletes-getLoggedInAthlete";
            readonly base_url: "https://www.strava.com/api/v3";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "athlete_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /athlete";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "get_authenticated_athlete";
                readonly request: "GET /athlete";
                readonly summary: "Read the authenticated athlete profile within the granted scopes.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly credentialLabels: {
            readonly athlete_token: "Strava athlete OAuth access token";
        };
    };
    readonly stripe: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/stripe/openapi/master/openapi/spec3.json";
            readonly document_operations: readonly ["GetBalance"];
            readonly base_url: "https://api.stripe.com";
            readonly body: "form";
            readonly reads: readonly ["PostInvoicesCreatePreview"];
            readonly accepts: readonly [{
                readonly credential: "agent_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }, {
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/account";
                readonly account: "{id}";
                readonly expect: {
                    readonly object: "account";
                };
            };
            readonly actions: readonly [{
                readonly name: "list_customers";
                readonly request: "GET /v1/customers";
                readonly summary: "List the first ten customers, newest first.";
            }, {
                readonly name: "get_customer";
                readonly request: "GET /v1/customers/{customer}";
                readonly summary: "Read the customer with the given ID.";
            }];
        };
        readonly credentialLabels: {
            readonly agent_key: "Agent API key";
            readonly api_key: "Restricted or secret API key";
        };
    };
    readonly stytch: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://stytch.com/docs/api-reference/consumer/api/users/get-user";
            readonly base_url: "https://{environment.api}/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "project_secret";
                readonly send: {
                    readonly basic: {
                        readonly username: "{project_id}";
                        readonly password: "{secret}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /users/{user_id}";
                readonly account: "{user_id}";
            };
        };
        readonly settings: readonly [{
            readonly id: "environment";
            readonly label: "Stytch project environment";
            readonly default: "test";
            readonly choices: readonly [{
                readonly value: "test";
                readonly label: "Test";
                readonly hosts: {
                    readonly api: "test.stytch.com";
                };
            }, {
                readonly value: "live";
                readonly label: "Live";
                readonly hosts: {
                    readonly api: "api.stytch.com";
                };
            }];
        }, {
            readonly id: "user_id";
            readonly label: "Consumer user ID";
            readonly placeholder: "user-test-00000000-0000-4000-8000-000000000000";
            readonly pattern: "^user-(test|live)-[A-Za-z0-9-]{8,80}$";
            readonly help: "Copy a Stytch Consumer user ID from the same project environment.";
        }];
        readonly credentialLabels: {};
    };
    readonly supabase: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://api.supabase.com/api/v1-json";
            readonly document_operations: readonly ["v1_get_profile"];
            readonly base_url: "https://api.supabase.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "own_app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {access_token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v1/organizations";
            };
        };
        readonly credentialLabels: {
            readonly access_token: "Personal access token";
        };
    };
    readonly surveymonkey: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{api_host}";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly check: {
                readonly request: "GET /v3/users/me";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "list_surveys";
                readonly request: "GET /v3/surveys?page=1&per_page=5";
                readonly summary: "List the first five surveys available to the signed-in account.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "api_host";
            readonly label: "SurveyMonkey API hostname";
            readonly default: "api.surveymonkey.com";
            readonly help: "Use your account's API hostname. The default is for US accounts.";
            readonly host: {
                readonly suffixes: readonly ["api.surveymonkey.com", "api.eu.surveymonkey.com", "api.surveymonkey.ca"];
            };
            readonly pattern: "^api\\.(?:surveymonkey\\.(?:com|ca)|eu\\.surveymonkey\\.com)$";
        }];
        readonly credentialLabels: {
            readonly access_token: "SurveyMonkey access token";
        };
    };
    readonly synthesia: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.synthesia.io/docs/video-api-reference/videos/list-videos";
            readonly base_url: "https://api.synthesia.io/v2";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /videos?limit=1";
                readonly response_fields: readonly ["videos"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_video";
                readonly request: "GET /videos?limit=1";
                readonly response_media_type: "application/json";
                readonly summary: "Read metadata for up to one accessible video.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Synthesia Video API key";
        };
    };
    readonly tableau: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_projects.htm";
            readonly base_url: "https://{host}/api/3.30";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "session_token";
                readonly send: {
                    readonly header: "X-Tableau-Auth";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /sites/{site_id}/projects?pageSize=1&pageNumber=1";
                readonly response_fields: readonly ["pagination", "projects"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_project";
                readonly request: "GET /sites/{site_id}/projects?pageSize=1&pageNumber=1";
                readonly response_media_type: "application/json";
                readonly summary: "Read up to one project available to the signed-in user.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Tableau Cloud pod";
            readonly placeholder: "prod-ca-a.online.tableau.com";
            readonly host: {
                readonly suffixes: readonly ["online.tableau.com"];
            };
            readonly help: "Enter the hostname of the Tableau Cloud pod where your site resides.";
        }, {
            readonly id: "site_id";
            readonly label: "Tableau site ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Use the site ID returned by the REST API sign-in response.";
        }];
        readonly credentialLabels: {
            readonly session_token: "Tableau REST session token";
        };
    };
    readonly tailscale: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://tailscale.com/api#tag/dns";
            readonly base_url: "https://api.tailscale.com/api/v2";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /tailnet/-/dns/nameservers";
                readonly response_fields: readonly ["dns"];
            };
            readonly actions: readonly [{
                readonly name: "list_nameservers";
                readonly request: "GET /tailnet/-/dns/nameservers";
                readonly response_media_type: "application/json";
                readonly summary: "Read global DNS nameservers in the token's tailnet.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Tailscale API access token";
        };
    };
    readonly tally: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://developers.tally.so/api-reference/openapi.json";
            readonly document_operations: readonly ["get_users_me"];
            readonly base_url: "https://api.tally.so";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /users/me";
                readonly account: "{fullName}";
            };
        };
        readonly credentialLabels: {
            readonly api_key: "API key";
        };
    };
    readonly tapfiliate: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.tapfiliate.com/1.6";
            readonly url: "https://developers.tapfiliate.com/";
            readonly accepts: readonly [{
                readonly credential: "advertiser_key";
                readonly send: {
                    readonly header: "X-Api-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /programs/{program_id}/";
                readonly response_fields: readonly ["id"];
            };
            readonly actions: readonly [{
                readonly name: "get_program";
                readonly request: "GET /programs/{program_id}/";
                readonly summary: "Read the configured Tapfiliate program, including archived status where applicable.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "program_id";
            readonly label: "Tapfiliate program ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$";
            readonly help: "Enter the program identifier from the URL of its dashboard page.";
        }];
        readonly credentialLabels: {
            readonly advertiser_key: "Tapfiliate advertiser API key";
        };
    };
    readonly tavily: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.tavily.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /usage";
                readonly response_fields: readonly ["key.usage", "account.current_plan"];
            };
            readonly actions: readonly [{
                readonly name: "get_api_usage";
                readonly request: "GET /usage";
                readonly summary: "Read current-cycle credits for the selected key and the account's plan and pay-as-you-go usage and limits, including endpoint-level counters.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Tavily API key";
        };
    };
    readonly teachable: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.teachable.com/reference/listcourses";
            readonly base_url: "https://developers.teachable.com/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "apiKey";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /courses?per=1";
                readonly response_fields: readonly ["courses", "meta"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_course";
                readonly request: "GET /courses?per=1";
                readonly response_media_type: "application/json";
                readonly summary: "Read metadata for up to one course in the school.";
            }];
        };
        readonly credentialLabels: {
            readonly api_key: "Teachable school API key";
        };
    };
    readonly teamwork: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://apidocs.teamwork.com/docs/teamwork/v3/people/get-projects-api-v3-me-json";
            readonly base_url: "https://{host}/projects/api/v3";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /me.json";
                readonly account: "{person.id}";
            };
            readonly actions: readonly [{
                readonly name: "get_current_person";
                readonly request: "GET /me.json";
                readonly response_media_type: "application/json";
                readonly summary: "Read the authenticated Teamwork user's profile and site settings.";
            }];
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
        readonly credentialLabels: {
            readonly access_token: "Teamwork API OAuth access token";
        };
    };
    readonly telegram: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.telegram.org";
            readonly body: "form";
            readonly accepts: readonly [{
                readonly credential: "bot_token";
                readonly send: {
                    readonly path: "/bot{token}";
                };
            }];
            readonly actions: readonly [{
                readonly name: "getMe";
                readonly request: "GET /getMe";
                readonly summary: "A simple method for testing your bot's authentication token. Returns the bot's own details.";
            }, {
                readonly name: "sendMessage";
                readonly request: "POST /sendMessage";
                readonly summary: "Sends a text message (1 to 4096 characters) to a chat, optionally into a forum topic (message_thread_id). Returns the sent message.";
                readonly input: {
                    readonly chat_id: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The chat to send to: its id, or a channel's @username.";
                    };
                    readonly text: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "Text of the message to be sent, 1 to 4096 characters.";
                    };
                    readonly message_thread_id: {
                        readonly type: "integer";
                        readonly description: "Unique identifier for the target message thread (topic) of a forum; for forum supergroups only.";
                    };
                };
            }, {
                readonly name: "getWebhookInfo";
                readonly request: "GET /getWebhookInfo";
                readonly summary: "Gets the current webhook status.";
            }];
            readonly check: {
                readonly request: "GET /getMe";
                readonly expect: {
                    readonly ok: true;
                };
                readonly account: "{result.username}";
            };
        };
        readonly credentialLabels: {
            readonly bot_token: "Bot token";
        };
    };
    readonly telnyx: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.telnyx.com/v2";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /messaging_profiles/{profile_id}";
                readonly account: "{data.id}";
            };
        };
        readonly settings: readonly [{
            readonly id: "profile_id";
            readonly label: "Messaging profile ID";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly pattern: "^[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$";
            readonly help: "Enter the ID of the messaging profile you manage.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Telnyx API v2 key";
        };
    };
    readonly temporal: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.temporal.io/cloud/namespaces";
            readonly base_url: "https://saas-api.tmprl.cloud";
            readonly headers: {
                readonly Accept: "application/json";
                readonly "temporal-cloud-api-version": "v0.27.0";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /cloud/namespaces/{namespace}";
                readonly account: "{namespace.namespace}";
            };
            readonly actions: readonly [{
                readonly name: "get_namespace";
                readonly request: "GET /cloud/namespaces/{namespace}";
                readonly response_media_type: "application/json";
                readonly summary: "Read metadata for the owner-selected Temporal Cloud namespace.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "namespace";
            readonly label: "Temporal Cloud namespace ID";
            readonly placeholder: "example.account";
            readonly pattern: "^[a-z0-9][a-z0-9-]{0,62}\\.[a-z0-9][a-z0-9-]{0,62}$";
            readonly help: "Copy the full namespace ID including the account suffix from Temporal Cloud.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Temporal Cloud API key";
        };
    };
    readonly thinkific: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.thinkific.com/api/api-documentation/";
            readonly base_url: "https://api.thinkific.com/api/public/v1";
            readonly headers: {
                readonly Accept: "application/json";
                readonly "X-Auth-Subdomain": "{subdomain}";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-Auth-API-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /courses?limit=1";
                readonly response_fields: readonly ["items", "meta"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_course";
                readonly request: "GET /courses?limit=1";
                readonly response_media_type: "application/json";
                readonly summary: "Read metadata for up to one course in the selected school.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Thinkific school subdomain";
            readonly placeholder: "example-school";
            readonly pattern: "^[a-z0-9][a-z0-9-]{0,62}$";
            readonly help: "Enter the school subdomain shown in the Thinkific API settings.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Thinkific school API key";
        };
    };
    readonly ticktick: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.ticktick.com/docs/openapi.md";
            readonly base_url: "https://api.ticktick.com/open/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /project/{project_id}";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "get_project";
                readonly request: "GET /project/{project_id}";
                readonly response_media_type: "application/json";
                readonly summary: "Read the configured project's metadata.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "project_id";
            readonly label: "TickTick project ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$";
            readonly placeholder: "6226ff9877acee87727f6bca";
            readonly help: "Copy the ID of the project the token may read.";
        }];
        readonly credentialLabels: {
            readonly access_token: "TickTick OAuth access token";
        };
    };
    readonly tiktok: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.tiktok.com/docs/en/tiktok-api-v2-get-user-info";
            readonly base_url: "https://open.tiktokapis.com";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v2/user/info/?fields=open_id";
                readonly expect: {
                    readonly "error.code": "ok";
                };
                readonly account: "{data.user.open_id}";
            };
            readonly actions: readonly [{
                readonly name: "get_authorized_user";
                readonly request: "GET /v2/user/info/?fields=open_id";
                readonly response_media_type: "application/json";
                readonly summary: "Read the consenting user's app-scoped ID.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "TikTok user access token";
        };
    };
    readonly todoist: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://developer.todoist.com/openapi.json";
            readonly document_operations: readonly ["user_info_api_v1_user_get"];
            readonly base_url: "https://api.todoist.com";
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
                readonly request: "GET /api/v1/user";
                readonly account: "{full_name}";
            };
        };
        readonly credentialLabels: {
            readonly token: "Personal API token";
        };
    };
    readonly "toggl-track": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.track.toggl.com/api/v9";
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly basic: {
                        readonly username: "{token}";
                        readonly password: "api_token";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /me?with_related_data=false";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "read_current_time_entry";
                readonly request: "GET /me/time_entries/current";
                readonly summary: "Read the authenticated user's single running time entry when one exists.";
            }];
        };
        readonly credentialLabels: {
            readonly api_token: "Toggl Track API token";
        };
    };
    readonly trello: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.trello.com";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "OAuth oauth_consumer_key=\"{key}\", oauth_token=\"{token}\"";
                };
            }];
            readonly check: {
                readonly request: "GET /1/members/me";
                readonly account: "{username}";
            };
            readonly actions: readonly [{
                readonly name: "get_me";
                readonly request: "GET /1/members/me";
                readonly summary: "Get the member the token belongs to.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly "trigger-dev": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://trigger.dev/docs/management/runs/list";
            readonly base_url: "https://api.trigger.dev";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "environment_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v1/runs?page[size]=10";
                readonly response_fields: readonly ["data", "pagination"];
            };
            readonly actions: readonly [{
                readonly name: "list_recent_runs";
                readonly request: "GET /api/v1/runs?page[size]=10";
                readonly response_media_type: "application/json";
                readonly summary: "Read the first page of up to ten recent runs in the selected environment.";
            }];
        };
        readonly credentialLabels: {
            readonly environment_key: "Trigger.dev environment key";
        };
    };
    readonly trustpilot: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.trustpilot.com/business-units-api";
            readonly base_url: "https://api.trustpilot.com/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "apikey";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /business-units/{business_unit_id}/categories";
                readonly response_fields: readonly ["categories"];
            };
            readonly actions: readonly [{
                readonly name: "get_business_categories";
                readonly request: "GET /business-units/{business_unit_id}/categories";
                readonly response_media_type: "application/json";
                readonly summary: "Read categories for the selected Trustpilot business unit.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "business_unit_id";
            readonly label: "Trustpilot business unit ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$";
            readonly placeholder: "4bf2b69100006400050ce5ee";
            readonly help: "Obtain the ID for the business unit using the documented domain lookup.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Trustpilot API key";
        };
    };
    readonly twilio: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/twilio/twilio-oai/main/spec/json/twilio_api_v2010.json";
            readonly document_operations: readonly ["ListAvailablePhoneNumberCountry"];
            readonly base_url: "https://api.twilio.com";
            readonly body: "form";
            readonly accepts: readonly [{
                readonly credential: "basic";
                readonly send: {
                    readonly basic: {
                        readonly username: "{sid}";
                        readonly password: "{secret}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /2010-04-01/Accounts.json";
            };
        };
        readonly settings: readonly [{
            readonly id: "account_sid";
            readonly label: "Account SID";
            readonly pattern: "^AC[0-9a-fA-F]{32}$";
            readonly placeholder: "AC00000000000000000000000000000000";
            readonly help: "Your account's SID, on the Twilio Console dashboard. Replies are sent as messages of this account.";
        }];
        readonly credentialLabels: {};
    };
    readonly twitch: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.twitch.tv";
            readonly accepts: readonly [{
                readonly credential: "app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {access_token}";
                    readonly headers: {
                        readonly "Client-Id": "{client_id}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /helix/eventsub/subscriptions";
            };
            readonly actions: readonly [{
                readonly name: "list_eventsub_subscriptions";
                readonly request: "GET /helix/eventsub/subscriptions";
                readonly summary: "List the EventSub webhook and conduit subscriptions the app created. Optional query parameters: status, type, user_id, subscription_id, conduit_id, after; only one filter may be used per request.";
            }, {
                readonly name: "create_eventsub_subscription";
                readonly request: "POST /helix/eventsub/subscriptions";
                readonly summary: "Create one EventSub subscription. The JSON body needs type, version, condition and transport (method webhook with callback and a secret of 10 to 100 ASCII characters); an app access token is required for the webhook transport.";
                readonly input: {
                    readonly type: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The subscription type to create.";
                    };
                    readonly version: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The version of the subscription type definition to use.";
                    };
                    readonly condition: {
                        readonly type: "object";
                        readonly required: true;
                        readonly description: "Parameter values specific to the subscription type.";
                    };
                    readonly transport: {
                        readonly type: "object";
                        readonly required: true;
                        readonly description: "Details for how Twitch sends notifications: method (required; one of webhook, websocket, conduit), callback (HTTPS URL on port 443, webhook only), secret (10 to 100 ASCII characters, webhook only), session_id (websocket only), conduit_id (conduit only).";
                    };
                    readonly is_batching_enabled: {
                        readonly type: "boolean";
                        readonly description: "Must be true for drop.entitlement.grant and false or omitted for other types.";
                    };
                };
            }, {
                readonly name: "delete_eventsub_subscription";
                readonly request: "DELETE /helix/eventsub/subscriptions";
                readonly summary: "Delete an EventSub subscription; the required query parameter id names it.";
                readonly input: {
                    readonly id: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The ID of the subscription to delete.";
                        readonly in: "query";
                    };
                };
            }];
        };
        readonly credentialLabels: {};
    };
    readonly typeform: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.typeform.com";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly refused: readonly [{
                readonly status: 403;
                readonly where: {
                    readonly code: "AUTHENTICATION_FAILED";
                };
            }];
            readonly check: {
                readonly request: "GET /forms";
            };
        };
        readonly credentialLabels: {
            readonly token: "Typeform personal access token";
        };
    };
    readonly typesense: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://typesense.org/docs/latest/api/collections.html#retrieve-a-collection";
            readonly base_url: "https://{host}";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-TYPESENSE-API-KEY";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /collections/{collection}";
                readonly response_fields: readonly ["name", "num_documents"];
            };
            readonly actions: readonly [{
                readonly name: "get_collection";
                readonly request: "GET /collections/{collection}";
                readonly response_media_type: "application/json";
                readonly summary: "Read the selected collection's schema and metadata.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Typesense Cloud nearest-node hostname";
            readonly placeholder: "example.a1.typesense.net";
            readonly host: {
                readonly suffixes: readonly ["a1.typesense.net"];
            };
            readonly help: "Copy the HTTPS nearest-node hostname from the Typesense Cloud cluster.";
        }, {
            readonly id: "collection";
            readonly label: "Collection name";
            readonly placeholder: "products";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$";
            readonly help: "Enter the name of the one collection the API key is allowed to read.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Typesense collection API key";
        };
    };
    readonly unbounce: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.unbounce.com/api_reference/";
            readonly base_url: "https://api.unbounce.com";
            readonly headers: {
                readonly Accept: "application/vnd.unbounce.api.v0.4+json";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /users/self";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "get_current_user";
                readonly request: "GET /users/self";
                readonly response_media_type: "application/vnd.unbounce.api.v0.4+json";
                readonly summary: "Read the authenticated Unbounce user's profile.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Unbounce OAuth access token";
        };
    };
    readonly upstash: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{endpoint}";
            readonly url: "https://upstash.com/docs/redis/features/restapi";
            readonly accepts: readonly [{
                readonly credential: "rest_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /ping";
                readonly expect: {
                    readonly result: "PONG";
                };
            };
            readonly actions: readonly [{
                readonly name: "ping";
                readonly request: "GET /ping";
                readonly response_media_type: "application/json";
                readonly summary: "Check the connection to this Redis database and return PONG.";
            }];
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
        readonly credentialLabels: {
            readonly rest_token: "Upstash Redis REST token";
        };
    };
    readonly uptimerobot: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.uptimerobot.com/v3";
            readonly accepts: readonly [{
                readonly credential: "read_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /tags?limit=1";
            };
            readonly actions: readonly [{
                readonly name: "get_monitor_uptime";
                readonly request: "GET /monitors/{monitor_id}/stats/uptime";
                readonly summary: "Read one monitor's uptime statistics for the last 24 hours.";
            }];
        };
        readonly credentialLabels: {
            readonly read_key: "UptimeRobot read-only API key";
        };
    };
    readonly vanta: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.vanta.com/api-reference/controls/list-controls";
            readonly base_url: "https://{region.api}/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /controls?pageSize=1";
                readonly expect: {
                    readonly "results.pageInfo.hasNextPage": readonly [false, true];
                };
                readonly response_fields: readonly ["results.data", "results.totalCount"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_control";
                readonly request: "GET /controls?pageSize=1";
                readonly response_media_type: "application/json";
                readonly summary: "Read the first page of at most one Vanta control.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "region";
            readonly label: "Vanta region";
            readonly default: "us";
            readonly choices: readonly [{
                readonly value: "us";
                readonly label: "United States";
                readonly hosts: {
                    readonly api: "api.vanta.com";
                };
            }, {
                readonly value: "eu";
                readonly label: "European Union";
                readonly hosts: {
                    readonly api: "api.eu.vanta.com";
                };
            }, {
                readonly value: "au";
                readonly label: "Australia";
                readonly hosts: {
                    readonly api: "api.aus.vanta.com";
                };
            }, {
                readonly value: "gov";
                readonly label: "Government cloud";
                readonly hosts: {
                    readonly api: "api.vanta-gov.com";
                };
            }];
        }];
        readonly credentialLabels: {
            readonly access_token: "Vanta OAuth access token";
        };
    };
    readonly vapi: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.vapi.ai/api-reference/assistants/get";
            readonly base_url: "https://api.vapi.ai";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /assistant/{assistant_id}";
                readonly response_fields: readonly ["id"];
                readonly account: "{orgId}";
            };
            readonly actions: readonly [{
                readonly name: "get_assistant";
                readonly request: "GET /assistant/{assistant_id}";
                readonly response_media_type: "application/json";
                readonly summary: "Read the configuration of the selected assistant.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "assistant_id";
            readonly label: "Vapi assistant ID";
            readonly pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$";
            readonly placeholder: "00000000-0000-4000-8000-000000000000";
            readonly help: "Copy the assistant ID from the Vapi Dashboard.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Vapi private API key";
        };
    };
    readonly vercel: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://vercel.com/openapi.json";
            readonly document_operations: readonly ["getDeployments"];
            readonly base_url: "https://api.vercel.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly refused: readonly [{
                readonly status: 403;
                readonly where: {
                    readonly "error.invalidToken": true;
                };
            }];
            readonly check: {
                readonly request: "GET /v7/deployments?limit=1";
            };
        };
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly vero: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.getvero.com/api/v2";
            readonly accepts: readonly [{
                readonly credential: "campaigns_api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {key}";
                };
            }];
            readonly check: {
                readonly request: "GET /broadcasts?limit=1";
                readonly expect: {
                    readonly has_more: readonly [true, false];
                };
                readonly response_fields: readonly ["data"];
            };
            readonly actions: readonly [{
                readonly name: "get_broadcast";
                readonly request: "GET /broadcasts/{id}";
                readonly response_media_type: "application/json";
                readonly input: {
                    readonly id: {
                        readonly type: "integer";
                        readonly required: true;
                        readonly description: "The numeric ID of the broadcast.";
                    };
                };
                readonly summary: "Read one Vero broadcast's metadata by ID.";
            }];
        };
        readonly credentialLabels: {
            readonly campaigns_api_key: "Vero Campaigns API key";
        };
    };
    readonly viber: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://chatapi.viber.com/pa";
            readonly accepts: readonly [{
                readonly credential: "bot_token";
                readonly send: {
                    readonly header: "X-Viber-Auth-Token";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "POST /get_account_info";
                readonly body: {};
                readonly account: "{id}";
                readonly response_fields: readonly ["id"];
                readonly expect: {
                    readonly status: 0;
                };
            };
        };
        readonly credentialLabels: {
            readonly bot_token: "Bot token";
        };
    };
    readonly vimeo: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.vimeo.com/api/reference/";
            readonly base_url: "https://api.vimeo.com";
            readonly headers: {
                readonly Accept: "application/vnd.vimeo.user+json;version=3.4";
            };
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /me?fields=uri";
                readonly account: "{uri}";
            };
            readonly actions: readonly [{
                readonly name: "get_authorized_user";
                readonly request: "GET /me?fields=uri";
                readonly summary: "Read the authenticated member's Vimeo user URI.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Vimeo authenticated access token";
        };
    };
    readonly vonage: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://rest.nexmo.com";
            readonly accepts: readonly [{
                readonly credential: "account";
                readonly send: {
                    readonly basic: {
                        readonly username: "{api_key}";
                        readonly password: "{api_secret}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /account/get-balance";
                readonly response_fields: readonly ["value", "autoReload"];
            };
            readonly actions: readonly [{
                readonly name: "get_balance";
                readonly request: "GET /account/get-balance";
                readonly summary: "Read the account balance and auto-reload setting.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly vtex: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developers.vtex.com/docs/api-reference/catalog-api#product";
            readonly base_url: "https://{store}.vtexcommercestable.com.br";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "app_key_pair";
                readonly send: {
                    readonly header: "X-VTEX-API-AppToken";
                    readonly value: "{app_token}";
                    readonly headers: {
                        readonly "X-VTEX-API-AppKey": "{app_key}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /api/catalog/pvt/product/{product_id}";
                readonly response_fields: readonly ["Id", "Name"];
            };
            readonly actions: readonly [{
                readonly name: "get_product";
                readonly request: "GET /api/catalog/pvt/product/{product_id}";
                readonly response_media_type: "application/json";
                readonly summary: "Read one product in the selected account's private catalog.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "store";
            readonly label: "VTEX account name";
            readonly placeholder: "example";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Enter the account name from the production VTEX hostname.";
        }, {
            readonly id: "product_id";
            readonly label: "Catalog product ID";
            readonly placeholder: "42";
            readonly pattern: "^[1-9][0-9]{0,9}$";
            readonly help: "Enter an existing product ID readable by the application key.";
        }];
        readonly credentialLabels: {};
    };
    readonly wave: {
        readonly api: {
            readonly type: "graphql";
            readonly url: "https://developer.waveapps.com/hc/en-us/articles/50682329964564-4-Making-API-calls";
            readonly base_url: "https://gql.waveapps.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "POST /graphql/public";
                readonly body: {
                    readonly query: "query { businesses(page: 1, pageSize: 1) { edges { node { id } } } }";
                };
                readonly account: "{data.businesses.edges.0.node.id}";
            };
        };
        readonly credentialLabels: {
            readonly access_token: "Wave access token";
        };
    };
    readonly wealthbox: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://dev.wealthbox.com/";
        };
        readonly credentialLabels: {};
    };
    readonly weaviate: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.weaviate.io/weaviate/api/rest";
            readonly base_url: "https://{host}/v1";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /schema/{collection}";
                readonly response_fields: readonly ["class", "properties"];
            };
            readonly actions: readonly [{
                readonly name: "get_collection";
                readonly request: "GET /schema/{collection}";
                readonly response_media_type: "application/json";
                readonly summary: "Read the selected collection definition from Weaviate Cloud.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Weaviate Cloud REST hostname";
            readonly placeholder: "example.weaviate.cloud";
            readonly host: {
                readonly suffixes: readonly ["weaviate.cloud"];
            };
            readonly help: "Copy the REST hostname from the Weaviate Cloud console.";
        }, {
            readonly id: "collection";
            readonly label: "Collection name";
            readonly placeholder: "Products";
            readonly pattern: "^[A-Z][A-Za-z0-9_]{0,127}$";
            readonly help: "Enter a collection whose definition the API key can read.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Weaviate Cloud API key";
        };
    };
    readonly webex: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://developer.webex.com/messaging/docs/api/v1/people";
            readonly base_url: "https://webexapis.com/v1";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /people/me";
                readonly account: "{id}";
            };
            readonly actions: readonly [{
                readonly name: "get_my_profile";
                readonly request: "GET /people/me";
                readonly summary: "Read the signed-in Webex user's profile.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Webex REST bearer token";
        };
    };
    readonly webflow: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://raw.githubusercontent.com/webflow/openapi-spec/main/openapi/v2.yml";
            readonly document_operations: readonly ["list_sites"];
            readonly base_url: "https://api.webflow.com";
            readonly accepts: readonly [{
                readonly credential: "token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }, {
                readonly credential: "app";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /v2/sites";
            };
        };
        readonly credentialLabels: {
            readonly token: "Site token or workspace token";
        };
    };
    readonly wechat: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://pay.wechatpay.cn/doc/v3/partner/4012715700";
        };
        readonly credentialLabels: {};
    };
    readonly whatsapp: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://graph.facebook.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly actions: readonly [{
                readonly name: "get_phone_number";
                readonly request: "GET /v27.0/{phone_number_id}";
                readonly summary: "Gets the business phone number's display number, verified name and quality rating.";
            }];
            readonly check: {
                readonly request: "GET /v27.0/{phone_number_id}";
                readonly account: "{verified_name} ({display_phone_number})";
            };
        };
        readonly settings: readonly [{
            readonly id: "phone_number_id";
            readonly label: "Phone number ID";
            readonly pattern: "^[0-9]+$";
            readonly placeholder: "106540352242922";
            readonly help: "The business phone number's ID, shown in the Meta App Dashboard under WhatsApp, API Setup. It is not the phone number itself.";
        }];
        readonly credentialLabels: {
            readonly access_token: "System user access token";
        };
    };
    readonly wikipedia: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://en.wikipedia.org/w/rest.php/v1";
            readonly headers: {
                readonly Accept: "application/json";
                readonly "User-Agent": "{client_name}/1.0 ({contact_url})";
            };
            readonly actions: readonly [{
                readonly name: "read_page_metadata";
                readonly request: "GET /page/{title}/bare";
                readonly summary: "Read one public English Wikipedia page's title, latest revision, license, and HTML link. The response contains metadata without the article text.";
                readonly input: {
                    readonly title: {
                        readonly type: "string";
                        readonly in: "path";
                        readonly required: true;
                        readonly description: "Enter the normalized Wikipedia page title without a slash.";
                    };
                };
                readonly response_media_type: "application/json";
            }];
        };
        readonly settings: readonly [{
            readonly id: "client_name";
            readonly label: "Wikimedia client name";
            readonly placeholder: "MetadataReader";
            readonly pattern: "^[A-Za-z][A-Za-z0-9._-]{1,47}$";
            readonly help: "Enter a name that identifies the application making requests.";
        }, {
            readonly id: "contact_url";
            readonly label: "Wikimedia operator contact URL";
            readonly placeholder: "https://example.com/contact";
            readonly pattern: "^https://[a-zA-Z0-9][a-zA-Z0-9.-]{0,252}(?:/[a-zA-Z0-9./_~%+-]{0,160})?$";
            readonly help: "Give a public HTTPS page where Wikimedia can contact the client operator.";
        }];
        readonly credentialLabels: {};
    };
    readonly wise: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.wise.com/api-reference/2026q3/profile/profileget";
            readonly base_url: "https://api.wise.com/2026Q3";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "personal_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /profiles/{profile_id}";
                readonly account: "{id}";
                readonly response_fields: readonly ["type"];
            };
            readonly actions: readonly [{
                readonly name: "get_profile";
                readonly request: "GET /profiles/{profile_id}";
                readonly response_media_type: "application/json";
                readonly summary: "Read the configured Wise profile using its authorized token.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "profile_id";
            readonly label: "Wise profile ID";
            readonly placeholder: "1234";
            readonly pattern: "^[1-9][0-9]{0,18}$";
            readonly help: "Enter the numeric ID of an authorized Wise profile.";
        }];
        readonly credentialLabels: {
            readonly personal_token: "Wise personal API token";
        };
    };
    readonly wistia: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://docs.wistia.com/reference/getaccountdetails";
            readonly base_url: "https://api.wistia.com/modern";
            readonly headers: {
                readonly Accept: "application/json";
                readonly "X-Wistia-API-Version": "2026-11";
            };
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /account";
                readonly account: "{id}";
                readonly response_fields: readonly ["name"];
            };
            readonly actions: readonly [{
                readonly name: "get_current_account";
                readonly request: "GET /account";
                readonly response_media_type: "application/json";
                readonly summary: "Read the authorized Wistia account's name, URL, and media counts.";
            }];
        };
        readonly credentialLabels: {
            readonly api_token: "Wistia Data API token";
        };
    };
    readonly wix: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://www.wixapis.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /site-properties/v4/properties?fields.paths=locale";
                readonly response_fields: readonly ["version", "properties.locale.languageCode"];
            };
            readonly actions: readonly [{
                readonly name: "get_site_locale";
                readonly request: "GET /site-properties/v4/properties?fields.paths=locale";
                readonly summary: "Read the Wix site's language and country settings.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly wiz: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://docs.wiz.io/docs/set-up-wiz-mcp-server";
        };
        readonly credentialLabels: {};
    };
    readonly woocommerce: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "read_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{consumer_key}";
                        readonly password: "{consumer_secret}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /wp-json/wc/v3/products?per_page=1&status=publish&_fields=id";
            };
            readonly actions: readonly [{
                readonly name: "list_published_products";
                readonly request: "GET /wp-json/wc/v3/products?per_page=10&status=publish";
                readonly summary: "List up to ten published products in this store.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "WooCommerce store hostname";
            readonly placeholder: "store.example.com";
            readonly help: "Use a store serving /wp-json at the site root. Select a WordPress permalink structure other than Plain.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentialLabels: {};
    };
    readonly "wordpress-site": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{host}";
            readonly accepts: readonly [{
                readonly credential: "application_password";
                readonly send: {
                    readonly basic: {
                        readonly username: "{username}";
                        readonly password: "{password}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /wp-json/wp/v2/users/me";
                readonly account: "{name}";
            };
        };
        readonly settings: readonly [{
            readonly id: "host";
            readonly label: "Site host";
            readonly placeholder: "example.com";
            readonly help: "The host name of your WordPress site, without https:// and without a path.";
            readonly host: {
                readonly owner_named: true;
            };
        }];
        readonly credentialLabels: {};
    };
    readonly wordpress: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://public-api.wordpress.com";
            readonly accepts: readonly [{
                readonly credential: "app";
            }];
            readonly check: {
                readonly request: "GET /rest/v1.1/me";
            };
        };
        readonly credentialLabels: {};
    };
    readonly workable: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://workable.readme.io/reference/jobs";
            readonly base_url: "https://{subdomain}.workable.com/spi/v3";
            readonly accepts: readonly [{
                readonly credential: "spi_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /jobs?state=published&limit=1";
                readonly response_fields: readonly ["jobs"];
            };
            readonly actions: readonly [{
                readonly name: "get_job";
                readonly request: "GET /jobs/{shortcode}";
                readonly summary: "Read one job visible to the access token by its system-generated shortcode.";
                readonly input: {
                    readonly shortcode: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "System-generated job shortcode from Workable, such as AE84C38EE2.";
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Workable account subdomain";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Enter the account label before .workable.com without the scheme, domain, or path.";
        }];
        readonly credentialLabels: {
            readonly spi_token: "Workable SPI access token";
        };
    };
    readonly workday: {
        readonly api: {
            readonly type: "discovery";
            readonly url: "https://developer.workday.com/rest-api-explorer/";
        };
        readonly credentialLabels: {};
    };
    readonly workos: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.workos.com";
            readonly accepts: readonly [{
                readonly credential: "environment_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {api_key}";
                };
            }];
            readonly check: {
                readonly request: "GET /events?events=dsync.user.created,dsync.user.updated&limit=1";
                readonly expect: {
                    readonly object: "list";
                };
                readonly response_fields: readonly ["data", "list_metadata"];
            };
        };
        readonly credentialLabels: {
            readonly environment_key: "WorkOS environment API key";
        };
    };
    readonly wrike: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://developers.wrike.com/openapi/wrike_api_v4_ver154.yaml";
            readonly document_operations: readonly ["GET_account_empty"];
            readonly base_url: "https://{api_host}/api/v4";
            readonly headers: {
                readonly Accept: "application/json";
            };
            readonly accepts: readonly [{
                readonly credential: "permanent_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /contacts?me=true";
                readonly expect: {
                    readonly kind: "contacts";
                    readonly "data.0.me": true;
                };
                readonly account: "{data.0.id}";
            };
            readonly actions: readonly [{
                readonly name: "get_current_account";
                readonly request: "GET /account";
                readonly summary: "Read the current Wrike account.";
            }];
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
        readonly credentialLabels: {
            readonly permanent_token: "Wrike Permanent Access Token";
        };
    };
    readonly wufoo: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://wufoo.github.io/docs/";
            readonly base_url: "https://{subdomain}.wufoo.com/api/v3";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{token}";
                        readonly password: "wufoo";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /forms.json?limit=1&page=1";
                readonly response_fields: readonly ["Forms"];
            };
            readonly actions: readonly [{
                readonly name: "get_form";
                readonly request: "GET /forms/{form_hash}.json";
                readonly summary: "Read metadata for one form by its Wufoo form hash.";
                readonly input: {
                    readonly form_hash: {
                        readonly type: "string";
                        readonly required: true;
                        readonly description: "The form hash shown in its API Information page.";
                    };
                };
            }];
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Wufoo account subdomain";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Enter your Wufoo account label before .wufoo.com without a scheme or path.";
        }];
        readonly credentialLabels: {
            readonly api_key: "Wufoo API key";
        };
    };
    readonly x: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://docs.x.com/openapi.json";
            readonly document_operations: readonly ["getUsersMe"];
            readonly document_response_schemas: false;
            readonly base_url: "https://api.x.com";
            readonly accepts: readonly [{
                readonly credential: "oauth_app";
            }];
            readonly check: {
                readonly request: "GET /2/users/me";
                readonly account: "{data.username}";
            };
        };
        readonly credentialLabels: {};
    };
    readonly xero: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.xero.com";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
            readonly check: {
                readonly request: "GET /connections";
                readonly account: "{0.tenantName}";
            };
            readonly actions: readonly [{
                readonly name: "list_connections";
                readonly request: "GET /connections";
                readonly summary: "List the tenants (organisations and Practice Manager accounts) the signed-in person has connected to the app: id, tenantId, tenantType, tenantName, createdDateUtc and updatedDateUtc. Optional query authEventId keeps only those connected in one sign-in.";
            }];
        };
        readonly credentialLabels: {};
    };
    readonly yotpo: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.yotpo.com/core/v3";
            readonly accepts: readonly [{
                readonly credential: "store_token";
                readonly send: {
                    readonly header: "X-Yotpo-Token";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "GET /stores/{store_id}/products?limit=1";
                readonly response_fields: readonly ["products"];
            };
            readonly actions: readonly [{
                readonly name: "list_first_product";
                readonly request: "GET /stores/{store_id}/products?limit=1";
                readonly summary: "Read at most one product and its pagination metadata from the selected merchant store.";
                readonly response_media_type: "application/json";
            }];
        };
        readonly settings: readonly [{
            readonly id: "store_id";
            readonly label: "Yotpo store ID";
            readonly pattern: "^[A-Za-z0-9_-]{1,128}$";
            readonly placeholder: "fixture-store";
            readonly help: "Copy the store ID, also called the app key, from Yotpo admin.";
        }];
        readonly credentialLabels: {
            readonly store_token: "Yotpo store access token";
        };
    };
    readonly "you-com": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://ydc-index.io";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly header: "X-API-Key";
                    readonly value: "{token}";
                };
            }];
            readonly check: {
                readonly request: "POST /v1/search";
                readonly body: {
                    readonly query: "what is distributed tracing";
                    readonly count: 1;
                };
                readonly response_fields: readonly ["results", "metadata.search_uuid"];
            };
        };
        readonly credentialLabels: {
            readonly api_key: "API key";
        };
    };
    readonly youtrack: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{site_host}";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/users/me?fields=id%2Clogin";
                readonly account: "{id}";
                readonly response_fields: readonly ["id"];
            };
            readonly actions: readonly [{
                readonly name: "read_current_user";
                readonly request: "GET /api/users/me?fields=id%2Clogin";
                readonly summary: "Read the current YouTrack user's ID and login.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "site_host";
            readonly label: "YouTrack Cloud host";
            readonly placeholder: "example.youtrack.cloud";
            readonly host: {
                readonly suffixes: readonly ["youtrack.cloud"];
            };
            readonly help: "Enter your YouTrack Cloud instance hostname.";
        }];
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly youtube: {
        readonly api: {
            readonly type: "discovery";
            readonly description: "https://youtube.googleapis.com/$discovery/rest?version=v3";
            readonly base_url: "https://youtube.googleapis.com";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
            }];
            readonly check: {
                readonly request: "GET /youtube/v3/channels?part=snippet&mine=true";
                readonly account: "{items.0.snippet.title}";
            };
        };
        readonly credentialLabels: {};
    };
    readonly "zendesk-sell": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://api.getbase.com/v2";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /users/self";
                readonly account: "{data.id}";
                readonly response_fields: readonly ["data.id"];
            };
            readonly actions: readonly [{
                readonly name: "read_current_user";
                readonly request: "GET /users/self";
                readonly summary: "Read the Zendesk Sell user associated with the access token.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly zendesk: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://developer.zendesk.com/zendesk/oas.yaml";
            readonly document_operations: readonly ["ShowCurrentUser"];
            readonly base_url: "https://{subdomain}.zendesk.com";
            readonly reads: readonly ["ValidateTrigger"];
            readonly accepts: readonly [{
                readonly credential: "api_token";
                readonly send: {
                    readonly basic: {
                        readonly username: "{email}/token";
                        readonly password: "{api_token}";
                    };
                };
            }, {
                readonly credential: "app";
            }];
            readonly check: {
                readonly request: "GET /api/v2/users/me";
                readonly account: "{user.name}";
            };
        };
        readonly settings: readonly [{
            readonly id: "subdomain";
            readonly label: "Zendesk subdomain";
            readonly placeholder: "mondocam";
            readonly help: "The first part of your Zendesk address. If the address is https://mondocam.zendesk.com, enter mondocam. Use your Zendesk core subdomain, not a host-mapped one.";
            readonly pattern: "^[A-Za-z0-9-]+$";
        }];
        readonly credentialLabels: {};
    };
    readonly zep: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://help.getzep.com/v4/sdk-reference/project/get";
            readonly base_url: "https://api.getzep.com/api/v4";
            readonly accepts: readonly [{
                readonly credential: "project_key";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Api-Key {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /project";
                readonly account: "{uuid}";
                readonly response_fields: readonly ["uuid"];
            };
            readonly actions: readonly [{
                readonly name: "get_project";
                readonly request: "GET /project";
                readonly summary: "Read metadata for the key's project, including its UUID, name, description, creation time, default time zone, and graph configuration flags when present.";
            }];
        };
        readonly credentialLabels: {
            readonly project_key: "Zep Cloud project API key";
        };
    };
    readonly zerobounce: {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://www.zerobounce.net/docs/email-validation-api-quickstart/v2-credit-balance";
        };
        readonly credentialLabels: {};
    };
    readonly "zoho-books": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://www.zohoapis.com/books/v3";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Zoho-oauthtoken {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /organizations";
                readonly expect: {
                    readonly code: 0;
                };
                readonly response_fields: readonly ["organizations"];
            };
            readonly actions: readonly [{
                readonly name: "list_organizations";
                readonly request: "GET /organizations";
                readonly summary: "List the organizations available to the authenticated Zoho Books user.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "US access token";
        };
    };
    readonly "zoho-campaigns": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://campaigns.zoho.com/api/v1.1";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Zoho-oauthtoken {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /getmailinglists?resfmt=JSON&sort=asc&fromindex=1&range=1";
                readonly expect: {
                    readonly code: "0";
                    readonly status: "success";
                };
                readonly response_fields: readonly ["list_of_details"];
            };
        };
        readonly credentialLabels: {
            readonly access_token: "US access token";
        };
    };
    readonly "zoho-crm": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{api_host}";
            readonly accepts: readonly [{
                readonly credential: "sign_in";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Zoho-oauthtoken {access_token}";
                };
            }];
            readonly check: {
                readonly request: "GET /crm/v8/users?type=CurrentUser";
            };
            readonly actions: readonly [{
                readonly name: "get_current_user";
                readonly request: "GET /crm/v8/users?type=CurrentUser";
                readonly summary: "Retrieves the currently logged-in CRM user, including full_name and contact details such as email.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "accounts_host";
            readonly label: "Zoho accounts host";
            readonly placeholder: "accounts.zoho.com";
            readonly help: "The accounts address of the data center your Zoho account is in, such as accounts.zoho.com (US) or accounts.zoho.eu (EU).";
            readonly host: {
                readonly suffixes: readonly ["accounts.zoho.com", "accounts.zoho.com.au", "accounts.zoho.eu", "accounts.zoho.in", "accounts.zoho.com.cn", "accounts.zoho.jp", "accounts.zoho.sa", "accounts.zohocloud.ca"];
            };
        }, {
            readonly id: "api_host";
            readonly label: "Zoho API host";
            readonly placeholder: "www.zohoapis.com";
            readonly help: "The API domain of your data center. Zoho's pages give www.zohoapis.com (the sample api_domain), www.zohoapis.eu and www.zohoapis.com.cn; for another data center, use the api_domain Zoho returns with the token, if it is one of these.";
            readonly host: {
                readonly suffixes: readonly ["www.zohoapis.com", "www.zohoapis.eu", "www.zohoapis.com.cn"];
            };
        }];
        readonly credentialLabels: {};
    };
    readonly "zoho-desk": {
        readonly api: {
            readonly type: "actions";
            readonly url: "https://desk.zoho.com/DeskAPIDocument";
        };
        readonly credentialLabels: {};
    };
    readonly "zoho-invoice": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://www.zohoapis.com/invoice/v3";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Zoho-oauthtoken {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /organizations";
                readonly expect: {
                    readonly code: 0;
                };
                readonly response_fields: readonly ["organizations"];
            };
            readonly actions: readonly [{
                readonly name: "list_organizations";
                readonly request: "GET /organizations";
                readonly summary: "List the organizations available to the authenticated Zoho Invoice user.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "US access token";
        };
    };
    readonly "zoho-mail": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://mail.zoho.com/api";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Zoho-oauthtoken {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /accounts";
                readonly expect: {
                    readonly "status.code": 200;
                };
                readonly response_fields: readonly ["data"];
            };
            readonly actions: readonly [{
                readonly name: "list_accounts";
                readonly request: "GET /accounts";
                readonly summary: "List the mail accounts visible to the current user.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "US access token";
        };
    };
    readonly "zoho-people": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://people.zoho.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Zoho-oauthtoken {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/forms/employee/views";
                readonly response_fields: readonly ["response.result"];
                readonly expect: {
                    readonly "response.status": 0;
                };
            };
            readonly actions: readonly [{
                readonly name: "list_employee_form_views";
                readonly request: "GET /api/forms/employee/views";
                readonly summary: "List available views of the Employee form.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly "zoho-projects": {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://projects.zoho.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /api/v3.1/portals";
                readonly response_fields: readonly ["portals"];
            };
            readonly actions: readonly [{
                readonly name: "list_portals";
                readonly request: "GET /api/v3.1/portals";
                readonly summary: "Read the portals available to the current Zoho Projects user.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
    readonly zoom: {
        readonly api: {
            readonly type: "openapi";
            readonly description: "https://developers.zoom.us/api/zoap/meetings/methods/";
            readonly document_base_url: "https://{region.api}/v2";
            readonly document_operations: readonly ["meetings"];
            readonly more_descriptions: readonly ["https://developers.zoom.us/api/zoap/users/methods/", "https://developers.zoom.us/api/zoap/accounts/methods/", "https://developers.zoom.us/api/zoap/chat/methods/", "https://developers.zoom.us/api/zoap/phone/methods/", "https://developers.zoom.us/api/zoap/calendar/methods/", "https://developers.zoom.us/api/zoap/mail/methods/", "https://developers.zoom.us/api/zoap/scheduler/methods/", "https://developers.zoom.us/api/zoap/whiteboard/methods/", "https://developers.zoom.us/api/zoap/tasks/methods/"];
            readonly base_url: "https://{region.api}";
            readonly accepts: readonly [{
                readonly credential: "oauth_app";
            }];
            readonly check: {
                readonly request: "GET /v2/users/me";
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
        readonly credentialLabels: {};
    };
    readonly zulip: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://{realm}.zulipchat.com/api/v1";
            readonly accepts: readonly [{
                readonly credential: "api_key";
                readonly send: {
                    readonly basic: {
                        readonly username: "{email}";
                        readonly password: "{token}";
                    };
                };
            }];
            readonly check: {
                readonly request: "GET /users/me";
                readonly response_fields: readonly ["user_id"];
                readonly expect: {
                    readonly result: "success";
                };
                readonly account: "{user_id}";
            };
            readonly actions: readonly [{
                readonly name: "get_current_user";
                readonly request: "GET /users/me";
                readonly response_media_type: "application/json";
                readonly summary: "Read the profile of the credential's Zulip user or bot.";
            }];
        };
        readonly settings: readonly [{
            readonly id: "realm";
            readonly label: "Zulip Cloud organization";
            readonly placeholder: "fixture";
            readonly pattern: "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$";
            readonly help: "Use the organization label before zulipchat.com.";
        }];
        readonly credentialLabels: {};
    };
    readonly zuora: {
        readonly api: {
            readonly type: "actions";
            readonly base_url: "https://rest.zuora.com";
            readonly accepts: readonly [{
                readonly credential: "access_token";
                readonly send: {
                    readonly header: "Authorization";
                    readonly value: "Bearer {token}";
                };
            }];
            readonly check: {
                readonly request: "GET /object-metadata/Account?context=OQ";
                readonly response_fields: readonly ["type", "title"];
                readonly expect: {
                    readonly type: "object";
                };
            };
            readonly actions: readonly [{
                readonly name: "get_account_schema";
                readonly request: "GET /object-metadata/Account?context=OQ";
                readonly summary: "Read the Account Object Query schema, including tenant field definitions.";
            }];
        };
        readonly credentialLabels: {
            readonly access_token: "Access token";
        };
    };
};
