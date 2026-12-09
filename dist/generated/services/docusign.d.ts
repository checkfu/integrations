declare const _default: {
    readonly format: 1;
    readonly id: "docusign";
    readonly name: "Docusign eSignature";
    readonly surfaces: {
        readonly webhook: {
            readonly setup: "import";
        };
    };
    readonly reference: {
        readonly domain: "docusign.com";
        readonly categories: readonly ["e-signature"];
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://{environment.mcp}/mcp";
                readonly accepts: readonly [{
                    readonly credential: "oauth_app";
                }];
            };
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
            readonly events: {
                readonly accepts: readonly [{
                    readonly credential: "connect_hmac_key";
                }];
                readonly requires: "A Connect configuration with the Include HMAC Signature option on, and at least one HMAC key defined on the Connect Keys tab first. Keys cannot be added through the API.";
                readonly setup: readonly ["In Docusign, open Admin, then Connect, and on the Connect Keys tab choose Add Secret Key. Copy the key when it is shown.", "On the Configurations tab, open or create a custom configuration.", "Enter this as the URL to publish to: {events_url}", "Choose the JSON SIM event format and the events to send.", "Under Integration and Security Settings select Include HMAC Signature, then save the configuration.", "Copy the key into the box below."];
                readonly by_hand: true;
                readonly verify: {
                    readonly type: "hmac_sha256";
                    readonly encoding: "base64";
                    readonly header: "X-DocuSign-Signature-1";
                    readonly more_headers: readonly ["X-DocuSign-Signature-2", "X-DocuSign-Signature-3", "X-DocuSign-Signature-4", "X-DocuSign-Signature-5", "X-DocuSign-Signature-6", "X-DocuSign-Signature-7", "X-DocuSign-Signature-8", "X-DocuSign-Signature-9", "X-DocuSign-Signature-10", "X-DocuSign-Signature-11", "X-DocuSign-Signature-12", "X-DocuSign-Signature-13", "X-DocuSign-Signature-14", "X-DocuSign-Signature-15", "X-DocuSign-Signature-16", "X-DocuSign-Signature-17", "X-DocuSign-Signature-18", "X-DocuSign-Signature-19", "X-DocuSign-Signature-20", "X-DocuSign-Signature-21", "X-DocuSign-Signature-22", "X-DocuSign-Signature-23", "X-DocuSign-Signature-24", "X-DocuSign-Signature-25", "X-DocuSign-Signature-26", "X-DocuSign-Signature-27", "X-DocuSign-Signature-28", "X-DocuSign-Signature-29", "X-DocuSign-Signature-30", "X-DocuSign-Signature-31", "X-DocuSign-Signature-32", "X-DocuSign-Signature-33", "X-DocuSign-Signature-34", "X-DocuSign-Signature-35", "X-DocuSign-Signature-36", "X-DocuSign-Signature-37", "X-DocuSign-Signature-38", "X-DocuSign-Signature-39", "X-DocuSign-Signature-40", "X-DocuSign-Signature-41", "X-DocuSign-Signature-42", "X-DocuSign-Signature-43", "X-DocuSign-Signature-44", "X-DocuSign-Signature-45", "X-DocuSign-Signature-46", "X-DocuSign-Signature-47", "X-DocuSign-Signature-48", "X-DocuSign-Signature-49", "X-DocuSign-Signature-50", "X-DocuSign-Signature-51", "X-DocuSign-Signature-52", "X-DocuSign-Signature-53", "X-DocuSign-Signature-54", "X-DocuSign-Signature-55", "X-DocuSign-Signature-56", "X-DocuSign-Signature-57", "X-DocuSign-Signature-58", "X-DocuSign-Signature-59", "X-DocuSign-Signature-60", "X-DocuSign-Signature-61", "X-DocuSign-Signature-62", "X-DocuSign-Signature-63", "X-DocuSign-Signature-64", "X-DocuSign-Signature-65", "X-DocuSign-Signature-66", "X-DocuSign-Signature-67", "X-DocuSign-Signature-68", "X-DocuSign-Signature-69", "X-DocuSign-Signature-70", "X-DocuSign-Signature-71", "X-DocuSign-Signature-72", "X-DocuSign-Signature-73", "X-DocuSign-Signature-74", "X-DocuSign-Signature-75", "X-DocuSign-Signature-76", "X-DocuSign-Signature-77", "X-DocuSign-Signature-78", "X-DocuSign-Signature-79", "X-DocuSign-Signature-80", "X-DocuSign-Signature-81", "X-DocuSign-Signature-82", "X-DocuSign-Signature-83", "X-DocuSign-Signature-84", "X-DocuSign-Signature-85", "X-DocuSign-Signature-86", "X-DocuSign-Signature-87", "X-DocuSign-Signature-88", "X-DocuSign-Signature-89", "X-DocuSign-Signature-90", "X-DocuSign-Signature-91", "X-DocuSign-Signature-92", "X-DocuSign-Signature-93", "X-DocuSign-Signature-94", "X-DocuSign-Signature-95", "X-DocuSign-Signature-96", "X-DocuSign-Signature-97", "X-DocuSign-Signature-98", "X-DocuSign-Signature-99", "X-DocuSign-Signature-100"];
                    readonly header_format: "{signature}";
                    readonly signed_content: "{body}";
                };
                readonly event_type: "{body.event}";
                readonly types: readonly [{
                    readonly type: "envelope-sent";
                    readonly summary: "An email with the envelope link reaches at least one recipient, or it becomes a recipient's turn to sign in embedded signing.";
                }, {
                    readonly type: "envelope-delivered";
                    readonly summary: "All recipients have opened the envelope on the Docusign signing site; this does not mean the email was delivered.";
                }, {
                    readonly type: "envelope-completed";
                    readonly summary: "All recipients have finished the envelope.";
                }, {
                    readonly type: "envelope-created";
                    readonly summary: "An envelope is created in the eSignature UI or its status is set to created via the API.";
                }, {
                    readonly type: "envelope-declined";
                    readonly summary: "A recipient declined the envelope.";
                }, {
                    readonly type: "envelope-voided";
                    readonly summary: "The sender voided the envelope or it expired; the void reason indicates which.";
                }, {
                    readonly type: "envelope-resent";
                    readonly summary: "An envelope is resent in the UI or through the API.";
                }, {
                    readonly type: "envelope-removed";
                    readonly summary: "Docusign permanently deletes an envelope, either a draft past its retention period or a purge-queue envelope past its retention period.";
                }, {
                    readonly type: "envelope-corrected";
                    readonly summary: "An envelope is corrected in the UI or through the envelope and recipient APIs.";
                }, {
                    readonly type: "envelope-purge";
                    readonly summary: "An envelope is queued for purging, or its purge status changes through the API.";
                }, {
                    readonly type: "envelope-deleted";
                    readonly summary: "An already-sent envelope is deleted; it does not fire for created or draft envelopes.";
                }, {
                    readonly type: "envelope-discard";
                    readonly summary: "A created or draft envelope is deleted or discarded in the tagging UI.";
                }, {
                    readonly type: "envelope-reminder-sent";
                    readonly summary: "The automated reminders feature sends a reminder for an envelope.";
                }, {
                    readonly type: "recipient-sent";
                    readonly summary: "An email tells the recipient it is their turn to sign.";
                }, {
                    readonly type: "recipient-autoresponded";
                    readonly summary: "Docusign learns that an email to the recipient failed, for example due to a bad address or an auto-reply.";
                }, {
                    readonly type: "recipient-delivered";
                    readonly summary: "The recipient has viewed the documents on the Docusign signing site.";
                }, {
                    readonly type: "recipient-completed";
                    readonly summary: "The recipient has finished their actions, usually by signing.";
                }, {
                    readonly type: "recipient-declined";
                    readonly summary: "The recipient declined to sign the documents.";
                }, {
                    readonly type: "recipient-authenticationfailed";
                    readonly summary: "The recipient failed an authentication check, including after all retry attempts.";
                }, {
                    readonly type: "recipient-resent";
                    readonly summary: "An envelope is resent to a recipient in the web app or through the API.";
                }, {
                    readonly type: "recipient-delegate";
                    readonly summary: "A delegated signer is sent an envelope under a delegation rule.";
                }, {
                    readonly type: "recipient-reassign";
                    readonly summary: "A recipient reassigns the envelope in the UI.";
                }, {
                    readonly type: "recipient-finish-later";
                    readonly summary: "The recipient selects Finish Later on an envelope.";
                }, {
                    readonly type: "template-created";
                    readonly summary: "A template is created in the UI or through the API.";
                }, {
                    readonly type: "template-modified";
                    readonly summary: "A template is modified in the UI or through the API.";
                }, {
                    readonly type: "template-deleted";
                    readonly summary: "A template is deleted in the UI or through the recycle bin API.";
                }, {
                    readonly type: "click-agreed";
                    readonly summary: "A recipient accepts an elastic template.";
                }, {
                    readonly type: "click-declined";
                    readonly summary: "A recipient declines an elastic template.";
                }, {
                    readonly type: "sms-opt-in";
                    readonly summary: "A recipient opts in to SMS notifications for an envelope.";
                }, {
                    readonly type: "sms-opt-out";
                    readonly summary: "A recipient opts out of SMS notifications for an envelope.";
                }, {
                    readonly type: "identity-verification-pending";
                    readonly summary: "The recipient finishes all EU QES identity verification challenges.";
                }, {
                    readonly type: "identity-verification-completed";
                    readonly summary: "Docusign receives the final EU QES verification result; a failure includes an errorReason field.";
                }, {
                    readonly type: "workflow-started";
                    readonly summary: "A participant is enrolled in a workflow.";
                }, {
                    readonly type: "workflow-failed";
                    readonly summary: "A participant fails one of their workflow steps.";
                }, {
                    readonly type: "workflow-completed";
                    readonly summary: "A participant completes all workflow steps.";
                }, {
                    readonly type: "extension-executed";
                    readonly summary: "A data verification extension finishes verifying the recipient.";
                }, {
                    readonly type: "notary-session-completed";
                    readonly summary: "All participants in a notary group finish signing.";
                }, {
                    readonly type: "notary-session-terminated";
                    readonly summary: "The notary ends a session that cannot be completed, or the signer refuses to sign.";
                }, {
                    readonly type: "notary-session-signer-locked";
                    readonly summary: "A participant reaches the knowledge-based authentication attempt limit.";
                }, {
                    readonly type: "notary-session-signer-unlocked";
                    readonly summary: "The knowledge-based authentication lockout period ends.";
                }, {
                    readonly type: "notary-session-authentication-failed";
                    readonly summary: "A participant fails a step of the identity verification workflow.";
                }, {
                    readonly type: "notary-session-paused";
                    readonly summary: "A notary pauses a session.";
                }, {
                    readonly type: "notary-session-status-updated";
                    readonly summary: "A session's status changes.";
                }, {
                    readonly type: "notary-session-notary-assigned";
                    readonly summary: "A notary is assigned to a session.";
                }, {
                    readonly type: "notary-session-notary-removed";
                    readonly summary: "A notary is removed from a session.";
                }, {
                    readonly type: "notary-session-ondemand-witness-joined";
                    readonly summary: "An on-demand witness joins a session.";
                }, {
                    readonly type: "workspace-upload-request-created";
                    readonly summary: "A workspace upload request is created.";
                }, {
                    readonly type: "workspace-upload-request-completed";
                    readonly summary: "A workspace upload request is completed.";
                }, {
                    readonly type: "workspace-upload-request-sent";
                    readonly summary: "A workspace upload request is sent.";
                }];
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
            readonly connect_hmac_key: {
                readonly type: "secret";
                readonly label: "Connect HMAC key";
                readonly permissions: "Shows that a notification came from your Docusign Connect configuration. Grants no access to Docusign. Anyone who holds the key can send notifications that are accepted.";
                readonly fields: readonly [{
                    readonly id: "secret";
                    readonly label: "HMAC secret key";
                    readonly secret: true;
                    readonly help: "In Docusign, open Admin, then Connect, then the Connect Keys tab, and choose Add Secret Key. The full key is shown only right after it is created. If the key contains quote characters, Docusign says to remove them before use.";
                }];
            };
        };
        readonly sources: {
            readonly brand: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://www.docusign.com/", "https://www.docusign.com/company/news-center", "https://www.docusign.com/ip", "https://developers.docusign.com/", "https://developers.docusign.com/docs/esign-rest-api/reference/"];
            };
            readonly settings: {
                readonly read: "2026-11-30";
                readonly from: readonly ["https://developers.docusign.com/platform/mcp-server/custom-connectors", "https://developers.docusign.com/platform/auth/confidential-authcode-get-token", "https://raw.githubusercontent.com/docusign/OpenAPI-Specifications/master/esignature.rest.swagger-v2.1.json"];
            };
            readonly credentials: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.docusign.com/platform/auth/confidential-authcode-get-token", "https://developers.docusign.com/platform/mcp-server/custom-connectors", "https://developers.docusign.com/platform/webhooks/connect/setting-up-hmac/"];
            };
            readonly mcp: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://developers.docusign.com/platform/mcp-server/authentication-scopes", "https://developers.docusign.com/platform/mcp-server/custom-connectors"];
            };
            readonly api: {
                readonly read: "2026-11-29";
                readonly from: readonly ["https://raw.githubusercontent.com/docusign/OpenAPI-Specifications/master/esignature.rest.swagger-v2.1.json", "https://developers.docusign.com/platform/auth/confidential-authcode-get-token"];
            };
            readonly events: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.docusign.com/platform/webhooks/connect/hmac/", "https://developers.docusign.com/platform/webhooks/connect/validate/", "https://github.com/docusign/code-examples-node/blob/master/lib/connect/examples/validateWebhookMessage.js", "https://developers.docusign.com/platform/webhooks/connect/setting-up-hmac/", "https://developers.docusign.com/platform/webhooks/connect/json-sim-event-model", "https://developers.docusign.com/platform/webhooks/connect/event-triggers"];
            };
        };
    };
};
export default _default;
