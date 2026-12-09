declare const _default: {
    readonly format: 1;
    readonly id: "sinch";
    readonly name: "Sinch";
    readonly reference: {
        readonly domain: "sinch.com";
        readonly categories: readonly ["communications", "messaging"];
        readonly credentials: {};
        readonly surfaces: {
            readonly mcp: {
                readonly url: "https://developers.sinch.com/mcp";
            };
        };
        readonly sources: {
            readonly mcp: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.sinch.com/", "https://sinch.com/ai/agent-tools/mcp/"];
                readonly quote: "No sign-in needed.";
            };
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.sinch.com/docs/conversation/api-reference/conversation", "https://developers.sinch.com/docs/conversation/getting-started", "https://developers.sinch.com/docs/sms"];
            };
            readonly events: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://developers.sinch.com/docs/conversation/callbacks"];
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.sinch_conversation_regional_token_receipt";
            readonly detail: "Use the current Conversation API for new messaging integrations. Verify a bounded read in the selected app region and the exact project and app scope of the token. The standalone SMS API is end of sale.";
        }, {
            readonly surface: "mcp";
            readonly needs: "mcp.sinch_build_local_transport";
            readonly detail: "The hosted connector serves documentation without account credentials. Sinch Build actions use a separate locally deployed server. Account actions are unavailable through the documentation connector.";
        }, {
            readonly surface: "events";
            readonly needs: "events.sinch_conversation_callback_binding";
            readonly detail: "Verify the credential used for inbound Conversation API callbacks, the app identity and region, replay behavior, and authorized webhook removal in an owner account.";
        }];
    };
};
export default _default;
