export const catalog = [
    {
        "id": "ably",
        "name": "Ably",
        "domain": "ably.com",
        "categories": [
            "infrastructure",
            "communications"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "cli",
                "supported": false
            }
        ]
    },
    {
        "id": "action-network",
        "name": "Action Network",
        "domain": "actionnetwork.org",
        "categories": [
            "crm",
            "email"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "activecampaign",
        "name": "ActiveCampaign",
        "domain": "activecampaign.com",
        "categories": [
            "crm",
            "email",
            "marketing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "acuity-scheduling",
        "name": "Acuity Scheduling",
        "domain": "acuityscheduling.com",
        "categories": [
            "scheduling"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "adobe-acrobat-sign",
        "name": "Adobe Acrobat Sign",
        "domain": "adobesign.com",
        "categories": [
            "e-signature"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "adp-workforce-now",
        "name": "ADP Workforce Now",
        "domain": "adp.com",
        "categories": [
            "hr"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "adyen",
        "name": "Adyen",
        "domain": "adyen.com",
        "categories": [
            "payments"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "affinity",
        "name": "Affinity",
        "domain": "affinity.co",
        "categories": [
            "crm"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "aftership",
        "name": "AfterShip",
        "domain": "aftership.com",
        "categories": [
            "commerce"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "agentmail",
        "name": "AgentMail",
        "domain": "agentmail.to",
        "categories": [
            "email"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "ahrefs",
        "name": "Ahrefs",
        "domain": "ahrefs.com",
        "categories": [
            "analytics",
            "marketing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "airbyte",
        "name": "Airbyte",
        "domain": "airbyte.com",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "aircall",
        "name": "Aircall",
        "domain": "aircall.io",
        "categories": [
            "communications",
            "customer-support"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "airtable",
        "name": "Airtable",
        "domain": "airtable.com",
        "categories": [
            "databases"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "poll",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "managedSetup": true
            }
        ]
    },
    {
        "id": "airwallex",
        "name": "Airwallex",
        "domain": "airwallex.com",
        "categories": [
            "payments"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "algolia",
        "name": "Algolia",
        "domain": "algolia.com",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "amazon-bedrock",
        "name": "Amazon Bedrock",
        "domain": "aws.amazon.com",
        "categories": [
            "infrastructure"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "amazon-cloudwatch",
        "name": "Amazon CloudWatch",
        "domain": "aws.amazon.com",
        "categories": [
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "amazon-dynamodb",
        "name": "Amazon DynamoDB",
        "domain": "aws.amazon.com",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "amazon-ec2",
        "name": "Amazon EC2",
        "domain": "aws.amazon.com",
        "categories": [
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "amazon-redshift",
        "name": "Amazon Redshift",
        "domain": "aws.amazon.com",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "amazon-s3",
        "name": "Amazon S3",
        "domain": "aws.amazon.com",
        "categories": [
            "files",
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "amazon-selling-partner",
        "name": "Amazon Selling Partner",
        "domain": "sell.amazon.com",
        "categories": [
            "commerce"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "amazon-ses",
        "name": "Amazon SES",
        "domain": "aws.amazon.com",
        "categories": [
            "email"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "amazon-sns",
        "name": "Amazon SNS",
        "domain": "aws.amazon.com",
        "categories": [
            "communications",
            "messaging"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "amazon-sqs",
        "name": "Amazon SQS",
        "domain": "aws.amazon.com",
        "categories": [
            "messaging",
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "amazon-textract",
        "name": "Amazon Textract",
        "domain": "aws.amazon.com",
        "categories": [
            "documents",
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "amplitude",
        "name": "Amplitude",
        "domain": "amplitude.com",
        "categories": [
            "analytics"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "anthropic",
        "name": "Anthropic",
        "domain": "anthropic.com",
        "capabilities": [
            {
                "kind": "provider",
                "surface": "inference",
                "supported": true
            }
        ]
    },
    {
        "id": "apify",
        "name": "Apify",
        "domain": "apify.com",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "apitemplate-io",
        "name": "APITemplate.io",
        "domain": "apitemplate.io",
        "categories": [
            "documents",
            "design"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "apollo",
        "name": "Apollo.io",
        "domain": "apollo.io",
        "categories": [
            "sales",
            "crm"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "asana",
        "name": "Asana",
        "domain": "asana.com",
        "categories": [
            "project-management"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "cli",
                "supported": false
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "ashby",
        "name": "Ashby",
        "domain": "ashbyhq.com",
        "categories": [
            "recruiting"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetupWithProvisioning": true
            }
        ]
    },
    {
        "id": "assemblyai",
        "name": "AssemblyAI",
        "domain": "assemblyai.com",
        "categories": [
            "streaming",
            "communications"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "attentive",
        "name": "Attentive",
        "domain": "attentive.com",
        "categories": [
            "marketing",
            "messaging"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "attio",
        "name": "Attio",
        "domain": "attio.com",
        "categories": [
            "crm"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "auth0",
        "name": "Auth0",
        "domain": "auth0.com",
        "categories": [
            "authentication"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "autotask",
        "name": "Autotask",
        "domain": "autotask.net",
        "categories": [
            "customer-support"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "aws-cognito",
        "name": "Amazon Cognito",
        "domain": "aws.amazon.com",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "aws-iam",
        "name": "AWS IAM",
        "domain": "aws.amazon.com",
        "categories": [
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "aws-lambda",
        "name": "AWS Lambda",
        "domain": "aws.amazon.com",
        "categories": [
            "hosting",
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "aws-secrets-manager",
        "name": "AWS Secrets Manager",
        "domain": "aws.amazon.com",
        "categories": [
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "azure-ai-foundry",
        "name": "Microsoft Foundry",
        "domain": "azure.microsoft.com",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "azure-blob-storage",
        "name": "Azure Blob Storage",
        "domain": "azure.microsoft.com",
        "categories": [
            "storage"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "azure-devops",
        "name": "Azure DevOps",
        "domain": "dev.azure.com",
        "categories": [
            "code-hosting",
            "ci-cd"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "poll",
                "supported": true
            }
        ]
    },
    {
        "id": "azure-openai",
        "name": "Azure OpenAI",
        "domain": "azure.microsoft.com",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "bamboohr",
        "name": "BambooHR",
        "domain": "bamboohr.com",
        "categories": [
            "hr"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "bannerbear",
        "name": "Bannerbear",
        "domain": "bannerbear.com",
        "categories": [
            "design",
            "video"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "basecamp",
        "name": "Basecamp",
        "domain": "basecamp.com",
        "categories": [
            "project-management"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "baserow",
        "name": "Baserow",
        "domain": "baserow.io",
        "categories": [
            "databases"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "beehiiv",
        "name": "Beehiiv",
        "domain": "beehiiv.com",
        "categories": [
            "email",
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "better-stack",
        "name": "Better Stack",
        "domain": "betterstack.com",
        "categories": [
            "monitoring",
            "incident-management",
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "bigcommerce",
        "name": "BigCommerce",
        "domain": "bigcommerce.com",
        "categories": [
            "commerce"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "bill",
        "name": "BILL",
        "domain": "bill.com",
        "categories": [
            "payments"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "bird",
        "name": "Bird (MessageBird)",
        "domain": "bird.com",
        "categories": [
            "communications"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "bitbucket",
        "name": "Bitbucket Cloud",
        "domain": "bitbucket.org",
        "categories": [
            "code-hosting"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "poll",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "bitly",
        "name": "Bitly",
        "domain": "bitly.com",
        "categories": [
            "marketing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "bitwarden",
        "name": "Bitwarden",
        "domain": "bitwarden.com",
        "categories": [
            "authentication"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "bluesky",
        "name": "Bluesky",
        "domain": "bsky.app",
        "categories": [
            "social"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "box",
        "name": "Box",
        "domain": "box.com",
        "categories": [
            "files"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "braintree",
        "name": "Braintree",
        "domain": "braintreepayments.com",
        "categories": [
            "payments"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "brandfetch",
        "name": "Brandfetch",
        "domain": "brandfetch.com",
        "categories": [
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "brave-search",
        "name": "Brave Search",
        "domain": "search.brave.com",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "braze",
        "name": "Braze",
        "domain": "braze.com",
        "categories": [
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "brevo",
        "name": "Brevo",
        "domain": "brevo.com",
        "categories": [
            "marketing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "brex",
        "name": "Brex",
        "domain": "brex.com",
        "categories": [
            "payments"
        ],
        "capabilities": [
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "bright-data",
        "name": "Bright Data",
        "domain": "brightdata.com",
        "categories": [
            "infrastructure"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "browserless",
        "name": "Browserless",
        "domain": "browserless.io",
        "categories": [
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "bubble",
        "name": "Bubble",
        "domain": "bubble.io",
        "categories": [
            "website-builder",
            "databases"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "buffer",
        "name": "Buffer",
        "domain": "buffer.com",
        "categories": [
            "marketing",
            "social"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "bugsnag",
        "name": "BugSnag",
        "domain": "bugsnag.com",
        "categories": [
            "monitoring"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "buildkite",
        "name": "Buildkite",
        "domain": "buildkite.com",
        "categories": [
            "ci-cd"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "buttondown",
        "name": "Buttondown",
        "domain": "buttondown.com",
        "categories": [
            "email"
        ],
        "configuredApiActions": [
            {
                "name": "get_hosting_domain",
                "settings": [
                    "newsletter_id"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "calcom",
        "name": "Cal.com",
        "domain": "cal.com",
        "categories": [
            "scheduling"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "calendly",
        "name": "Calendly",
        "domain": "calendly.com",
        "categories": [
            "scheduling"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "campaign-monitor",
        "name": "Campaign Monitor",
        "domain": "campaignmonitor.com",
        "categories": [
            "email"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "canny",
        "name": "Canny",
        "domain": "canny.io",
        "categories": [
            "customer-support"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "canva",
        "name": "Canva",
        "domain": "canva.com",
        "categories": [
            "design"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "chargebee",
        "name": "Chargebee",
        "domain": "chargebee.com",
        "categories": [
            "payments"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "poll",
                "supported": true
            }
        ]
    },
    {
        "id": "chatwoot",
        "name": "Chatwoot",
        "domain": "chatwoot.com",
        "categories": [
            "customer-support"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "checkly",
        "name": "Checkly",
        "domain": "checklyhq.com",
        "categories": [
            "monitoring"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "checkout-com",
        "name": "Checkout.com",
        "domain": "checkout.com",
        "categories": [
            "payments"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "checkr",
        "name": "Checkr",
        "domain": "checkr.com",
        "categories": [
            "background-checks"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "chroma",
        "name": "Chroma",
        "domain": "trychroma.com",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "circle",
        "name": "Circle",
        "domain": "circle.so",
        "categories": [
            "social"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "circleci",
        "name": "CircleCI",
        "domain": "circleci.com",
        "categories": [
            "ci-cd"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "clay",
        "name": "Clay",
        "domain": "clay.com",
        "categories": [
            "sales",
            "crm"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "clearbit",
        "name": "Clearbit",
        "domain": "clearbit.com",
        "categories": [
            "sales",
            "marketing"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "clerk",
        "name": "Clerk",
        "domain": "clerk.com",
        "categories": [
            "authentication"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "clickfunnels",
        "name": "ClickFunnels",
        "domain": "myclickfunnels.com",
        "categories": [
            "marketing",
            "commerce"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "clickhouse",
        "name": "ClickHouse Cloud",
        "domain": "clickhouse.com",
        "categories": [
            "databases"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "clickup",
        "name": "ClickUp",
        "domain": "clickup.com",
        "categories": [
            "project-management"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "clockify",
        "name": "Clockify",
        "domain": "clockify.me",
        "categories": [
            "productivity"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "close",
        "name": "Close",
        "domain": "close.com",
        "categories": [
            "crm"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "cloudconvert",
        "name": "CloudConvert",
        "domain": "cloudconvert.com",
        "categories": [
            "files"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "cloudflare",
        "name": "Cloudflare",
        "domain": "cloudflare.com",
        "categories": [
            "infrastructure"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "cloudflare-ai-gateway",
        "name": "Cloudflare AI Gateway",
        "domain": "cloudflare.com",
        "capabilities": [
            {
                "kind": "provider",
                "surface": "inference",
                "supported": true
            }
        ]
    },
    {
        "id": "cloudflare-workers-ai",
        "name": "Cloudflare Workers AI",
        "domain": "cloudflare.com",
        "capabilities": [
            {
                "kind": "provider",
                "surface": "inference",
                "supported": true
            }
        ]
    },
    {
        "id": "cloudinary",
        "name": "Cloudinary",
        "domain": "cloudinary.com",
        "categories": [
            "files",
            "storage"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "coda",
        "name": "Coda",
        "domain": "coda.io",
        "categories": [
            "documents"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "cohere",
        "name": "Cohere",
        "domain": "cohere.com",
        "categories": [
            "infrastructure"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "coinbase",
        "name": "Coinbase",
        "domain": "coinbase.com",
        "categories": [
            "payments"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "coingecko",
        "name": "CoinGecko",
        "domain": "coingecko.com",
        "categories": [
            "analytics"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "confluence",
        "name": "Confluence",
        "domain": "atlassian.com",
        "categories": [
            "documentation"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "constant-contact",
        "name": "Constant Contact",
        "domain": "constantcontact.com",
        "categories": [
            "marketing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "contentful",
        "name": "Contentful",
        "domain": "contentful.com",
        "categories": [
            "cms"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "copper",
        "name": "Copper",
        "domain": "copper.com",
        "categories": [
            "crm"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "crisp",
        "name": "Crisp",
        "domain": "crisp.chat",
        "categories": [
            "customer-support"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "crowdstrike",
        "name": "CrowdStrike",
        "domain": "crowdstrike.com",
        "categories": [
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "crunchbase",
        "name": "Crunchbase",
        "domain": "crunchbase.com",
        "categories": [
            "analytics",
            "sales"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "culture-amp",
        "name": "Culture Amp",
        "domain": "cultureamp.com",
        "categories": [
            "hr"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "cursor",
        "name": "Cursor",
        "domain": "cursor.com",
        "categories": [
            "productivity"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "customer-io",
        "name": "Customer.io",
        "domain": "customer.io",
        "categories": [
            "email",
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "databricks",
        "name": "Databricks",
        "domain": "databricks.com",
        "categories": [
            "analytics",
            "databases"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "datadog",
        "name": "Datadog",
        "domain": "datadoghq.com",
        "categories": [
            "monitoring"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "datocms",
        "name": "DatoCMS",
        "domain": "datocms.com",
        "categories": [
            "cms"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "dbt-cloud",
        "name": "dbt Cloud",
        "domain": "getdbt.com",
        "categories": [
            "analytics",
            "databases"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "deel",
        "name": "Deel",
        "domain": "deel.com",
        "categories": [
            "hr"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "deepgram",
        "name": "Deepgram",
        "domain": "deepgram.com",
        "categories": [
            "communications"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "deepl",
        "name": "DeepL",
        "domain": "deepl.com",
        "categories": [
            "documents",
            "productivity"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "deepseek",
        "name": "DeepSeek",
        "domain": "deepseek.com",
        "capabilities": [
            {
                "kind": "provider",
                "surface": "inference",
                "supported": true
            }
        ]
    },
    {
        "id": "dialpad",
        "name": "Dialpad",
        "domain": "dialpad.com",
        "categories": [
            "communications"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "digitalocean",
        "name": "DigitalOcean",
        "domain": "digitalocean.com",
        "categories": [
            "hosting"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "discord",
        "name": "Discord",
        "domain": "discord.com",
        "categories": [
            "messaging"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            },
            {
                "kind": "channel",
                "surface": "channel",
                "supported": true
            }
        ]
    },
    {
        "id": "discourse",
        "name": "Discourse",
        "domain": "discourse.org",
        "categories": [
            "social",
            "customer-support"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "docker-hub",
        "name": "Docker Hub",
        "domain": "docker.com",
        "categories": [
            "infrastructure"
        ],
        "configuredApiActions": [
            {
                "name": "get_repository",
                "settings": [
                    "namespace",
                    "repository"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "docusign",
        "name": "Docusign eSignature",
        "domain": "docusign.com",
        "categories": [
            "e-signature"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "drata",
        "name": "Drata",
        "domain": "drata.com",
        "categories": [
            "it-service-management"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "drift",
        "name": "Drift",
        "domain": "drift.com",
        "categories": [
            "sales",
            "customer-support"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "drip",
        "name": "Drip",
        "domain": "drip.com",
        "categories": [
            "marketing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "dropbox",
        "name": "Dropbox",
        "domain": "dropbox.com",
        "categories": [
            "files"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "dropcontact",
        "name": "Dropcontact",
        "domain": "dropcontact.com",
        "categories": [
            "crm",
            "sales"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "drupal",
        "name": "Drupal",
        "domain": "drupal.org",
        "categories": [
            "cms"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "dub",
        "name": "Dub",
        "domain": "dub.co",
        "categories": [
            "marketing",
            "analytics"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "dynatrace",
        "name": "Dynatrace",
        "domain": "dynatrace.com",
        "categories": [
            "monitoring"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "easypost",
        "name": "EasyPost",
        "domain": "easypost.com",
        "categories": [
            "commerce"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "ebay",
        "name": "eBay",
        "domain": "ebay.com",
        "categories": [
            "commerce"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "elasticsearch",
        "name": "Elasticsearch",
        "domain": "elastic.co",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "elevenlabs",
        "name": "ElevenLabs",
        "domain": "elevenlabs.io",
        "categories": [
            "communications"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "etsy",
        "name": "Etsy",
        "domain": "etsy.com",
        "categories": [
            "commerce"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "eventbrite",
        "name": "Eventbrite",
        "domain": "eventbrite.com",
        "categories": [
            "commerce",
            "scheduling"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "evernote",
        "name": "Evernote",
        "domain": "evernote.com",
        "categories": [
            "productivity"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "exa",
        "name": "Exa",
        "domain": "exa.ai",
        "categories": [
            "infrastructure"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "expensify",
        "name": "Expensify",
        "domain": "expensify.com",
        "categories": [
            "accounting"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "facebook-lead-ads",
        "name": "Facebook Lead Ads",
        "domain": "facebook.com",
        "categories": [
            "marketing"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "facebook-messenger",
        "name": "Facebook Messenger",
        "domain": "facebook.com",
        "categories": [
            "messaging"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            },
            {
                "kind": "channel",
                "surface": "channel",
                "supported": true
            }
        ]
    },
    {
        "id": "facebook-pages",
        "name": "Facebook Pages",
        "domain": "facebook.com",
        "categories": [
            "social"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "fathom",
        "name": "Fathom",
        "domain": "fathom.video",
        "categories": [
            "productivity",
            "video-conferencing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "fathom-analytics",
        "name": "Fathom Analytics",
        "domain": "usefathom.com",
        "categories": [
            "analytics"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "figma",
        "name": "Figma",
        "domain": "figma.com",
        "categories": [
            "design"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "cli",
                "supported": false
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "fillout",
        "name": "Fillout",
        "domain": "fillout.com",
        "categories": [
            "forms"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "firebase",
        "name": "Firebase",
        "domain": "firebase.google.com",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "firecrawl",
        "name": "Firecrawl",
        "domain": "firecrawl.dev",
        "categories": [
            "infrastructure"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "fireflies",
        "name": "Fireflies.ai",
        "domain": "fireflies.ai",
        "categories": [
            "communications",
            "productivity"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "fivetran",
        "name": "Fivetran",
        "domain": "fivetran.com",
        "categories": [
            "analytics"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "fly-io",
        "name": "Fly.io",
        "domain": "fly.io",
        "categories": [
            "hosting"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "form-io",
        "name": "Form.io",
        "domain": "form.io",
        "categories": [
            "forms",
            "databases"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "formstack",
        "name": "Formstack",
        "domain": "formstack.com",
        "categories": [
            "forms"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "freshbooks",
        "name": "FreshBooks",
        "domain": "freshbooks.com",
        "categories": [
            "accounting"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "freshdesk",
        "name": "Freshdesk",
        "domain": "freshdesk.com",
        "categories": [
            "customer-support"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "poll",
                "supported": true
            }
        ]
    },
    {
        "id": "freshsales",
        "name": "Freshsales",
        "domain": "freshworks.com",
        "categories": [
            "crm",
            "sales"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "freshservice",
        "name": "Freshservice",
        "domain": "freshservice.com",
        "categories": [
            "it-service-management",
            "customer-support"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "front",
        "name": "Front",
        "domain": "frontapp.com",
        "categories": [
            "customer-support"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "fullstory",
        "name": "Fullstory",
        "domain": "fullstory.com",
        "categories": [
            "analytics"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "gainsight",
        "name": "Gainsight",
        "domain": "gainsight.com",
        "categories": [
            "crm",
            "customer-support"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "gamma",
        "name": "Gamma",
        "domain": "gamma.app",
        "categories": [
            "design",
            "documents",
            "productivity"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "getresponse",
        "name": "GetResponse",
        "domain": "getresponse.com",
        "categories": [
            "email",
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "ghost",
        "name": "Ghost",
        "domain": "ghost.org",
        "categories": [
            "cms",
            "website-builder"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "gitea",
        "name": "Gitea",
        "domain": "gitea.com",
        "categories": [
            "code-hosting"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "github",
        "name": "GitHub",
        "domain": "github.com",
        "categories": [
            "code-hosting"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "cli",
                "supported": false
            },
            {
                "kind": "trigger",
                "surface": "poll",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            },
            {
                "kind": "channel",
                "surface": "channel",
                "supported": true
            }
        ]
    },
    {
        "id": "gitlab",
        "name": "GitLab",
        "domain": "gitlab.com",
        "categories": [
            "code-hosting"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "poll",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "gmail",
        "name": "Gmail",
        "domain": "google.com",
        "categories": [
            "email"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "gocardless",
        "name": "GoCardless",
        "domain": "gocardless.com",
        "categories": [
            "payments"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "gong",
        "name": "Gong",
        "domain": "gong.io",
        "categories": [
            "sales"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "google-ads",
        "name": "Google Ads",
        "domain": "ads.google.com",
        "categories": [
            "marketing",
            "analytics"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "google-agent-search",
        "name": "Google Agent Search",
        "domain": "cloud.google.com",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "google-analytics",
        "name": "Google Analytics",
        "domain": "google.com",
        "categories": [
            "analytics"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "google-bigquery",
        "name": "Google BigQuery",
        "domain": "cloud.google.com",
        "categories": [
            "analytics",
            "databases"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "google-books",
        "name": "Google Books",
        "domain": "books.google.com",
        "categories": [
            "documents"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "google-business-profile",
        "name": "Google Business Profile",
        "domain": "business.google.com",
        "categories": [
            "marketing"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "google-calendar",
        "name": "Google Calendar",
        "domain": "google.com",
        "categories": [
            "calendar"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "google-chat",
        "name": "Google Chat",
        "domain": "google.com",
        "categories": [
            "messaging"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "google-cloud-pubsub",
        "name": "Google Cloud Pub/Sub",
        "domain": "cloud.google.com",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "google-cloud-storage",
        "name": "Google Cloud Storage",
        "domain": "cloud.google.com",
        "categories": [
            "storage"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "google-contacts",
        "name": "Google Contacts",
        "domain": "google.com",
        "categories": [
            "productivity"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "google-docs",
        "name": "Google Docs",
        "domain": "google.com",
        "categories": [
            "documents"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "google-drive",
        "name": "Google Drive",
        "domain": "google.com",
        "categories": [
            "storage"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "google-forms",
        "name": "Google Forms",
        "domain": "google.com",
        "categories": [
            "forms"
        ],
        "capabilities": [
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "google-gemini",
        "name": "Google Gemini API",
        "domain": "google.com",
        "capabilities": [
            {
                "kind": "provider",
                "surface": "inference",
                "supported": true
            }
        ]
    },
    {
        "id": "google-groups",
        "name": "Google Groups",
        "domain": "google.com",
        "categories": [
            "communications"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "google-maps",
        "name": "Google Maps",
        "domain": "google.com",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "google-meet",
        "name": "Google Meet",
        "domain": "google.com",
        "categories": [
            "communications"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "google-search-console",
        "name": "Google Search Console",
        "domain": "google.com",
        "categories": [
            "analytics"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "google-sheets",
        "name": "Google Sheets",
        "domain": "google.com",
        "categories": [
            "spreadsheets"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "google-slides",
        "name": "Google Slides",
        "domain": "google.com",
        "categories": [
            "documents",
            "productivity"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "google-tasks",
        "name": "Google Tasks",
        "domain": "google.com",
        "categories": [
            "productivity"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "google-translate",
        "name": "Google Translate",
        "domain": "cloud.google.com",
        "categories": [
            "productivity"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "google-vertex-ai",
        "name": "Google Vertex AI",
        "domain": "cloud.google.com",
        "categories": [
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "google-workspace-admin",
        "name": "Google Workspace Admin",
        "domain": "google.com",
        "categories": [
            "authentication"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "gorgias",
        "name": "Gorgias",
        "domain": "gorgias.com",
        "categories": [
            "customer-support"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "gotify",
        "name": "Gotify",
        "domain": "gotify.net",
        "categories": [
            "communications",
            "messaging"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "goto-webinar",
        "name": "GoTo Webinar",
        "domain": "goto.com",
        "categories": [
            "scheduling"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetupWithHostTimestamp": true
            }
        ]
    },
    {
        "id": "grafana",
        "name": "Grafana",
        "domain": "grafana.com",
        "categories": [
            "monitoring"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "granola",
        "name": "Granola",
        "domain": "granola.ai",
        "categories": [
            "documents",
            "productivity"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "gravity-forms",
        "name": "Gravity Forms",
        "domain": "gravityforms.com",
        "categories": [
            "forms"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "greenhouse",
        "name": "Greenhouse",
        "domain": "greenhouse.io",
        "categories": [
            "recruiting"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "grist",
        "name": "Grist",
        "domain": "getgrist.com",
        "categories": [
            "databases",
            "productivity"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "groq",
        "name": "Groq",
        "domain": "groq.com",
        "capabilities": [
            {
                "kind": "provider",
                "surface": "inference",
                "supported": true
            }
        ]
    },
    {
        "id": "gumroad",
        "name": "Gumroad",
        "domain": "gumroad.com",
        "categories": [
            "commerce"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "gusto",
        "name": "Gusto",
        "domain": "gusto.com",
        "categories": [
            "hr"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "hacker-news",
        "name": "Hacker News",
        "domain": "news.ycombinator.com",
        "categories": [
            "social"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "harvest",
        "name": "Harvest",
        "domain": "getharvest.com",
        "categories": [
            "project-management",
            "productivity"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "hashicorp-vault",
        "name": "HashiCorp Vault",
        "domain": "hashicorp.com",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "hcp-terraform",
        "name": "HCP Terraform",
        "domain": "terraform.io",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "heap",
        "name": "Heap",
        "domain": "heap.io",
        "categories": [
            "analytics"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "helpscout",
        "name": "Help Scout",
        "domain": "helpscout.com",
        "categories": [
            "customer-support"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "heroku",
        "name": "Heroku",
        "domain": "heroku.com",
        "categories": [
            "hosting",
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "heygen",
        "name": "HeyGen",
        "domain": "heygen.com",
        "categories": [
            "video"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "hibob",
        "name": "HiBob",
        "domain": "hibob.com",
        "categories": [
            "hr"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "highlevel",
        "name": "HighLevel",
        "domain": "gohighlevel.com",
        "categories": [
            "crm",
            "marketing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "hightouch",
        "name": "Hightouch",
        "domain": "hightouch.com",
        "categories": [
            "analytics",
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "honeycomb",
        "name": "Honeycomb",
        "domain": "honeycomb.io",
        "categories": [
            "monitoring",
            "analytics"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "hootsuite",
        "name": "Hootsuite",
        "domain": "hootsuite.com",
        "categories": [
            "marketing",
            "social"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "hotjar",
        "name": "Hotjar",
        "domain": "hotjar.com",
        "categories": [
            "analytics",
            "forms"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "hubspot",
        "name": "HubSpot",
        "domain": "hubspot.com",
        "categories": [
            "crm"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "hugging-face",
        "name": "Hugging Face",
        "domain": "huggingface.co",
        "categories": [
            "infrastructure",
            "documentation"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "hunter",
        "name": "Hunter",
        "domain": "hunter.io",
        "categories": [
            "email",
            "sales"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "incidentio",
        "name": "incident.io",
        "domain": "incident.io",
        "categories": [
            "incident-management"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "insightly",
        "name": "Insightly CRM",
        "domain": "insightly.com",
        "categories": [
            "crm"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "instantly",
        "name": "Instantly",
        "domain": "instantly.ai",
        "categories": [
            "email",
            "sales"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "intercom",
        "name": "Intercom",
        "domain": "intercom.com",
        "categories": [
            "customer-support"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "invoice-ninja",
        "name": "Invoice Ninja",
        "domain": "invoiceninja.com",
        "categories": [
            "accounting"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "iterable",
        "name": "Iterable",
        "domain": "iterable.com",
        "categories": [
            "marketing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "jamf",
        "name": "Jamf Pro",
        "domain": "jamf.com",
        "categories": [
            "it-service-management"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "jenkins",
        "name": "Jenkins",
        "domain": "jenkins.io",
        "categories": [
            "ci-cd"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "jina-ai",
        "name": "Jina AI",
        "domain": "jina.ai",
        "categories": [
            "infrastructure",
            "documentation"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "jira",
        "name": "Jira",
        "domain": "atlassian.com",
        "categories": [
            "issue-tracking"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "jira-service-management",
        "name": "Jira Service Management",
        "domain": "atlassian.com",
        "categories": [
            "customer-support",
            "it-service-management"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "jotform",
        "name": "Jotform",
        "domain": "jotform.com",
        "categories": [
            "forms"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "jumpcloud",
        "name": "JumpCloud",
        "domain": "jumpcloud.com",
        "categories": [
            "identity-verification",
            "it-service-management"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "kajabi",
        "name": "Kajabi",
        "domain": "kajabi.com",
        "categories": [
            "cms",
            "commerce"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "keap",
        "name": "Keap",
        "domain": "keap.com",
        "categories": [
            "crm"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "kit",
        "name": "Kit",
        "domain": "kit.com",
        "categories": [
            "email",
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "klarna",
        "name": "Klarna",
        "domain": "klarna.com",
        "categories": [
            "payments"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "klaviyo",
        "name": "Klaviyo",
        "domain": "klaviyo.com",
        "categories": [
            "marketing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "poll",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "knock",
        "name": "Knock",
        "domain": "knock.app",
        "categories": [
            "communications"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "kustomer",
        "name": "Kustomer",
        "domain": "kustomer.com",
        "categories": [
            "customer-support"
        ],
        "configuredApiActions": [
            {
                "name": "get_current_user",
                "settings": [
                    "org"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "langsmith",
        "name": "LangSmith",
        "domain": "langchain.com",
        "categories": [
            "monitoring"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "lattice",
        "name": "Lattice",
        "domain": "lattice.com",
        "categories": [
            "hr"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "launchdarkly",
        "name": "LaunchDarkly",
        "domain": "launchdarkly.com",
        "categories": [
            "feature-flags"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "lemlist",
        "name": "Lemlist",
        "domain": "lemlist.com",
        "categories": [
            "email",
            "sales"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "lemonsqueezy",
        "name": "Lemon Squeezy",
        "domain": "lemonsqueezy.com",
        "categories": [
            "payments"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "lever",
        "name": "Lever",
        "domain": "lever.co",
        "categories": [
            "hr"
        ],
        "configuredApiActions": [
            {
                "name": "get_user",
                "settings": [
                    "user_id"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "line",
        "name": "LINE",
        "domain": "line.biz",
        "categories": [
            "messaging"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            },
            {
                "kind": "channel",
                "surface": "channel",
                "supported": true
            }
        ]
    },
    {
        "id": "linear",
        "name": "Linear",
        "domain": "linear.app",
        "categories": [
            "issue-tracking"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            },
            {
                "kind": "channel",
                "surface": "channel",
                "supported": true
            }
        ]
    },
    {
        "id": "linkedin",
        "name": "LinkedIn",
        "domain": "linkedin.com",
        "categories": [
            "social"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "linkup",
        "name": "Linkup",
        "domain": "linkup.so",
        "categories": [
            "infrastructure"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "linq",
        "name": "Linq",
        "domain": "linqapp.com",
        "categories": [
            "messaging"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            },
            {
                "kind": "channel",
                "surface": "channel",
                "supported": true
            }
        ]
    },
    {
        "id": "livechat",
        "name": "LiveChat",
        "domain": "livechat.com",
        "categories": [
            "customer-support"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "logrocket",
        "name": "LogRocket",
        "domain": "logrocket.com",
        "categories": [
            "analytics",
            "monitoring"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "lokalise",
        "name": "Lokalise",
        "domain": "lokalise.com",
        "categories": [
            "productivity"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "looker",
        "name": "Looker",
        "domain": "looker.com",
        "categories": [
            "analytics"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "loom",
        "name": "Loom",
        "domain": "loom.com",
        "categories": [
            "video"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "loops",
        "name": "Loops",
        "domain": "loops.so",
        "categories": [
            "email",
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "lucid",
        "name": "Lucid",
        "domain": "lucid.co",
        "categories": [
            "whiteboards"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "lusha",
        "name": "Lusha",
        "domain": "lusha.com",
        "categories": [
            "sales"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "magento",
        "name": "Magento",
        "domain": "adobe.com",
        "categories": [
            "commerce"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "mailchimp",
        "name": "Mailchimp",
        "domain": "mailchimp.com",
        "categories": [
            "email"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "mailchimp-transactional",
        "name": "Mailchimp Transactional",
        "domain": "mandrillapp.com",
        "categories": [
            "email"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "mailerlite",
        "name": "MailerLite",
        "domain": "mailerlite.com",
        "categories": [
            "email",
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "mailgun",
        "name": "Mailgun",
        "domain": "mailgun.com",
        "categories": [
            "email"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "mailjet",
        "name": "Mailjet",
        "domain": "mailjet.com",
        "categories": [
            "email"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "manychat",
        "name": "Manychat",
        "domain": "manychat.com",
        "categories": [
            "marketing",
            "messaging"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "marketo",
        "name": "Marketo",
        "domain": "marketo.com",
        "categories": [
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "mastodon",
        "name": "Mastodon",
        "domain": "joinmastodon.org",
        "categories": [
            "social"
        ],
        "configuredApiActions": [
            {
                "name": "get_current_account",
                "settings": [
                    "host"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "matomo",
        "name": "Matomo",
        "domain": "matomo.org",
        "categories": [
            "analytics"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "matrix",
        "name": "Matrix",
        "domain": "matrix.org",
        "categories": [
            "chat"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "mattermost",
        "name": "Mattermost",
        "domain": "mattermost.com",
        "categories": [
            "chat"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "mautic",
        "name": "Mautic",
        "domain": "mautic.org",
        "categories": [
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "medium",
        "name": "Medium",
        "domain": "medium.com",
        "categories": [
            "cms",
            "social"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "meilisearch",
        "name": "Meilisearch",
        "domain": "meilisearch.com",
        "categories": [
            "infrastructure"
        ],
        "configuredApiActions": [
            {
                "name": "get_index_stats",
                "settings": [
                    "host",
                    "index_uid"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "meta-ads",
        "name": "Meta Ads",
        "domain": "facebook.com",
        "categories": [
            "marketing",
            "analytics"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "metabase",
        "name": "Metabase",
        "domain": "metabase.com",
        "categories": [
            "analytics"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "microsoft-advertising",
        "name": "Microsoft Advertising",
        "domain": "ads.microsoft.com",
        "categories": [
            "marketing",
            "analytics"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "microsoft-dataverse",
        "name": "Microsoft Dynamics 365 (Dataverse)",
        "domain": "dynamics.com",
        "categories": [
            "crm"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "microsoft-entra-id",
        "name": "Microsoft Entra ID",
        "domain": "microsoft.com",
        "categories": [
            "authentication"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "microsoft-excel",
        "name": "Microsoft Excel",
        "domain": "microsoft.com",
        "categories": [
            "spreadsheets"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "microsoft-onenote",
        "name": "Microsoft OneNote",
        "domain": "onenote.com",
        "categories": [
            "documents",
            "productivity"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "microsoft-planner",
        "name": "Microsoft Planner",
        "domain": "microsoft.com",
        "categories": [
            "productivity",
            "project-management"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "microsoft-power-bi",
        "name": "Microsoft Power BI",
        "domain": "microsoft.com",
        "categories": [
            "analytics"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "microsoft-sharepoint",
        "name": "Microsoft SharePoint",
        "domain": "sharepoint.com",
        "categories": [
            "documents",
            "productivity"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "microsoft-teams",
        "name": "Microsoft Teams",
        "domain": "microsoft.com",
        "categories": [
            "messaging"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            },
            {
                "kind": "channel",
                "surface": "channel",
                "supported": false,
                "resourceSubscriptionSetup": true
            }
        ]
    },
    {
        "id": "microsoft-to-do",
        "name": "Microsoft To Do",
        "domain": "microsoft.com",
        "categories": [
            "productivity",
            "project-management"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "microsoft-word",
        "name": "Microsoft Word",
        "domain": "microsoft.com",
        "categories": [
            "documents"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "millionverifier",
        "name": "MillionVerifier",
        "domain": "millionverifier.com",
        "categories": [
            "email"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "mindbody",
        "name": "Mindbody",
        "domain": "mindbodyonline.com",
        "categories": [
            "scheduling",
            "commerce"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "mindee",
        "name": "Mindee",
        "domain": "mindee.com",
        "categories": [
            "documents"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "miro",
        "name": "Miro",
        "domain": "miro.com",
        "categories": [
            "whiteboards"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "missive",
        "name": "Missive",
        "domain": "missiveapp.com",
        "categories": [
            "email",
            "messaging"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "mistral",
        "name": "Mistral AI",
        "domain": "mistral.ai",
        "capabilities": [
            {
                "kind": "provider",
                "surface": "inference",
                "supported": true
            }
        ]
    },
    {
        "id": "mixpanel",
        "name": "Mixpanel",
        "domain": "mixpanel.com",
        "categories": [
            "analytics"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "mollie",
        "name": "Mollie",
        "domain": "mollie.com",
        "categories": [
            "payments"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "monday",
        "name": "monday.com",
        "domain": "monday.com",
        "categories": [
            "project-management"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "mural",
        "name": "Mural",
        "domain": "mural.co",
        "categories": [
            "design",
            "whiteboards"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "mux",
        "name": "Mux",
        "domain": "mux.com",
        "categories": [
            "video"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "netlify",
        "name": "Netlify",
        "domain": "netlify.com",
        "categories": [
            "hosting"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "netsuite",
        "name": "NetSuite",
        "domain": "netsuite.com",
        "categories": [
            "accounting",
            "commerce"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "neverbounce",
        "name": "NeverBounce",
        "domain": "neverbounce.com",
        "categories": [
            "email"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "new-relic",
        "name": "New Relic",
        "domain": "newrelic.com",
        "categories": [
            "monitoring"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "nocodb",
        "name": "NocoDB",
        "domain": "nocodb.com",
        "categories": [
            "databases"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "notion",
        "name": "Notion",
        "domain": "notion.com",
        "categories": [
            "documents"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "cli",
                "supported": false
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "npm",
        "name": "npm",
        "domain": "npmjs.com",
        "categories": [
            "infrastructure"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "obsidian",
        "name": "Obsidian",
        "domain": "obsidian.md",
        "categories": [
            "documents",
            "storage"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "cli",
                "supported": false
            }
        ]
    },
    {
        "id": "odoo",
        "name": "Odoo",
        "domain": "odoo.com",
        "categories": [
            "commerce",
            "crm"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "okta",
        "name": "Okta",
        "domain": "okta.com",
        "categories": [
            "authentication"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "poll",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "managedSetup": true
            }
        ]
    },
    {
        "id": "ollama",
        "name": "Ollama",
        "domain": "ollama.com",
        "categories": [
            "infrastructure"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "omnisend",
        "name": "Omnisend",
        "domain": "omnisend.com",
        "categories": [
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "onedrive",
        "name": "Microsoft OneDrive",
        "domain": "microsoft.com",
        "categories": [
            "storage"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "onelogin",
        "name": "OneLogin",
        "domain": "onelogin.com",
        "categories": [
            "authentication"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "onepassword",
        "name": "1Password",
        "domain": "1password.com",
        "categories": [
            "authentication"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            },
            {
                "kind": "connector",
                "surface": "cli",
                "supported": false
            }
        ]
    },
    {
        "id": "onesignal",
        "name": "OneSignal",
        "domain": "onesignal.com",
        "categories": [
            "messaging",
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "onfleet",
        "name": "Onfleet",
        "domain": "onfleet.com",
        "categories": [
            "productivity"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "openai",
        "name": "OpenAI",
        "domain": "openai.com",
        "capabilities": [
            {
                "kind": "provider",
                "surface": "inference",
                "supported": true
            }
        ]
    },
    {
        "id": "openrouter",
        "name": "OpenRouter",
        "domain": "openrouter.ai",
        "capabilities": [
            {
                "kind": "provider",
                "surface": "inference",
                "supported": true
            }
        ]
    },
    {
        "id": "opsgenie",
        "name": "Opsgenie",
        "domain": "opsgenie.com",
        "categories": [
            "incident-management"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "oracle-fusion-cloud",
        "name": "Oracle Fusion Cloud",
        "domain": "oracle.com",
        "categories": [
            "accounting"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "otter",
        "name": "Otter",
        "domain": "otter.ai",
        "categories": [
            "productivity"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "outlook",
        "name": "Microsoft Outlook",
        "domain": "microsoft.com",
        "categories": [
            "email"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "outreach",
        "name": "Outreach",
        "domain": "outreach.io",
        "categories": [
            "sales"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "paddle",
        "name": "Paddle",
        "domain": "paddle.com",
        "categories": [
            "payments"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "pagerduty",
        "name": "PagerDuty",
        "domain": "pagerduty.com",
        "categories": [
            "incident-management"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "poll",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "pandadoc",
        "name": "PandaDoc",
        "domain": "pandadoc.com",
        "categories": [
            "documents",
            "e-signature"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "paperform",
        "name": "Paperform",
        "domain": "paperform.com",
        "categories": [
            "forms"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "parallel",
        "name": "Parallel",
        "domain": "parallel.ai",
        "categories": [
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "pardot",
        "name": "Salesforce Account Engagement",
        "domain": "pardot.com",
        "categories": [
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "patreon",
        "name": "Patreon",
        "domain": "patreon.com",
        "categories": [
            "commerce"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "paypal",
        "name": "PayPal",
        "domain": "paypal.com",
        "categories": [
            "payments"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "pdfco",
        "name": "PDF.co",
        "domain": "pdf.co",
        "categories": [
            "documents"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "pendo",
        "name": "Pendo",
        "domain": "pendo.io",
        "categories": [
            "analytics"
        ],
        "configuredApiActions": [
            {
                "name": "get_segment",
                "settings": [
                    "region",
                    "segment_id"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "people-data-labs",
        "name": "People Data Labs",
        "domain": "peopledatalabs.com",
        "categories": [
            "analytics"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "perplexity",
        "name": "Perplexity AI",
        "domain": "perplexity.ai",
        "categories": [
            "productivity"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "persona",
        "name": "Persona",
        "domain": "withpersona.com",
        "categories": [
            "identity-verification"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "personio",
        "name": "Personio",
        "domain": "personio.com",
        "categories": [
            "hr"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "phantombuster",
        "name": "PhantomBuster",
        "domain": "phantombuster.com",
        "categories": [
            "sales",
            "marketing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "photon",
        "name": "Photon",
        "domain": "photon.codes",
        "categories": [
            "messaging"
        ],
        "capabilities": [
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "pinecone",
        "name": "Pinecone",
        "domain": "pinecone.io",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "pinterest",
        "name": "Pinterest",
        "domain": "pinterest.com",
        "categories": [
            "social"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "pipedrive",
        "name": "Pipedrive",
        "domain": "pipedrive.com",
        "categories": [
            "crm"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "poll",
                "supported": true
            }
        ]
    },
    {
        "id": "plaid",
        "name": "Plaid",
        "domain": "plaid.com",
        "categories": [
            "payments"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "planetscale",
        "name": "PlanetScale",
        "domain": "planetscale.com",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "plausible",
        "name": "Plausible Analytics",
        "domain": "plausible.io",
        "categories": [
            "analytics"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "plivo",
        "name": "Plivo",
        "domain": "plivo.com",
        "categories": [
            "communications"
        ],
        "configuredApiActions": [
            {
                "name": "read_account",
                "settings": [
                    "auth_id"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "podio",
        "name": "Podio",
        "domain": "podio.com",
        "categories": [
            "productivity",
            "project-management"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "polar",
        "name": "Polar",
        "domain": "polar.sh",
        "categories": [
            "payments"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "posthog",
        "name": "PostHog",
        "domain": "posthog.com",
        "categories": [
            "analytics"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "postmark",
        "name": "Postmark",
        "domain": "postmarkapp.com",
        "categories": [
            "email"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "printful",
        "name": "Printful",
        "domain": "printful.com",
        "categories": [
            "commerce"
        ],
        "configuredApiActions": [
            {
                "name": "get_store",
                "settings": [
                    "store_id"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "prismic",
        "name": "Prismic",
        "domain": "prismic.io",
        "categories": [
            "cms"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "productboard",
        "name": "Productboard",
        "domain": "productboard.com",
        "categories": [
            "productivity",
            "project-management"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "pushbullet",
        "name": "Pushbullet",
        "domain": "pushbullet.com",
        "categories": [
            "messaging"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "pusher",
        "name": "Pusher Channels",
        "domain": "pusher.com",
        "categories": [
            "communications",
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "pushover",
        "name": "Pushover",
        "domain": "pushover.net",
        "categories": [
            "messaging"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "qdrant",
        "name": "Qdrant",
        "domain": "qdrant.tech",
        "categories": [
            "databases"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "quickbase",
        "name": "Quickbase",
        "domain": "quickbase.com",
        "categories": [
            "databases"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "quickbooks",
        "name": "QuickBooks Online",
        "domain": "intuit.com",
        "categories": [
            "accounting"
        ],
        "capabilities": [
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "quo",
        "name": "Quo",
        "domain": "quo.com",
        "categories": [
            "communications"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "railway",
        "name": "Railway",
        "domain": "railway.com",
        "categories": [
            "hosting"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "raindrop",
        "name": "Raindrop.io",
        "domain": "raindrop.io",
        "categories": [
            "productivity"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "ramp",
        "name": "Ramp",
        "domain": "ramp.com",
        "categories": [
            "accounting",
            "payments"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "razorpay",
        "name": "Razorpay",
        "domain": "razorpay.com",
        "categories": [
            "payments"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "readwise",
        "name": "Readwise",
        "domain": "readwise.io",
        "categories": [
            "documents",
            "productivity"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "recall-ai",
        "name": "Recall.ai",
        "domain": "recall.ai",
        "categories": [
            "communications"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "recurly",
        "name": "Recurly",
        "domain": "recurly.com",
        "categories": [
            "payments"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "reddit",
        "name": "Reddit",
        "domain": "reddit.com",
        "categories": [
            "social"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "render",
        "name": "Render",
        "domain": "render.com",
        "categories": [
            "hosting"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "reply-io",
        "name": "Reply.io",
        "domain": "reply.io",
        "categories": [
            "sales"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "resend",
        "name": "Resend",
        "domain": "resend.com",
        "categories": [
            "email"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "respond-io",
        "name": "Respond.io",
        "domain": "respond.io",
        "categories": [
            "customer-support",
            "communications"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "retell-ai",
        "name": "Retell AI",
        "domain": "retellai.com",
        "categories": [
            "communications",
            "messaging"
        ],
        "configuredApiActions": [
            {
                "name": "get_voice",
                "settings": [
                    "voice_id"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "retool",
        "name": "Retool",
        "domain": "retool.com",
        "categories": [
            "infrastructure"
        ],
        "configuredApiActions": [
            {
                "name": "list_users",
                "settings": [
                    "tenant"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "revenuecat",
        "name": "RevenueCat",
        "domain": "revenuecat.com",
        "categories": [
            "payments",
            "analytics"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "ringcentral",
        "name": "RingCentral RingEX",
        "domain": "ringcentral.com",
        "categories": [
            "communications"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "rippling",
        "name": "Rippling",
        "domain": "rippling.com",
        "categories": [
            "hr"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "rocket-chat",
        "name": "Rocket.Chat",
        "domain": "rocket.chat",
        "categories": [
            "messaging",
            "customer-support"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "rollbar",
        "name": "Rollbar",
        "domain": "rollbar.com",
        "categories": [
            "error-monitoring"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "rootly",
        "name": "Rootly",
        "domain": "rootly.com",
        "categories": [
            "incident-management"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "rudderstack",
        "name": "RudderStack",
        "domain": "rudderstack.com",
        "categories": [
            "analytics"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "sage-accounting",
        "name": "Sage Accounting",
        "domain": "sage.com",
        "categories": [
            "accounting"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "sage-intacct",
        "name": "Sage Intacct",
        "domain": "sage.com",
        "categories": [
            "accounting"
        ],
        "configuredApiActions": [
            {
                "name": "get_sandbox",
                "settings": [
                    "sandbox_key"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "salesforce",
        "name": "Salesforce",
        "domain": "salesforce.com",
        "categories": [
            "crm"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "salesloft",
        "name": "Salesloft",
        "domain": "salesloft.com",
        "categories": [
            "crm"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "sanity",
        "name": "Sanity",
        "domain": "sanity.io",
        "categories": [
            "cms"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "sap-concur",
        "name": "SAP Concur",
        "domain": "concur.com",
        "categories": [
            "accounting"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "sap-s4hana",
        "name": "SAP S/4HANA",
        "domain": "sap.com",
        "categories": [
            "accounting"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "sap-successfactors",
        "name": "SAP SuccessFactors",
        "domain": "sap.com",
        "categories": [
            "hr",
            "recruiting"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "segment",
        "name": "Segment",
        "domain": "segment.com",
        "categories": [
            "analytics"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "semrush",
        "name": "Semrush",
        "domain": "semrush.com",
        "categories": [
            "analytics",
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "sendgrid",
        "name": "SendGrid",
        "domain": "sendgrid.com",
        "categories": [
            "email"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "sendy",
        "name": "Sendy",
        "domain": "sendy.co",
        "categories": [
            "email",
            "marketing"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "sentry",
        "name": "Sentry",
        "domain": "sentry.io",
        "categories": [
            "error-monitoring"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "cli",
                "supported": false
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "serpapi",
        "name": "SerpApi",
        "domain": "serpapi.com",
        "categories": [
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "serper",
        "name": "Serper",
        "domain": "serper.dev",
        "categories": [
            "infrastructure"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "servicenow",
        "name": "ServiceNow",
        "domain": "servicenow.com",
        "categories": [
            "it-service-management"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "seven",
        "name": "seven",
        "domain": "seven.io",
        "categories": [
            "communications"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "shippo",
        "name": "Shippo",
        "domain": "goshippo.com",
        "categories": [
            "commerce"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "shipstation",
        "name": "ShipStation",
        "domain": "shipstation.com",
        "categories": [
            "commerce"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "shopify",
        "name": "Shopify",
        "domain": "shopify.com",
        "categories": [
            "commerce"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "short-io",
        "name": "Short.io",
        "domain": "short.io",
        "categories": [
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "signnow",
        "name": "SignNow",
        "domain": "signnow.com",
        "categories": [
            "documents",
            "e-signature"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "sinch",
        "name": "Sinch",
        "domain": "sinch.com",
        "categories": [
            "communications",
            "messaging"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "slack",
        "name": "Slack",
        "domain": "slack.com",
        "categories": [
            "messaging"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            },
            {
                "kind": "channel",
                "surface": "channel",
                "supported": true
            }
        ]
    },
    {
        "id": "smartlead",
        "name": "Smartlead",
        "domain": "smartlead.ai",
        "categories": [
            "email",
            "marketing",
            "sales"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "smartsheet",
        "name": "Smartsheet",
        "domain": "smartsheet.com",
        "categories": [
            "project-management"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "smartsuite",
        "name": "SmartSuite",
        "domain": "smartsuite.com",
        "categories": [
            "productivity",
            "project-management"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "snapchat-ads",
        "name": "Snapchat Ads",
        "domain": "snapchat.com",
        "categories": [
            "marketing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "snowflake",
        "name": "Snowflake",
        "domain": "snowflake.com",
        "categories": [
            "databases",
            "analytics"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "snyk",
        "name": "Snyk",
        "domain": "snyk.io",
        "categories": [
            "ci-cd",
            "monitoring"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "sonarqube-cloud",
        "name": "SonarQube Cloud",
        "domain": "sonarcloud.io",
        "categories": [
            "ci-cd"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "sparkpost",
        "name": "SparkPost",
        "domain": "sparkpost.com",
        "categories": [
            "email",
            "communications"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "splunk",
        "name": "Splunk",
        "domain": "splunk.com",
        "categories": [
            "analytics",
            "monitoring"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "spotify",
        "name": "Spotify",
        "domain": "spotify.com",
        "categories": [
            "streaming"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "square",
        "name": "Square",
        "domain": "squareup.com",
        "categories": [
            "payments"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "squarespace",
        "name": "Squarespace",
        "domain": "squarespace.com",
        "categories": [
            "commerce",
            "website-builder"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "stability-ai",
        "name": "Stability AI",
        "domain": "stability.ai",
        "categories": [
            "design"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "statuspage",
        "name": "Statuspage",
        "domain": "statuspage.io",
        "categories": [
            "incident-management"
        ],
        "configuredApiActions": [
            {
                "name": "get_page",
                "settings": [
                    "page_id"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "storyblok",
        "name": "Storyblok",
        "domain": "storyblok.com",
        "categories": [
            "cms"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "strapi",
        "name": "Strapi",
        "domain": "strapi.io",
        "categories": [
            "cms"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "strava",
        "name": "Strava",
        "domain": "strava.com",
        "categories": [
            "analytics"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "stripe",
        "name": "Stripe",
        "domain": "stripe.com",
        "categories": [
            "payments"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "cli",
                "supported": false
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "stytch",
        "name": "Stytch",
        "domain": "stytch.com",
        "categories": [
            "authentication"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "supabase",
        "name": "Supabase",
        "domain": "supabase.com",
        "categories": [
            "databases"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "surveymonkey",
        "name": "SurveyMonkey",
        "domain": "surveymonkey.com",
        "categories": [
            "forms",
            "analytics"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "synthesia",
        "name": "Synthesia",
        "domain": "synthesia.io",
        "categories": [
            "video"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "tableau",
        "name": "Tableau",
        "domain": "tableau.com",
        "categories": [
            "analytics"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "tailscale",
        "name": "Tailscale",
        "domain": "tailscale.com",
        "categories": [
            "infrastructure"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "tally",
        "name": "Tally",
        "domain": "tally.so",
        "categories": [
            "forms"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "tapfiliate",
        "name": "Tapfiliate",
        "domain": "tapfiliate.com",
        "categories": [
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "tavily",
        "name": "Tavily",
        "domain": "tavily.com",
        "categories": [
            "infrastructure"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "teachable",
        "name": "Teachable",
        "domain": "teachable.com",
        "categories": [
            "cms",
            "commerce"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "teamwork",
        "name": "Teamwork",
        "domain": "teamwork.com",
        "categories": [
            "project-management",
            "productivity"
        ],
        "configuredApiActions": [
            {
                "name": "get_current_person",
                "settings": [
                    "host"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "telegram",
        "name": "Telegram",
        "domain": "telegram.org",
        "categories": [
            "messaging"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            },
            {
                "kind": "channel",
                "surface": "channel",
                "supported": true
            }
        ]
    },
    {
        "id": "telnyx",
        "name": "Telnyx",
        "domain": "telnyx.com",
        "categories": [
            "communications",
            "messaging"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "temporal",
        "name": "Temporal",
        "domain": "temporal.io",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "thinkific",
        "name": "Thinkific",
        "domain": "thinkific.com",
        "categories": [
            "cms",
            "commerce"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "ticktick",
        "name": "TickTick",
        "domain": "ticktick.com",
        "categories": [
            "productivity",
            "project-management"
        ],
        "configuredApiActions": [
            {
                "name": "get_project",
                "settings": [
                    "project_id"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "tiktok",
        "name": "TikTok",
        "domain": "tiktok.com",
        "categories": [
            "social",
            "video"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "todoist",
        "name": "Todoist",
        "domain": "todoist.com",
        "categories": [
            "project-management"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "together",
        "name": "Together AI",
        "domain": "together.ai",
        "capabilities": [
            {
                "kind": "provider",
                "surface": "inference",
                "supported": true
            }
        ]
    },
    {
        "id": "toggl-track",
        "name": "Toggl Track",
        "domain": "toggl.com",
        "categories": [
            "productivity",
            "project-management"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "trello",
        "name": "Trello",
        "domain": "trello.com",
        "categories": [
            "project-management"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "trigger-dev",
        "name": "Trigger.dev",
        "domain": "trigger.dev",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "trustpilot",
        "name": "Trustpilot",
        "domain": "trustpilot.com",
        "categories": [
            "customer-support",
            "marketing"
        ],
        "configuredApiActions": [
            {
                "name": "get_business_categories",
                "settings": [
                    "business_unit_id"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "twilio",
        "name": "Twilio",
        "domain": "twilio.com",
        "categories": [
            "communications"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            },
            {
                "kind": "channel",
                "surface": "channel",
                "supported": true,
                "formMessageSetup": true
            }
        ]
    },
    {
        "id": "twitch",
        "name": "Twitch",
        "domain": "twitch.tv",
        "categories": [
            "streaming"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "typeform",
        "name": "Typeform",
        "domain": "typeform.com",
        "categories": [
            "forms"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "typesense",
        "name": "Typesense",
        "domain": "typesense.org",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "configuredApiActions": [
            {
                "name": "get_collection",
                "settings": [
                    "host",
                    "collection"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "unbounce",
        "name": "Unbounce",
        "domain": "unbounce.com",
        "categories": [
            "marketing",
            "website-builder"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "upstash",
        "name": "Upstash",
        "domain": "upstash.com",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "uptimerobot",
        "name": "UptimeRobot",
        "domain": "uptimerobot.com",
        "categories": [
            "monitoring"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "vanta",
        "name": "Vanta",
        "domain": "vanta.com",
        "categories": [
            "infrastructure",
            "monitoring"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "vapi",
        "name": "Vapi",
        "domain": "vapi.ai",
        "categories": [
            "communications"
        ],
        "configuredApiActions": [
            {
                "name": "get_assistant",
                "settings": [
                    "assistant_id"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "vercel",
        "name": "Vercel",
        "domain": "vercel.com",
        "categories": [
            "hosting"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "cli",
                "supported": false
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "vercel-ai-gateway",
        "name": "Vercel AI Gateway",
        "domain": "vercel.com",
        "capabilities": [
            {
                "kind": "provider",
                "surface": "inference",
                "supported": true
            }
        ]
    },
    {
        "id": "vero",
        "name": "Vero",
        "domain": "getvero.com",
        "categories": [
            "email",
            "marketing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "viber",
        "name": "Viber",
        "domain": "viber.com",
        "categories": [
            "messaging"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "vimeo",
        "name": "Vimeo",
        "domain": "vimeo.com",
        "categories": [
            "video"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "vonage",
        "name": "Vonage",
        "domain": "vonage.com",
        "categories": [
            "communications"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "vtex",
        "name": "VTEX",
        "domain": "vtex.com",
        "categories": [
            "commerce"
        ],
        "configuredApiActions": [
            {
                "name": "get_product",
                "settings": [
                    "store",
                    "product_id"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "wave",
        "name": "Wave",
        "domain": "waveapps.com",
        "categories": [
            "accounting"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "wealthbox",
        "name": "Wealthbox",
        "domain": "wealthbox.com",
        "categories": [
            "crm"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "weaviate",
        "name": "Weaviate",
        "domain": "weaviate.io",
        "categories": [
            "databases",
            "infrastructure"
        ],
        "configuredApiActions": [
            {
                "name": "get_collection",
                "settings": [
                    "host",
                    "collection"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "webex",
        "name": "Webex",
        "domain": "webex.com",
        "categories": [
            "chat",
            "video-conferencing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "webflow",
        "name": "Webflow",
        "domain": "webflow.com",
        "categories": [
            "website-builder"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetup": true
            }
        ]
    },
    {
        "id": "webhook",
        "name": "Signed webhook",
        "capabilities": [
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            }
        ]
    },
    {
        "id": "wechat",
        "name": "WeChat",
        "domain": "wechat.com",
        "categories": [
            "communications",
            "payments"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "whatsapp",
        "name": "WhatsApp",
        "domain": "whatsapp.com",
        "categories": [
            "messaging"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true
            },
            {
                "kind": "channel",
                "surface": "channel",
                "supported": true
            }
        ]
    },
    {
        "id": "wikipedia",
        "name": "Wikipedia",
        "domain": "wikipedia.org",
        "categories": [
            "documentation"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "wise",
        "name": "Wise",
        "domain": "wise.com",
        "categories": [
            "payments"
        ],
        "configuredApiActions": [
            {
                "name": "get_profile",
                "settings": [
                    "profile_id"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "wistia",
        "name": "Wistia",
        "domain": "wistia.com",
        "categories": [
            "video"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "wix",
        "name": "Wix",
        "domain": "wix.com",
        "categories": [
            "website-builder"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "wiz",
        "name": "Wiz",
        "domain": "wiz.io",
        "categories": [
            "infrastructure",
            "monitoring"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "woocommerce",
        "name": "WooCommerce",
        "domain": "woocommerce.com",
        "categories": [
            "commerce"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "wordpress",
        "name": "WordPress.com",
        "domain": "wordpress.com",
        "categories": [
            "website-builder"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "wordpress-site",
        "name": "WordPress (self-hosted site)",
        "domain": "wordpress.org",
        "categories": [
            "website-builder"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "workable",
        "name": "Workable",
        "domain": "workable.com",
        "categories": [
            "hr"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "workday",
        "name": "Workday",
        "domain": "workday.com",
        "categories": [
            "hr",
            "accounting",
            "recruiting"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "workos",
        "name": "WorkOS",
        "domain": "workos.com",
        "categories": [
            "authentication"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "poll",
                "supported": true
            }
        ]
    },
    {
        "id": "wrike",
        "name": "Wrike",
        "domain": "wrike.com",
        "categories": [
            "project-management"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "wufoo",
        "name": "Wufoo",
        "domain": "wufoo.com",
        "categories": [
            "forms"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "x",
        "name": "X",
        "domain": "x.com",
        "categories": [
            "social"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "xai",
        "name": "xAI",
        "domain": "x.ai",
        "capabilities": [
            {
                "kind": "provider",
                "surface": "inference",
                "supported": true
            }
        ]
    },
    {
        "id": "xero",
        "name": "Xero",
        "domain": "xero.com",
        "categories": [
            "accounting"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "yotpo",
        "name": "Yotpo",
        "domain": "yotpo.com",
        "categories": [
            "commerce"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "you-com",
        "name": "You.com",
        "domain": "you.com",
        "categories": [
            "infrastructure"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "youtrack",
        "name": "YouTrack",
        "domain": "jetbrains.com",
        "categories": [
            "issue-tracking"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "youtube",
        "name": "YouTube",
        "domain": "youtube.com",
        "categories": [
            "video"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "zendesk",
        "name": "Zendesk",
        "domain": "zendesk.com",
        "categories": [
            "customer-support"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": true,
                "manualSetupWithHostTimestamp": true
            }
        ]
    },
    {
        "id": "zendesk-sell",
        "name": "Zendesk Sell",
        "domain": "zendesk.com",
        "categories": [
            "crm"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "zep",
        "name": "Zep",
        "domain": "getzep.com",
        "categories": [
            "databases"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "zerobounce",
        "name": "ZeroBounce",
        "domain": "zerobounce.net",
        "categories": [
            "email"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "zoho-books",
        "name": "Zoho Books",
        "domain": "zoho.com",
        "categories": [
            "accounting"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "zoho-campaigns",
        "name": "Zoho Campaigns",
        "domain": "zoho.com",
        "categories": [
            "marketing"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "zoho-crm",
        "name": "Zoho CRM",
        "domain": "zoho.com",
        "categories": [
            "crm"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "zoho-desk",
        "name": "Zoho Desk",
        "domain": "zoho.com",
        "categories": [
            "customer-support"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": false
            }
        ]
    },
    {
        "id": "zoho-invoice",
        "name": "Zoho Invoice",
        "domain": "zoho.com",
        "categories": [
            "accounting"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "zoho-mail",
        "name": "Zoho Mail",
        "domain": "zoho.com",
        "categories": [
            "email"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "zoho-people",
        "name": "Zoho People",
        "domain": "zoho.com",
        "categories": [
            "hr"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "zoho-projects",
        "name": "Zoho Projects",
        "domain": "zoho.com",
        "categories": [
            "project-management"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "zoom",
        "name": "Zoom",
        "domain": "zoom.us",
        "categories": [
            "video-conferencing"
        ],
        "apiTools": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            },
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            },
            {
                "kind": "trigger",
                "surface": "webhook",
                "supported": false
            }
        ]
    },
    {
        "id": "zoominfo",
        "name": "ZoomInfo",
        "domain": "zoominfo.com",
        "categories": [
            "sales"
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "mcp",
                "supported": true
            }
        ]
    },
    {
        "id": "zulip",
        "name": "Zulip",
        "domain": "zulip.com",
        "categories": [
            "chat",
            "communications"
        ],
        "configuredApiActions": [
            {
                "name": "get_current_user",
                "settings": [
                    "realm"
                ]
            }
        ],
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    },
    {
        "id": "zuora",
        "name": "Zuora",
        "domain": "zuora.com",
        "categories": [
            "commerce"
        ],
        "standaloneApiCheck": true,
        "capabilities": [
            {
                "kind": "connector",
                "surface": "api",
                "supported": true
            }
        ]
    }
];
