declare const _default: {
    readonly format: 1;
    readonly id: "cloudinary";
    readonly name: "Cloudinary";
    readonly reference: {
        readonly domain: "cloudinary.com";
        readonly categories: readonly ["files", "storage"];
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
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Cloudinary API key and secret";
                readonly permissions: "The credential has the API access assigned to the key for the product environment. The check and action read image asset metadata.";
                readonly two_secrets: {
                    readonly fields: readonly ["key", "secret"];
                    readonly reason: "Cloudinary uses the API key as the HTTP Basic username and the API secret as the password.";
                    readonly join: "basic_pair";
                };
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                    readonly help: "Copy the Admin API key from the API Keys page of Console Settings.";
                }, {
                    readonly id: "secret";
                    readonly label: "API secret";
                    readonly secret: true;
                    readonly help: "Enter the API secret corresponding to this key.";
                }];
            };
        };
        readonly surfaces: {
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
        };
        readonly sources: {
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://cloudinary.com/documentation/admin_api"];
                readonly quote: "The API uses Basic Authentication over secure HTTP.";
            };
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://cloudinary.com/documentation/admin_api", "https://cloudinary.com/documentation/list_assets"];
            };
            readonly cloud_name: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://cloudinary.com/documentation/solution_overview"];
                readonly quote: "2-128 alphanumeric and hyphen characters, starting with a letter";
            };
            readonly mcp: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://cloudinary.com/documentation/cloudinary_llm_mcp"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://cloudinary.com/documentation/notifications"];
                readonly quote: "X-Cld-Signature";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.cloudinary_owner_read_receipt";
            readonly detail: "An owner-issued credential and a successful image listing from the configured product environment remain pending.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.cloudinary_scoped_owner_connection";
            readonly detail: "The vendor documents asset management MCP servers with write operations. A read-restricted configuration and authenticated tool receipt remain pending.";
        }, {
            readonly surface: "events";
            readonly needs: "events.cloudinary_signed_delivery";
            readonly detail: "The notification reference documents signature and timestamp headers. Exact signed delivery bytes and a registration receipt remain pending.";
        }];
    };
};
export default _default;
