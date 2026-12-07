declare const _default: {
    readonly format: 1;
    readonly id: "amazon-bedrock";
    readonly name: "Amazon Bedrock";
    readonly reference: {
        readonly domain: "aws.amazon.com";
        readonly categories: readonly ["infrastructure"];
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
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Amazon Bedrock API key";
                readonly permissions: "Grant bedrock:CallWithBearerToken on *. Scope bedrock:GetFoundationModel to the regional Nova Lite model ARN for the credential check and to the Nova Micro model ARN if needed. Short-term keys inherit the issuing IAM principal's permissions. Long-term keys use their IAM user's policies. Console-created long-term keys attach AmazonBedrockLimitedAccess by default. Replace that policy with the required IAM grants for a bounded metadata read.";
                readonly fields: readonly [{
                    readonly id: "token";
                    readonly label: "Bedrock API key";
                    readonly secret: true;
                    readonly help: "Generate a key in the Amazon Bedrock console under API keys. Short-term keys expire with the issuing session or after 12 hours, whichever comes first. Long-term keys have a configured expiration.";
                }];
            };
        };
        readonly surfaces: {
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
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-use.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys-modify.html", "https://docs.aws.amazon.com/service-authorization/latest/reference/list_bedrock.html"];
                readonly quote: "Authorization: Bearer $AWS_BEARER_TOKEN_BEDROCK";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/bedrock/latest/APIReference/API_GetFoundationModel.md", "https://docs.aws.amazon.com/general/latest/gr/bedrock.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-lite.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-micro.html"];
                readonly quote: "If you omit this parameter or specify `default`, Amazon Bedrock uses your account's participation, including organization inheritance.";
            };
            readonly inference: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/bedrock/latest/userguide/endpoints.html", "https://docs.aws.amazon.com/bedrock/latest/userguide/models-get-info.html", "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-eventbridge.html"];
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://docs.aws.amazon.com/bedrock/latest/userguide/kb-gateway-target.html", "https://docs.aws.amazon.com/agent-toolkit/latest/userguide/oauth-authentication.html", "https://docs.aws.amazon.com/context/latest/userguide/authentication-and-identity-for-mcp.html"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.bedrock_owner_key";
            readonly detail: "Anonymous metadata requests returned 403 for both model IDs in all three configured Regions. An owner-issued key is needed to confirm the permitted read. With no projectIdentifier, AWS uses the account's trusted access program participation, including organization inheritance, to determine model visibility.";
        }, {
            readonly surface: "api";
            readonly needs: "api.bedrock_sigv4_and_inference";
            readonly detail: "The metadata check uses a Bedrock bearer API key. Native IAM credentials use SigV4. Inference stays reference-only. Bedrock Runtime at bedrock-runtime.{region}.amazonaws.com offers native InvokeModel and Converse, plus OpenAI-compatible inference under /openai/v1. Bedrock Mantle at bedrock-mantle.{region}.api.aws uses separate IAM actions and publishes its OpenAI-compatible model discovery at /v1/models.";
        }, {
            readonly surface: "events";
            readonly needs: "events.bedrock_eventbridge";
            readonly detail: "Bedrock job changes publish best-effort events to EventBridge. A direct, vendor-signed Bedrock HTTP callback remains unverified.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.bedrock_managed_gateway";
            readonly detail: "Managed Knowledge Bases can be exposed through an owner-configured AgentCore Gateway with IAM outbound authentication. The separate AWS Context MCP server uses SigV4 for knowledge-base retrieval, and the general AWS MCP server uses AWS sign-in or signed requests. A Bedrock-specific shared endpoint for the catalog's bearer credential remains unverified.";
        }];
    };
};
export default _default;
